# An Android phone without a phone

A job on GitHub's machines (free for public repositories) that starts Google's own Android emulator in Dutch, for two versions of Android. It never runs with a release. Start it on GitHub (Actions > Android (on demand) > Run workflow), or push to the branch `android-test`.

- **`walk.py`** opens the pages of Instellingen that our steps go to, types every search word that we tell people to type, sets a lock and looks again (some lines only exist then), opens the app in Chrome, and gives a small test page permission to send notifications, to see how you take it away again. Results are the lines with `@@` in the log of the job; the screenshots are in the run on GitHub, under "Artifacts", for 14 days.

This is standard Android, as on a Pixel. Samsung, OnePlus and Xiaomi change the menus, so those need a real phone. What it can't show either: apps that ask for a phone number or an account (WhatsApp, itsme, bank apps, everything in a Google account).
