"""Going through a mission: the phone's back button, reading steps, a missing bank, the own bank in the texts, answers that are
remembered, someone who was halfway before the steps changed places, one step from the yearly check-up, skipped steps, the provider, the
bottom bar, and the end of the most important missions."""
import json, sys
from datetime import date
from playwright.sync_api import sync_playwright
JS = open('overflow_js.txt').read()
BASE = 'http://localhost:4173/'
WIDTHS = [int(x) for x in ([a for a in sys.argv[1:] if not a.startswith('--')] or ['390,320,260'])[0].split(',')]
SHOTS = '--shots' in sys.argv
CARD = {"bankId": "", "bankName": "", "bankPhone": "", "helperName": "", "helperPhone": ""}
FIRST = ['noodkaart', 'oplichting', 'herstel', 'schermslot', 'bank-meldingen', 'bank-limieten', 'back-up', 'gsm-nummer', 'updates', 'whatsapp', 'wachtwoorden', 'email-wachtwoord', 'email-slot', 'computer']
problems, errors = [], []


def state(**kw):
    s = {"v": 1, "stepsRev": 4, "platform": "android", "done": {}, "progress": {}, "choices": {}, "notNeeded": {}, "card": CARD, "seenIntro": True, "homeIcon": "no"}
    s.update(kw)
    return json.dumps({k: v for k, v in s.items() if v is not None})


with sync_playwright() as p:
    b = p.chromium.launch()
    for w in WIDTHS:
        ctx = b.new_context(viewport={'width': w, 'height': 800}); pg = ctx.new_page()
        pg.on('console', lambda m: errors.append(m.text) if m.type == 'error' else None)
        pg.on('pageerror', lambda e: errors.append(str(e)))
        pg.goto(BASE); pg.wait_for_function('navigator.serviceWorker.controller !== null'); pg.wait_for_timeout(600)
        main = lambda: pg.inner_text('main')
        h1 = lambda: pg.inner_text('h1')
        saved = lambda: json.loads(pg.evaluate("localStorage.getItem('zekeronline:v1')"))
        next_ = lambda: (pg.locator('main button.btn.primary').first.click(), pg.wait_for_timeout(60))
        shot = lambda name: SHOTS and pg.screenshot(path=f'shots/{w}-{name}.png', full_page=True)

        def fresh(s, route='#/'):
            pg.goto(BASE + '#/tekst'); pg.evaluate("s=>localStorage.setItem('zekeronline:v1',s)", s); pg.reload(); pg.wait_for_selector('h1')
            pg.goto(BASE + route); pg.wait_for_selector('h1'); pg.wait_for_timeout(60)

        def scan(where):
            r = pg.evaluate(JS)
            if r: problems.append(f'{w} {where}: overflow {r}')

        def need(text, where, there=True):
            if (text in main()) != there: problems.append(f'{w} {where}: {"no" if there else "still"} "{text}"')

        def is_step(n, where):
            if f'Stap {n} van' not in main(): problems.append(f'{w} {where}: expected step {n}, got "{h1()}"')

        def back(where):
            pg.go_back(); pg.wait_for_timeout(120)
            top = pg.evaluate('window.scrollY')
            if top > 5: problems.append(f'{w} {where}: not at the top after going back ({top})')

        # The phone's back button: one step back each time, then the first page, then the room
        fresh(state(card={**CARD, "bankId": "belfius"}), '#/kamer/noodkit')
        pg.locator('a.mission-row').first.click(); pg.wait_for_timeout(60)
        pg.click('text=Ik begin'); pg.wait_for_timeout(60); is_step(1, 'start')
        if pg.locator('main button.btn.primary').first.inner_text().strip() != 'Verder': problems.append(f'{w} a reading step should say Verder')
        next_(); is_step(2, 'after Verder')
        if 'Gelukt, volgende' not in pg.locator('main button.btn.primary').first.inner_text(): problems.append(f'{w} a doing step should say Gelukt')
        next_(); is_step(3, 'bank chosen: no question'); need('Kies uw provider', 'provider'); pg.select_option('main select', 'proximus'); pg.wait_for_timeout(50); need('0800 22 800', 'provider chosen'); need('proximus.be', 'provider chosen'); scan('provider'); shot('provider')
        next_(); is_step(4, 'after the provider')
        need('Belfius fraudelijn: zelf bellen', 'own bank in the contacts step'); need('(echt)', 'contacts', False); need('{bank}', 'contacts', False); need('02 222 46 00', 'numbers in the contacts step'); scan('contacts'); shot('contacten')
        pg.click('text=Dat lukt niet'); pg.wait_for_timeout(50); need('Open de app Contacten', 'by hand'); scan('contacts by hand')
        pg.locator('.contact-list input').nth(0).uncheck()
        with pg.expect_download() as dl: pg.click('text=Zet deze nummers in mijn contacten')
        card = open(dl.value.path(), encoding='utf-8').read()
        if 'Fraudstop' in card or 'Belfius fraudelijn: zelf bellen' not in card: problems.append(f'{w} contacts file: {card[:200]}')
        next_(); is_step(5, 'golden rule'); need('Oproep: Belfius fraudelijn: zelf bellen', 'own bank in the example'); need('KBC', 'example', False); shot('gouden-regel')
        pg.evaluate('window.scrollTo(0, 900)')
        for n in (4, 3, 2, 1): back(f'to step {n}'); is_step(n, 'phone back')
        if saved()['progress'].get('noodkaart') != 0: problems.append(f'{w} progress after going back: {saved()["progress"]}')
        back('to the first page'); need('Ik begin', 'back on the first page')
        back('to the room'); need('De noodkit is voor', 'back in the room')
        # Back and forward, then "Vorige" on the screen
        pg.go_forward(); pg.wait_for_timeout(120); pg.go_forward(); pg.wait_for_timeout(120); next_(); is_step(2, 'forward again')
        pg.click('button.back'); pg.wait_for_timeout(150); is_step(1, 'Vorige'); next_(); is_step(2, 'and on')
        # To another screen and back: still at the same step
        next_(); next_(); next_(); next_(); is_step(6, 'last step'); pg.locator('main a.btn', has_text='Open uw noodkaart').click(); pg.wait_for_timeout(100); need('Terug naar de opdracht', 'card, from the task'); need('Proximus', 'card'); need('0800 22 800', 'card'); back('from the card'); is_step(6, 'back from the card')
        back('one more'); is_step(5, 'one more')
        # Reload in the middle, as a phone does with a page it forgot
        pg.reload(); pg.wait_for_selector('h1'); pg.wait_for_timeout(100); is_step(5, 'reload'); back('after a reload'); is_step(4, 'back after a reload')
        # Straight to a step from the home screen: "Vorige" still goes one step back
        fresh(state(progress={"noodkaart": 3})); pg.locator('main a.btn', has_text='Verder').first.click(); pg.wait_for_timeout(80); is_step(4, 'resume')
        pg.click('button.back'); pg.wait_for_timeout(120); is_step(3, 'Vorige after resuming')

        # The card, from the last step: a button back to the task at the bottom, and "Gegevens aanpassen" opens the step with the bank. Also
        # for who does the finished task again (Robbe, 30 December 2026)
        for what, kw in (('first time', {}), ('again', {'done': {"noodkaart": '2026-12-20'}})):
            here = dict(progress={"noodkaart": 5}, current='noodkaart', card={**CARD, "bankId": "belfius"}, **kw)
            fresh(state(**here), '#/missie/noodkaart'); is_step(6, f'card, {what}'); pg.locator('main a.btn', has_text='Open uw noodkaart').click(); pg.wait_for_timeout(100)
            if pg.locator('main a', has_text='Terug naar de opdracht').count() != 2: problems.append(f'{w} card, {what}: a link back at the top and at the bottom')
            scan(f'card, {what}'); shot('noodkaart-terug')
            pg.locator('main .actions a.btn', has_text='Terug naar de opdracht').click(); pg.wait_for_timeout(100); is_step(6, f'back to the task, {what}')
            fresh(state(**here), '#/noodkaart'); pg.locator('main a.btn', has_text='Gegevens aanpassen').click(); pg.wait_for_timeout(100); is_step(2, f'change the details, {what}'); need('Belfius', f'change the details, {what}')
        # Finished, and not in the middle of it: no way "back", and straight to the form
        fresh(state(done={"noodkaart": '2026-12-20'}, card={**CARD, "bankId": "belfius"}), '#/noodkaart'); need('Terug naar de opdracht', 'card of a finished task', False)
        pg.locator('main a.btn', has_text='Gegevens aanpassen').click(); pg.wait_for_timeout(100); is_step(2, 'change the details of a finished task')
        # Never been in the task: its first page
        fresh(state(), '#/noodkaart'); need('Terug naar de opdracht', 'card, no task yet', False); pg.locator('main a.btn', has_text='Eigen gegevens toevoegen').click(); pg.wait_for_timeout(100); need('Ik begin', 'card, no task yet')

        # No bank: asked once
        fresh(state(), '#/missie/noodkaart'); pg.click('text=Ik begin'); pg.wait_for_timeout(50); next_(); next_(); is_step(2, 'no bank')
        need('U koos nog geen bank. Toch verdergaan?', 'no bank'); scan('no bank'); shot('geen-bank')
        pg.click('text=Ik kies mijn bank'); pg.wait_for_timeout(60); need('U koos nog geen bank', 'closed', False)
        if pg.evaluate("document.activeElement.tagName") != 'SELECT': problems.append(f'{w} the list of banks has no focus')
        pg.select_option('main select', 'andere'); pg.wait_for_timeout(50); next_(); is_step(2, 'other bank without a number: asked already'.replace(': asked already', '')) if 'Er staat nog geen nummer' in main() else is_step(3, 'other bank')
        fresh(state(), '#/missie/noodkaart'); pg.click('text=Ik begin'); pg.wait_for_timeout(50); next_(); next_(); pg.click('text=Ga toch verder'); pg.wait_for_timeout(60)
        is_step(3, 'goes on without a bank'); next_(); pg.click('text=Dat lukt niet'); pg.wait_for_timeout(50); need('Mijn bank: zelf bellen', 'without a bank')
        # The step without a bank was skipped: the mission isn't finished until it's done
        next_(); next_(); next_(); need('Bijna klaar', 'bank skipped'); need('Uw bank, en iemand die u vertrouwt', 'bank skipped'); need('Goed gedaan', 'bank skipped', False)
        if 'noodkaart' in saved()['done']: problems.append(f'{w} done with a skipped step')
        scan('almost'); shot('bijna-klaar')
        pg.locator('main button.choice').first.click(); pg.wait_for_timeout(60); is_step(2, 'do it now'); back('to the list'); need('Bijna klaar', 'back to the list')
        pg.locator('main button.choice').first.click(); pg.wait_for_timeout(60); pg.select_option('main select', 'ing'); pg.wait_for_timeout(50); next_(); need('Goed gedaan', 'skipped step done')
        if 'noodkaart' not in saved()['done'] or saved()['skipped']: problems.append(f'{w} not finished: {saved()["skipped"]}')

        # Every step skipped with "Ik zit vast": still open, the others go first, and "niet nodig" is a way out
        fresh(state(done={m: '2026-12-20' for m in FIRST[:3]}), '#/missie/schermslot'); pg.click('text=Ik begin'); pg.wait_for_timeout(50)
        for _ in range(7): pg.click('text=Ik zit vast'); pg.wait_for_timeout(40); pg.locator('.stuck button', has_text='Stap overslaan').click(); pg.wait_for_timeout(60)
        need('Deze stappen sloeg u over', 'all skipped'); scan('all skipped')
        pg.goto(BASE + '#/'); pg.wait_for_timeout(80); need('Krijg een melding bij elke betaling', 'the others go first'); need('Zet een slot op uw gsm', 'the others go first', False)
        pg.goto(BASE + '#/kamer/ramen'); pg.wait_for_timeout(80); need('Nog 7 stappen te doen', 'in the room'); pg.locator('a.mission-row', has_text='Zet een slot').click(); pg.wait_for_timeout(80); need('Bijna klaar', 'opens on the list')
        pg.click('text=Deze stappen zijn niet nodig voor mij'); pg.wait_for_timeout(80); need('Goed gedaan', 'a way out')
        # A button for who may skip a step: not owed afterwards
        fresh(state(progress={"schermslot": 1}), '#/missie/schermslot'); need('Het gaat om de code waarmee u uw gsm opent', 'which code'); pg.click('text=Er staat al een goede code op mijn gsm: naar stap 4'); pg.wait_for_timeout(60); is_step(4, 'to step 4'); pg.locator('main button', has_text='Stap overslaan').click(); pg.wait_for_timeout(60); is_step(5, 'no fingerprint')
        if saved()['skipped']: problems.append(f'{w} owed: {saved()["skipped"]}')
        fresh(state(progress={"gsm-nummer": 0}), '#/missie/gsm-nummer'); need('uit en weer aan', 'no restart', False); need('Zet uw gsm dan niet uit', 'pincode not known'); scan('look at the switch'); shot('simkaart-schakelaar'); pg.click('text=Ik ken de pincode niet'); pg.wait_for_timeout(60); need('Geen probleem', 'help first'); need('Ziet uw scherm er anders uit?', 'help first', False); scan('help first'); shot('hulp-eerst'); pg.click('text=Sla 3 stappen over'); pg.wait_for_timeout(60); is_step(4, 'without the codes')
        if len(saved()['skipped'].get('gsm-nummer', {}).get('steps', [])) != 3: problems.append(f'{w} three steps owed: {saved()["skipped"]}')
        fresh(state(progress={"gsm-nummer": 0}), '#/missie/gsm-nummer'); pg.click('text=Ik heb er al een: naar stap 3'); pg.wait_for_timeout(60); is_step(3, 'a pincode already'); need('Een nieuwe simkaart heeft vaak een makkelijke pincode', 'easy pincode'); scan('easy pincode'); shot('pincode-android')
        pg.click('text=Mijn pincode is al goed'); pg.wait_for_timeout(60); is_step(4, 'a good pincode')
        if saved()['skipped']: problems.append(f'{w} a good pincode is owed: {saved()["skipped"]}')
        # Before a restart: do they know the codes? Without them no update, but the apps can go on
        for platform, words in (('android', 'typ: schermvergrendeling'), ('ios', 'Face ID en toegangscode')):
            fresh(state(platform=platform, progress={"updates": 0}), '#/missie/updates'); need('De pincode van uw simkaart. Uw gsm vraagt die alleen na het opstarten', f'codes {platform}'); need(words, f'codes {platform}', False); scan(f'codes {platform}'); shot(f'codes-{platform}')
            pg.click('text=Zo probeert u de code van uw gsm uit'); pg.wait_for_timeout(60); need(words, f'codes {platform}')
            pg.click('text=Ik ken een code niet: wat nu?'); pg.wait_for_timeout(60); need('hooguit drie keer', f'codes {platform}'); scan(f'codes more {platform}'); shot(f'codes-meer-{platform}'); need('Open ‘Bescherm uw gsm-nummer’', 'way to the switch')
        pg.click('text=Ik ken een van de codes niet'); pg.wait_for_timeout(60); pg.click('text=Sla 5 stappen over'); pg.wait_for_timeout(60)
        if h1() != 'Laat ook uw apps automatisch bijwerken' or len(saved()['skipped']['updates']['steps']) != 4: problems.append(f'{w} without the codes: {h1()} {saved()["skipped"]}')
        fresh(state(progress={"schermslot": 2}), '#/missie/schermslot'); need('na een herstart werkt alleen de code', 'old code'); scan('old code'); pg.click('text=Ik ken mijn oude code niet meer'); pg.wait_for_timeout(60); pg.locator('.stuck button', has_text='Stap overslaan').click(); pg.wait_for_timeout(60); is_step(4, 'old code forgotten')
        # The new code goes in the booklet only after the change
        fresh(state(progress={"schermslot": 1}), '#/missie/schermslot'); need('Leg ze nooit op een briefje', 'not before the change', False); next_(); need('Gelukt? Schrijf de nieuwe code nu', 'after the change')
        # The code word: later means later
        fresh(state(progress={"oplichting": 6}), '#/missie/oplichting'); pg.click('text=Dat doe ik later'); pg.wait_for_timeout(60); need('Bijna klaar', 'code word later'); need('Later. Ga naar de volgende opdracht', 'code word later')
        # Only skipped steps left everywhere: no second page like this one, but a way out
        two = {"schermslot": {"steps": ["Zet het slot aan"], "end": True}, "whatsapp": {"steps": ["Zet onbekende bellers op stil"], "end": False}}
        fresh(state(done={m: '2026-12-20' for m in FIRST if m not in two}, progress={"whatsapp": 4, "schermslot": 2}, skipped=two), '#/missie/whatsapp'); next_(); need('U hebt nu alle belangrijke opdrachten gezien', 'all seen'); need('Ga naar de volgende opdracht', 'all seen', False); scan('all seen'); shot('alles-gezien')
        # Only looked at a skipped step, and back to the list: the first screen doesn't offer it
        pg.locator('main button.choice').first.click(); pg.wait_for_timeout(80); pg.go_back(); pg.wait_for_timeout(150); need('Bijna klaar', 'back to the list')
        if saved()['current']: problems.append(f'{w} still busy with {saved()["current"]}')
        pg.locator('main a.btn', has_text='Later').click(); pg.wait_for_timeout(80); need('U was hiermee bezig', 'after Later', False)
        fresh(state(progress={"oplichting": 1}), '#/missie/oplichting'); need('een code uit een authenticator-app', 'rule 2'); need('uw reservecodes', 'rule 2'); scan('rule 2'); shot('regel-2')
        fresh(state(platform='ios', progress={"gsm-nummer": 2}), '#/missie/gsm-nummer'); need('Wijzig pincode', 'iphone'); scan('easy pincode iphone'); shot('pincode-iphone')

        # The bottom bar: on the first and the last page, not in the steps
        for route, s, there in (('#/missie/updates', state(), True), ('#/missie/updates', state(progress={"updates": 0}), False)):
            fresh(s, route)
            if (pg.locator('.bottom-nav').count() == 1) != there: problems.append(f'{w} bottom bar on {route}: {not there}')
        # The explanation of a word: the back button closes it and stays on the step
        pg.evaluate('window.scrollTo(0, 200)'); pg.locator('main button.term').first.click(); pg.wait_for_timeout(80)
        if not pg.evaluate("document.querySelector('dialog').open"): problems.append(f'{w} no explanation')
        pg.go_back(); pg.wait_for_timeout(120)
        if pg.evaluate("document.querySelector('dialog').open"): problems.append(f'{w} the back button does not close the explanation')
        is_step(1, 'after the explanation')
        for how in ('text=Begrepen', None):
            before = pg.evaluate('history.length'); pg.locator('main button.term').first.click(); pg.wait_for_timeout(80); pg.click(how) if how else pg.keyboard.press('Escape'); pg.wait_for_timeout(120)
            if pg.evaluate("document.querySelector('dialog').open"): problems.append(f'{w} {how} does not close the explanation')
            is_step(1, 'after closing')
        pg.locator('main button.term').first.click(); pg.wait_for_timeout(80); pg.click('text=Alle moeilijke woorden'); pg.wait_for_timeout(120); need('oeilijke woorden', 'all words'); pg.go_back(); pg.wait_for_timeout(120); is_step(1, 'back from the words')
        # "Er ging iets mis": back to the list, and the numbers of the providers
        pg.goto(BASE + '#/'); pg.goto(BASE + '#/hulp'); pg.wait_for_timeout(60); pg.locator('main a.choice', has_text='kwijt of gestolen').click(); pg.wait_for_timeout(80); need('Laat uw simkaart blokkeren', 'phone gone')
        pg.click('text=Toon de nummers van de providers'); pg.wait_for_timeout(60); need('015 66 66 66', 'all providers'); scan('all providers'); shot('providers')
        pg.go_back(); pg.wait_for_timeout(120); need('Wat is er gebeurd?', 'back to the list'); need('Ik zie een betaling die ik niet deed', 'the list')
        fresh(state(card={**CARD, "providerId": "telenet"}), '#/hulp/kwijt'); need('Bel Telenet: 015 66 66 66', 'own provider'); scan('own provider')

        # The same question isn't asked twice
        fresh(state(choices={"email-wachtwoord": "gmail"}), '#/missie/email-slot'); pg.click('text=Ik begin'); pg.wait_for_timeout(60)
        is_step(1, 'answer remembered'); need('U koos: Gmail', 'answer remembered')
        pg.click('text=Andere keuze'); pg.wait_for_timeout(60); pg.locator('button.choice', has_text='Outlook').click(); pg.wait_for_timeout(60); need('U koos: Outlook', 'other answer')
        if saved()['choices'] != {"email-wachtwoord": "gmail", "email-slot": "outlook"}: problems.append(f'{w} choices: {saved()["choices"]}')
        back('to the question'); need('Welk e-mailadres gebruikt u het meest?', 'back to the question')

        # The codes come right after the second lock, and the new password is on paper before it changes
        fresh(state(choices={"email-slot": "gmail"}, progress={"email-slot": 1}), '#/missie/email-slot'); next_(); need('Bewaar uw reservecodes op papier', 'codes third')
        fresh(state(choices={"email-wachtwoord": "gmail"}, progress={"email-wachtwoord": 1}), '#/missie/email-wachtwoord'); need('Schrijf het nu in uw wachtwoordboekje', 'on paper first'); next_(); need('Kent u uw huidige wachtwoord niet meer?', 'a way out'); scan('change'); shot('wachtwoord-veranderen')

        # Halfway before the steps changed places (no stepsRev in the saved state)
        for mission, choice, old, title in (('email-slot', 'gmail', 3, 'Bewaar uw reservecodes op papier'), ('email-slot', 'gmail', 5, 'Bewaar uw reservecodes op papier'), ('email-slot', 'outlook', 7, 'Bewaar uw reservecodes op papier'),
                                            ('email-wachtwoord', 'gmail', 0, 'Kloppen uw herstelgegevens?'), ('email-wachtwoord', 'gmail', 2, 'Laat uw gsm het nieuwe wachtwoord onthouden'),
                                            ('schermslot', None, 0, 'Oefen eerst: naar Instellingen, en terug'), ('schermslot', None, 3, 'Laat uw gsm snel op slot gaan'), ('bank-meldingen', None, 6, 'Wat doet u bij een vreemde melding?'),
                                            ('wachtwoorden', 'gsm', 7, 'Nieuwe gsm? Zo krijgt u uw wachtwoorden terug'), ('wachtwoorden', 'app', 5, 'Zorg dat u altijd in uw app raakt'), ('noodkaart', None, 2, 'Uw provider'), ('noodkaart', None, 3, 'De gouden regel: ophangen en zelf bellen'), ('whatsapp', None, 2, 'Zet onbekende bellers op stil')):
            fresh(state(stepsRev=None, progress={mission: old}, choices={mission: choice} if choice else {}), f'#/missie/{mission}')
            if h1() != title: problems.append(f'{w} old step {old} of {mission} opens "{h1()}"')
        fresh(state(stepsRev=None, progress={"schermslot": 2}), '#/missie/schermslot'); next_(); pg.reload(); pg.wait_for_selector('h1')
        if h1() != 'Laat uw gsm snel op slot gaan' or saved().get('stepsRev') != 5: problems.append(f'{w} moved twice: {h1()}')

        for mission, old, title in (('noodkaart', 4, 'Bewaar uw kaart op papier'), ('wachtwoorden', 1, 'Kies welke app uw wachtwoorden bewaart'), ('wachtwoorden', 3, 'Laat uw gsm één wachtwoord bewaren')):
            fresh(state(stepsRev=2, progress={mission: old}, choices={"wachtwoorden": "gsm"}), f'#/missie/{mission}')
            if h1() != title: problems.append(f'{w} 0.29.8 step {old} of {mission} opens "{h1()}"')

        for old, title in ((1, 'Zet de pincode van uw simkaart aan'), (2, 'Is de pincode van uw simkaart makkelijk te raden?'), (4, 'Is de pincode van uw simkaart makkelijk te raden?')):
            fresh(state(stepsRev=3, progress={"gsm-nummer": old}), '#/missie/gsm-nummer')
            if h1() != title: problems.append(f'{w} 0.29.9 step {old} of gsm-nummer opens "{h1()}"')
        fresh(state(stepsRev=3, progress={"updates": 2}), '#/missie/updates')
        if h1() != 'Kent u deze twee codes?': problems.append(f'{w} 0.29.9 updates opens "{h1()}"')

        # What they were doing is on top of the first screen, also after a restart and when it isn't the next one in the order
        busy = 'U was hiermee bezig'
        restart = lambda: (pg.goto('about:blank'), pg.goto(BASE), pg.wait_for_selector('h1'), pg.wait_for_timeout(80))
        cards = lambda: pg.locator('.next-step .next-title').all_inner_texts()
        fresh(state(done={m: '2026-12-20' for m in FIRST[:3]}), '#/missie/gsm-nummer'); restart(); need(busy, 'only looked at the first page', False)
        pg.goto(BASE + '#/missie/gsm-nummer'); pg.wait_for_timeout(60); pg.click('text=Ik begin'); pg.wait_for_timeout(60); restart()
        need(busy, 'after a restart'); need('Stap 1 van 6', 'after a restart'); scan('busy card'); shot('bezig')
        if cards() != ['Bescherm uw gsm-nummer', 'Zet een slot op uw gsm']: problems.append(f'{w} cards after a restart: {cards()}')
        if pg.locator('main .next-step .btn.primary').count() != 1: problems.append(f'{w} more than one main button')
        pg.locator('.next-step a', has_text='Verder').first.click(); pg.wait_for_timeout(80); is_step(1, 'Verder after a restart')
        pg.locator('main a.btn', has_text='Later').click(); pg.wait_for_timeout(80); restart(); need(busy, 'after Later', False)
        pg.goto(BASE + '#/missie/gsm-nummer'); pg.wait_for_timeout(80); is_step(1, 'Later keeps the step'); restart(); need(busy, 'opened from the room')
        # The same as the next one in the order: one card
        fresh(state(done={m: '2026-12-20' for m in FIRST[:3]}), '#/missie/schermslot'); pg.click('text=Ik begin'); pg.wait_for_timeout(60); restart()
        if cards() != ['Zet een slot op uw gsm']: problems.append(f'{w} one card: {cards()}')
        # A finished mission, done again: from the first screen straight to the step. Finished: gone
        fresh(state(done={m: '2026-12-20' for m in FIRST}), '#/missie/whatsapp'); pg.click('text=Ik begin'); pg.wait_for_timeout(60); next_(); restart(); need(busy, 'done again'); need('Hebt u zin in meer?', 'done again')
        pg.locator('.next-step a', has_text='Verder').first.click(); pg.wait_for_timeout(80); is_step(2, 'done again')
        for _ in range(12):
            if 'Stap ' not in main(): break
            next_()
        need('Goed gedaan', 'finished again'); restart(); need(busy, 'finished', False)
        # Looking back at a finished mission isn't doing it again
        pg.goto(BASE + '#/missie/whatsapp'); pg.wait_for_timeout(80); need('Waarom?', 'finished, from the start')
        # At the end with a skipped step: not busy any more, until they open that step
        fresh(state(progress={"schermslot": 6}, skipped={"schermslot": {"steps": ["Laat uw gsm snel op slot gaan"], "end": False}}), '#/missie/schermslot'); next_(); need('Bijna klaar', 'a step left'); restart(); need(busy, 'a step left', False)
        pg.goto(BASE + '#/missie/schermslot'); pg.wait_for_timeout(80); pg.locator('main button.choice').first.click(); pg.wait_for_timeout(60); restart(); need(busy, 'the skipped step'); pg.locator('.next-step a', has_text='Verder').first.click(); pg.wait_for_timeout(80)
        if h1() != 'Laat uw gsm snel op slot gaan': problems.append(f'{w} the skipped step opens "{h1()}"')
        # A mission that doesn't exist (any more)
        fresh(state(current='bestaatniet')); need(busy, 'unknown mission', False)

        # The button in the own bank app, and nothing about other banks
        for bank, there, not_there in (('belfius', 'Bij Belfius vonden we zo’n knop niet', 'KBC'), ('kbc', 'staat ‘Check je gesprek’', 'ING Banking'), ('', 'Easy Banking App', '{bank}')):
            fresh(state(card={**CARD, "bankId": bank}, progress={"bank-controle": 1}), '#/missie/bank-controle'); need(there, f'call check {bank}'); need(not_there, f'call check {bank}', False); scan(f'call check {bank}')
            fresh(state(card={**CARD, "bankId": bank}), '#/afdrukken/bank-controle'); need(there, f'paper call check {bank}'); need('Check je gesprek' if bank == 'belfius' else not_there, f'paper call check {bank}', False)
        # On a helper's phone never the helper's own bank
        fresh(state(card={**CARD, "bankId": "belfius"}), '#/helpen/noodkaart/5/android'); need('Mijn bank: zelf bellen', 'helper'); need('Belfius', 'helper', False)

        # No bank app: settled, and the home screen goes on
        fresh(state(done={m: '2026-12-20' for m in FIRST[:4]}), '#/missie/bank-meldingen'); pg.click('text=Ik gebruik geen bankapp'); pg.wait_for_timeout(80)
        pg.goto(BASE + '#/'); pg.wait_for_timeout(80); need('Verlaag uw limieten', 'home goes on'); need('5 van de 14 belangrijkste klaar', 'home counts'); scan('home counts'); shot('home-telt')

        # One step from the yearly check-up, without the rest of the mission
        ans = {q: 'ja' for q in ('kaart', 'updates', 'toestellen', 'sleutels', 'bank', 'backup', 'codewoord')}; ans['nummer'] = 'nee'
        fresh(state(done={m: '2025-10-10' for m in FIRST}, choices={"email-wachtwoord": "gmail"}, checkup={"answers": ans, "last": date.today().isoformat(), "todo": ["email-wachtwoord"]}), '#/controle/klaar')
        pg.locator('main a.choice', has_text='herstelgegevens').click(); pg.wait_for_timeout(100)
        if h1() != 'Kloppen uw herstelgegevens?' or 'klaar' not in pg.locator('main button.btn.primary').first.inner_text(): problems.append(f'{w} check-up opens {h1()}')
        next_(); need('Alles is nagekeken', 'after the one step')

        # The back-up of a computer: on its own, only for who has something on it. Three ways, each with its own steps
        fresh(state(progress={"back-up": 4}, current='back-up', stepsRev=4), '#/missie/back-up'); is_step(4, 'the old fifth step of the back-up')
        fresh(state(done={m: '2026-12-20' for m in FIRST})); need('Maak een back-up van uw computer', 'next after the most important ones')
        pg.goto(BASE + '#/missie/computer-back-up'); pg.wait_for_timeout(80); need('Dit is alleen nodig als er iets op uw computer staat dat u niet kwijt wilt', 'who needs it'); scan('computer back-up'); shot('computer-back-up')
        pg.click('text=Er staat niets belangrijks op een computer'); pg.wait_for_timeout(80)
        if 'computer-back-up' not in saved()['notNeeded']: problems.append(f'{w} nothing on the computer: {saved()["notNeeded"]}')
        for choice, n, words in (('windows', 5, ('Bestandsgeschiedenis', 'Is de knop ‘Inschakelen’ grijs?', 'Die map zit niet in de kopie', 'Persoonlijke bestanden terugzetten', 'Uitwerpen')), ('onedrive', 4, ('Back-up beheren', 'onedrive.com', '30 dagen')), ('mac', 4, ('Time Machine', 'Voeg back-upschijf toe', 'back-up van vandaag', '⏏'))):
            seen = ''
            for i in range(n):
                fresh(state(choices={"computer-back-up": choice}, progress={"computer-back-up": i}, current='computer-back-up'), '#/missie/computer-back-up'); is_step(i + 1, f'computer {choice}')
                for more in pg.locator('main button.more-toggle, main button[aria-expanded="false"]').all(): more.click()
                seen += pg.locator('main').inner_text(); scan(f'computer {choice} {i + 1}'); shot(f'cb-{choice}-{i + 1}')
            if f'van {n}' not in seen: problems.append(f'{w} computer {choice}: not {n} steps')
            for x in words:
                if x not in seen: problems.append(f'{w} computer {choice}: no "{x}"')
        for choice in ('windows', 'mac'):
            fresh(state(choices={"computer-back-up": choice}, progress={"computer-back-up": 0}, current='computer-back-up'), '#/missie/computer-back-up'); pg.click('text=Ik heb nog geen schijf'); pg.wait_for_timeout(80); need('Bijna klaar', f'no disk yet, {choice}')

        # The last of the most important ones
        fresh(state(done={m: '2026-12-20' for m in FIRST[:13]}, choices={"computer": "windows"}, progress={"computer": 5}), '#/missie/computer')
        if pg.locator('main button.btn.primary').first.inner_text().strip() != 'Klaar': problems.append(f'{w} last reading step should say Klaar')
        next_(); need('Goed gedaan', 'twelfth done'); need('Volgende opdracht', 'twelfth done', False); next_ = lambda: (pg.locator('main .btn.primary').first.click(), pg.wait_for_timeout(80))
        next_(); need('Het belangrijkste is klaar', 'milestone'); need('een back-up van uw foto’s en contacten', 'milestone'); need('zijn nog 29 opdrachten', 'milestone'); need('Volgende opdracht: Maak een back-up van uw computer', 'right after them'); scan('milestone'); shot('mijlpaal')
        next_(); need('Hebt u zin in meer?', 'home after twelve'); need('14 van 43 klaar', 'home after twelve'); scan('home after twelve'); shot('home-na-twaalf')
        # Which ones are the most important? The count on the first screen opens the list
        fresh(state(done={"noodkaart": '2026-12-20', "herstel": '2026-12-21'}, progress={"oplichting": 3}, notNeeded={"whatsapp": '2026-12-22'})); pg.click('text=3 van de 14 belangrijkste klaar'); pg.wait_for_timeout(80)
        need('De 14 belangrijkste opdrachten', 'list'); need('U hebt er al 3 klaar', 'list'); scan('list'); shot('belangrijkste')
        rows = [r.split('\n')[0] for r in pg.locator('main a.mission-row').all_inner_texts()]
        if len(rows) != 14 or not rows[4].startswith('5. Krijg een melding'): problems.append(f'{w} list: {rows}')
        for text in ('Klaar op', 'Bezig', 'Nog niet · ongeveer', 'Niet nodig voor u'): need(text, 'list')
        pg.locator('main a.mission-row', has_text='Leer de regels').click(); pg.wait_for_timeout(80); is_step(4, 'from the list'); pg.go_back(); pg.wait_for_timeout(120); need('De 14 belangrijkste opdrachten', 'back to the list')
        fresh(state(), '#/belangrijkste'); need('Doe ze liefst in deze volgorde', 'list, nothing done'); need('U hebt er al', 'list, nothing done', False)
        # Three text sizes
        for size in ('large', 'larger'):
            fresh(state(textSize=size, done={m: '2026-12-20' for m in FIRST}), '#/belangrijkste'); scan(f'milestone {size}'); pg.goto(BASE + '#/'); pg.wait_for_timeout(60); scan(f'home {size}')
            fresh(state(textSize=size)); scan(f'home start {size}'); pg.goto(BASE + '#/belangrijkste'); pg.wait_for_timeout(60); scan(f'list {size}')
            fresh(state(textSize=size, current='gsm-nummer', progress={"gsm-nummer": 2})); need('U was hiermee bezig', size); scan(f'busy card {size}'); pg.goto(BASE + '#/missie/gsm-nummer'); pg.wait_for_timeout(60); scan(f'easy pincode {size}')
            fresh(state(textSize=size), '#/missie/noodkaart'); pg.click('text=Ik begin'); pg.wait_for_timeout(50); pg.locator('main button.btn.primary').first.click(); pg.wait_for_timeout(50); pg.locator('main button.btn.primary').first.click(); pg.wait_for_timeout(50); scan(f'no bank {size}')
            fresh(state(textSize=size, progress={"schermslot": 0}), '#/missie/schermslot'); scan(f'exercise {size}')
        ctx.close()
    b.close()
print('problems', len(problems))
for x in problems: print(' -', x)
print('errors', len(errors), errors[:3])
