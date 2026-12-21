# ZekerOnline

A free, step-by-step digital safety companion for people who are not tech-savvy. Dutch (Belgium), addressing users as "u".

Live test version: https://robbegithub.github.io/ZekerOnline/

Version 0.1 is a proof of concept: a web app that can be added to a phone's home screen. Everything stays on the device: no accounts, no server, no tracking.

## What's in 0.1

- **Home screen**: the "digital home" with nine rooms, a single "next step", and three buttons that are always there.
- **Four missions**, chosen so that nobody can lock themselves out:
  1. `noodkaart`: make an emergency card (national numbers plus your own bank and trusted person), printable.
  2. `oplichting`: the three rules against scams, practice messages, a family code word.
  3. `updates`: phone updates, automatic updates, app updates, end-of-support check.
  4. `schermslot`: screen lock code, fingerprint or face, auto-lock.
- **Is dit oplichting?**: five yes/no questions and a cautious verdict. Never says "safe".
- **Er ging iets mis**: pick what happened, get numbered actions (Fraudstop 078 170 170, police, Safeonweb, 1700).
- **Over ZekerOnline**: the "we will never" promise, privacy, choice of iPhone/Android, reset.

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
    missions.ts     the missions (house rules at the top of the file)
    emergency.ts    the "Er ging iets mis" situations and actions
    numbers.ts      Belgian numbers that are the same for everyone
    rooms.ts        the nine rooms
    types.ts        the content model
  screens/          one file per screen
  components/       Blocks (renders mission content), Icon, BottomNav
  storage.ts        local state (localStorage, versioned); nothing leaves the device
  platform.ts       iPhone / Android detection, overridable by the user
  router.ts         hash routes: #/, #/missie/<id>, #/oplichting, #/hulp, #/noodkaart, #/over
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
