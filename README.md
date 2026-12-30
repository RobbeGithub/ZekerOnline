# De Huisbewaarder

A free, step-by-step digital safety companion for people who are not tech-savvy. Dutch (Belgium), addressing users as "u".

Live: https://dehuisbewaarder.be/

It covers all nine rooms of the digital home: a web app that can be added to a phone's home screen. Everything stays on the device: no accounts, no server, no tracking.

## What's new in 0.29.13

- **"Maak een back-up van uw computer",** compared with a real Windows 11: what to do when "Inschakelen" is grey (Windows finds no disk that it can use), where that button is, and that the folder Downloads isn't in the copy.

## What's new in 0.29.12

- **New task "Maak een back-up van uw computer"** (43 tasks now), right after the most important ones. It says first that it's only for who has photos or papers on a computer. Three ways, each with its own steps: Windows with an external disk (Bestandsgeschiedenis), Windows with OneDrive, and a Mac (Time Machine). The computer copies by itself, instead of the copying by hand in the last step of the phone's back-up, which is gone.
- **"Bescherm uw gsm-nummer" comes right before "Houd uw gsm up-to-date"** (fourteen most important tasks now). An update restarts the phone, and then it asks for both codes: that task is where people find and write down the second one.
- **"Kent u deze twee codes?"**, the first step of "Houd uw gsm up-to-date", has a third of the text: the two codes with their full names, and the help behind two buttons. Everywhere in the app it's now "de code van uw gsm" or "de pincode van uw simkaart", no more "schermcode".

- **"Uw noodkaart":** a button "Terug naar de opdracht" at the bottom, for who is in the middle of "Maak uw noodkaart". The link at the top was out of sight there, and said "Uw huis" to someone who did the task again.
- **"Gegevens aanpassen"** on that page opens the step with the bank. Before, it opened the step where people had left off.
- **"Zet een slot op uw gsm", step 1:** "Zo gaat u naar uw startscherm: …" instead of two sentences that read as two things to do. And the button that shows the open apps is described by its place: a square is that button on some phones, and the home button on others.
- **"Zet een slot op uw gsm", steps 2 and 3:** say which code it is about. The button to skip is only for a code that is already on the phone: someone who only had a code in mind skipped the step that puts it there, and ended without a lock. Step 3 no longer says that it's done with any code of 6 digits, so an easy one gets replaced too.
- **Google Foto's:** is just called "Foto's" on the phone, and often there is a second app with that name. The steps and the drawing say which one to open.
- **"Maak een back-up van uw gsm", step 4:** where to see tomorrow whether the back-up worked, instead of "in de stappen hierboven staat geen datum van vandaag".
- **"Leer de regels tegen oplichting", regel 5:** explains the trick with the "nieuw nummer" of a child, and what to ask when you call 101.

## What's new in 0.29.11

- **Another order for the thirteen most important tasks,** after comparing all 42 with Belgian figures: the scam rules second, the two bank tasks right after the lock (after about an hour of tasks instead of more than two), WhatsApp before the passwords.
- **"Maak uw computer veilig" is one of them now,** and "Bescherm uw gsm-nummer" comes right after them. The computer task no longer has people turn on encryption, or restart, without knowing their password.
- **"Leer de regels tegen oplichting":** nobody from the bank or the police comes to collect your bank card, and an example about investment fraud.

## What's new in 0.29.10

- **"Maak uw noodkaart", "Waarom?":** a clearer sentence about the number in a suspicious message (never call it), and the provider is in the list of numbers on the card.
- **"U was hiermee bezig":** the first screen shows the task you were in on top, with the step and "Verder". Before, it only offered the next task in the fixed order, so after a restart the promise "u gaat verder waar u was" wasn't true for someone who had opened another task. It goes away when the task is finished, or with "Later".
- **"Bescherm uw gsm-nummer", new step 3:** "Is de pincode van uw simkaart makkelijk te raden?" Many new simkaarten come with 0000, 1111 or 1234. Before, choosing your own code was a side note in step 2, which people with a pincode skipped.
- **Nobody restarts a phone without knowing the codes.** After a restart only the code opens a phone, not a finger or face, and someone who forgot it can only have the phone wiped. "Bescherm uw gsm-nummer" no longer restarts the phone: the switch in Instellingen shows whether the simkaart has a pincode. "Houd uw gsm up-to-date" starts with "Kent u de codes van uw gsm?", with a safe way to try the code. "Zet een slot op uw gsm" says what to do when someone doesn't know the old code.
- **"Maak een back-up van uw gsm" is now one of the most important tasks,** as number 5: right after the lock and before the first update. So there are thirteen.
- **"3 van de 13 belangrijkste klaar" on the first screen** opens a list of those thirteen, in order, with "Klaar", "Bezig" or "Nog niet". Before, you couldn't see which ones it counted.
- **29 points from a third "Rita",** who didn't know her codes. Among others: a new code goes in the booklet only after it's changed; who can't update isn't told that the phone is too old; "Ik ken de pincode niet" first offers help; "Dat doe ik later" keeps the code word open; "Hang op" is the first sentence of "Is dit oplichting?".
- **"Regel 2: geef nooit een code of wachtwoord door":** also the codes of an authenticator-app, codes by mail and reserve codes, and never tap "Ja" because someone asks.

## What's new in 0.29.9

- **The bank's contact** is called "Belfius fraudelijn: zelf bellen". "Belfius fraude" (0.29.8) read as if the caller is a fraud, also when it's really the bank. For a bank that isn't in the list: "<name>: zelf bellen", because that number can be any number of that bank.

A second "Rita", played by a separate Claude that had never seen the app, went through the introduction and the first twelve tasks. All 47 findings are in this version.

**Can lock someone out, or was wrong**

- **Your provider's number** is filled in by itself, like the one of your bank: a new step in "Maak uw noodkaart", with a list of 13 providers (`src/content/providers.ts`). It's on the noodkaart, in "Bescherm uw gsm-nummer", and in "Er ging iets mis". There, all numbers are in a list too, for someone who looks on another phone because their own is gone.
- **A step you skipped isn't forgotten.** With "Stap overslaan" the task doesn't count as done: its last page says "Bijna klaar", with the steps that are left. The other tasks go first. "Niet nodig voor mij" finishes it anyway (`src/skipped.ts`).
- **The simkaart:** cross out the old pincode on the plastic card if you choose your own; write both codes down, also if you had a pincode already; and nobody can call you after a restart until you type it.
- **The lock:** if you already have a good code, you keep it, and go straight to step 4.
- **A payment you didn't make:** always call Fraudstop, the same in every task. New in "Er ging iets mis": "Ik zie een betaling die ik niet deed".
- **Recovery details you don't know:** ask who set up your phone before you delete anything.
- **"Bel zelf terug"** is gone everywhere: "hang op, en bel zelf".

**Order**

- "Laat uw gsm uw wachtwoorden onthouden" starts with which app saves them, and only then opens that app.
- "Houd uw gsm up-to-date" starts with a question: do you know the pincode of your simkaart? What a black screen means now comes before the update, and so does the icon on the home screen.

**Where she got stuck**

- A visible button to skip, on every step whose text says that some people may skip it.
- The phone's back button closes the explanation of a word, and in "Er ging iets mis" it goes back to the list.
- The three buttons at the bottom are on the first and the last page of every task.
- "Zet de nummers in uw contacten" shows the numbers, and lets you leave some out.
- "Ik vind het niet" opens the extra help in two long steps.
- How to restart a phone, how many reserve codes you get, where to check your bank's number, and what to do if you know no password at all.
- Reserve codes always go on a sheet in the envelope, never in the booklet.

## What's new in 0.29.8

Claude went through the introduction and the first twelve tasks as "Rita", 62, with an Android phone, Gmail and Belfius. All 37 findings are in this version, together with what Robbe found in the password tasks.

**So that nobody locks themselves out**

- **Before the first restart** ("Houd uw gsm up-to-date", step 1): look for the plastic card of your simkaart, and don't guess the pincode. That card now goes in the envelope in "Maak een vaste plek voor uw reservesleutels". Also for people with an eSIM.
- **"Geef uw e-mail een uniek wachtwoord":** first check the recovery details, then write the new password down, and only then change it. New: what to do when you don't know your current password.
- **"Zet een tweede slot op uw e-mail":** the reserve codes come right after the lock goes on, before the explanation. The "toegangssleutel" is last.
- **The bank's contact** is called "Belfius fraude: zelf bellen", no longer "Belfius fraudelijn (echt)": scammers can make that name appear on your screen.
- **Android 13** gets the warning about old versions too: Google's bulletin of December 2026 only lists Android 14 to 17 (`SystemCheck.tsx`).

**A better order**

- The lock of the phone comes before the updates. Its first step practises going to Instellingen and back to De Huisbewaarder.
- In the password task: the check before filling in has its own step, and two steps to remember became the topic "Uw gsm vult uw wachtwoord niet in" in the practice corner (14 topics now, two new test questions in the place of two others).
- New task "Twee controles in uw bankapp" (42 tasks now): the domiciliëringen and the button that shows whether your bank is really calling. They were in "Krijg een melding bij elke betaling". People see only their own bank.
- Everywhere: first the way to a screen, then what to do there.

**How the app itself works**

- **The phone's back button goes to the previous step.** It used to leave the task (`MissionScreen.tsx`: every step is an entry in the browser's history, the address stays the same).
- "Verder" instead of "Gelukt, volgende" on steps that are only for reading (`readOnly` on a step).
- The question about your email provider is asked once (`choiceFor` in `helper.ts`).
- "U koos nog geen bank. Toch verdergaan?", once, in "Maak uw noodkaart". Texts there name your own bank (`{bank}`, `mybank.ts`).
- "Ik gebruik geen bankapp" in the bank tasks.
- The home screen counts to twelve first. After the twelfth task there is a screen "Het belangrijkste is klaar" (`#/belangrijkste`).
- Someone who was halfway through a task whose steps changed places goes on at a step that skips nothing important (`NEW_STEPS` in `content/moved.ts`).
- "Aanmelden" everywhere, "inloggen" only where a menu says so.

**From Robbe's own round**

- **"Laat uw gsm uw wachtwoorden onthouden", the step about the app that fills in** (both routes): people now search for "invul" instead of "wachtwoord". On a OnePlus and on standard Android 14 and 16 that gives one line. "wachtwoord" gave a whole list, with "Wachtwoord uitschakelen" in it, which is about the lock of the phone. It's the second way now, with a warning.
- **The same task, in a better order:** first choose the app that saves and fills in, and only then save the first password. The phone doesn't offer to save anything when that setting says "Geen", and the step never mentioned that.
- **A strong password** (now in the practice corner and in "Is uw e-mailadres gelekt?"): the suggestion comes on the website itself, on Android in Chrome, and never in the app Wachtwoorden. New: what to do when there is no suggestion.
- **The same task, the last step** says when you need what: how you get your passwords back on a new phone, and what to write down. It has its own text for iPhone and Android now.
- **"Geef uw e-mail een uniek wachtwoord"** is the new name of the task about the email password. "Een eigen wachtwoord" can also mean "my own password", which everyone thinks they have. The same words changed in the other tasks, and the word list explains "uniek wachtwoord".
- **The email task and the password task** no longer repeat the warning about messages that ask for your password. It belongs in "Leer de regels tegen oplichting", where rule 2 now also covers passwords; before, it only spoke of codes.
- **The same task, for people with their own password app:** a new step, "Laat uw wachtwoordapp vanzelf op slot gaan". The app then asks for a finger or face before it fills in a password. Google's own check doesn't cover other apps, and nothing in De Huisbewaarder said so.

## What's new in 0.29.7

- **The feedback form says whose fault it is.** Without a connection: "uw toestel kreeg geen verbinding", with what to do. When FormSubmit refuses a report: "Dat ligt aan ons, niet aan u". Before, both asked "Hebt u internet?". On 28 December 2026 it refused every report from dehuisbewaarder.be, because the new web address wasn't activated yet (see `src/config.ts`).
- **The real app of your bank** (step 1 of "Krijg een melding bij elke betaling"): all links and names compared with the App Store and the Play Store.
  - KBC and CBC: the maker is called "KBC Global Services" now, not "KBC Groep NV".
  - The app of vdk bank is called "mobile@vdk", and the one of Triodos "Triodos Banking BE" (Triodos also has apps for other countries). Argenta's is "Argenta Belgium".
  - The makers of MeDirect, Nagelmackers and Bank Van Breda are written the way both shops show them.
  - On Android, 17 of the 18 banks with an app now open the app's own page; before, 14 of them opened a search, where people had to pick the right one themselves. On an iPhone, Beobank, Keytrade Bank, Triodos and vdk bank got a link too. Only Bank de Kremer still opens a search.

## What's new in 0.29.6

Compared with a real Windows 11 laptop in Dutch and with Edge (28 December 2026):

- **"Maak uw computer veilig":** not every block in Windows-beveiliging gets a green tick, so the step now says to look for a yellow or red sign, and not to click "Sluiten". The step about the lock names "Pincode (Windows Hello)", says where Windows asks for the password when someone comes back, and gives Windows + L.
- **"Uw oude gsm of computer wegdoen":** Windows has a second button that looks the same, "Pc opnieuw opbouwen". The step says to take "Pc opnieuw instellen", and now goes on to the very last button, with a warning before it.
- **"Ruim uw internetbrowser op":** the exact words of Edge, and an explanation of the extension "Offline Documenten" from Google, which is on many computers from the start.

And with standard Android 14 and 16 in Dutch, on Google's emulator:

- **New: `tests/android/`** starts two Android phones on GitHub's machines, tries every search word that we tell people to type, and opens the app in Chrome. On demand: push to the branch `android-test`.
- **The pincode of the simkaart:** searching for "simkaart" only finds "Simkaarten" there, which is another page. The step now goes on with "sim" and "Simlock".
- "Pixel Imprint" as one of the names of the fingerprint, "Systeem en updates" on the way to the updates, and the switch "Meldingen tonen" for a website in Chrome.

## What's new in 0.29.5

- **Codes: what goes in the booklet and what doesn't.** "Maak uw wachtwoordboekje klaar" gave "Bank" as an example of a page, with "het wachtwoord of de code" below it. That goes against the advice of Wikifin (FSMA), which says to learn the pincode of your card and the code of your bank app by heart. "Bank" is out, and there is a warning: codes of the bank card, the bank app and itsme are never written down.
- **A different code for each:** a line in "Kies een goede code", and one in the step about the pincode of the simkaart ("Neem niet de code van uw bankkaart").
- **The short steps are written out,** in the style of 0.29.4: where to start, what to tap, what to see, and "Gelukt als". They are in "Verlaag uw limieten" (3), "Krijg een melding bij elke betaling" (4), "Beveilig uw WhatsApp" (4), "Ruim apps op die u niet kent" (1 and 3), "Ruim uw internetbrowser op" (1 to 3), "Zet een tweede slot op uw e-mail" (other addresses), "Kijk wie er in uw e-mail kan" (3), "Uw foto's: wie ziet wat?" (2 and 4), "AI-apps" (2) and "Maak een back-up van uw gsm" (5).
- **New warnings on the way:** never remove your bank app, itsme, WhatsApp or an app with codes while cleaning up; removing an app doesn't end a subscription; on a Mac, the button to disconnect a disk is called "Verwijder", so the step uses the sign ⏏ instead.
- **Outdated menus corrected:** "Log in met Apple" is directly under your name now (support.apple.com/nl-nl/102571). Copilot has a new app since 18 August 2026, with other names and without the switches for training (support.microsoft.com/nl-nl/privacy/microsoft-copilot/privacy-controls). Website notifications in Edge are under "Sitemachtigingen".

## What's new in 0.29.4

From Robbe's test round on a OnePlus (27 and 28 December 2026), and from the makers' own texts:

- **One explanation for every Android phone.** No step says "Samsung: …, andere merken: …" any more. Where menus differ, a numbered list says what to type in the search field of Instellingen, which line to tap (with a few names it can have), and what to do there. The drawn menus no longer ask for the brand. `check:menus` fails when a step names a brand of phone.
- **"Houd uw gsm up-to-date":** the step about automatic updates was far too short. It now says how to find the switch, what happens from then on, and when it worked. It no longer says that a phone without the switch "does it by itself": Google says that most updates come by themselves. The date of the security update can now be found on every phone.
- **"Zet een slot op uw gsm":** the step about locking quickly only sets the screen timer, with a small test at the end. Android locks 5 seconds after the screen goes dark, unless someone changed "Vergrendelen na time-out voor scherm" (default in `KeyguardViewMediator.java`: 5000 ms). So the test says to count to ten, and only who isn't asked for a code gets the word to search for.
- **Wiping an old Android phone:** a warning not to choose a line that only resets the network, the settings or the preferences of apps.
- **Chrome:** "Geoptimaliseerde beveiliging" (the app said "Verbeterde bescherming"). **Windows 11:** "Uw pc is bijgewerkt" (was "U bent up-to-date"). The other Windows and Chrome words match.
- **Blue edges** on the bank list and on every field where you can type.
- **New: `tests/windows/`** looks up Microsoft's own Dutch words in Windows 11, and Chrome's, on GitHub's Windows machines.
- **`npm run build:preview`** works again: a version can be looked at before it's live.

## What's new in 0.29.3

- **The app no longer sends anyone to their bank card for a phone number.** Most cards don't have one, and someone could type the card number or the CVC code instead. "Kies uw bank" now says: "Kies 'Een andere bank' en vul het telefoonnummer van uw bank in."
- The same advice stood in the golden rule, the practice questions, the topic about calls from "de bank", "Is dit oplichting?", "Er ging iets mis", the word list and the emergency card. They now point to the emergency card, or to the bank's website that people open themselves.
- For another bank, the field is called "Telefoonnummer van uw bank" (was "Fraudenummer"), also on paper.
- **Typing a code yourself isn't always safe.** The app said it was, in an app or on a website you opened yourself. In "ghost pairing" a website shows a code and the victim types it into their own WhatsApp, which links the criminal's device (us.norton.com/blog/research/ghost-pairing). Rule 2 and the topic "Codes, itsme en QR-codes" now say: only when you started it yourself, not after a call, a message or a link.
- Two clumsy sentences rewritten: the fixed place for the envelope ("Maak een vaste plek voor uw reservesleutels") and whom to call (rule 5: "Bel daarna het echte nummer. Dat vindt u zo:").

## What's new in 0.29.2

- **Outlook and Hotmail, "Zet een tweede slot op uw e-mail":** no more codes by sms, because Microsoft is phasing them out for personal accounts (support.microsoft.com, no date given). The step now says to use Microsoft Authenticator, or else a second email address, and to add one of those when the codes came by sms until now. The recovery details ask for a second address instead of only a phone number. A new herstelcode makes the old one useless; the app says so now.
- **The yearly check-up** asks about the recovery details of the email (number and second address), not only about the phone number.
- **Samsung,** from Samsung's own Belgian and Dutch pages: "Vergrendelscherm en AOD" › "Schermvergrendeling en biometrie", and "Fabrieksgegevens resetten", with the older names next to them. New in "Ruim apps op die u niet kent": "Automatisch blokkeren", which stops apps from outside the shops.
- Microsoft's Dutch help pages are partly machine-translated, so the button names in a Microsoft account still need a look in a real account.

## What's new in 0.29.1

- **The first screen of the introduction** says what a huisbewaarder does (keeps thieves out, helps when something goes wrong), and that the app does so "voor alles wat u online hebt". It only named phone, email and "bank". The explanation page says the same.
- **Progress can get lost, and the app says so now.** Everything is in the browser's own storage. Deleting "Cookies en andere sitegegevens" clears it, and Safari on an iPhone clears it by itself after seven days of use without a visit (webkit.org/blog/10218). An icon on the home screen doesn't have that limit.
  - "Menu" › "Uw gegevens" says both. The advice for iPhone users who had started already was wrong: it told them to stay in Safari. Now: start again with the icon after a few tasks, or else open the app every week.
  - The app asks the browser to keep the data (`src/keep.ts`, `navigator.storage.persist`), once there is something to keep. Not in Firefox, because that shows a question.
- **Menu words corrected:** the pincode of the simkaart on a Samsung ("Vergrendeling simkaart instellen", from Samsung's Dutch forum), "Weergave" on iOS 27 (was "Beeldscherm en helderheid"), and the iPhone's button for a strong password is described instead of named.
- **iPhone test:** more steps (read aloud, sms, calendar, Photos, Berichten, Wachtwoorden) and an iPhone SE.

## What's new in 0.29

- **"Is it really my bank calling?"** The apps of BNP Paribas Fortis, ING, KBC and CBC can show whether the bank is really calling at that moment. "Is dit oplichting?" › "Een telefoontje" › the bank now says how, during the call. Hanging up and calling yourself stays the first advice, for every bank. The words come from the banks' own sites (`callCheck` in `src/content/banks.ts`).
- **"Krijg een melding bij elke betaling"** has a new step: look up that button now, so it's easy to find when someone calls. The topic about calls from "the bank" mentions it too.
- **"Hoe werkt De Huisbewaarder?"** explains the icon on the home screen. Not shown to who already uses it. The home screen now offers it right after the introduction, also on Android (it was after the first mission).
- **Corrected on a OnePlus:** the way to "Automatische invulservice" in "Laat uw gsm uw wachtwoorden onthouden" goes through a search for "wachtwoord", or else "invul". The line "Wachtwoorden en accounts" leads to another screen.
- **"Proefversie" is gone** from the home screen, the missions and the menu. "Menu" › "Er kan iets fout zijn" now says that the app can contain mistakes, and that people use it at their own responsibility. Printed missions have one sentence about it.

## What's new in 0.28.2

"Is dit oplichting?", paste box: fewer false alarms on ordinary web addresses. The check looked for the name of a sender anywhere in an address, so restaurant-michelangelo.be was "a false address of Helan".

- **Ordinary words** that are also a sender (politie, Vlaanderen, boete, belastingen, tweedehands, Windows): tennisvlaanderen.be and lokalepolitie.be are no longer called a scam.
- **Names that turn up in other words** (Helan, itsme, Engie…) must stand on their own or at the start.
- **The same name in another country** (ing.nl, google.fr) gives "Wees voorzichtig" instead of "Dit lijkt sterk op oplichting".
- **Stricter in two places:** a message that threatens, rushes and has an unknown link is now called a scam, and pages on core.windows.net are recognised as pages that anyone can make.
- Measured on a public list of a million websites, 158,000 Dutch words and 469,000 known scam addresses. The lists aren't in the repository; the cases that matter are in `scripts/scam-check.ts`.

## What's new in 0.28.1

Corrections after a check of addresses and numbers at the source (26 December 2026). No fraud number or address in the app turned out to be wrong, but:

- **"Is dit oplichting?", paste box: mailboxes that anyone can have.** A message from someone@live.com that claims to be Microsoft was called "een adres van Microsoft"; the same went for icloud.com (Apple), telenet.be (Telenet) and proximus.be (Proximus). Customers have such addresses too, so they no longer count as proof. The check now also sees a name inside the address itself (belfius.klantendienst@gmail.com).
- **Fewer false alarms:** the mail addresses that KBC, CBC and Meta list themselves, and the websites of CPH and Europabank.
- **"Vraag uw gegevens op, of laat ze wissen":** how to send a complaint to the GBA since its procedure changed in December 2026.
- **"Is uw e-mailadres gelekt?", last step:** also for a leak at a government service, which writes by post or in My eBox.

## What's new in 0.28

- **First where passwords live, then the email password.** "Laat uw gsm uw wachtwoorden onthouden" now comes before "Geef uw e-mail een eigen wachtwoord" in the first run, so the new password has a place to go.
- **People who already use a password app keep it.** The mission starts with a question: "Mijn gsm, of nog niets" (the eight steps as before) or "Een aparte wachtwoordapp", such as Bitwarden, Keeper or 1Password. That second route has six short steps: keep the app, let it fill in passwords, what it means when nothing is filled in, a strong main password, a second lock, and what to write in the booklet. Who stays with a booklet skips the mission, as before.
- **"Geef uw e-mail een eigen wachtwoord"** is one step shorter. On Android it starts from the app Wachtwoorden. New: change the old password that is already in the list, and for Gmail and iCloud also the one in the booklet, because it's the password of the Google or Apple account.
- **"Is uw e-mailadres gelekt?"** and **"Ruim oude accounts op"** also fit someone with a password app of their own.
- **Mac words corrected**, compared with Apple's own Dutch words in macOS 26 and 27 (`tests/iphone/mac.py`): "Toegangsscherm", "Vraag om wachtwoord na activering sluimerstand of uitschakelen scherm", "Mijn schijf mag worden ontgrendeld door mijn iCloud-account", "Waarschuw bij bezoeken van frauduleuze website", "Je Mac is up-to-date", and "Wis alle content en instellingen" (new in macOS 27).
- For whoever writes missions: a step can have `notFor` (every choice except these, also while nothing is chosen), next to `only`.

## What's new in 0.27.1

iPhone words corrected. They were compared with Apple's own Dutch words in the system files of iOS 26.5 and 27.2 (see `tests/iphone/`):

- **Wrong until now:** "Log in met Apple", "Back-up in iCloud" with "Maak een back-up van deze iPhone", "Maak nu back-up" and "Laatste geslaagde back-up", "Zet code aan", "Configureer Face ID", "Stop delen van mijn locatie", "VPN- en apparaatbeheer", "'Vul automatisch in' en wachtwoorden", "Toon voorvertoningen", "Verzamelingen" (Foto's), and the question on your other Apple devices when you sign in.
- **New names in iOS 27**, with the old name next to it: "Over" (was "Info") and "Wis alle content en instellingen" (was "Wis alle inhoud en instellingen").
- **Calls from unknown numbers:** the step now says which choice to take ("Houd stil").
- **On the home screen (iPhone):** "Ziet u dat niet? Tik dan eerst op 'Toon meer'."

## What's new in 0.27

The six missions that had no source yet are checked against official pages (26 December 2026), and corrected:

- **"Uw wifi thuis"**: the apps of Proximus, Telenet, Scarlet and Orange have their current names and menus. The password on the sticker is only good enough from 12 characters on; it was called "lang en willekeurig" for every modem. The rule "older than 7 years" is gone, because no source has it.
- **"Slimme toestellen in huis"**: a security camera that films your front door, drive or garden must be declared in Belgium, with a link to aangiftecamera.be and the two exceptions. New: what to do when you think someone is watching.
- **"Verlaag uw limieten"**: a higher limit for transfers often starts only after at least 4 hours, so raise it a day before a large payment. Look first whether your limit is per day or per week. "Tijdelijk blokkeren" is the word that banks use.
- **"Stel Facebook goed in"**: "Aanmeldingswaarschuwingen", "Waar je bent aangemeld", "Afmelden", and the way to the objection against AI training.
- **"Wat deelt u beter niet?"** and **"Maak een vaste plek voor uw reservesleutels"**: confirmed, with small additions.
- Every mission now names at least one source. The app no longer lists what isn't confirmed yet ("Nog niet nagekeken: …"), on screen or on paper. That list is now kept outside the app, in the project notes.

## What's new in 0.26.1

Corrections found on a real phone (OnePlus), the day after 0.26:

- **The password list on Android now opens with its own icon.** Searching for "wachtwoordmanager" in Instellingen finds nothing on a OnePlus, and a web page can't open the phone's settings. So the missions now use Google's own small app: "Google Wachtwoordmanager" in the Play Store (maker Google LLC), called "Wachtwoorden" on the phone. It only opens the list that is already there. Without the app: search for "wachtwoord", or else "manager".
- **No more buttons to passwords.google.com**: they opened a website in the browser instead of the list on the phone.
- **On the home screen page**: what to choose when "Installeren" isn't possible ("Snelle link maken").

## What's new in 0.26

- **The introduction is now six short screens** (`#/welkom`, `#/welkom/2` … `6`) instead of one long page: what a huisbewaarder does, the house with its nine rooms, small steps, help at the bottom of the screen, what we never do, and which phone you have. Every screen can be read aloud. Nothing moves on by itself, the drawings move once, and they stand still when the phone asks for less motion.
- **The longer explanation has its own page**, "Hoe werkt De Huisbewaarder?" (`#/uitleg`): in the menu, in search, and for someone who helps. It now says that most tasks take 10 to 15 minutes (it said 5 to 15, but five of them take 20).
- **Clearer buttons for the text size**, everywhere: one growing letter, a blue border, and solid blue for the chosen size.
- **A blue edge means: you can tap this.** Buttons, answers and lists had a pale edge that was hard to see. What you chose is solid blue, or has a thick edge and a tick. Things you can only read keep their pale edge.
- **Every room explains itself**: two or three short sentences at the top about what the room stands for, why it matters, and what you do there.
- The home screen never shows more than three rooms next to each other, so "Brievenbus" isn't cut off any more.

## What's new in 0.25.1

- **All Dutch texts read again**, after Robbe found "blote foto's" (now "naaktfoto's"). 92 corrections: literal translations from English, words that should be written as one, and clumsy sentences.
- Five missions have a clearer name: "Krijg een melding bij elke betaling", "Verlaag uw limieten", "Stel Facebook goed in", "Vraag uw gegevens op, of laat ze wissen" and "Wat staat er online over u?". Their ids stay, so links and progress keep working.
- One word for the same thing: always "hang op" (not "haak in"), "ziekenfonds" (not "mutualiteit") and "alarmsignaal" (not "alarmteken").

## What's new in 0.25

- **Put De Huisbewaarder on the home screen, like an app** (`#/startscherm`, `src/install.ts`, screen `Install`). No app shop needed.
  - In Chrome and Samsung Internet, one button shows the phone's own question. Everywhere else the screen gives the steps, with the words from Google's and Apple's own Dutch help pages.
  - The home screen offers it once: on an Android phone after the first mission, on an iPhone before it, because an icon on an iPhone starts with an empty house. "Nee, bedankt" makes it go away for good. It stays in the menu until the app is opened with the icon.
  - The screen explains why this is allowed although we teach people to get apps only from the shop: it's a website with its own icon.
- Proper icons for Android and iPhone. Keeping the icon pressed on Android (Chrome) offers "Er ging iets mis", "Is dit oplichting?" and "Noodkaart".

## What's new in 0.24.1

- **https://dehuisbewaarder.be/ is the address of the app.** Everything that was only there for the move from the old address is gone: the moving screen, the note about the new name, and the old name in the texts.

## What's new in 0.24

- **New name: De Huisbewaarder**, with the line "Uw hulp om alles online op slot te doen". Who used the app as ZekerOnline sees a note about it once, on the home screen.
- **Room "Gemeentehuis" is now "Kast met papieren"**, because a town hall isn't part of a house. The id stays `gemeentehuis`, so links and progress keep working.
- **Moving to our own address, dehuisbewaarder.be** (`src/moving.ts`, screen `Moving`). A browser keeps progress and the emergency card per address. So on the old address, as soon as the new one works, the home screen makes place for "We zijn verhuisd": one button takes everything along, in the link after the `#`, so no server sees it. The new address shows what comes along and saves it after "Overzetten". Phone type, text size and reading speed come along too; a practice round that isn't finished doesn't.
- The app never sends anyone to the new address before the app itself is there: it first loads `hier-woont-de-huisbewaarder.svg` from it.

## What's new in 0.23.1

Corrections to "Laat uw gsm uw wachtwoorden onthouden", found on a real phone the same day:

- **New step: which app fills in your passwords?** A phone can have another app chosen, and then the passwords saved with Google never appear. Also says that Microsoft Authenticator no longer fills in passwords (its codes still work).
- **Milder warning** when the phone fills in nothing: it only means something on a website where it did so before.
- The text no longer says that the phone always asks for a finger, face or code. New for Android: how to turn that check on.
- The tip about the shortcut says to scroll down.

## What's new in 0.23

- **New mission: "Laat uw gsm uw wachtwoorden onthouden"** (`wachtwoorden`, room Voordeur, in the first run right after the email password). How to live with a different password everywhere: where the phone keeps them, saving one, signing in, looking one up for a computer, letting the phone make a strong one, and what to write down so you never lock yourself out. It also explains the warning sign: a phone that doesn't fill in a password it knows may be looking at a false website.
- **The way to Google Wachtwoordmanager is corrected** and drawn: search for "wachtwoordmanager" in Instellingen. The old path had a screen that isn't there. (Wrong: only the search for "wachtwoord" had been tried on a phone. Corrected in 0.26.1.)
- **"Geef uw e-mail een eigen wachtwoord" is shorter**: the explanation moved to the new mission.
- **"Is uw e-mailadres gelekt?"** uses "Checken" in the Wachtwoordmanager; Google's web page is the second way.
- 41 missions; 87 of the 182 menu paths are drawn.

## What's new in 0.22

- **New mission: "Uw oude gsm of computer wegdoen"** (`toestel-weg`, room Ramen), for an iPhone or iPad, an Android device, a Windows computer and a Mac: is everything on the new device, take your account off, wipe it, and what to do when it no longer turns on.
- **Steps added to existing missions**, no new ones: hide the text of messages on the lock screen (`schermslot`), know your direct debits (`bank-meldingen`), a company writes that your data leaked (`lekken`), what a passkey is (`email-slot`), less advertising in your mail (`zoek-uzelf`).
- **Emergency help**: "Iemand heeft een foto van mijn identiteitskaart", with the free check at the National Bank for loans in your name. "Iemand kreeg toegang" now also covers a strange file and files that no longer open.
- **Seven more banks** (20 in all), with the fraud lines of Febelfin's list of June 2026. For CPH and Europabank the app isn't named, because we couldn't check it.
- **Every mission says where its explanation comes from**, when it was last checked, and what isn't checked yet: "Waar komt deze uitleg vandaan?", closed at first, and at the bottom of the printout. Content in `src/content/sources.ts`; `npm run check:sources` guards it and names old checks.
- **Three more missions became topics**, because they teach and don't lock anything: "Wat uw bank nooit vraagt", "Herken valse mails" and "Wat u nooit aan een chatbot geeft". Now 40 missions and 13 topics (new: "Chatbots en valse AI-apps"). Old links and finished missions keep working. "Overheid online: echt of vals?" stays a mission, without the exercise, as "Uw echte overheidspost: My eBox", because it sets something up.
- **The topics can be printed**, one by one or all together (`#/afdrukken/leren`), with the answers at the very back.

## What's new in 0.21

- **The practice corner has two parts, each with its own green tick** (`#/oefenen`):
  - **"Leren"** (`#/oefenen/leren`, `#/oefenen/leren/<topic>`): 12 topics about how scammers work, one screen each: how it goes, how to recognise it, what to do, and one question. A right answer ticks the topic off; after a wrong one, people choose again. New in the app: false attachments, romance fraud, money mules, blackmail with photos, "free" trial packages, the one-cent trick, a false message from a hotel.
  - **"Oefenen"** (`#/oefenen/vraag`): the test as it was, now with 100 questions (five rounds without a repeat). A missed question links to its topic.
  - Learning first is the advice, but the test is always open. The home screen shows how far both parts are.
- **Two missions became topics**, because they teach and don't lock anything: "Beleggen en crypto" and "Nepaccounts van vrienden herkennen". Now 42 missions. Old links open the topic, and who had finished the mission keeps the tick (`src/content/moved.ts`). Two things stayed outside the topics as well: the recovery phrase of crypto is in "Maak een vaste plek voor uw reservesleutels", and facebook.com/hacked is in the emergency help.
- **What goes where** (in `CONTENT.md`): locking something is a mission, recognising a trick is a topic, and what to do afterwards is "Er ging iets mis".
- Learned topics travel with the QR copy, and search finds them ("geldezel", "valse factuur"). Child Focus (116 000) is new in the numbers. Five new word explanations.
- Content in `src/content/topics.ts`, screens in `src/screens/Learn.tsx`. `npm run check:practice` checks the topics too, and `learnwalk.py` is a new screen test.

## What's new in 0.20.1

Fixes in the emergency help, after comparing the app with a printed guide.

- **New situation**: "Ik typte mijn wachtwoord op een valse website". The situation about a link now has buttons to the right situation; before, it said "kies hierboven" while the choices weren't on that screen.
- **Someone has access to the phone or computer**: call Fraudstop with another phone. The app no longer advises airplane mode, because then the same phone can't call.
- **Tapped "Ja" in itsme**: block itsme, in the app or on its website.
- **From abroad**: +32 78 170 170 (Fraudstop) and +32 2 518 21 23 (DOC STOP) are on the emergency card. The Fraudstop and Card Stop buttons dial +32, which works everywhere.
- **Safeonweb's form** for false phone numbers, profiles, adverts and account numbers (`FRAUD_FORM` in `src/content/numbers.ts`, blocks in `src/content/fraud-form.ts`): in the emergency help, in "Is dit oplichting?" for calls and family, and in three missions. The form also asks for an account and a card number, meaning the scammer's, so the app always warns not to type your own.
- **Tele-Onthaal (106)** under "Schaam u niet", and in search.
- Read aloud says "plus" before +32, and reads an address such as fraud.safeonweb.be with "punt" in every place.
- Word explanations no longer underline half of a web address, such as "safeonweb" in fraud.safeonweb.be.
- An emergency action can have extra buttons (`links` in `src/content/emergency.ts`). `walk.py` checks that each one opens something, and looks for overflow in every situation.

## What's new in 0.20

- **Drawn menus for Google Foto's, Google Maps and the Play Store**, and for the bank app's notifications on Android: 78 of 165 paths. New in the drawings: a button in the row at the bottom, and a gear at the top right.
- **Google Foto's corrected** after checking Google's own Dutch pages. Shared albums are under "Collecties" › "Albums". The "Vergrendelde map" has to be set up first, and moving a photo there also removes its copy from the back-up. The back-up switch is under "Instellingen voor Foto's". The setting the app named for hiding a photo's location isn't in Google's help pages; the step now says when the location goes along and what to do then.
- **New in "Uw foto's: wie ziet wat?"**: check whether all your photos are shared with a "partner".
- **OnePlus words** from screenshots: "Meldingen en Snelle instellingen", and "Systeem en updates" › "Software bijwerken".

## What's new in 0.19

- **Drawn menus for WhatsApp and Gmail**, and two more Android paths (the back-up, and unknown apps): 68 of 163 paths in all. New in the drawings: opening an app, a button at the top right (your photo, three dots, a gear), a button at the bottom right, and paths that start in the settings of WhatsApp.
- **Corrected after screenshots from a real Android phone**: under Instellingen › Google you first tap your own name, and only then the Google account. "Alle services" is a button at the top, not a line in the list. The back-up is on that first Google page ("Back-up beheren").
- **WhatsApp's words corrected**: on an iPhone the settings are under "Jij" now, in the newest version behind a gear at the top right. Silencing unknown callers is "Privacy › Oproepen › Onbekende bellers stilhouden" on Android and "Privacy › Gesprekken › Houd onbekende bellers stil" on an iPhone; the app said "Bellen › Onbekende bellers dempen".
- **"Onbekende apps installeren" goes through the search field**, because it's in a different place on every brand.
- **0.19.1, after a test on a OnePlus set to Dutch:** there the setting is called "Installatiebronnen", so the step has a second search. The Play Protect check comes first now, and people who find neither can go on. The list of apps under Toegankelijkheid is drawn too ("Geïnstalleerde apps" on a Samsung, "Gedownloade apps" on other brands): 70 of 164 paths.

## What's new in 0.18

- **Drawn menus for the phone's own settings**: 22 more paths, 55 of 162 in all, in 19 missions. New in the drawings: the person's own name at the top of the iPhone settings, the search field, and starting inside the Google account.
- **More menu words corrected**, checked against the makers' pages and Dutch guides. iPhone: "Erfeniscontact" (was "Digitaal erfgoed"), "Herstelcontacten" (was "Accountherstel"), "Volgmeldingen" (was "Trackingmeldingen"), "Meld frauduleuze websites", and the trusted phone numbers are under "Twee-factor-authenticatie". Google: "Inloggen bij Google" with "Hersteltelefoonnummer" and "Herstelmailadres". Android: "Waarschuwingen voor onbekende trackers".
- Eight paths of this group stay words until someone checks them on a real phone; the list is in `TESTING.md`.

## What's new in 0.17

- **Drawn menus in more missions**: 23 more menu paths, 33 of 162 in all, in 12 missions. The drawings now also know a switch, "Kijk hier" (something to look at), a tab at the top, a heading, the screen that asks for a code, another name on older phones, and paths that start in the settings of an app such as Facebook.
- **Menu words corrected** after checking them against the makers' own Dutch pages: Google calls the tab "Beveiliging en inloggen" now (in all 10 Google paths) and "Je koppelingen met apps en services van derden"; an iPhone says "Simpincode" and, before iOS 26, "Houd onbekende bellers stil"; Android phones other than Samsung say "Rechtenbeheer".
- `npm run check:menus` also checks that a path in another app never starts at the phone's own Instellingen.

## What's new in 0.16

- **Drawn menus, as a trial in one mission** ("Zet een slot op uw gsm"): under each menu path, "Toon het menu" shows the path as small drawn phone screens, with the line to tap in blue. Where Samsung and other brands differ, the person sees only their own brand. The brand comes from the browser; if that doesn't say, the app asks.
- The drawings come from the text of the path (`src/menus.ts`, `src/components/MenuPath.tsx`), so correcting the text corrects the picture. They grow with the text size and work offline. No real screenshots: those differ per brand and version, go out of date, and can show someone's own details.
- A path is drawn when its block has `drawn: true`. `npm run check:menus` (also in CI) checks that every drawing says what the text says, and tells how many other paths could be drawn as they are.

## What's new in 0.15

- **Practice corner** (`#/oefenen`, under the rooms on the home screen): 20 questions about messages, phone calls, web addresses and situations, in four levels of five. After every answer, right or wrong, the screen says why. Questions answered wrong come back after the 20, until they are right; then the corner gets its green tick, which stays.
- 80 questions in `src/content/practice.ts`, 20 per level. Questions the person hasn't had yet come first, so four rounds go by without a repeat. Every five have at least one real and one false message, so "Oplichting" is never always the answer.
- People can stop at any moment; the round is kept on the device (`practice` in the state). Only the green tick travels to another device. At the end, the screen links to the missions about the questions that went wrong.
- The logic is in `src/practice.ts`. `npm run check:practice` (also in CI) guards the questions (only known addresses and numbers, never "safe") and the rounds.

## What's new in 0.14

Released together with 0.15.

- **Ask someone you trust for help** (`#/vraaghulp`, `#/vraaghulp/<mission>/<step>`): from "Ik zit vast", the home screen or the overview. The person sends a ready-made message with their own sms app, WhatsApp or another app. It says which mission and step they're on, or how many missions are done, and has a link. ZekerOnline sends nothing itself, and nothing from the emergency card is in it.
- **What the helper sees** (`#/helpen/<mission>/<step>/<phone>/<choice>`): the same step, for the same kind of phone, with advice for helping safely: call first, let the person tap, never ask for a password or code, no remote control. Nothing is stored on the helper's phone. Buttons that would open the helper's own accounts are shown as a description (`src/components/HelperBlocks.tsx`).
- The logic is in `src/helper.ts`; `npm run check:helper` (also in CI) opens the link of every step, choice and kind of phone.
- **Clearer buttons on the home screen**: three growing letters with "Tekst", and three lines with "Menu", instead of only a symbol.

## What's new in 0.13

- **Yearly check-up** (`#/controle`): eight questions about things that go wrong by themselves in a year (`src/content/checkup.ts`). One question per screen; answers are kept, so people can stop and go on later. "Nee" and "Ik weet het niet" put the right mission on a list at the end, opened at the step that matters. The home screen shows the check-up a year after the first mission or the last check-up. The logic is in `src/checkup.ts`.
- **Reminder in the person's own calendar**, because a web app can't reliably send one. iPhone: a calendar file. Android and computers: Google Calendar, or a calendar file for Samsung and others. iPhone home-screen icon: an explanation by hand, because downloads don't work there. The files are made at build time by `scripts/reminders.mjs`, for this year and the next five.
- **Text size in the app** (A, A+, A++): the A+ button on the home screen, the introduction, and Over De Huisbewaarder. It comes on top of the phone's own setting, stays on the device, and survives "Alles wissen". Printouts keep their normal size.
- **"Is dit oplichting?"**: a third choice, "Iets anders, of ik weet het niet", jumps to the five questions further down.

## What's new in 0.12

**"Is dit oplichting?" now shows the real address or number.** Tapping comes first, because many people can't copy a message, and a long press can open the link by accident.

- **A message** (`#/oplichting/bericht/<sender>`): who does it seem to come from? The screen shows the sender's real address next to an invented false one, and asks whether the real address is in the message. Whatever the person answers, the advice is the same: don't tap the link, open the app or website yourself.
- **A phone call** (`#/oplichting/telefoon/<sender>`): hang up, wait a minute, call yourself. For banks with the real fraud line from `src/content/banks.ts`. The person's own bank (from the emergency card) comes first in the list.
- **Paste a message, link or number** (`#/oplichting/plakken`), lower on the screen: says what stands out (an address that imitates a known sender, a shortened link, a known bank number, haste, money, codes, a "new number"…).
- **Five questions** about the typical signs of a scam are at the bottom of the start screen (back since 0.12.1), and on their own screen (`#/oplichting/vragen`) for senders we don't know.
- 46 senders with their real addresses in `src/content/senders.ts`; the logic is in `src/scam.ts`. All on the device: nothing is stored, sent or put in the address bar, and links in a pasted message can't be tapped.
- It never says "safe". Unknown means unknown, and an official address or number still comes with a warning. `npm run check:scam` (also in CI) guards this with real and false messages, and with the practice messages from the missions.
- Search finds senders: "belfius" or "sms van bpost" opens that sender's screen.
- Not included: receiving a message through Android's "Delen". Brave installs web apps as plain shortcuts, which don't appear in the share menu.

## What's new in 0.11

- **Print a mission** (`#/afdrukken/<id>`): "Liever op papier? Druk de stappen af" under every mission intro and step. The preview screen asks for the choice (email provider, browser…) and the device (iPhone, Android-gsm or both), without changing the app's own settings, and shows the sheet as it will be printed.
- The printout has every step with a box to tick, the menu paths one tap per line, "Gelukt als" lines, and the end text. Interactive parts get a paper version: links become "Typ zelf in: <address>", practice messages get their answers at the back, the emergency-card form becomes lines to fill in (filled in where the person already did), contacts become a list of names and numbers. Difficult words are underlined once and explained at the back. A footer gives 1700 and Fraudstop.
- **House overview** (`#/overzicht`, linked from the home screen and search): all rooms and missions on one A4 page, in two columns, with the date each mission was done, "niet nodig", or the step someone is on. It contains no passwords or codes.
- Print layout in `src/styles.css` (`.paper…`); screens in `src/screens/PrintMission.tsx` and `src/screens/Overview.tsx`.

## What's new in 0.10

- **Read aloud**: a "Lees voor" button under the title of every mission screen (intro, each step, done) and every emergency situation. It reads the screen in order and marks the part being read; "Stop met voorlezen" stays at the top of the screen while it reads. It uses the phone's own Dutch voice (Web Speech API, `src/speech.ts`, `src/components/ReadAloud.tsx`), preferring a Belgian voice that runs on the device. Nothing is sent anywhere by ZekerOnline itself.
- Spoken text is tidied up for the ear: phone numbers digit by digit, menu paths as "Tik achtereenvolgens op: A, dan B", `*#06#` as "sterretje, hekje, nul, zes, hekje", example messages as "Bericht van …". Buttons, the feedback form and card data are not read.
- **Over De Huisbewaarder › Voorlezen**: which voice is used, and a speed switch (Gewoon / Trager). Without a Dutch voice the button is hidden, and this section says how to add one on Android, iPhone and in Brave.
- **Copyright and licences**: © 2026 Robbe Sterckx. Code under EUPL-1.2, texts under CC BY-SA 4.0 (see `NOTICE`). The build generates `THIRD-PARTY-NOTICES.txt` for Preact, uqr, Workbox and Atkinson Hyperlegible; it is linked from Over De Huisbewaarder › Licenties.

## What's new in 0.9

- **Plain-word explanations**: 104 difficult words (tweestapsverificatie, phishing, PUK-code, QR-code, itsme, AVG…) with a two- or three-sentence explanation in `src/content/glossary.ts`. In every mission text, the first time such a word appears on a screen, it is underlined; tapping it opens a short explanation at the bottom of the screen, with a link to the mission that covers it.
- **Woordenlijst** (`#/woorden`, from "Over De Huisbewaarder"): all explanations in one place.
- **Search** finds explanations too ("wat is phishing" shows "Wat betekent het?" first).
- **Future missions get this automatically**: `npm run check:glossary` (also in CI) fails when a mission uses an unexplained abbreviation or a word nobody has reviewed yet. See `CONTENT.md` for all writing rules.
- CI also fails if the build contains regex lookbehind, which would stop the app loading on iOS 15.

## What's new in 0.8.1

- A new version now installs right away and the page reloads itself once (`virtual:pwa-register` with auto-update in `src/main.tsx`). Before, a phone that had ZekerOnline saved kept showing the old version until it was opened a second time; an old version doesn't know new links, so a transfer code opened the normal home screen. The app also checks for a new version each time it comes back to the screen.
- After a transfer, a note says the data is only in this browser (for people who use ZekerOnline in another browser, such as Brave).

## What's new in 0.8

- **Copy to another device with a QR code** (`#/overzetten`, from "Over De Huisbewaarder"): progress, choices and the emergency card travel inside the link in the QR code, after the `#`, so no server ever sees them. The other device scans it with its camera, shows exactly what will change, and saves only after "Overzetten". The receiving device keeps its own phone type.
- **Read along on another device** ("Lees deze stap op een tablet of tweede gsm" under every step, `#/overzetten/naar/<mission>/<step>`): the same QR code, which also opens that step on the tablet. This solves the "instructions and settings on the same screen" problem.
- Safety: a code works for 30 minutes; bank numbers always come from our own list (only the bank's id travels, except for "Een andere bank"); every field is checked and limited; the receiving screen warns that ZekerOnline never sends such a code by message; the data is removed from the address bar and history entry right away.
- Known limit: on iPhone and iPad, a home-screen icon has its own storage, separate from Safari; the receiving screen says so.
- `npm run check:transfer` (round trip, expiry, hostile links, merging), also in CI. QR library: `uqr` (MIT).

## What's new in 0.7

- **Tester feedback** under every step ("Klopt iets niet, of is het onduidelijk? Laat het ons weten."): the tester picks what goes wrong, may add a note and a name, and taps "Verstuur". The report (mission, step, choice, phone type, system, browser, screen and text size) is emailed to the maker through FormSubmit (`src/config.ts` holds FormSubmit's random string, not the address); if sending fails, the tester can retry. No emergency-card data is ever included. The About screen and intro say so. See TESTING.md for the one-time FormSubmit activation.
- **itsme and MyGov.be**: the itsme mission became "Uw digitale sleutel: itsme of MyGov.be", with a choice (itsme, MyGov.be, both, neither): the difference, checking it's the real app, your own code, signing in with a QR code (only on a site you opened yourself), confirming only what you started, lost phone, new phone, fake messages. The government and eID missions mention MyGov.be; the emergency card shows "MyGov.be uitzetten: mygov.be" for MyGov.be users.
- Version number in one place: `src/config.ts`.

## What's new in 0.6

- **Search** (`#/zoeken`): a big "Waar zoekt u hulp bij?" field at the top of the home screen.
  - Finds missions, emergency situations, phone numbers and other screens, in people's own words: everyday keywords per item live in `src/content/keywords.ts`.
  - Forgiving: accents and capitals don't matter, plurals are folded, word starts and compound parts match, and small typos still match ("wachtwoort", "whatsap").
  - Urgent words ("gestolen", "gehackt", "geld overgeschreven", "virus") put the matching "Er ging iets mis" situation first; those situations link straight to their steps (`#/hulp/<id>`).
  - Runs on the phone only. Nothing typed is sent or stored; the last query is kept in memory so "back" returns to it.
  - No results: suggestions, the scam check and 1700.
  - `npm run check:search` runs 44 real queries; CI runs it on every pull request. Add a case there when a tester's search finds nothing useful.

## What's new in 0.5

Fixes from the first test round of 0.4 (6 findings):

- Scam rule 5 now says when it applies (money, a code, data, an app, haste or secrecy) and whom to call back on which number (bank, family, company or government, police). The same vague "Twijfelt u?" lines elsewhere were made concrete.
- Password storage tip no longer reads as if one password everywhere is allowed; it is now a tip (phone and booklet) plus a separate warning.
- Every end screen shows "Opdracht klaar: <mission title>", and end texts no longer say "dit" or "deze" without saying what.
- Breach check: "Verander wat gelekt is" became "Geef gelekte wachtwoorden een nieuw wachtwoord", with an order, a path, and a note that Belgian banks don't use passwords.
- Fake "your computer is infected" screen: separate numbered steps for Windows and Mac (Esc, Alt+F4 or Cmd+Q, Task Manager or Force Quit, power button), and what to do with "restore pages". Also added as a seventh situation under "Er ging iets mis".
- AI apps: Claude (Anthropic) and Mistral (Le Chat/Vibe) added.
- New: numbered lists (`list` block with `ordered: true`).

## What's new in 0.4

- All 44 missions now follow the step pattern: where you start, what may be asked and why that is fine, one tap per line, and a green "Gelukt als" note that says what success looks like (new `ok` block).
- Every mission reviewed for content, not just style. Main changes:
  - "Vind uw gsm terug" became "Bescherm uw gsm tegen verlies en diefstal": find-my plus theft protection (iPhone Stolen Device Protection, Android Diefstalbeveiliging), the IMEI number, and a clear order of what to do when it is gone.
  - The emergency card now has a "Gsm kwijt of gestolen?" block: the find-my address for your phone, the itsme block page and "call your provider".
  - "Wat uw bank nooit vraagt" now covers spoofed caller ID and how to call back safely (hang up, wait or use another phone, the number on your card).
  - Name check: continuing after a warning usually means no refund; changed account numbers from suppliers.
  - Payment apps: Payconiq is now Bancontact Pay, plus Wero; read amount and shop before confirming in the bank app.
  - Computer: Windows 10 free updates until 12 Oct 2027 need a Microsoft account sign-in every 60 days; how to get out of a fake "your computer is infected" screen.
  - Browser: turn on the browser's own phishing protection; the Safeonweb extension explained (green, orange, red).
  - Photos: find and lock away photos of ID cards, bank cards and codes; photo backup moved to the backup mission (no duplicate).
  - Backup: WhatsApp chat backup added.
  - SMS and calls: iOS 26 labels ("Screen onbekende afzenders"), what to do if you already tapped a link (also in fake mails).
  - Identity card: "Mijn dossier" shows who looked at your data in the National Register.
  - Removed Google "Resultaten over jou" (not available in Belgium); the right-to-be-forgotten form instead.
  - Insurance: when the bank must refund, and Ombudsfin if it refuses.
  - Facebook: backup codes, "view as" check for oversharing, facebook.com/hacked for a taken-over account.

## What's new in 0.3

- First-visit introduction (`#/welkom`): what ZekerOnline is, how it works, what it never does, and which phone you have. (Six short screens since 0.26.)
- New first-run order: emergency card and a fixed place for reserve keys first, then scam rules, the phone, email, bank, WhatsApp, SIM PIN.
- Emergency card: choose your bank from a list (13 Belgian banks with their official fraud lines, from the police/Febelfin list), or type another; one tap puts Fraudstop, your bank, your trusted person and DOC STOP in your contacts (a vCard made on the phone); the printable card uses the same number list as the app.
- The bank mission "Bewaar het echte nummer van uw bank" is merged into the emergency card.
- Bank missions link straight to your bank's official app in the App Store or Play Store.
- Settings paths are shown one tap per line; long words wrap instead of running off the screen. The automated walk-through now fails on any overflow at 390, 320 and 260 pixels wide.
- On-device system check in the updates mission (iOS version from Safari's own version number; Android version through User-Agent Client Hints). Never says "safe".
- The 12 first-run missions rewritten with the full step pattern: where you start, what may be asked (and why typing a code yourself is fine), one tap per line, what success looks like.

## What's in 0.2

- **Home screen**: the "digital home" with nine rooms, one "next step", and three buttons that are always there.
- **Room screens**: every room lists its missions with their status (done, busy, not yet, not needed).
- **45 missions** in nine rooms (`src/content/missions/`, one file per room):
  - **Voordeur**: own email password, second lock on email (with backup codes), who can get into your email, mobile number and SIM PIN, Apple/Google account check, breach check.
  - **Ramen**: updates, screen lock, find my phone, clean up apps (remote-access apps), computer (Windows/Mac), browser, home wifi, smart devices.
  - **Kluis**: the bank's real number, payment notifications, limits and card settings, what a bank never asks, the name check on transfers, payment apps and webshops, investment and crypto fraud.
  - **Brievenbus en telefoon**: three scam rules and a family code word, WhatsApp, spam texts and calls (Bel-me-niet-meer), fake emails.
  - **Woonkamer**: Facebook, Instagram/TikTok/LinkedIn, second-hand sites, oversharing, fake friend accounts.
  - **Bureau**: AI apps (training and memory settings), what never goes into a chatbot, photos in the cloud, location and permissions.
  - **Gemeentehuis**: itsme, government sites (My eBox, Mijn Burgerprofiel, MyMinfin), protecting your ID card (DOC STOP).
  - **Zolder**: old accounts, GDPR letters (access, erasure, no marketing) to copy, what the internet knows about you.
  - **Noodkit**: emergency card, backups, recovery keys, digital legacy, insurance.
- **Mission features**: a question before the steps where guides differ (email provider, computer, browser, app); "I don't use this" for optional missions; iPhone/Android variants; copyable letters.
- **Is dit oplichting?**: five yes/no questions and a cautious verdict. Never says "safe".
- **Er ging iets mis**: six situations with numbered actions (Fraudstop 078 170 170, DOC STOP, police, Safeonweb, 1700).
- **Houdt iemand u in de gaten?** (`#/bekeken`): a discreet page for people who fear a partner or relative is watching them. Not stored anywhere, with a "Snel weg" button.
- **Over De Huisbewaarder**: the "we will never" promise, privacy, choice of iPhone/Android, reset.

All guides are marked `checkedOn: null` until tested on real phones (see TESTING.md).

## Run it

```bash
npm install
npm run dev            # local dev server
npm run build          # installable PWA in dist/ (service worker, offline)
npm run build:preview  # one self-contained HTML file in dist-preview/, to look at a version before it's live (list the changed steps in src/preview.tsx)
```

`dist/` is a plain static site. Any static host works: Cloudflare Pages, GitHub Pages, Netlify. Routes use the URL hash, so no server rewrites are needed.

## Project layout

```
src/
  content/          all text and facts: edit here to change what users read
    missions/       the missions, one file per room; index.ts has the house rules and the first-run order
    emergency.ts    the "Er ging iets mis" situations and actions
    numbers.ts      Belgian numbers that are the same for everyone
    rooms.ts        the nine rooms
    types.ts        the content model
  screens/          one file per screen
  components/       Blocks (renders mission content), Icon, BottomNav
  storage.ts        local state (localStorage, versioned); nothing leaves the device
  platform.ts       iPhone / Android detection, overridable by the user
  router.ts         hash routes: #/, #/kamer/<room>, #/missie/<id>, #/oplichting, #/hulp, #/noodkaart, #/bekeken, #/over
```

## Adding a mission

1. Add a `Mission` object in `src/content/missions.ts` and include it in `MISSIONS`.
2. Follow the house rules: explain **why** (`why`), **what changes** (`changes`) before anything changes, and **how it works afterwards** (`doneText`). One idea per step. Never ask for a password or code.
3. Put platform-specific instructions in `ios` and `android`. On a computer, both are shown.
4. Leave `checkedOn: null` until you have walked through it on a real iPhone and a real Android phone. Then set the date.
5. Add it to `FIRST_RUN` if it belongs in the fixed first-run order.

## Before showing it to anyone

- [ ] Walk through every mission on a real iPhone and a real Android phone (ideally Samsung, the most common brand). Fix any menu names that differ, then set `checkedOn`.
- [ ] Check every number in `numbers.ts` and `emergency.ts` against the official source.
- [ ] Have one or two people outside IT try it while you watch, without helping.

## Design choices

- Atkinson Hyperlegible font, self-hosted (no request to Google Fonts).
- Body text at least 17 px, buttons at least 56 px high, high contrast.
- Every status has a word as well as a colour.
- No logos of other companies; settings paths are described in words.

## Hosting

Every push to `main` deploys to https://dehuisbewaarder.be/ through `.github/workflows/deploy.yml`. Pull requests are type-checked and built by `.github/workflows/check.yml`. On a free GitHub plan, Pages needs a public repository.

The domain dehuisbewaarder.be is registered at Vimexx and connected in the repository's Settings › Pages. No `CNAME` file is needed, because a workflow publishes the site. The DNS records:

| Name | Type | Value |
| --- | --- | --- |
| @ | A | 185.199.108.153, 185.199.109.153, 185.199.110.153, 185.199.111.153 (four records) |
| www | CNAME | robbegithub.github.io. |
| _github-pages-challenge-RobbeGithub | TXT | the code from github.com/settings/pages |

- **Verify the domain first** (github.com/settings/pages, the account's settings, not the repository's), and only then connect it in the repository. That keeps others on GitHub from using the domain. The TXT record must stay. Done on 25 December 2026.
- **Connecting a domain can take days.** On 24 and 25 December 2026 GitHub reported `NotServedByPagesError` although every record was right; others had the same in the autumn of 2026. Don't keep removing and adding the domain.
- **Enforce HTTPS must stay on.** On http the app can't be saved on a phone, and the browser keeps the data apart from https.
- **Never let the domain expire.** Someone else could take it over and imitate the app.
- The repository still has the app's first name (ZekerOnline). Leave `public/hier-woont-de-huisbewaarder.svg` where it is: a phone that saved version 0.24 at the old address looks for that picture, and then shows the way to the new address.

## Testing

See [TESTING.md](TESTING.md). Guides that don't match a real screen can be reported with the "Uitleg klopt niet met mijn scherm" issue form.

## Licence

© 2026 Robbe Sterckx. See [NOTICE](NOTICE).

- **Texts** (missions, explanations, emergency situations in `src/content/`): [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). Anyone may reuse them, for example a digibank or Safeonweb, if they name "De Huisbewaarder, Robbe Sterckx" and share changes under the same licence.
- **Third-party components** (Preact, uqr, Workbox: MIT; Atkinson Hyperlegible: SIL OFL 1.1): their notices are generated into `public/THIRD-PARTY-NOTICES.txt` on every build and served with the app.
- **Code**: [EUPL-1.2](LICENSE), the European Union Public Licence. Anyone may use, study, change and share the code. Anyone who offers a changed version to others, including as an online service, must share their changes under the same licence. The EUPL has official versions in all EU languages, including Dutch, and is compatible with the GPL and AGPL.
