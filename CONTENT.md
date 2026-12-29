# Writing a mission

Texts in `src/content/` are © Robbe Sterckx under CC BY-SA 4.0 (see NOTICE). Don't copy texts from other websites into a mission: write your own, and link to the source.

Rules for every new or changed mission in `src/content/missions/`. The checks in CI (`npm run check:*`) enforce part of this; the rest is for the writer.

## What goes where

The main purpose of De Huisbewaarder is securing people's assets. Ask this about every new idea, so the app stays small:

- **Does it lock something?** (a setting, a password, a limit, a back-up) Then it's a mission, preferably a line or a step in an existing one.
- **Does it teach a trick of scammers?** Then it's a topic in the practice corner (`src/content/topics.ts`), or a question there.
- **Is it for after something happened?** Then it goes in "Er ging iets mis" (`src/content/emergency.ts`).
- **None of these?** Leave it out.

## Every step that changes something

1. **Where you start**: the app or screen, and how to open it.
2. **What may be asked first, and why that's fine**: a code, a password, a confirmation. Typing a code yourself, on a page you opened yourself, is fine. Passing a code on to someone is never fine.
3. **The path, one tap per line** (`path` block). Use the exact button names when they are the same on every phone.
4. **What success looks like** (`ok` block, shown as "Gelukt als: …").

**First the way there, then what to do there** (29 December 2026): someone who hasn't opened the screen yet can't picture "tik erop en kies ‘Afmelden’". The reason comes before the path, the explanation of the screen after it.

**Nothing to do, only to read?** Set `readOnly: true` on the step. The button then says "Verder" instead of "Gelukt, volgende".

**Before anything that can lock someone out** (a password, a lock, a restart): first the way back on paper, then the change, and the reserve codes right after it. And say what to do when they don't know the old password or code.

**The person's own bank:** write `{bank}` in a `p` or an `example`, never the name of one bank as an example.

These four parts are the minimum. "Op dezelfde pagina staat vaak …, zet het aan" isn't a step (Robbe, 27 December 2026: "way too concise"): people need to know which page, which word, and what they should see.

**One explanation for every Android phone** (Robbe, 28 December 2026: "I do not want brand specific instructions"). Never "Samsung: …, andere merken: …". Where menus differ, write a numbered list instead of a path:

1. "Open Instellingen. Tik bovenaan op het vergrootglas of het zoekvak, en typ: …" (one short word that works everywhere);
2. which line to tap: say what it does, with two or three names it can have, without saying on which phone;
3. what to do there, and how to see that it worked;
4. below the list: where to look when the search finds nothing.

Does one name fit almost everywhere? Then a path is fine, with the other name between brackets: "Gedownloade apps (soms: ‘Geïnstalleerde apps’)". Something that only one brand has is left out, or described so that it can be skipped. `check:menus` fails on a brand name in a step. The names per brand that we know are still useful for choosing those examples: they are in the comments and the project log.

## Words

- Every "dit", "deze", "het" or "ze" has its subject on the same screen. End screens show the mission title, but don't lean on it.
- Never "Twijfelt u?" on its own: say what the doubt is about ("Vraagt een beller geld, een code of een app?").
- Every "bel terug" says which number and where to find it (the noodkaart, contacts, the real website, 101). **Never send people to their bank card for a number** (Robbe, 27 December 2026): most cards don't have it, and someone could type the card number or the CVC code instead.
- **Never restart a phone, or start something that does (an update), before the person has tried the codes** (Robbe, 29 December 2026). After a restart only the code opens the phone, not a finger or face, and the simkaart may ask for its pincode. Who forgot the code can only have the phone wiped. Say how to try the code safely, at most three times, and what to do when they don't know it. Rather look at a setting than restart.
- Difficult words get a plain explanation in `src/content/glossary.ts`. They are then underlined automatically, the first time per screen, in every mission. `npm run check:glossary` fails when a mission uses:
  - an abbreviation, brand-like word or word with digits that has no explanation (or isn't in its `ALLOW` list of names everyone knows);
  - any word that hasn't been reviewed yet. Explain it in the glossary, or, if it's an everyday word, run `npm run check:glossary -- --accept` to add it to `scripts/known-words.txt`.
- Explanations: at most three short sentences, "u", and no new difficult words inside the explanation.

## Drawn menus

A path can also be shown as drawn phone screens: set `drawn: true` on the block, `drawn: { app: 'Facebook' }` when "Instellingen" is a screen of that app, `drawn: { inside: true }` when the first line is the screen where the person already is, or `drawn: { look: true }` when the last line is something to look at. A path in an app starts with "Open WhatsApp", or with "Instellingen van WhatsApp" when the person already has that screen open; then `drawn: true` is enough. Write the path in one of the forms at the top of `src/menus.ts`. Check every word first against the maker's own Dutch help page or a real phone.

## Practice corner

Topics ("Leren") are in `src/content/topics.ts`, questions ("Oefenen") in `src/content/practice.ts`; the rules are at the top of those files. In short: only facts that are already in the app with a source, never a newly invented web address, always explain why, and keep enough real messages in every level.

## Paper

Every mission can be printed (`src/screens/PrintMission.tsx`). Write instructions that work on paper too: "Lees elk bericht en kies: echt, of oplichting?" rather than "Tik op wat u denkt". Steps about the person's own phone ("tik op Instellingen") are fine: they follow those on the phone.

## Sources

Every mission has an entry in `src/content/sources.ts`: which sources were really used, and the day it was last compared with them. What isn't confirmed yet doesn't go in the app, but in the project document `claude/to-confirm.md`. The app shows the sources and the day on the first screen of the mission and on paper. Changed or checked a mission? Change the entry too. Never name a source you didn't use, and never move the date without checking. `npm run check:sources` fails on a mission without an entry, and names the checks that are more than six months old.

## Search

People search in their own words. Add everyday words, brand names and problem descriptions to `MISSION_KEYWORDS` in `src/content/keywords.ts`, and a real query to `scripts/search-check.ts`.

## Code

- A new block type needs a screen version (`src/components/Blocks.tsx`), a paper version (`PaperBlock` in `src/screens/PrintMission.tsx`) and a version for a helper's phone (`src/components/HelperBlocks.tsx`).
- No regex lookbehind (`(?<=`, `(?<!`): iOS 15 can't parse it and the whole app would fail to load. CI checks the build for it.
- Before pushing: `npm run build`, `npm run check:search`, `npm run check:transfer`, `npm run check:scam`, `npm run check:checkup`, `npm run check:helper`, `npm run check:practice`, `npm run check:sources`, `npm run check:menus`, `npm run check:glossary`.
