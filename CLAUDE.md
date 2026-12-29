# Working on De Huisbewaarder

The app was called ZekerOnline until 24 December 2026. Only the repository, the storage key and the log's older entries still use that name.

Notes for Claude, so a new session can pick up where the last one stopped. Read this file first, then `CONTENT.md`, then the latest entries of the project log `claude/safehome-log.md` (claude.ai Project "safeHOME").

## How we work

- Owner: Robbe Sterckx (GitHub RobbeGithub). He works alone, without funding; he is an IT admin and former software engineer. Claude writes the code and the content. Robbe tests on his Android phone (Brave, large text), decides what comes next, and shows the app to people.
- Talk with Robbe in English. The app is in Dutch (Belgium), and addresses the user as "u".
- When Robbe reports test findings, collect them and **don't fix them until he says so**.
- **No clutter** (Robbe, 24 December 2026): the main purpose is securing people's assets. `CONTENT.md` says what goes where.
- He usually picks the next feature from the open list in the log. Propose an order with a short reason, then build what he chooses.
- After a release, tell him in a few lines what changed and what to check on his phone. He reads on a phone: keep it short.

## Trust rules (never break these)

- De Huisbewaarder never asks for passwords or codes, never phones users, never offers remote access.
- All data stays on the device (localStorage). Only what the person sends themselves leaves the phone: a feedback report, or a message that asks someone they trust for help. That message never has anything from the emergency card in it.
- No ads, no data sales, no affiliate links.
- The scam check never says "safe".

## Code map

- `src/content/`: missions (one file per room in `missions/`), emergency situations, numbers, banks, rooms (with `why`, the text at the top of a room: update it when the room's missions change), glossary, search keywords. Types in `content/types.ts`.
- `src/screens/`: one file per screen. `src/router.ts` has the hash routes (`#/missie/<id>`, `#/afdrukken/<id>`, `#/afdrukken/leren/<topic>`, `#/overzicht`, `#/belangrijkste`, `#/zoeken`, `#/woorden`, `#/overzetten`, `#/ontvang/<payload>`, `#/hulp/<id>`, `#/oplichting/<bericht|telefoon|plakken|vragen>/<sender or group>`, `#/controle/<1-8|klaar>`, `#/tekst`, `#/oefenen/vraag`, `#/vraaghulp/<id>/<step>`, `#/helpen/<id>/<step>/<phone>/<choice>`, `#/noodkaart`, `#/over`, `#/welkom/<1-6>`, `#/uitleg`…).
- `src/screens/MissionScreen.tsx`: every step is an entry in the browser's history (the address stays the same), so that the phone's back button goes to the previous step. `readOnly` on a step gives the button "Verder". `choiceFor` in `src/helper.ts` gives the answer to a mission's question, also when it was given in another mission: never read `s.choices[id]` directly. `src/mybank.ts` fills in `{bank}` and `{bankcontact}`, and knows the person's own provider (`ownProvider`). After the most important ones (`FIRST_RUN`, thirteen since 0.29.10; the reasons for their order are in `missions/index.ts`, and `NEXT` comes right after them): `#/belangrijkste` (`Milestone.tsx`); until then that address shows the list of them (`Important.tsx`). Test: `tests/screens/stepwalk.py`.
- **Changing the order or number of steps in a mission?** Saved progress is a step number. Raise `STEPS_REV` in `src/storage.ts` and add the mission under that number to `NEW_STEPS` in `src/content/moved.ts`, so that nobody who is halfway skips something important. Look at `step` in `src/content/checkup.ts` too.
- `src/skipped.ts`: a skipped step keeps the mission open ("Bijna klaar"), until it's done or "niet nodig voor mij". A step whose text says that some people may skip it gets `skips` (types.ts), so that there's a button for it; `later: true` if they still have to do it one day, `help: true` to open the box of "Ik zit vast" first (someone doesn't know a code).
- `current` in the saved state: the mission someone is in the middle of. The first screen shows it on top ("U was hiermee bezig"), also when it isn't the next one in the order. Only `MissionScreen.tsx` changes it: set on every step, gone when finished, with "Later", or when only skipped steps are left.
- `src/content/providers.ts`: the numbers to have a simkaart blocked, only from the providers' own sites. Same care as the bank numbers.
- A block of type `more` hides extra help behind a button. `flat()` in `types.ts` puts it back in its place, for paper and for the checks. `notFor` on a block leaves it out for some answers.
- `src/components/Blocks.tsx` renders mission blocks on screen; `src/screens/PrintMission.tsx` (`PaperBlock`) renders the same blocks for paper; `src/components/HelperBlocks.tsx` shows them on a helper's phone, without buttons that act on that phone. **A new block type needs all three.**
- `src/storage.ts`: state in localStorage key `zekeronline:v1` (never rename it: everyone would lose their progress), merged with a base state on load. New fields need a default there. `src/keep.ts` asks the browser to keep it; deleting cookies still clears it, and Safari does so by itself after a week without a visit. `src/transfer.ts` validates everything that travels by QR code: add new fields there if they should travel.
- The app lives at https://dehuisbewaarder.be/ (GitHub Pages, domain at Vimexx; DNS and warnings in `README.md`, "Hosting"). Robbe's decision: that address is the baseline, so don't build anything for the old GitHub address. Leave `public/hier-woont-de-huisbewaarder.svg` in place.
- The name is always "De Huisbewaarder", with a capital D, also in the middle of a sentence. Only the icon on the phone says "Huisbewaarder".
- `src/install.ts` + `src/screens/Install.tsx` (`#/startscherm`): the icon on the home screen. Call it "op uw startscherm zetten" (iPhone: "beginscherm"), not "installeren", because we teach people to get apps only from the shop. The icons in `public/*.png` are made from `icon.svg`; change them together. Test: `tests/screens/installwalk.py`.
- `src/screens/Intro.tsx` (`#/welkom/<1-6>`): the introduction, six screens with one idea each. It must fit on one phone screen, buttons included, and nothing may move on by itself. Everything else about how the app works goes on `src/screens/HowItWorks.tsx` (`#/uitleg`). Test: `tests/screens/introwalk.py`.
- `src/search.ts` + `src/content/keywords.ts`: on-device search. New screens go in `SCREENS`, with a test query in `scripts/search-check.ts`.
- `src/content/senders.ts` + `src/scam.ts`: "Is dit oplichting?" (screens `ScamCheck`, `ScamPaste`, `ScamQuestions`; shared parts in `components/ScamParts.tsx`). Only add an address found on the organisation's own site or an official source. New kinds of messages: first a case in `scripts/scam-check.ts`, then the rule.
- `src/checkup.ts` + `src/content/checkup.ts`: the yearly check-up. "Ja" must always mean "still in order". `scripts/reminders.mjs` makes the calendar files at build time (`public/herinnering/`, not in git).
- `src/helper.ts`: asking for help (screens `AskHelp`, `Helping`). The helper's screen may never write to the state: it runs on someone else's phone.
- `src/practice.ts`: the practice corner, in two parts with a green tick each. "Leren": 14 topics in `src/content/topics.ts` (screen `Learn`; on paper `PrintTopics`, `#/afdrukken/leren`). "Oefenen": the questions in `src/content/practice.ts` (screen `Practice`). The rules for a new topic or question are at the top of the content files. Every question belongs to a topic. Keep the number of questions per level a multiple of five.
- `src/content/moved.ts`: missions that became a topic. Moving another one? Add it there: old links, QR codes and finished missions keep working.
- `src/content/sources.ts`: per mission where the explanation comes from, and when it was last checked. It's shown in the app, so it must be true: update it whenever you check or change a mission.
- **What isn't confirmed yet never shows in the app** (Robbe, 26 December 2026). It's in `claude/to-confirm.md` in the Project: the one list of menu words and facts that still need a real phone or an official source. Add to it whenever you write something you couldn't confirm, and take a line out as soon as it's confirmed or corrected.
- **No instructions per brand of phone** (Robbe, 28 December 2026): one explanation that works on every Android phone. How: `CONTENT.md`. `check:menus` guards it.
- `src/menus.ts` + `src/components/MenuPath.tsx`: drawn menus, for path blocks with `drawn` set. The drawing comes from the path's text; what it understands is at the top of `menus.ts`. First check every word against the maker's own Dutch help page or a real phone: about one in three paths had an outdated word. Can't confirm it with the maker's page or two independent guides? Leave it undrawn and add it to `claude/to-confirm.md` in the Project. "Instellingen" of an app needs `drawn: { app: '…' }`, or start the path with "Open WhatsApp" or "Instellingen van WhatsApp". Robbe's phone is a OnePlus (OxygenOS), normally in English; he can set it to Dutch for a check. OnePlus often has its own words ("Installatiebronnen", "Toegankelijkheid en gemak"). The plan for the other paths is in the project log (23 December 2026).
- `tests/iphone/` + `.github/workflows/iphone.yml`: Apple's Simulator on GitHub's Macs, on demand (push to the branch `iphone-test`). It looks up Apple's own Dutch words for iOS 26 and 27, and walks through the Settings and our app in Safari. `mac.py` does the same for the Mac. **Check every new iPhone or Mac word with it.** Read the results in the job's log: the artifacts can't be downloaded from Claude's workspace.
- `tests/windows/` + `.github/workflows/windows.yml`: the same for Windows 11 and Chrome (push to the branch `windows-test`). Chrome's words can also be read here, from the test browser: `python3 tests/windows/pak.py /opt/pw-browsers/chromium-*/chrome-linux64/locales`. Edge's can't be read.
- `tests/android/` + `.github/workflows/android.yml`: standard Android 14 and 16 in Dutch, on Google's emulator (push to the branch `android-test`, about 10 minutes). It tries every search word from our steps and says what comes up. **A new search word goes in `WORDS` there first.** Samsung, OnePlus and other brands differ: those need a real phone.
- Words of standard Android (other brands than Samsung and OnePlus): compare them with Android's own Dutch, `raw.githubusercontent.com/LineageOS/android_packages_apps_Settings/lineage-23.1/res/values-nl/strings.xml` (English in `res/values/`).
- Text size: `src/textsize.ts` sets `data-text` on `<html>`. In `styles.css`, write text sizes as `calc(18px * var(--ts))` (headings: `var(--th)`), never as plain `px`, or they don't grow along. The paper styles are the exception.
- `src/speech.ts` + `src/components/ReadAloud.tsx`: read aloud. `collectUnits` decides what is read; new markup may need a selector there, and `data-say` gives an element its own spoken text.
- `src/config.ts`: `APP_VERSION`, feedback settings (FormSubmit random ID; Robbe's address is not in the code, but it is in two old commits).

## Release procedure

1. Bump `APP_VERSION` in `src/config.ts` and `version` in `package.json`, then `npm run build` (generates the third-party notices, type-checks, builds).
2. `npm run check:search`, `npm run check:transfer`, `npm run check:scam`, `npm run check:checkup`, `npm run check:helper`, `npm run check:practice`, `npm run check:sources`, `npm run check:menus`, `npm run check:glossary`. Look at the exit code of each one, not just the last line (0.26.1 failed on GitHub that way). New everyday words: review them, then `npm run check:glossary -- --accept`.
3. The full round of screen tests at 390, 320 and 260 px, once: `bash tests/screens/all.sh` (see "Testing without long waits"). Every line must say `ok`.
4. Look at new screens yourself (screenshots, PDFs for printouts), on a narrow phone width.
5. Add "What's new in <version>" to `README.md` and a checklist for the new feature to `TESTING.md`.
6. Commit as "<version>: <what>" and push to `main`. The deploy workflow runs all checks and then publishes to https://dehuisbewaarder.be/. Check it with `gh run list -R RobbeGithub/ZekerOnline --limit 1`. The shell can't reach the live site, and WebFetch couldn't either on 25 December 2026; the deployment's `environment_url` (`gh api repos/RobbeGithub/ZekerOnline/deployments/<id>/statuses`) shows the address GitHub uses.
7. Add a dated entry to the project log `claude/safehome-log.md`: what was built, the checks, and what Robbe should check on his phone. Update the version line under "Current status" and the open feature list.

## Testing without long waits

Robbe agreed to this on 23 December 2026, after 0.12 took too long.

- **While building:** test only the screens you changed, at one width. For example `python3 scamwalk.py 260 --quick`. 260 px shows most overflow; look at a screenshot at 390 px.
- **Finish everything first:** texts, styles, read aloud, version number. Then build once and run the full round once, in the background. Write README, TESTING and the log entry in the meantime.
- **Never build while a test runs.** The tests read `dist/` as they go, so the results don't count (0.12 lost a run to this).
- **One script fails?** Rerun only that script. Restart the full round only if you changed something that every screen uses.

## Things that bite

- The repository uses Git's SHA-256 object format. `git clone` works with git 2.43 or newer. `actions/checkout` doesn't, so the workflows check out with plain git commands.
- No regex lookbehind anywhere (iOS 15 can't load the app). CI greps the build for it.
- The service worker updates itself and reloads the page once (`src/main.tsx`). Tests wait for `navigator.serviceWorker.controller` first.
- A button never has only a symbol: always add a word ("A+" didn't tell Robbe it was about text size). And it must stand out (Robbe, 25 December 2026). The rule in `styles.css`: a blue edge or fill means you can tap it, solid blue means chosen or the main button, and what you can only read has a pale edge (`--line`). Exception: the room tiles on the home screen, where the edge shows the status (brown: "Bezig"). `introwalk.py` measures this on every kind of screen.
- Write Dutch, don't translate English (Robbe, 25 December 2026: "blote foto's" must be "naaktfoto's"). Read a new text once more only for this: would someone in Flanders say it like that? Slips found then: "zet goed in" (stel goed in), "vragen die u miste" (fout had), "een scherm zegt", "vraagt niets van u", "vandaag" for "tegenwoordig", and verbs split in two ("open gaat", "stuk gaan", "aan staat"). The words we chose: "hang op", "ziekenfonds", "alarmsignaal", "opdracht". The full list is `claude/taalcontrole.md` in the Project.
- Missions are also printed. Write instructions that work on paper too: "kies: echt, of oplichting?" rather than "tik op wat u denkt".
- A web page can't open Android's settings, only apps that allow it. For the password list on Android, link to Google's own app in the Play Store (`GOOGLE_PASSWORDS` in `voordeur.ts`; the icon is called "Wachtwoorden"), not to passwords.google.com, which opens a website. And test the exact search word on a phone: OnePlus finds "Wachtwoordmanager" with "wachtwoord" or "manager", not with the whole word (26 December 2026).
- Menu words change without notice (Google renamed the tab "Beveiliging" to "Beveiliging en inloggen"). Search for the word in all missions, not only in the one you're working on.
- Facts change (bank numbers, menu paths, app names, dates). `claude/to-confirm.md` in the Project lists what still has to be confirmed.
