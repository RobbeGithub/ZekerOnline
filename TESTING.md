# Testing ZekerOnline

Four kinds of testing, in this order. The first two matter most: a wrong guide can confuse or lock out the very people this app is for.

## 1. Get the app on a phone

**Online (best).** Every push to `main` builds the app and puts it on GitHub Pages: https://robbegithub.github.io/zekeronline/. Open that address on the phone, then add it to the home screen:

- iPhone (Safari): share button › **Zet op beginscherm**.
- Android (Chrome): menu ⋮ › **App installeren** or **Toevoegen aan startscherm**.

**On your own network, while editing.** Run `npm run dev -- --host` and open the "Network" address on a phone on the same wifi. Installing and offline use only work over HTTPS, so test those online.

## 2. Check every guide on real phones

Set each phone's language to **Nederlands (België)** first: menu names depend on it.

For every mission, on every phone:

1. Follow each step literally, as someone who has never seen the settings would.
2. Do the words in the app match the words on the screen? Is the path complete? Is anything missing in between?
3. Write down: phone model, system version, the mission and step, what was different. Take a screenshot.
4. Fix the text in `src/content/missions.ts`, or open an issue with the **Uitleg klopt niet met mijn scherm** form so others (family, testers) can report the same way.

A mission is "checked" when it works on at least: one iPhone on a recent iOS, one Samsung (usually the most common Android brand), and one other Android phone. Then set `checkedOn: 'YYYY-MM-DD'` on that mission and note the devices in a comment above it. The app stops showing "proefversie" for that mission.

Where to find phones: your own, family and friends, a phone shop, or a digibank. The Android emulator in Android Studio shows stock Android (Pixel), which helps, but does not replace a Samsung.

## 3. Check the facts

Every number in `src/content/numbers.ts` and `src/content/emergency.ts` against its official source:

| Fact | Source |
| --- | --- |
| Fraudstop and Card Stop, 078 170 170 | Febelfin, and your bank's website |
| 112 and 101 | Belgian government (112.be) |
| 1700 for a digibank | Vlaamse overheid (vlaanderen.be/digibanken) |
| suspicious@safeonweb.be | Safeonweb (safeonweb.be) |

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
- **Over ZekerOnline › Alles wissen** really clears progress and the emergency card.
- Chrome DevTools › Lighthouse: accessibility score, and no errors in the console.
