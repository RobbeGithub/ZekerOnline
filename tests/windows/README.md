# Windows without a Windows computer

A job on GitHub's Windows 11 machine (free for public repositories) that installs Dutch and reads Microsoft's own words from Windows, and Google's from Chrome. It never runs with a release. Start it on GitHub (Actions > Windows words (on demand) > Run workflow), or push to the branch `windows-test`. It takes about 10 minutes.

- **`words.py`**: the Settings, Task Manager and older parts of Windows. Add a word in `WANT` (English word, our word).
- **`pak.py`**: Chrome, from its language file. It opens Edge's too, but Edge keeps its menu words somewhere else (tried on 27 December 2026: none of them found). Add a word in `BROWSER`. It also runs here, on Chromium: `python3 tests/windows/pak.py /opt/pw-browsers/chromium-*/chrome-linux64/locales`. Chrome on a phone has its own words, which aren't in these files.

Results are the lines with `@@` in the log of the job: `gh api repos/RobbeGithub/ZekerOnline/actions/jobs/<id>/logs`.

What it can't show: Windows 10 (GitHub has no such machine), the offer of extra updates for Windows 10, and the app Windows-beveiliging. A word in these files proves that Microsoft uses it, not on which screen it is.
