import XCTest

/** Reads the words on the screens of an iPhone that is set to Dutch. Every line that matters starts with "@@". */
final class Walk: XCTestCase {
    let settings = "com.apple.Preferences"

    override func setUp() { continueAfterFailure = true }

    func say(_ text: String) { print("@@ " + text.replacingOccurrences(of: "\n", with: " / ")) }

    func shot(_ name: String) {
        let a = XCTAttachment(screenshot: XCUIScreen.main.screenshot(), quality: .medium)
        a.name = name
        a.lifetime = .keepAlways
        add(a)
    }

    func open(_ id: String) -> XCUIApplication {
        let app = XCUIApplication(bundleIdentifier: id)
        app.terminate()
        app.launchArguments = ["-AppleLanguages", "(nl-BE)", "-AppleLocale", "nl_BE"]
        app.launch()
        sleep(2)
        return app
    }

    /** All words on the screen as it is now, in order, each once. */
    func words(_ app: XCUIApplication) -> [String] {
        guard let root = try? app.snapshot() else { return [] }
        var out: [String] = []
        func go(_ e: XCUIElementSnapshot) {
            let label = e.label.trimmingCharacters(in: .whitespacesAndNewlines)
            var text = label
            if e.elementType == .switch { text = label + " [schakelaar: \(e.value ?? "?")]" }
            let types: [XCUIElement.ElementType] = [.staticText, .button, .cell, .switch, .link, .navigationBar, .searchField, .textField, .secureTextField, .tab, .menuItem]
            if !label.isEmpty, types.contains(e.elementType), !out.contains(text) { out.append(text) }
            e.children.forEach(go)
        }
        go(root)
        return out
    }

    /** The same, while scrolling down. */
    func all(_ app: XCUIApplication, scrolls: Int = 6) -> [String] {
        var out = words(app)
        for _ in 0..<scrolls {
            app.swipeUp()
            usleep(400_000)
            let more = words(app).filter { !out.contains($0) }
            if more.isEmpty { break }
            out += more
        }
        return out
    }

    /** Taps the line that starts with this text, scrolling down until the end of the screen. */
    func tap(_ app: XCUIApplication, _ text: String) -> Bool {
        let p = NSPredicate(format: "label BEGINSWITH[c] %@", text)
        var before: [String] = []
        for _ in 0..<10 {
            let now = words(app)
            if now.contains(where: { $0.lowercased().hasPrefix(text.lowercased()) }) {
                for q in [app.cells.matching(p), app.buttons.matching(p), app.staticTexts.matching(p), app.links.matching(p)] {
                    let e = q.firstMatch
                    if e.exists, e.isHittable {
                        e.tap()
                        usleep(1_300_000)
                        return true
                    }
                }
            } else if now == before { return false }
            before = now
            app.swipeUp()
            usleep(300_000)
        }
        return false
    }

    /** Follows a path from the first screen of the settings, and says what is on the last one. */
    func follow(_ path: [String]) {
        let app = open(settings)
        var done: [String] = []
        for step in path {
            if !tap(app, step) {
                say("NOT FOUND \(step) | after \(done.joined(separator: " > ")) | there: \(words(app).joined(separator: " · "))")
                shot("niet-" + path.joined(separator: "-"))
                return
            }
            done.append(step)
        }
        shot(path.joined(separator: "-"))
        say("PATH \(path.joined(separator: " > ")) | \(all(app).joined(separator: " · "))")
    }

    func test1Settings() {
        let app = open(settings)
        shot("instellingen")
        say("ROOT | \(all(app).joined(separator: " · "))")
    }

    /** Only screens that the Simulator has. "Toegangscode" closes the Settings there, and there is no Meldingen, Telefoon or Mobiel netwerk. */
    func test2Paths() {
        for path in [["Algemeen"], ["Weergave"], ["Privacy en beveiliging"], ["Privacy en beveiliging", "Veiligheidscontrole"], ["Apps", "Safari"], ["Apps", "Foto"]] { follow(path) }
    }

    func dump(_ app: XCUIApplication, _ name: String) {
        shot(name)
        say("SCREEN \(name) | \(words(app).joined(separator: " · "))")
    }

    /** Taps one of these, whatever kind of element it is. */
    func press(_ app: XCUIApplication, _ names: [String]) -> String? {
        for n in names {
            let e = app.descendants(matching: .any).matching(NSPredicate(format: "label ==[c] %@ OR identifier ==[c] %@", n, n)).firstMatch
            if e.exists, e.isHittable { e.tap(); sleep(2); return n }
        }
        return nil
    }

    /** Safari with the app, past Safari's own welcome screens. */
    func safari() -> XCUIApplication {
        let app = open("com.apple.mobilesafari")
        for _ in 0..<2 {
            XCUIDevice.shared.system.open(URL(string: "https://dehuisbewaarder.be/")!)
            sleep(8)
            _ = press(app, ["Sluit", "sluit", "Niet nu"])
        }
        return app
    }

    func test3Introduction() {
        let app = safari()
        for n in 1...6 {
            dump(app, "welkom \(n)")
            let wanted = NSPredicate(format: "label BEGINSWITH 'Verder' OR label BEGINSWITH 'Begin' OR label BEGINSWITH 'Klaar'")
            if n == 6 { _ = press(app, ["iPhone of iPad", "iPhone"]) }
            let next = [app.webViews.links.matching(wanted).firstMatch, app.webViews.buttons.matching(wanted).firstMatch].first { $0.exists }
            say("WELKOM \(n) knop in beeld zonder scrollen: \(next?.isHittable ?? false) \(next?.label ?? "geen knop")")
            next?.tap()
            sleep(3)
        }
        dump(app, "na de introductie")
    }

    func test4HomeScreen() {
        let app = safari()
        for names in [["Meer", "Paginamenu"], ["Deel", "ShareButton"], ["Toon meer"]] {
            let hit = press(app, names)
            sleep(3) // The share sheet comes up slowly.
            dump(app, "deel: \(hit ?? "NIET GEVONDEN " + names.joined(separator: "/"))")
        }
        if press(app, ["Zet op beginscherm"]) == nil { app.swipeUp(); sleep(1); _ = press(app, ["Zet op beginscherm"]) }
        // The form is loaded once the name of the app is in it. Tapping "Voeg toe" earlier does nothing.
        let name = app.textFields.firstMatch
        _ = name.waitForExistence(timeout: 20)
        sleep(4)
        dump(app, "zet op beginscherm")
        say("FORMULIER naam: \(name.exists ? "\(name.value ?? "")" : "geen veld")")
        let add = press(app, ["Voeg toe"])
        say("KNOP Voeg toe: \(add != nil)")
        sleep(5)
        let home = XCUIApplication(bundleIdentifier: "com.apple.springboard")
        shot("beginscherm")
        say("BEGINSCHERM | \(home.icons.allElementsBoundByIndex.map { $0.label }.joined(separator: " · "))")
        let icon = home.icons["Huisbewaarder"].firstMatch
        say("ICOON Huisbewaarder: \(icon.exists)")
        if icon.exists {
            icon.tap()
            sleep(6)
            for id in ["com.apple.webapp", "com.apple.mobilesafari", "com.apple.springboard"] {
                let web = XCUIApplication(bundleIdentifier: id)
                if web.state == .runningForeground { say("GEOPEND in \(id) | \(words(web).joined(separator: " · "))") }
            }
            shot("vanaf-icoon")
        }
    }
}
