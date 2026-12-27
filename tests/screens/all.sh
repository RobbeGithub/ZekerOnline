#!/usr/bin/env bash
# The full round of screen tests, once, on the finished build. Takes many minutes: run it in the background.
# Don't run `npm run build` until it's done: the tests read dist/ while they run.
#
#   npm run build && bash tests/screens/all.sh
#
# Results go to tests/screens/results/. The last lines show each script's outcome.
cd "$(dirname "$0")/../.." || exit 1
if curl -s -o /dev/null --noproxy '*' http://localhost:4173/; then echo "Something already runs on port 4173. Stop it first."; exit 1; fi
[ -f dist/index.html ] || { echo "No build yet: run npm run build first."; exit 1; }
before=$(find dist -type f -exec cksum {} + | sort | cksum)
npm run -s test:missions
node node_modules/vite/bin/vite.js preview --port 4173 --strictPort >/dev/null 2>&1 &
server=$!
trap 'kill $server 2>/dev/null' EXIT
sleep 2
cd tests/screens || exit 1
rm -rf results; mkdir -p results
run() { local name=$1; shift; python3 "$@" > "results/$name.txt" 2>&1; echo "exit $?" >> "results/$name.txt"; }
# Two at a time: more makes the tests time out on a small machine.
( run scam scamwalk.py; for w in 390 320 260; do run "walk$w" walk.py "$w"; done ) & a=$!
( for t in search transfer backup install intro feedback gloss read checkup helper practice learn menu; do run "$t" "${t}walk.py"; done; run print printwalk.py 390,320,260 --pdf ) & b=$!
wait $a $b
fail=0
for f in results/*.txt; do
  if grep -q '^exit 0$' "$f" && ! grep -qE 'problems [1-9]|errors? [1-9]|errors \[.+\]' "$f" && grep -q 'problems 0' "$f"; then echo "ok    $(basename "$f" .txt)"
  else echo "LOOK  $(basename "$f" .txt)"; fail=1; fi
done
[ "$before" = "$(cd ../.. && find dist -type f -exec cksum {} + | sort | cksum)" ] || { echo "LOOK  dist/ changed during the tests: these results don't count"; fail=1; }
exit $fail
