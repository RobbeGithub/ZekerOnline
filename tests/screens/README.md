# Screen tests

Playwright (Python) walk-throughs of the built app at phone widths. They catch text running off the screen, console errors and broken flows. The npm checks (`check:search`, `check:transfer`, `check:scam`, `check:glossary`) run in CI; these screen tests run by hand before each release.

## Set up once

```
pip install playwright pypdf opencv-python-headless --break-system-packages
python3 -m playwright install chromium
```

## Run

From the repository root:

```
npm run build
npx vite preview --port 4173 &      # the tests expect the app at http://localhost:4173/
npm run test:missions               # writes tests/screens/missions.json for printwalk.py
cd tests/screens
python3 walk.py 390                 # every mission, every choice, both platforms; also 320 and 260
python3 searchwalk.py
python3 transferwalk.py             # QR code is decoded with OpenCV
python3 scamwalk.py                 # "Is dit oplichting?"; add --shots for screenshots in shots/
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

- The service worker reloads the page once when a new version is installed. A test that fails once on the first page and passes on a rerun is usually that.
- `overflow_js.txt` is the overflow detector shared by all scripts. It skips `.sr-only` elements.
