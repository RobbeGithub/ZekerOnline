# Testing De Huisbewaarder

Menu words and facts that still have to be confirmed are kept in one list: `claude/to-confirm.md` in the Project "safeHOME". Is something in the lists below about a word or a fact? Then that document is right, not this one.

Four kinds of testing, in this order. The first two matter most: a wrong guide can confuse or lock out the very people this app is for.

## 1. Get the app on a phone

**Online (best).** Every push to `main` builds the app and puts it online at https://dehuisbewaarder.be/. Open that address on the phone, then add it to the home screen:

- iPhone (Safari): share button › **Zet op beginscherm**.
- Android (Chrome): menu ⋮ › **App installeren** or **Toevoegen aan startscherm**.

**On your own network, while editing.** Run `npm run dev -- --host` and open the "Network" address on a phone on the same wifi. Installing and offline use only work over HTTPS, so test those online.

## 2. Check every guide on real phones

Set each phone's language to **Nederlands (België)** first: menu names depend on it.

For every mission, on every phone:

1. Follow each step literally, as someone who has never seen the settings would.
2. Do the words in the app match the words on the screen? Is the path complete? Is anything missing in between?
3. Write down: phone model, system version, the mission and step, what was different. Take a screenshot.
4. Fix the text in `src/content/missions/<room>.ts`, or open an issue with the **Uitleg klopt niet met mijn scherm** form so others (family, testers) can report the same way.

A mission is "checked" when it works on at least: one iPhone on a recent iOS, one Samsung (usually the most common Android brand), and one other Android phone. Then set `checkedOn: 'YYYY-MM-DD'` on that mission and note the devices in a comment above it. The app stops showing "proefversie" for that mission.

Some missions start with a question (which email provider, which computer, which browser, which app). Test every answer: tap **Andere keuze** on a step to switch.

Where to find phones: your own, family and friends, a phone shop, or a digibank. The Android emulator in Android Studio shows stock Android (Pixel), which helps, but does not replace a Samsung.

## 3. Check the facts

Every number in `src/content/numbers.ts` and `src/content/emergency.ts` against its official source:

| Fact | Source |
| --- | --- |
| Fraudstop and Card Stop, 078 170 170 | Febelfin, and your bank's website |
| From abroad: +32 78 170 170 (Fraudstop, Card Stop) and +32 2 518 21 23 (DOC STOP) | cardstop.be, vlaanderen.be (24 December 2026) |
| 112 and 101 | Belgian government (112.be) |
| fraud.safeonweb.be: which details it asks, and that your own name isn't needed | The form itself (24 December 2026) |
| Tele-Onthaal, 106, anonymous, day and night | tele-onthaal.be; named on fraud.safeonweb.be (24 December 2026) |
| 1700 for a digibank | Vlaamse overheid (vlaanderen.be/digibanken) |
| verdacht@safeonweb.be | Safeonweb (safeonweb.be) |
| DOC STOP, 00800 2123 2123 (fallback +32 2 518 21 23) | vlaanderen.be, belgium.be |
| 1712 helpline | Vlaamse overheid (1712.be) |
| itsme block page my.itsme.be/nl/block (sends you on to my.itsme-id.com/account/block); asks the phone number and all first names | itsme (support.itsme-id.com, "Block my itsme"; 24 December 2026) |
| Windows 10 extended updates until 12 October 2027; in the EEA free with a Microsoft account, sign-in at least every 60 days | microsoft.com/windows/extended-security-updates |
| Name check on transfers since October 2025 | Febelfin, your bank |
| Bel-me-niet-meer list, Robinson list | vlaanderen.be (ongewenste telefoonoproepen, ongewenst reclamedrukwerk) |
| FSMA warnings and search | fsma.be |
| Child Focus 116 000, free, day and night | childfocus.be (checked through better-internet-for-kids.europa.eu, 24 December 2026) |
| The facts in the 13 topics of the practice corner | The sources at the top of `src/content/topics.ts` |
| KBO Public Search and ConsumerConnect | economie.fgov.be |
| Payconiq app renamed Bancontact Pay (March 2026); Wero in most banking apps | bancontact.com, your bank |
| Fraud lines of the seven banks added in 0.22 (Bank de Kremer, Bank Van Breda, CPH, Deutsche Bank, Europabank, MeDirect, Nagelmackers) | Febelfin's list of June 2026 (24 December 2026). **Not yet compared with the banks' own websites** |
| Apps of CPH and Europabank: name and maker (not in the app yet). Bank de Kremer: the address of its app (name and maker are on the maker's page in the Play Store) | The bank's own website |
| Web addresses of Bank de Kremer, CPH and Europabank (not in the scam check yet, see `NO_ADDRESS` in `scripts/scam-check.ts`) | The bank's own website |
| Direct debits: 8 weeks to get the money back, 13 months without permission | wikifin.be (24 December 2026) |
| Loans in your name: free, with itsme or an eID card reader, at the National Bank. **The Dutch page behind the button was found through the English one, not opened** | nbb.be, vlaanderen.be (24 December 2026) |
| A company must tell people about a leak that is a high risk for them | commission.europa.eu (24 December 2026) |
| Passkeys: "toegangssleutel" (Google), "wachtwoordsleutel" (Microsoft), and the warning about devices of others | support.google.com, microsoft.com (24 December 2026) |
| Every number in `src/content/providers.ts` (simkaart blokkeren) | The provider's own contact page, or its page about a lost phone. All 13 read on 29 December 2026 |
| Every bank fraud line in `src/content/banks.ts` | The bank's own website, and the police list "telefoonnummers fraudelijn" (politie.be, Febelfin). All 13 match Febelfin's newer list, file of June 2026 (checked 24 December 2026) |
| Every address in `src/content/senders.ts` (the comment at the top says which were checked, when and where). **Not yet checked at the source:** vinted.be, ing.com, live.com, office.com, google.com, google.be and youtube.com | The organisation's own website, or a warning by Safeonweb. Never add an address you didn't find there: a wrong one makes a scam site look real |
| The "never" lines in `src/content/senders.ts` (what bpost, itsme, PostNL… never do) | The source in the comment above each line |
| Solidaris and other health insurers: add their real address | Their own website |
| Every app link in `src/content/banks.ts` (opens the right official app, with the same name and maker?) | The page in the App Store and the Play Store. All compared on 29 December 2026 |
| Microsoft Authenticator links (`email-slot`) | App Store and Play Store, maker Microsoft Corporation |
| `LATEST_IOS` and `OLD_ANDROID` in `src/components/SystemCheck.tsx` | Apple (new iOS each September), Android security bulletins |
| iPhone 'Bescherming voor gestolen apparaat' on by default since iOS 26.4 | Apple support (nl-be) |
| Android 'Diefstalbeveiliging' (Instellingen › Google › Alle services) and 'Vind-plek' (formerly 'Vind mijn apparaat') | Google support |
| iOS 26 'Screen onbekende afzenders' (Berichten › Filters › Beheer filteren) and 'Screen onbekende bellers' | support.apple.com/nl-be/125068 |
| Safeonweb browser extension (Chrome Web Store id amialdekbcegcahjcfecabnfcpomibdc) | safeonweb.be, Chrome Web Store |
| FSMA warnings page fsma.be/nl/waarschuwingen-administratieve-sancties | fsma.be |
| 'Mijn dossier' (Rijksregister) shows who consulted your data | ibz.rrn.fgov.be |
| Google right-to-be-forgotten form; 'Resultaten over jou' is not available in Belgium | Google support |
| Ombudsfin for bank disputes | ombudsfin.be |
| Claude: Instellingen › Privacy › 'Help improve our AI models' (5 years retention if on, 30 days if off); memory under Settings › Your Claude | privacy.claude.com/en/articles/12109829, support.claude.com/en/articles/11817273 |
| Mistral (Le Chat, renamed Vibe in 2026): 'Data & Account Controls' › 'Enable data sharing'; training on by default for Free and Pro | help.mistral.ai |
| MyGov.be: digital key for some government sites since 14 Oct 2025; Android 10+ / iOS 16+; activate with eID + card reader or itsme; manage activated apps on mygov.be; maker in the store (check: federal government, FOD BOSA) | vlaanderen.be (Aanmelden via MyGov.be), mygov.be, socialsecurity.be |
| itsme: QR-code sign-in replacing phone-number entry since March 2026; extra warning during a call | Test Aankoop (April 2026), itsme |
| Menu paths in apps (Facebook, Instagram, TikTok, LinkedIn, ChatGPT, Gemini, Copilot, PayPal, My eBox, itsme) | Check on a real phone; these change often |

Add the date you checked as a comment in `numbers.ts`. Recheck every few months.

## 4. Watch real people use it

Two or three people outside IT, ideally over 60. About 20 minutes each.

1. Give one task: "Open de app en doe de eerste stap." Then stay quiet.
2. Watch where they hesitate, misread or tap the wrong thing. Do not help unless they are stuck for more than a minute; note when you had to.
3. Afterwards ask: what was unclear, and which words did they not know?

The interview guide in the project has more questions and a note sheet you can reuse.

## 5. Quick technical checks

- Largest text size on the phone: nothing overlaps or gets cut off.
- VoiceOver (iPhone) or TalkBack (Android) on the home screen and one mission: every button has a sensible name.
- Offline: open the installed app once, switch to airplane mode, open it again.
- **Over De Huisbewaarder › Alles wissen** really clears progress and the emergency card.
- Chrome DevTools › Lighthouse: accessibility score, and no errors in the console.

## A back-up of the computer, and the two codes (version 0.29.12)

- [ ] "Houd uw gsm up-to-date", step 1: is it clear now which two codes, and what to do when you don't know one?
- [ ] The list of the most important tasks: "Bescherm uw gsm-nummer" is number 8, right before the updates.
- [ ] "Maak een back-up van uw computer": is it clear at the start whether you need it?
- [x] The window "Bestandsgeschiedenis" on a real Windows 11 in English: "Select drive" and "Restore personal files" at the left, "Turn on" at the right, grey without a disk (30 December 2026).
- [ ] On a real Windows computer with an external disk: does searching for "bestandsgeschiedenis" open the right window? Is "Station selecteren" at the left? Does "Persoonlijke bestanden terugzetten" show your folders?
- [ ] OneDrive on a private computer: the cloud at the bottom right, the gear, "Synchroniseren en back-up…", "Back-up beheren". Look only.
- [ ] A Mac: Systeeminstellingen, Algemeen, Time Machine.

## Back from the noodkaart (version 0.29.12)

- [ ] "Maak uw noodkaart", last step: open your noodkaart and scroll down. Does "Terug naar de opdracht" bring you back to that step?
- [ ] On the noodkaart, "Gegevens aanpassen": do you get the step where you choose your bank?
- [ ] "Zet een slot op uw gsm", steps 2 and 3: is it clear which code, and when you may skip?
- [ ] "Maak een back-up van uw gsm", the step about your photos: do you open the right "Foto's"? And is the step after WhatsApp clear, about the day after?
- [ ] "Zet een slot op uw gsm", step 1: do the exercise once. Is it clear which of the three buttons you need, both times?
- [ ] "Leer de regels tegen oplichting", regel 5: are the trick with the new number and the line about the police clear now?

## Another order (version 0.29.11)

- [ ] Tap "x van de 13 belangrijkste klaar": is the order right for you? Are your finished tasks still marked "Klaar"?
- [ ] "Leer de regels tegen oplichting": Regel 2 (the bank card) and the last example (the advertisement). Clear?
- [ ] "Maak uw computer veilig" on a real computer: nobody has gone through this one from start to end yet.

## Findings on 0.29.9 (version 0.29.10)

- [ ] Open "Bescherm uw gsm-nummer" from the room "Voordeur", tap "Ik begin", and close the app. Open it again: is "U was hiermee bezig" on top? Does "Verder" open the same step?
- [ ] Tap "Later" in that step, and go to the first screen. Is the card gone?
- [x] Step 3 of that task: search "sim" in Instellingen. The line is called "Pincode voor simkaart wijzigen" on Robbe's OnePlus. (On a Samsung: not checked.)
- [ ] Does step 3 make clear that it's about the simkaart, and not about the code of your screen?
- [ ] Is "Maak een back-up van uw gsm" task 7 (since 0.29.11), before the updates? Does the first screen count to 13?
- [ ] Tap that count: do you see the thirteen, with the right ones marked "Klaar"? Does a tap open the task?
- [ ] "Bescherm uw gsm-nummer", step 1, "Ik ken de pincode niet": do you see the box with help first?
- [ ] "Leer de regels tegen oplichting", last step, "Dat doe ik later": does the task stay open?
- [ ] Step 1 of that task: search "sim" in Instellingen. Do you find the switch "Simkaart vergrendelen", without restarting?
- [x] "Houd uw gsm up-to-date", step 1: does your phone ask for its code when you tap "Schermvergrendeling"? (Robbe's OnePlus: yes, at the second tap. The first one opens "Apparaatontgrendeling".)

## The second Rita (version 0.29.9)

- [x] "Maak uw noodkaart", step 3: choose your provider. Is the number the one you know? Is it on the noodkaart?
- [x] Step 4: untick one number, and tap "Zet deze nummers in mijn contacten". Are only the others added?
- [x] Any task: "Ik zit vast", "Stap overslaan", and go on to the end. Does it say "Bijna klaar"? Does the first screen offer another task?
- [ ] Open that task again, do the step. Now "Goed gedaan"?
- [x] Tap an underlined word, then your phone's back button. Does only the explanation close?
- [ ] "Er ging iets mis": choose something, then the back button. Are you back in the list?
- [ ] "Er ging iets mis", "Mijn gsm … is kwijt": tap "Toon de nummers van de providers".
- [ ] "Bescherm uw gsm-nummer", step 1: does your phone restart the way it says there? (Robbe, 29 December 2026: after the restart, the first screen offers another task when this one isn't the next in the order.)
- [x] Print the noodkaart: does it still fit on one page?

## Rita's findings (version 0.29.8)

On your own phone:

- [ ] In any task: go three steps on, then use the phone's back button (or the back gesture). Do you see the previous step each time, and after step 1 the first page?
- [ ] "Zet een slot op uw gsm", step 1: does the explanation bring you to Instellingen and back? Also from the icon on the home screen.
- [ ] "Zet een slot op uw gsm", step 1, on a phone with three buttons at the bottom, and on one without.
- [ ] "Geef uw e-mail een uniek wachtwoord", step 1: do "Hersteltelefoonnummer" and "Herstelmailadres" open, and does Google ask for your password first?
- [ ] The same task, step 3: what does Google show when you tap "Wachtwoord vergeten?" there? Look only, and go back. Which words are on the screen?
- [ ] "Zet een tweede slot op uw e-mail", step 3: is "Back-upcodes" on the page "Verificatie in 2 stappen"?
- [ ] "Maak uw noodkaart", step 3: change the old contact "… fraudelijn (echt)" in your phone, or delete it. The new name is "… fraudelijn: zelf bellen" (0.29.8 said "… fraude: zelf bellen").
- [ ] After the twelfth task: does "Het belangrijkste is klaar" appear, and does the home screen then count to 42?

On an iPhone: "Laat uw gsm uw wachtwoorden onthouden", step 3: what is the line about filling in passwords called, under "Face ID en toegangscode"? And is it on already?

## The app that fills in your passwords (version 0.29.8)

- [ ] "Laat uw gsm uw wachtwoorden onthouden", step 2, on another phone than a OnePlus: does "invul" give one line, and is it clear what to tap after that?
- [ ] The same task, step 4, on a phone where step 2 is done: does the phone ask to save the password after signing in?
- [ ] In Chrome on Android with Google chosen in step 2: does a website where you make an account show "Sterk wachtwoord voorstellen"?
- [ ] The same task, step 7: is it clear why the code goes in the booklet now, and the password later?
- [ ] The same task with "Een aparte wachtwoordapp", step 4: do you find the lock of the app and the time? After that time, does the app ask for your finger before it fills in a password?

## The app of your bank, and the feedback form (version 0.29.7)

- [ ] "Krijg een melding bij elke betaling", step 1, with your own bank: does the button open the app that you have, and are the name and the maker the same as in the shop?
- [ ] A step with the phone in airplane mode: send a report. Does it say that there was no connection? Turn airplane mode off and tap "Probeer opnieuw": does the report arrive?

## Windows and Edge (version 0.29.6)

On a Windows computer at home, not managed by an organisation:

- [ ] "Maak uw computer veilig", step 4: which choices are there under "Wanneer moet een wachtwoord worden vereist als u bij de computer terugkomt?", and is "Apparaatversleuteling" there?
- [ ] "Ruim uw internetbrowser op" with Edge, step 2: is "Meldingen" easy to find under "Sitemachtigingen"?

## The short steps, written out (version 0.29.5)

For every step: do the words match the screen, and is it still pleasant to read, or too long?

- [ ] "Maak een vaste plek voor uw reservesleutels", step 2: is it clear which codes go in the booklet and which don't?
- [ ] "Verlaag uw limieten", step 3: what do these settings of the card look like in your bank app?
- [x] "Beveilig uw WhatsApp", step 4: no button to save after "Mijn contacten", it's saved right away (Robbe's OnePlus, 28 December 2026).
- [ ] "Ruim apps op die u niet kent", steps 1 and 3 (look, and remove only what you don't need).
- [ ] "Ruim uw internetbrowser op", steps 1 to 3, on a computer and on a phone. In Chrome on Android: what do you see after tapping a website under "Toegestaan"?
- [ ] "Kijk wie er in uw e-mail kan", step 3 with Gmail: "Details bekijken", and then which button?
- [ ] "Uw foto's: wie ziet wat?", step 4: "Fotolocaties delen" at a shared album.
- [ ] "AI-apps", step 2, with the AI app you use.
- [ ] "Maak een back-up van uw gsm", step 5, on a Windows computer.

## One explanation for every Android phone (version 0.29.4)

On as many different Android phones as possible: does the word in the search field of Instellingen lead to the right line, and is that line easy to recognise?

- [ ] "Houd uw gsm up-to-date", step 1 and 2: "update", then the switch with the word "automatisch".
- [ ] The same mission, step 4: the date under "Android-beveiligingsupdate".
- [ ] "Zet een slot op uw gsm", step 2: "schermvergrendeling" (works on a OnePlus). Step 3: "vingerafdruk".
- [ ] The same mission, step 4: wait until the screen goes dark, count to ten, press the side button. Does the phone ask for the code?
- [ ] "Bescherm uw telefoonnummer", step 2: "simkaart". Look only, unless you know the pincode.
- [ ] "Uw oude gsm of computer wegdoen", wiping: "wissen" (works on a OnePlus), or else "resetten". Look only, never tap the last button.
- [ ] "Ruim apps op die u niet kent", step 4: "onbekende apps" or "installatiebronnen", and "automatisch blokkeren".
- [ ] The spam protection in the app for sms.
- [ ] "Maak uw noodkaart", step 2: do the bank list and the fields stand out as something you can tap?
- [ ] On a computer, "Ruim uw internetbrowser op" with Chrome: "Geoptimaliseerde beveiliging" under Beveiliging.

## No number from the bank card (version 0.29.3)

- [ ] "Maak uw noodkaart", step 2: choose "Een andere bank". Is it clear what to fill in, and where to find the number?
- [ ] The emergency card with another bank and no number: it says "Nummer nog niet ingevuld".
- [ ] Does any text still send you to your bank card for a phone number? There should be none.
- [ ] "Leer de regels tegen oplichting", rule 2: is it clear when you may type in a code, and when not?
- [ ] The same task, rule 5: "Bel daarna het echte nummer. Dat vindt u zo:". Does it read well?
- [ ] "Maak een vaste plek voor uw reservesleutels", "Waarom?": one place, one envelope, with the booklet inside.

## Outlook without sms, and Samsung (version 0.29.2)

With an Outlook or Hotmail account, "Zet een tweede slot op uw e-mail":

- [ ] Step 1: are "Beheren hoe ik me aanmeld", "Aanvullende beveiliging" and "Verificatie in twee stappen" on Microsoft's page, with these names?
- [ ] Step 4: what does Microsoft ask, and does it still offer a phone number? Does it show a QR code when everything happens on one phone?
- [ ] Step 7: is there a part "Herstelcode" with "Een nieuwe code genereren"?
- [ ] Step 8: what is the button called to add a second email address?

On a Samsung:

- [ ] "Zet een slot op uw gsm", step 2: "Vergrendelscherm en AOD" › "Schermvergrendeling en biometrie" › "Pincode"?
- [ ] "Ruim apps op die u niet kent", step 4: is "Automatisch blokkeren" there, and was it on already? Does the search for "onbekende apps" still find something when it's on?

## Keeping progress (version 0.29.1)

- [ ] The first screen of the introduction ("Menu" › "Hoe werkt De Huisbewaarder?" › "Bekijk de kennismaking opnieuw"): is the new text right?
- [ ] "Menu" › "Uw gegevens": is it clear that deleting cookies also deletes the progress and the emergency card?
- [ ] iPhone, in Safari, after one finished task: "Menu" › "Zet op uw beginscherm". Is it clear what to do?
- [ ] Samsung: "Bescherm uw gsm-nummer", step 2. Is it "Vergrendeling simkaart instellen", and what is the switch behind it called?
- [ ] iPhone with iOS 27: is "Automatisch slot" under "Weergave"?

## Is the bank really calling? (version 0.29)

- [ ] "Is dit oplichting?" › "Een telefoontje" › your own bank: if it's BNP Paribas Fortis, ING or KBC, is the button in your bank app where the app says, with the same name?
- [ ] KBC or ING: open the button without a call. What does it say? Is it clear?
- [ ] "Krijg een melding bij elke betaling", step 6: are the sentences clear for someone with another bank?
- [ ] "Menu" › "Er kan iets fout zijn": do you agree with the text?
- [ ] In the browser, not with the icon: "Menu" › "Hoe werkt De Huisbewaarder?" › "Openen als een app".
- [ ] A private tab in the browser: go through the introduction. Is "Zet De Huisbewaarder op uw startscherm" at the top of the home screen right after it?

## Ordinary web addresses (version 0.28.2)

- [ ] "Is dit oplichting?" › paste the web addresses of a few shops, clubs and local services that you know. None of them should give "Dit lijkt sterk op oplichting".
- [ ] Paste a real scam message, if you have one. Is it still recognised?

## Free mailboxes and leaked data (version 0.28.1)

- [x] "Is dit oplichting?" › paste a message: type "Microsoft: uw account is geblokkeerd. microsoft.hulp@live.com". Does it say that this isn't a known address of Microsoft?
- [x] The same with "Uw factuur van Telenet staat klaar. klantendienst@telenet.be". Is it clear that ordinary people have such an address too?
- [x] "Er ging iets mis" or a mission that links to fraud.safeonweb.be: does "Open het formulier" open in Dutch? (Claude can't open that site.)
- [ ] "Is uw e-mailadres gelekt?", last step, and "Vraag uw gegevens op, of laat ze wissen", last step: are the new sentences clear?

## Password apps and the Mac (version 0.28)

- [ ] The list of tasks: does "Laat uw gsm uw wachtwoorden onthouden" come right before "Geef uw e-mail een uniek wachtwoord"?
- [ ] "Laat uw gsm uw wachtwoorden onthouden": is the question clear, "Wat gebruikt u nu voor uw wachtwoorden?" And the button "Ik blijf mijn boekje gebruiken"?
- [ ] Choose "Een aparte wachtwoordapp" and follow the seven steps with a real app (Bitwarden, Keeper, 1Password…). Do you find the main password, the second lock and "Automatisch invullen"?
- [ ] iPhone with such an app: Instellingen › Algemeen › 'Vul automatisch in' en wachtwoorden. Is there a list of apps under the switch?
- [ ] "Geef uw e-mail een uniek wachtwoord", step 3, on Android: does the app Wachtwoorden offer to replace the old password? Is the website of the email easy to find in the list?
- [ ] A Mac: Systeeminstellingen › Privacy en beveiliging › FileVault. Does it ask how to unlock the disk, or does it show a herstelsleutel by itself?

## The six checked missions (version 0.27)

The checklists for a borrowed iPhone and a borrowed Samsung are in the doc "Phone checks: iPhone and Samsung" (claude.ai, link in the project log). Since 0.27.1 the iPhone list is much shorter: `tests/iphone/` checks the words.

- [ ] Wifi: does the menu in the app of your own provider match? Is there a guest network, and what is it called?
- [ ] Facebook, in Dutch: Instellingen › Accountcentrum › Wachtwoord en beveiliging › "Aanmeldingswaarschuwingen" and "Waar je bent aangemeld". Does everyone still have "Accountcentrum"?
- [ ] Facebook: where are the "Herstelcodes" now? (The app says Tweestapsverificatie › Aanvullende methoden › Herstelcodes › Codes ophalen; not confirmed)
- [ ] Facebook: Instellingen › Privacycentrum › the words "bezwaar te maken"
- [ ] Facebook: your profile › the three dots › "Weergeven als" (only older guides found)
- [ ] Your bank app: is it "Kaart tijdelijk blokkeren"? How long do you wait after raising a limit?
- [ ] The text about cameras: is it clear who has to declare and who doesn't?

## The introduction (version 0.26)

You only see it by itself on a phone that never opened the app. To look again: Menu, "Hoe werkt De Huisbewaarder?", "Bekijk de kennismaking opnieuw".

- [ ] The first screen: the huisbewaarder walks past the house, and every window and the door lock. Smooth, and only once?
- [ ] "Terug" and "Verder" are solid and easy to see, at the bottom of every screen. Also with your large text?
- [ ] The three buttons for the text size: clear which one is chosen? The same buttons are in the menu and under "Tekst".
- [ ] The back button of the phone goes one screen back.
- [ ] "Lees voor" on the second and fourth screen: does it sound right?
- [ ] Give it to someone who has never seen the app. Where do they stop, and what do they ask?
- [ ] Open the nine rooms and read the text at the top. Does it fit what is in the room, and does it sound natural?
- [ ] White buttons and lists have a blue edge now. Clear, or too much on screens with a long list (such as "Er ging iets mis")?
- [ ] Home screen: three rooms next to each other, and no word cut in two?

## Dutch texts (version 0.25.1)

- [ ] Read a few missions and topics as if you see them for the first time. Does a sentence sound translated? Note the sentence and the screen.
- [ ] Do the new names of the missions say what you do there? Kluis: "Krijg een melding bij elke betaling" and "Verlaag uw limieten". Woonkamer: "Stel Facebook goed in". Zolder: "Vraag uw gegevens op, of laat ze wissen" and "Wat staat er online over u?".

## On the home screen, like an app (version 0.25)

Only works on https, so first the domain with "Enforce HTTPS".

- [ ] Android, Chrome: after one finished mission, the home screen offers it. "Toon hoe" › "Zet op mijn startscherm" shows Chrome's own question. After "Installeren" there's a blue icon with a house, called "Huisbewaarder".
- [ ] The app opens from the icon without an address bar, with the same progress as in Chrome. The offer and the entry in the menu are gone.
- [ ] Keep the icon pressed: do "Er ging iets mis", "Is dit oplichting?" and "Noodkaart" appear, and do they open the right screen?
- [ ] Android, Brave: is there a button, or are there steps? Which words does the menu use in Dutch? Does the icon appear? (Reports from 2026: Brave makes a shortcut that opens in Brave, not a separate app.)
- [ ] Android, Samsung Internet: does the button appear?
- [ ] iPhone: are the steps right in Safari of iOS 26 or later? Where is "Deel"? Does the icon start with an empty house, as the app says?
- [ ] "Nee, bedankt": the offer stays away.

## New name and address (version 0.24.1)

- [ ] https://dehuisbewaarder.be/ opens the app, with a lock or without a warning in the address bar. http://dehuisbewaarder.be/ and www.dehuisbewaarder.be go to the same address.
- [ ] Put the app on the home screen from the new address. The icon is called "Huisbewaarder". Is the name readable?
- [ ] Open the app without internet: does it still work?
- [ ] Do the texts sound natural with the new name? "Kast met papieren": is it clear what's in there?
- [ ] Send one report with the feedback form from the new address. Does it arrive? FormSubmit may ask to confirm the new address first.
- [ ] Send a helper link and copy your data with the QR code: do both open dehuisbewaarder.be?

## Password manager (version 0.23)

- [ ] "Laat uw gsm uw wachtwoorden onthouden": is every step clear for someone who never used it?
- [x] Android: Google's own app opens the same list as Instellingen. In the Play Store: "Google Wachtwoordmanager", under the icon: "Wachtwoorden" (OnePlus, 26 December 2026)
- [ ] The same app on a Samsung, Motorola or another brand: is it also called "Wachtwoorden", and is the icon on the home screen by itself?
- [x] OnePlus, searching in Instellingen: "wachtwoord" and "manager" find "Wachtwoordmanager"; "wachtwoordmanager" and "wachtwoordm" find nothing (26 December 2026)
- [ ] Samsung, Motorola or another brand: does searching for "wachtwoord" in Instellingen find "Wachtwoordmanager"?
- [ ] "Laat uw gsm uw wachtwoorden onthouden", step 1: is it clear that the app is only a shorter way, and that nobody has to install it?
- [ ] "Zet De Huisbewaarder op uw startscherm" in Brave or Chrome: is "Snelle link maken" the right word, and does the icon work?
- [x] Android, open one saved password: the eye and the button "Bewerken" are there, and the phone asks for a finger or code first (OnePlus, 24 December 2026)
- [x] Android: Wachtwoordmanager › Instellingen › scroll down › "Snelkoppeling toevoegen aan je startscherm" (OnePlus, 24 December 2026)
- [x] Android, sign in somewhere: the account appears just above the keyboard, with a key next to it (OnePlus with Brave, 24 December 2026, after choosing Google as "Automatische invulservice")
- [ ] The same in Chrome
- [ ] Android: what is "Automatische invulservice" called on other brands? A Samsung should have "Voorkeursservice" under Algemeen beheer (from Samsung's user forum, not an official page)
- [ ] Android: turn on "Laten verifiëren dat jij het bent om wachtwoorden automatisch in te vullen", then sign in somewhere. Does the phone ask first? And in Chrome?
- [ ] iPhone: Instellingen › Algemeen › "Vul automatisch in en wachtwoorden" (from Apple's own page)
- [ ] iPhone: app Wachtwoorden › "Alle" › a website › "Wachtwoord", and "Beveiliging" (from Apple's own pages, not seen on a phone)
- [ ] Samsung: is Samsung Pass in the app Samsung Wallet, under "Menu"? Its own steps aren't described yet
- [ ] "Is uw e-mailadres gelekt?" on Android: does "Checken" show which passwords leaked?

## Old devices, sources and printed topics (version 0.22)

- [ ] "Uw oude gsm of computer wegdoen": read it for your own kind of phone. Is the order clear? **Don't tap the last button of the wiping menu.**
- [ ] Android, look only: does searching for "accounts" in Instellingen bring up the list, and does it say "Account verwijderen"? Is the wiping menu called "Alle gegevens wissen (fabrieksinstellingen terugzetten)"? Samsung: Algemeen beheer › Resetten › Fabrieksgegevens herstellen
- [ ] iPhone, look only: Instellingen › Algemeen › "Zet over of stel iPhone opnieuw in" › "Wis alle inhoud en instellingen"
- [ ] Windows 11, look only: Systeem › Systeemherstel › "Pc opnieuw instellen", and Windows 10: is it called "Systeemherstel" there too?
- [ ] Android: Instellingen › Meldingen › "Meldingen op vergrendelscherm": what is the choice that hides the text called, word for word? The app describes it, because the words weren't confirmed (OnePlus, Samsung)
- [ ] iPhone: Instellingen › Meldingen › "Toon voorvertoning" or "Toon voorvertoningen"? And "Indien ontgrendeld"?
- [ ] Your bank app: is there a list of direct debits, and is it called "Domiciliëringen"?
- [ ] "Er ging iets mis" › "Iemand heeft een foto van mijn identiteitskaart": are the steps clear, and does the button open the National Bank in Dutch?
- [ ] "Waar komt deze uitleg vandaan?" on the first screen of a mission: easy to open, and easy to ignore?
- [ ] "Leren" now has 13 topics. Who had all 12 needs one more for the green tick
- [ ] Print one topic, and look at the preview of all topics (about 12 pages)

## Practice corner: "Leren" and "Oefenen" (version 0.21)

- [ ] Read all 13 topics. Is every line clear, and do you agree with the advice?
- [ ] Is the right answer to each of the 13 questions clear from the text above it?
- [ ] After an answer: is the explanation in view, and is "Volgend onderwerp" easy to find?
- [ ] The buttons in the topics: FSMA, KBO, ConsumerConnect and facebook.com/hacked open; "Bel Child Focus" shows 116000 and "Bel Tele-Onthaal" shows 106 (don't call)
- [ ] The home screen shows how far both parts are. A green tick you already had for the test is still there
- [ ] The 20 new questions in "Oefenen" (they come first in a new round)

## Emergency help (version 0.20.1)

- [ ] "Er ging iets mis" › "Ik typte mijn wachtwoord op een valse website": are the five steps clear?
- [ ] "Ik klikte op een link": do the three buttons open the right situation?
- [ ] itsme app: menu › "Beveiliging en privacy" › "Itsme blokkeren". Look only, don't block. ("Itsme blokkeren" reported by Robbe, 24 December 2026; "Beveiliging en privacy" comes from itsme's English help and a Dutch guide)
- [ ] "Bel nu" for Fraudstop: does the phone show +32 78 170 170? Don't call.
- [ ] "Open het formulier": does fraud.safeonweb.be open in Dutch?
- [ ] Print the emergency card: are both numbers "Vanuit het buitenland" on it, and does it still fit?

## Google Foto's, Maps and the Play Store (version 0.20)

Android:

- [ ] Google Foto's: is the row at the bottom "Foto's", "Collecties", "Maken", "Zoeken"? Is it "Zoeken", or "Vragen"? (not drawn: only one source)
- [ ] Google Foto's: Collecties › "Vergrendeld" › "Vergrendelde map instellen"
- [ ] Google Foto's: Collecties › "Albums"; in a shared album: ⋮ › "Delen" › "Link delen", and "Delen" › "Opties" › "Fotolocaties delen"
- [ ] Google Foto's: your photo › "Instellingen voor Foto's" › "Back-up", and › "Delen" › "Delen met partner"
- [ ] Google Maps: your photo › "Locatie delen" › a name › "Stoppen"
- [ ] Play Store: your photo › "Instellingen" › "Netwerkvoorkeuren" › "Apps automatisch updaten". Which choices are there, word for word?
- [x] Play Store › Play Protect › gear › "Apps scannen met Play Protect" (OnePlus, 23 December 2026)
- [ ] Samsung: Instellingen › Meldingen › App-meldingen: is there a switch next to every app, and is the list first only the latest apps?

## WhatsApp, Gmail and the Google page (version 0.19)

Android:

- [ ] Samsung, Pixel and others: search in Instellingen for "onbekende apps". Does "Onbekende apps installeren" come up?
- [x] OnePlus: nothing found for "onbekende apps"; it's called "Installatiebronnen" (0.19.1)
- [ ] Oppo, realme: "Onbekende apps installeren" or "Installatiebronnen"?
- [x] WhatsApp: ⋮ › Instellingen › Privacy › "Oproepen" › "Onbekende bellers stilhouden", "Groepen" and "Live locatie": same words (OnePlus, 23 December 2026)
- [ ] WhatsApp: ⋮ › "Gekoppelde apparaten"
- [ ] Gmail: your photo › "Je Google-account beheren" or "Google-account"?
- [ ] Google page: is the back-up button "Back-up beheren", also when the back-up is still off?

iPhone:

- [ ] WhatsApp: is there "Jij" at the bottom right, and a gear at the top right after that?
- [ ] WhatsApp: is "Oproepen" really called "Gesprekken" there, with "Houd onbekende bellers stil"?
- [ ] WhatsApp back-up: "Reservekopie chats", "Back-up chats" or "Chatback-up"? (not drawn: the sources don't agree)

## Drawn menus for the phone's settings (version 0.18)

These paths aren't drawn, because no source confirms every word. Write down the exact words on the screen, line by line:

- [x] Android: turning on the back-up (drawn since 0.19)
- [x] Android: Instellingen › Meldingen › App-meldingen (Samsung's and Google's own pages; drawn since 0.20). OnePlus: "Meldingen en Snelle instellingen", with the list on the same page.
- [x] Android: Onbekende apps installeren (through the search field since 0.19)
- [x] Android: Instellingen › Toegankelijkheid › … ("Wat mag een app overnemen?"). Samsung: "Geïnstalleerde apps" (its manuals). OnePlus: Toegankelijkheid en gemak › Toegankelijkheid › Gedownloade apps (drawn since 0.19.1)
- [x] OnePlus: "Systeem en updates" › "Software bijwerken" (0.20)
- [ ] OnePlus: where under "Over apparaat" is the date of the security update? The drawing says Over de telefoon › Android-versie › Beveiligingspatch.
- [x] Android: the way to the Google Wachtwoordmanager ("Bewaar het nieuwe wachtwoord meteen"): drawn since 0.23, corrected in 0.26.1 (search for "wachtwoord")
- [ ] Samsung: the pincode of the simkaart (see 0.17)
- [ ] iPhone: the list of apps where you signed in with Apple. Where is it, and is it "Inloggen met Apple" or "Log in met Apple"? (two missions)

Compare the new drawings with a real phone:

- [ ] Android: Instellingen › Veiligheid en noodgevallen › "Waarschuwingen voor onbekende trackers"
- [ ] Android: the search field with "Vind-plek": is that clear?
- [ ] iPhone: everything under your own name (password, recovery contact, Erfeniscontact, iCloud)

## Drawn menus in more missions (version 0.17)

Compare each drawing with a real phone, word for word. These are the least certain:

- [ ] Google account (Android): Instellingen › Google › your own name › Google-account (corrected in 0.19). Is "Beveiliging en inloggen" a tab in a row at the top, as drawn, or a line in a list?
- [ ] Samsung: is it "Telefoon info" › "Software-informatie", or another word? ("Krijgt uw gsm nog beveiligingsupdates?")
- [ ] Samsung: the path to the pincode of the simkaart. It isn't drawn, because no official page has the words. See "Keeping progress (version 0.29.1)".
- [ ] Not Samsung: "Rechtenbeheer" under Beveiliging en privacy › Privacy?
- [ ] iPhone: Apps › Telefoon › "Screen onbekende bellers": which choice keeps the phone silent, and what is it called? The step doesn't say yet.
- [ ] Facebook, LinkedIn, ChatGPT, Copilot: does the drawing start at the screen you are on after the step before?

## Drawn menus, trial (version 0.16)

In "Zet een slot op uw gsm" (Ramen), steps 2, 3 and 4.

- [ ] Tap "Toon het menu". Does it show the menus of your own brand, or ask for the brand?
- [ ] Compare every drawn screen with your real phone: the same words, the same order, no screen missing?
- [ ] Go back and forth between De Huisbewaarder and Instellingen: is the drawing still open when you come back?
- [ ] Watch someone outside IT, with the words only and with the drawing. Does the drawing help, or is it just more to read? Do they understand the grey bars?
- [ ] Do they find the "Toon het menu" button by themselves?

## Practice corner (version 0.15)

- [ ] Do a whole round. Is every question clear without help? Is there one where you disagree with the answer? Write down the question.
- [ ] Get two questions wrong on purpose: do you understand why, and do they come back at the end?
- [ ] Stop halfway, close the app, open it again: does it go on at the same question?
- [ ] After a full round: a green "In orde" at Oefenhoek on the home screen.
- [ ] Do a second round: only new questions?
- [ ] Watch someone outside IT: is level 1 easy enough, and level 4 not discouraging? Do they read the explanation when the answer was right?

## Asking someone for help (version 0.14)

- [ ] In a mission step: "Ik zit vast" › "Vraag hulp". Try the sms button: does the message app open with the right person and the whole text?
- [ ] The WhatsApp button: does the chat with that person open, with the text ready? Without a number on the emergency card: does WhatsApp ask who it's for?
- [ ] "Met een andere app": does the phone's share menu open?
- [ ] Open the link on another phone, best of someone who doesn't know De Huisbewaarder: is it clear what they have to do? Do they see the right step?
- [ ] An iPhone: does the sms button fill in the text?
- [ ] The two buttons at the top of the home screen, "Tekst" and "Menu": clear, also with the phone's own large text?

## Yearly check-up, reminder and text size (version 0.13)

- [ ] "Jaarlijkse controle" at the bottom of the home screen: are all eight questions clear without help? Which one makes people hesitate?
- [ ] Answer "Nee" or "Ik weet het niet" once: does the list at the end open the right mission, and does it go off the list when it's done?
- [ ] Android, "Google Agenda": does the calendar app open with the title, the date and "every year" filled in?
- [ ] Samsung, "Samsung of een andere": does the file open in the calendar?
- [ ] iPhone, Safari: does "Zet in mijn agenda" show the event? From the home-screen icon there is only an explanation.
- [ ] A+ and A++ together with large text in the phone's own settings: does everything still fit and read well?
- [ ] Does someone who needs large text find the "Tekst" button by themselves?

## Is dit oplichting? (version 0.12)

- [ ] Take a real false message (or one from safeonweb.be). Tap "Een bericht", choose the sender: is it clear which part of the address to compare?
- [ ] Do the same with a real message from your bank or bpost. The advice should be careful, not alarming.
- [ ] "Een telefoontje" › your own bank: it's first in the list if it's on the emergency card, and the button opens the phone app with the right number.
- [ ] "Plak het bericht": copy a text message and tap "Plakken" (Chrome and Brave ask permission the first time; iPhone shows a small "Plak" button). Without permission, pasting in the box by hand works too.
- [ ] The five questions at the bottom of the start screen: does the result appear after the fifth answer, and do people scroll far enough to find the questions?
- [ ] The phone's back button goes one step back each time.
- [ ] With someone outside IT: can they find the right sender without help? Which sender did they miss? Add it to `src/content/senders.ts`.
- [ ] A message gets the wrong answer? Add it to `scripts/scam-check.ts` first, then fix `src/scam.ts`.

## Printing (version 0.11)

- [ ] On a mission, "Liever op papier? Druk de stappen af" opens the preview; "Afdrukken" opens the phone's print window (Android: Chrome and Brave; iPhone: Safari and the home-screen icon).
- [ ] Nothing happens on "Afdrukken"? Note which browser. The screen's tip (browser menu › Delen › Afdrukken) should work instead.
- [ ] "Opslaan als pdf" gives a readable file; printed on A4, the text is large enough for the tester.
- [ ] Switching iPhone / Android-gsm / Allebei changes the sheet, not the app's own setting.
- [ ] Home › "Overzicht van alle opdrachten": fits on one A4 page; the ticks and dates match the app.
- [ ] Ask a tester to follow one mission on paper only: which sentence only makes sense in the app?

## Read aloud (version 0.10)

- [ ] Android, Chrome: "Lees voor" appears under the title; the voice is Dutch and sounds Belgian or at least Dutch, not English.
- [ ] Brave: does the button appear? Brave can hide the phone's voices; if it is missing, Over De Huisbewaarder › Voorlezen should explain what to do.
- [ ] iPhone, Safari: the button works; the voice is Dutch.
- [ ] The part being read is marked, and the page scrolls along.
- [ ] "Stop met voorlezen" stops it right away, also halfway through. Going to the next step stops it too.
- [ ] Phone numbers are read digit by digit; a menu path sounds like "Tik achtereenvolgens op …, dan …".
- [ ] Over De Huisbewaarder › Voorlezen › Trager: noticeably slower, still natural.
- [ ] Note any word the voice pronounces so badly that a tester doesn't understand it.

## Plain-word explanations (version 0.9)

- [ ] Underlined words are easy to spot, but the text doesn't look cluttered.
- [ ] Tapping a word opens the explanation at the bottom; "Begrepen" closes it; so does tapping beside it.
- [ ] With large text, the explanation still fits.
- [ ] Note any word that confused a tester but isn't underlined: it goes into `src/content/glossary.ts`.

## Copy to another device (version 0.8)

- [ ] Over De Huisbewaarder › Naar een ander toestel › Toon de code: the tablet's camera recognises the code and opens the link.
- [ ] The receiving screen shows the right bank, fraud line and trusted person; after "Overzetten" the progress is there.
- [ ] "Lees deze stap op een tablet of tweede gsm" on a step: the tablet opens that exact step.
- [ ] After 30 minutes the code no longer works ("Deze code werkt niet meer").
- [ ] iPad with De Huisbewaarder on the home screen: check what happens (expected: the icon doesn't see the data; Safari does).

## Tester feedback (version 0.7)

Under every step: "Klopt iets niet, of is het onduidelijk? Laat het ons weten." The tester picks what goes wrong (screen looks different, can't find a button or menu, doesn't understand, something else), may add a note and a name or email address, and taps "Verstuur". The report is emailed to the address in `src/config.ts` through FormSubmit (formsubmit.co, free form-to-email relay): one tap, no mail app needed. It contains the mission, step, choice, phone type, system, browser, screen and text size, and never anything from the emergency card. If sending fails (no internet), the tester can retry; the text stays on screen.

**Setup:** done. FormSubmit is activated and `FEEDBACK_FORMSUBMIT_ID` in `src/config.ts` holds FormSubmit's random string, so the email address is not in the code. Turn the button off after the pilot with `SHOW_FEEDBACK`.

- [ ] A report arrives in your inbox, with the reply address of the tester if they gave one.
- [ ] Without internet: "niet verstuurd", the text stays, and "Probeer opnieuw" works once you're back online.
- [ ] Large text: the form fits on the screen.

## Search (version 0.6)

Type what a real person would type, not mission titles. Note any search that finds nothing useful, with the exact words: those words go into `src/content/keywords.ts` and a test case into `scripts/search-check.ts`.

- [ ] The search field opens the keyboard straight away.
- [ ] Speaking with the keyboard microphone works.
- [ ] "gsm gestolen", "facebook gehackt", "geld overgeschreven": the red "Nu hulp nodig?" block comes first and opens the right steps.
- [ ] A typo still finds the mission.
- [ ] Back from a result returns to the same search.
- [ ] Large text: nothing runs off the screen.

## Mission checklist (version 0.5)

Tick a box with the date when the mission works on that kind of phone. The first-run column is the order new users get. Since 0.4 every mission follows the full step pattern. Start with missions 1 to 12 (the first-run order).

| # first run | Room | Mission (`id`) | Choices | Phone-specific steps | iPhone | Samsung | Other Android |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 6 | Voordeur | Laat uw gsm uw wachtwoorden onthouden (`wachtwoorden`) | Mijn gsm of nog niets, Een aparte wachtwoordapp | yes | | | |
| 7 | Voordeur | Geef uw e-mail een uniek wachtwoord (`email-wachtwoord`) | Gmail, Outlook of Hotmail, iCloud, Een ander adres | yes | | | |
| 8 | Voordeur | Zet een tweede slot op uw e-mail (`email-slot`) | Gmail, Outlook of Hotmail, iCloud, Een ander adres | yes | | | |
|  | Voordeur | Kijk wie er in uw e-mail kan (`email-controle`) | Gmail, Outlook of Hotmail, iCloud, Een ander adres |  | | | |
|  | Voordeur | Controleer uw Apple- of Google-account (`hoofdaccount`) |  | yes | | | |
| 12 | Voordeur | Bescherm uw gsm-nummer (`gsm-nummer`) |  | yes | | | |
|  | Voordeur | Is uw e-mailadres gelekt? (`lekken`) |  | yes | | | |
| 4 | Ramen | Houd uw gsm up-to-date (`updates`) |  | yes | | | |
| 5 | Ramen | Zet een slot op uw gsm (`schermslot`) |  | yes | | | |
|  | Ramen | Bescherm uw gsm tegen verlies en diefstal (`toestel-kwijt`) |  | yes | | | |
|  | Ramen | Uw oude gsm of computer wegdoen (`toestel-weg`) | iPhone of iPad, Android, Windows, Mac | yes | | | |
|  | Ramen | Ruim apps op die u niet kent (`apps-opruimen`) |  | yes | | | |
|  | Ramen | Maak uw computer veilig (`computer`) | Windows, Mac |  | | | |
|  | Ramen | Ruim uw internetbrowser op (`browser`) | Google Chrome, Microsoft Edge, Safari, Een andere |  | | | |
|  | Ramen | Uw wifi thuis (`wifi`) |  |  | | | |
|  | Ramen | Slimme toestellen in huis (`slimme-toestellen`) |  |  | | | |
| 9 | Kluis | Krijg een melding bij elke betaling (`bank-meldingen`) |  | yes | | | |
| 10 | Kluis | Verlaag uw limieten (`bank-limieten`) |  |  | | | |
|  | Kluis | De naamcontrole bij overschrijvingen (`naamcheck`) |  |  | | | |
|  | Kluis | Betaalapps en online winkelen (`betaalapps`) |  |  | | | |
| 3 | Brievenbus en telefoon | Leer de regels tegen oplichting (`oplichting`) |  |  | | | |
| 11 | Brievenbus en telefoon | Beveilig uw WhatsApp (`whatsapp`) |  | yes | | | |
|  | Brievenbus en telefoon | Minder oplichting via sms en telefoon (`sms-oproepen`) |  | yes | | | |
|  | Woonkamer | Stel Facebook goed in (`facebook`) |  |  | | | |
|  | Woonkamer | Instagram, TikTok en LinkedIn (`sociale-media`) | Instagram, TikTok, LinkedIn |  | | | |
|  | Woonkamer | Veilig kopen en verkopen op 2dehands en Vinted (`tweedehands`) |  |  | | | |
|  | Woonkamer | Wat deelt u beter niet? (`delen`) |  |  | | | |
|  | Bureau | AI-apps: wat leren ze van u? (`ai-apps`) | ChatGPT, Gemini, Copilot, Claude, Mistral, Meta AI, Een andere |  | | | |
|  | Bureau | Uw foto’s: wie ziet wat? (`foto-cloud`) |  | yes | | | |
|  | Bureau | Wie weet waar u bent? (`locatie`) |  | yes | | | |
|  | Kast met papieren | Uw digitale sleutel: itsme of MyGov.be (`itsme`) | itsme, MyGov.be, Allebei, Geen van beide |  | | | |
|  | Kast met papieren | Uw echte overheidspost: My eBox (`overheid`) |  |  | | | |
|  | Kast met papieren | Bescherm uw identiteitskaart (`eid`) |  |  | | | |
|  | Zolder | Ruim oude accounts op (`oude-accounts`) |  | yes | | | |
|  | Zolder | Vraag uw gegevens op, of laat ze wissen (`gdpr`) |  |  | | | |
|  | Zolder | Wat staat er online over u? (`zoek-uzelf`) |  |  | | | |
| 1 | Noodkit | Maak uw noodkaart (`noodkaart`) |  | yes | | | |
| 2 | Noodkit | Maak een vaste plek voor uw reservesleutels (`herstel`) |  |  | | | |
|  | Noodkit | Maak een back-up van uw gsm (`back-up`) |  | yes | | | |
|  | Noodkit | Uw digitale nalatenschap (`nalatenschap`) |  | yes | | | |
|  | Noodkit | Dekt uw verzekering online fraude? (`verzekering`) |  |  | | | |