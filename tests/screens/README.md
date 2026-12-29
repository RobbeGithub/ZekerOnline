# Screen tests

Playwright (Python) walk-throughs of the built app at phone widths. They catch text running off the screen, console errors and broken flows. The npm checks (`check:search`, `check:transfer`, `check:scam`, `check:checkup`, `check:helper`, `check:practice`, `check:sources`, `check:menus`, `check:glossary`) run in CI; these screen tests run by hand before each release.

## Set up once

```
pip install playwright pypdf opencv-python-headless zxing-cpp --break-system-packages
python3 -m playwright install chromium
```

## Run everything, once, before a release

```
npm run build && bash tests/screens/all.sh
```

This starts and stops the preview server itself, runs two scripts at a time and ends with `ok` or `LOOK` for each. Details are in `results/`. Don't build while it runs.

## Run one script

While building, run only the script for the screens you changed, at one width.

From the repository root:

```
npm run build
npx vite preview --port 4173 &      # the tests expect the app at http://localhost:4173/
npm run test:missions               # writes missions.json, practice.json and topics.json for the scripts below
cd tests/screens
python3 walk.py 390                 # every mission, every choice, both platforms; also 320 and 260
python3 searchwalk.py
python3 transferwalk.py             # QR code is decoded with ZXing
python3 installwalk.py 390           # the icon on the home screen, with Chrome's own check whether the app can be installed; --shots
python3 introwalk.py 390             # the introduction in six screens: first visit, back, skip, text size, solid buttons, no motion; --shots
python3 scamwalk.py                 # "Is dit oplichting?"; --shots saves screenshots in shots/, --quick skips most senders
python3 checkupwalk.py 390           # yearly check-up, reminder, and every kind of screen in A+ and A++
python3 helperwalk.py 390            # asking for help, and every step as the helper sees it; --quick, --shots
python3 practicewalk.py 390          # whole rounds in the practice corner; --quick, --shots
python3 learnwalk.py 390              # "Leren": every topic, wrong and right answers, old links and ticks; --shots
python3 stepwalk.py 390              # going through a task: back button, no bank, remembered answers, old progress, after twelve; --shots
python3 menuwalk.py 390              # every drawn menu in two text sizes, brands, the helper's screen; --shots
python3 feedbackwalk.py             # FormSubmit is mocked, nothing is sent
python3 glosswalk.py
python3 readwalk.py                 # speech is mocked
python3 printwalk.py 390,320,260 --pdf
```

Each script ends with a line like `problems 0 errors []`. Anything else needs a look.

`printone.py` renders one printout to PDF, for looking at the layout:

```
python3 -c "from printone import render, state; render('#/overzicht', 'pdf/overview.pdf', state())"
```

Stop the preview server afterwards: `pkill -f "vite preview --port 4173"`.

## Good to know

- The service worker reloads the page once when a new version is installed. Every script must wait for `navigator.serviceWorker.controller` before it goes on; without that, it now and then fails on its first page.
- `overflow_js.txt` is the overflow detector shared by all scripts. It skips `.sr-only` elements.
