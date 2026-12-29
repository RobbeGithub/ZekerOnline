"""Going through a mission: the phone's back button, reading steps, a missing bank, the own bank in the texts, answers that are
remembered, someone who was halfway before the steps changed places, one step from the yearly check-up, and the end of the first twelve."""
import json, sys
from datetime import date
from playwright.sync_api import sync_playwright
JS = open('overflow_js.txt').read()
BASE = 'http://localhost:4173/'
WIDTHS = [int(x) for x in ([a for a in sys.argv[1:] if not a.startswith('--')] or ['390,320,260'])[0].split(',')]
SHOTS = '--shots' in sys.argv
CARD = {"bankId": "", "bankName": "", "bankPhone": "", "helperName": "", "helperPhone": ""}
FIRST = ['noodkaart', 'herstel', 'oplichting', 'schermslot', 'updates', 'wachtwoorden', 'email-wachtwoord', 'email-slot', 'bank-meldingen', 'bank-limieten', 'whatsapp', 'gsm-nummer']
problems, errors = [], []


def state(**kw):
    s = {"v": 1, "stepsRev": 2, "platform": "android", "done": {}, "progress": {}, "choices": {}, "notNeeded": {}, "card": CARD, "seenIntro": True, "homeIcon": "no"}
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
        next_(); is_step(3, 'bank chosen: no question')
        need('Belfius fraudelijn: zelf bellen', 'own bank in the contacts step'); need('(echt)', 'contacts', False); need('{bank}', 'contacts', False); scan('contacts'); shot('contacten')
        next_(); is_step(4, 'golden rule'); need('Oproep: Belfius fraudelijn: zelf bellen', 'own bank in the example'); need('KBC', 'example', False); shot('gouden-regel')
        pg.evaluate('window.scrollTo(0, 900)')
        for n in (3, 2, 1): back(f'to step {n}'); is_step(n, 'phone back')
        if saved()['progress'].get('noodkaart') != 0: problems.append(f'{w} progress after going back: {saved()["progress"]}')
        back('to the first page'); need('Ik begin', 'back on the first page')
        back('to the room'); need('De noodkit is voor', 'back in the room')
        # Back and forward, then "Vorige" on the screen
        pg.go_forward(); pg.wait_for_timeout(120); pg.go_forward(); pg.wait_for_timeout(120); next_(); is_step(2, 'forward again')
        pg.click('button.back'); pg.wait_for_timeout(150); is_step(1, 'Vorige'); next_(); is_step(2, 'and on')
        # To another screen and back: still at the same step
        next_(); next_(); next_(); is_step(5, 'last step'); pg.locator('main a.btn', has_text='Open uw noodkaart').click(); pg.wait_for_timeout(100); back('from the card'); is_step(5, 'back from the card')
        back('one more'); is_step(4, 'one more')
        # Reload in the middle, as a phone does with a page it forgot
        pg.reload(); pg.wait_for_selector('h1'); pg.wait_for_timeout(100); is_step(4, 'reload'); back('after a reload'); is_step(3, 'back after a reload')
        # Straight to a step from the home screen: "Vorige" still goes one step back
        fresh(state(progress={"noodkaart": 3})); pg.locator('main a.btn', has_text='Verder').first.click(); pg.wait_for_timeout(80); is_step(4, 'resume')
        pg.click('button.back'); pg.wait_for_timeout(120); is_step(3, 'Vorige after resuming')

        # No bank: asked once
        fresh(state(), '#/missie/noodkaart'); pg.click('text=Ik begin'); pg.wait_for_timeout(50); next_(); next_(); is_step(2, 'no bank')
        need('U koos nog geen bank. Toch verdergaan?', 'no bank'); scan('no bank'); shot('geen-bank')
        pg.click('text=Ik kies mijn bank'); pg.wait_for_timeout(60); need('U koos nog geen bank', 'closed', False)
        if pg.evaluate("document.activeElement.tagName") != 'SELECT': problems.append(f'{w} the list of banks has no focus')
        pg.select_option('main select', 'andere'); pg.wait_for_timeout(50); next_(); is_step(2, 'other bank without a number: asked already'.replace(': asked already', '')) if 'Er staat nog geen nummer' in main() else is_step(3, 'other bank')
        fresh(state(), '#/missie/noodkaart'); pg.click('text=Ik begin'); pg.wait_for_timeout(50); next_(); next_(); pg.click('text=Ga toch verder'); pg.wait_for_timeout(60)
        is_step(3, 'goes on without a bank'); need('Mijn bank: zelf bellen', 'without a bank')

        # The same question isn't asked twice
        fresh(state(choices={"email-wachtwoord": "gmail"}), '#/missie/email-slot'); pg.click('text=Ik begin'); pg.wait_for_timeout(60)
        is_step(1, 'answer remembered'); need('Uitleg voor: Gmail', 'answer remembered')
        pg.click('text=Andere keuze'); pg.wait_for_timeout(60); pg.locator('button.choice', has_text='Outlook').click(); pg.wait_for_timeout(60); need('Uitleg voor: Outlook', 'other answer')
        if saved()['choices'] != {"email-wachtwoord": "gmail", "email-slot": "outlook"}: problems.append(f'{w} choices: {saved()["choices"]}')
        back('to the question'); need('Welk e-mailadres gebruikt u het meest?', 'back to the question')

        # The codes come right after the second lock, and the new password is on paper before it changes
        fresh(state(choices={"email-slot": "gmail"}, progress={"email-slot": 1}), '#/missie/email-slot'); next_(); need('Bewaar uw reservecodes op papier', 'codes third')
        fresh(state(choices={"email-wachtwoord": "gmail"}, progress={"email-wachtwoord": 1}), '#/missie/email-wachtwoord'); need('Schrijf het nu in uw wachtwoordboekje', 'on paper first'); next_(); need('Kent u uw huidige wachtwoord niet meer?', 'a way out'); scan('change'); shot('wachtwoord-veranderen')

        # Halfway before the steps changed places (no stepsRev in the saved state)
        for mission, choice, old, title in (('email-slot', 'gmail', 3, 'Bewaar uw reservecodes op papier'), ('email-slot', 'gmail', 5, 'Bewaar uw reservecodes op papier'), ('email-slot', 'outlook', 7, 'Bewaar uw reservecodes op papier'),
                                            ('email-wachtwoord', 'gmail', 0, 'Kloppen uw herstelgegevens?'), ('email-wachtwoord', 'gmail', 2, 'Laat uw gsm het nieuwe wachtwoord onthouden'),
                                            ('schermslot', None, 0, 'Oefen eerst: naar Instellingen, en terug'), ('schermslot', None, 3, 'Laat uw gsm snel op slot gaan'), ('bank-meldingen', None, 6, 'Wat doet u bij een vreemde melding?'),
                                            ('wachtwoorden', 'gsm', 7, 'Nieuwe gsm? Zo krijgt u uw wachtwoorden terug'), ('wachtwoorden', 'app', 5, 'Zorg dat u altijd in uw app raakt'), ('whatsapp', None, 2, 'Zet onbekende bellers op stil')):
            fresh(state(stepsRev=None, progress={mission: old}, choices={mission: choice} if choice else {}), f'#/missie/{mission}')
            if h1() != title: problems.append(f'{w} old step {old} of {mission} opens "{h1()}"')
        fresh(state(stepsRev=None, progress={"schermslot": 2}), '#/missie/schermslot'); next_(); pg.reload(); pg.wait_for_selector('h1')
        if h1() != 'Laat uw gsm snel op slot gaan' or saved().get('stepsRev') != 2: problems.append(f'{w} moved twice: {h1()}')

        # The button in the own bank app, and nothing about other banks
        for bank, there, not_there in (('belfius', 'Bij Belfius vonden we zo’n knop niet', 'KBC'), ('kbc', 'staat ‘Check je gesprek’', 'ING Banking'), ('', 'Easy Banking App', '{bank}')):
            fresh(state(card={**CARD, "bankId": bank}, progress={"bank-controle": 1}), '#/missie/bank-controle'); need(there, f'call check {bank}'); need(not_there, f'call check {bank}', False); scan(f'call check {bank}')
            fresh(state(card={**CARD, "bankId": bank}), '#/afdrukken/bank-controle'); need(there, f'paper call check {bank}'); need('Check je gesprek' if bank == 'belfius' else not_there, f'paper call check {bank}', False)
        # On a helper's phone never the helper's own bank
        fresh(state(card={**CARD, "bankId": "belfius"}), '#/helpen/noodkaart/4/android'); need('Mijn bank: zelf bellen', 'helper'); need('Belfius', 'helper', False)

        # No bank app: settled, and the home screen goes on
        fresh(state(done={m: '2026-12-20' for m in FIRST[:8]}), '#/missie/bank-meldingen'); pg.click('text=Ik gebruik geen bankapp'); pg.wait_for_timeout(80)
        pg.goto(BASE + '#/'); pg.wait_for_timeout(80); need('Verlaag uw limieten', 'home goes on'); need('9 van de 12 belangrijkste klaar', 'home counts'); scan('home counts'); shot('home-telt')

        # One step from the yearly check-up, without the rest of the mission
        ans = {q: 'ja' for q in ('kaart', 'updates', 'toestellen', 'sleutels', 'bank', 'backup', 'codewoord')}; ans['nummer'] = 'nee'
        fresh(state(done={m: '2025-10-10' for m in FIRST}, choices={"email-wachtwoord": "gmail"}, checkup={"answers": ans, "last": date.today().isoformat(), "todo": ["email-wachtwoord"]}), '#/controle/klaar')
        pg.locator('main a.choice', has_text='herstelgegevens').click(); pg.wait_for_timeout(100)
        if h1() != 'Kloppen uw herstelgegevens?' or 'klaar' not in pg.locator('main button.btn.primary').first.inner_text(): problems.append(f'{w} check-up opens {h1()}')
        next_(); need('Alles is nagekeken', 'after the one step')

        # The last of the first twelve
        fresh(state(done={m: '2026-12-20' for m in FIRST[:11]}, progress={"gsm-nummer": 4}), '#/missie/gsm-nummer')
        if pg.locator('main button.btn.primary').first.inner_text().strip() != 'Klaar': problems.append(f'{w} last reading step should say Klaar')
        next_(); need('Goed gedaan', 'twelfth done'); need('Volgende stap', 'twelfth done', False); next_ = lambda: (pg.locator('main .btn.primary').first.click(), pg.wait_for_timeout(80))
        next_(); need('Het belangrijkste is klaar', 'milestone'); need('een slot op uw gsm', 'milestone'); need('zijn nog 30 opdrachten', 'milestone'); scan('milestone'); shot('mijlpaal')
        next_(); need('Hebt u zin in meer?', 'home after twelve'); need('12 van 42 klaar', 'home after twelve'); scan('home after twelve'); shot('home-na-twaalf')
        fresh(state(), '#/belangrijkste'); need('Uw volgende stap', 'milestone too early')
        # Three text sizes
        for size in ('large', 'larger'):
            fresh(state(textSize=size, done={m: '2026-12-20' for m in FIRST}), '#/belangrijkste'); scan(f'milestone {size}'); pg.goto(BASE + '#/'); pg.wait_for_timeout(60); scan(f'home {size}')
            fresh(state(textSize=size)); scan(f'home start {size}')
            fresh(state(textSize=size), '#/missie/noodkaart'); pg.click('text=Ik begin'); pg.wait_for_timeout(50); pg.locator('main button.btn.primary').first.click(); pg.wait_for_timeout(50); pg.locator('main button.btn.primary').first.click(); pg.wait_for_timeout(50); scan(f'no bank {size}')
            fresh(state(textSize=size, progress={"schermslot": 0}), '#/missie/schermslot'); scan(f'exercise {size}')
        ctx.close()
    b.close()
print('problems', len(problems))
for x in problems: print(' -', x)
print('errors', len(errors), errors[:3])
