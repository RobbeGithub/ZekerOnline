# An iPhone without an iPhone

A job on GitHub's Macs (free for public repositories) that starts Apple's iPhone Simulator in Dutch, for iOS 26 and iOS 27. It never runs with a release. Start it on GitHub (Actions > iPhone (on demand) > Run workflow), or push to the branch `iphone-test`. It takes 10 to 20 minutes, or longer when GitHub has no Mac free ("not acquired by Runner": start it again).

- **`words.py`**: looks up Apple's own Dutch words in the system files, also for settings that the Simulator doesn't show. Apple has one Dutch, no separate version for Belgium. Add a word: in `WANT` (English word, our word) or `OURS`.
- **`mac.py`**: the same for a Mac, from macOS itself (26 and 27). It also prints all words of the pages we send people to (`SHOW`), and searches Safari's Dutch, because its windows have no English next to it.
- **`Walk/`**: walks through the Settings, opens De Huisbewaarder in Safari, and puts it on the home screen. It says which words are on every screen.

Results are the lines with `@@` in the log of the job. The screenshots are in the run on GitHub, under "Artifacts", for 14 days.

Not reliable yet: the last step of `test4HomeScreen` (adding the icon). It worked twice on iOS 26.5 and stopped at a different point in other runs, because the form comes up slowly. On iOS 27.2 it got as far as the button "Voeg toe".

What it can't show: Meldingen, Telefoon, Mobiel netwerk, Toegangscode, Software-update, iPhone-opslag, everything under an Apple account, and other apps such as WhatsApp. A word in the system files proves that Apple uses it, not on which screen it is. For that, a real iPhone stays the best check.
