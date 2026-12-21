# ZekerOnline

A free, step-by-step digital safety companion for people who are not tech-savvy. Dutch (Belgium), addressing users as "u".

Live test version: https://robbegithub.github.io/ZekerOnline/

Version 0.3 covers all nine rooms of the digital home: a web app that can be added to a phone's home screen. Everything stays on the device: no accounts, no server, no tracking.

## What's new in 0.3

- First-visit introduction (`#/welkom`): what ZekerOnline is, how it works, what it never does, and which phone you have.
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
- **Voelt u zich bekeken?** (`#/bekeken`): a discreet page for people who fear a partner or relative is watching them. Not stored anywhere, with a "Snel weg" button.
- **Over ZekerOnline**: the "we will never" promise, privacy, choice of iPhone/Android, reset.

All guides are marked `checkedOn: null` until tested on real phones (see TESTING.md).

## Run it

```bash
npm install
npm run dev            # local dev server
npm run build          # installable PWA in dist/ (service worker, offline)
npm run build:preview  # one self-contained HTML file in dist-preview/ for quick sharing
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

Every push to `main` deploys to https://robbegithub.github.io/ZekerOnline/ through `.github/workflows/deploy.yml`. Pull requests are type-checked and built by `.github/workflows/check.yml`. On a free GitHub plan, Pages needs a public repository.

## Testing

See [TESTING.md](TESTING.md). Guides that don't match a real screen can be reported with the "Uitleg klopt niet met mijn scherm" issue form.

## Licence

[EUPL-1.2](LICENSE), the European Union Public Licence. Anyone may use, study, change and share the code. Anyone who offers a changed version to others, including as an online service, must share their changes under the same licence. The EUPL has official versions in all EU languages, including Dutch, and is compatible with the GPL and AGPL.
