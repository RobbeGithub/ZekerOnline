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
            // What is typed in a field is its value, not its label: the text of a message that is ready to send.
            if e.elementType == .textView || e.elementType == .textField, let v = e.value as? String, !v.isEmpty, v != label {
                let typed = "\(label) [tekst: \(v)]"
                if !out.contains(typed) { out.append(typed) }
            }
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
        // Some buttons are on the screen, but say that they can't be tapped (the toolbar of Safari in iOS 26).
        let window = app.windows.firstMatch.frame
        for n in names {
            let e = app.buttons.matching(NSPredicate(format: "label ==[c] %@ OR identifier ==[c] %@", n, n)).firstMatch
            if e.exists, e.frame.width > 0, window.contains(CGPoint(x: e.frame.midX, y: e.frame.midY)) {
                e.coordinate(withNormalizedOffset: CGVector(dx: 0.5, dy: 0.5)).tap()
                sleep(2)
                return n
            }
        }
        return nil
    }

    /** Waits until one of these is on the screen. */
    func wait(_ app: XCUIApplication, _ parts: [String], seconds: Int = 25) -> Bool {
        for _ in 0..<seconds {
            let now = words(app).joined(separator: " ").lowercased()
            if parts.contains(where: { now.contains($0.lowercased()) }) { return true }
            sleep(1)
        }
        return false
    }

    /** One screen of our app, in Safari. */
    func page(_ hash: String, _ app: XCUIApplication, expect: [String]) {
        XCUIDevice.shared.system.open(URL(string: "https://dehuisbewaarder.be/" + hash)!)
        sleep(3)
        _ = press(app, ["Sluit", "sluit", "Niet nu"])
        say("PAGINA \(hash) geladen: \(wait(app, expect))")
    }

    /** Every app that is in front now, with its words. */
    func front(_ name: String, _ ids: [String]) {
        shot(name)
        for id in ids {
            let app = XCUIApplication(bundleIdentifier: id)
            if app.state == .runningForeground { say("SCREEN \(name) in \(id) | \(words(app).joined(separator: " · "))") }
        }
    }

    /** Past the welcome screens of Apple's apps. */
    func pastWelcome(_ app: XCUIApplication, _ name: String) {
        for n in 1...5 {
            dump(app, "\(name) \(n)")
            guard let hit = press(app, ["Ga door", "Niet nu", "Later", "Stel later in", "Sta niet toe", "OK", "Aan de slag", "Overslaan"]) else { return }
            say("GETIKT \(name): \(hit)")
            sleep(2)
        }
    }

    // MARK: What a borrowed iPhone would show (the list in the doc "Phone checks")

    func test5ReadAloud() {
        let app = safari()
        page("#/missie/schermslot", app, expect: ["Zet een slot op uw gsm"])
        say("LEES VOOR getikt: \(press(app, ["Lees voor"]) ?? "NIET GEVONDEN")")
        sleep(4)
        dump(app, "leest voor")
        say("STOP getikt: \(press(app, ["Stop met voorlezen"]) ?? "NIET GEVONDEN")")
        sleep(2)
        let after = words(app).joined(separator: " · ")
        say("NA STOP | weer Lees voor: \(after.contains("Lees voor")), nog Stop: \(after.contains("Stop met voorlezen"))")
        page("#/over", app, expect: ["Over De Huis"])
        say("STEM | \(all(app, scrolls: 8).filter { $0.contains("stem") || $0.contains("voorlezen") }.joined(separator: " · "))")
    }

    func test6Sms() {
        let app = safari()
        page("#/vraaghulp/schermslot/1", app, expect: ["Verstuur het bericht"])
        say("SMS getikt: \(press(app, ["Met een sms"]) ?? "NIET GEVONDEN")")
        sleep(3)
        dump(app, "sms vraag")
        _ = press(app, ["Open", "Sta toe"])
        sleep(6)
        front("sms", ["com.apple.MobileSMS", "com.apple.mobilesafari", "com.apple.springboard"])
    }

    func test7Print() {
        let app = safari()
        page("#/afdrukken/schermslot", app, expect: ["Afdrukken"])
        app.swipeUp()
        app.swipeDown()
        // The button, not the title: both are called "Afdrukken".
        let button = app.buttons["Afdrukken"].firstMatch
        for _ in 0..<4 where !button.isHittable { app.swipeUp(); sleep(1) }
        say("AFDRUKKEN knop: \(button.exists), te tikken: \(button.isHittable)")
        // Our own page has words like "printer" too, so only what is new on the screen counts.
        let before = words(app)
        if button.exists { button.tap() }
        var new: [String] = []
        for _ in 0..<20 where new.count < 3 { sleep(1); new = words(app).filter { !before.contains($0) } }
        say("AFDRUKKEN nieuw op het scherm | \(new.joined(separator: " · "))")
        front("afdrukken", ["com.apple.mobilesafari", "com.apple.springboard", "com.apple.PrintKit.Print-Center"])
    }

    func test8Calendar() {
        let app = safari()
        // The button comes after the eight questions.
        page("#/controle/1", app, expect: ["Vraag 1 van 8"])
        for n in 1...8 {
            // An answer is a button that can be on or off, which the iPhone calls a switch.
            var hit = press(app, ["Ja"])
            for _ in 0..<5 where hit == nil { app.swipeUp(); sleep(1); hit = press(app, ["Ja"]) }
            guard hit != nil else { say("CONTROLE vraag \(n): geen Ja"); break }
        }
        say("CONTROLE klaar: \(wait(app, ["Alles is nagekeken", "Controle klaar"]))")
        var hit = press(app, ["Zet in mijn agenda"])
        for _ in 0..<5 where hit == nil { app.swipeUp(); sleep(1); hit = press(app, ["Zet in mijn agenda"]) }
        say("AGENDA getikt: \(hit ?? "NIET GEVONDEN")")
        if hit == nil { dump(app, "agenda niet gevonden") }
        sleep(6)
        front("agenda", ["com.apple.mobilesafari", "com.apple.mobilecal", "com.apple.springboard"])
        if press(app, ["Voeg alles toe", "Voeg toe", "Download"]) != nil { sleep(4); front("agenda daarna", ["com.apple.mobilesafari", "com.apple.mobilecal"]) }
    }

    func test9Photos() {
        let app = open("com.apple.mobileslideshow")
        pastWelcome(app, "fotos")
        dump(app, "fotos bibliotheek")
        let small: (XCUIElement) -> Bool = { $0.isHittable && $0.frame.width > 40 && $0.frame.width < 300 && $0.frame.minY > 100 }
        let photo = app.images.allElementsBoundByIndex.first(where: small) ?? app.cells.allElementsBoundByIndex.first(where: small)
        say("FOTO geopend: \(photo != nil)")
        photo?.tap()
        sleep(3)
        dump(app, "foto open")
        say("MEER getikt: \(press(app, ["Meer", "More", "ellipsis"]) ?? "NIET GEVONDEN")")
        sleep(2)
        dump(app, "foto meer")
        let again = open("com.apple.mobileslideshow")
        say("VERZAMELINGEN getikt: \(press(again, ["Verzamelingen"]) ?? "NIET GEVONDEN")")
        say("VERZAMELINGEN | \(all(again, scrolls: 10).joined(separator: " · "))")
        _ = press(again, ["Ga door"])
    }

    func testAMessages() {
        let app = open("com.apple.MobileSMS")
        pastWelcome(app, "berichten")
        // A message that isn't sent yet covers the list.
        if press(app, ["Annuleer"]) != nil { _ = press(app, ["Verwijder bericht", "Verwijder", "Verwijder concept"]); sleep(1); dump(app, "berichten lijst") }
        say("FILTERS getikt: \(press(app, ["Filters", "Filter", "Meer"]) ?? "NIET GEVONDEN")")
        dump(app, "berichten filters")
        say("BEHEER getikt: \(press(app, ["Beheer filteren", "Beheer filters"]) ?? "NIET GEVONDEN")")
        sleep(2)
        front("beheer filteren", ["com.apple.MobileSMS", "com.apple.Preferences"])
    }

    func testBPasswords() {
        let app = open("com.apple.Passwords")
        pastWelcome(app, "wachtwoorden")
        say("ONTGRENDEL getikt: \(press(app, ["Ontgrendel"]) ?? "niet nodig")")
        sleep(6)
        front("wachtwoorden na ontgrendelen", ["com.apple.Passwords", "com.apple.springboard"])
        pastWelcome(app, "wachtwoorden daarna")
        dump(app, "wachtwoorden eerste scherm")
    }

    /** Screens that the Settings don't list in the Simulator, tried through their own address. */
    func testCMoreSettings() {
        follow(["Algemeen", "'Vul automatisch in' en wachtwoorden"])
        for (name, address) in [("weergave", "App-prefs:DISPLAY"), ("meldingen", "App-prefs:NOTIFICATIONS_ID"), ("telefoon", "App-prefs:Phone"), ("toegangscode", "App-prefs:PASSCODE"), ("berichten", "App-prefs:MESSAGES")] {
            XCUIApplication(bundleIdentifier: settings).terminate()
            XCUIDevice.shared.system.open(URL(string: address)!)
            sleep(5)
            let app = XCUIApplication(bundleIdentifier: settings)
            shot("adres " + name)
            say("ADRES \(name) open: \(app.state == .runningForeground) | \(app.state == .runningForeground ? all(app).joined(separator: " · ") : "")")
        }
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
        say("KAART icoon bovenaan: \(words(app).firstIndex { $0.contains("Zet De Huisbewaarder op uw") } ?? 999) voor \(words(app).firstIndex { $0.contains("Uw volgende stap") } ?? -1)")
    }

    /** Only for an iPhone with a round button. */
    func testDTouchID() {
        let app = open(settings)
        say("ROOT | \(all(app).joined(separator: " · "))")
    }

    func test4HomeScreen() {
        let app = safari()
        // Finish the introduction here, so that an icon with its own storage shows it again.
        page("#/welkom/6", app, expect: ["Welke gsm"])
        _ = press(app, ["Begin", "Klaar"])
        say("SAFARI na de introductie: \(wait(app, ["Uw volgende stap"]))")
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
        XCUIDevice.shared.press(.home)
        sleep(4)
        // The icon can be on the next page: it exists there, but can't be tapped yet.
        for _ in 0..<3 where !home.icons["Huisbewaarder"].firstMatch.isHittable { home.swipeLeft(); sleep(2) }
        dump(home, "beginscherm")
        say("BEGINSCHERM | \(home.icons.allElementsBoundByIndex.map { $0.label }.joined(separator: " · "))")
        let icon = home.icons["Huisbewaarder"].firstMatch
        say("ICOON Huisbewaarder: \(icon.exists)")
        if icon.exists, icon.isHittable {
            icon.tap()
            sleep(4)
            let own = XCUIApplication(bundleIdentifier: "com.apple.webapp")
            say("ICOON geladen: \(wait(own, ["Overslaan", "Waar zoekt u hulp bij"], seconds: 40))")
            let seen = words(own).joined(separator: " · ")
            say("ICOON begint met een leeg huis (introductie opnieuw): \(seen.contains("Overslaan"))")
            for id in ["com.apple.webapp", "com.apple.mobilesafari", "com.apple.springboard"] {
                let web = XCUIApplication(bundleIdentifier: id)
                if web.state == .runningForeground { say("GEOPEND in \(id) | \(words(web).joined(separator: " · "))") }
            }
            shot("vanaf-icoon")
        }
    }
}
