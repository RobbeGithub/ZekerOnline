#!/usr/bin/env bash
# Starts an iPhone in the Simulator, sets it to Dutch, and walks through it. Runs on a Mac with Xcode only.
cd "$(dirname "$0")" || exit 1
mkdir -p out
xcodebuild -version
sw_vers
brew list xcodegen >/dev/null 2>&1 || brew install --quiet xcodegen
xcodegen --quiet || exit 1
# MODEL="iPhone SE (3rd generation)": that iPhone instead, made here if it isn't there yet. TESTS="test3Introduction test5ReadAloud": only these.
if [ -n "$MODEL" ]; then
  runtime=$(xcrun simctl list runtimes -j | python3 -c 'import json,sys; print(max((r for r in json.load(sys.stdin)["runtimes"] if r.get("isAvailable") and "iOS" in r["name"]), key=lambda r: [int(n) for n in r["version"].split(".")])["identifier"])')
  id=$(xcrun simctl create "Klein" "$MODEL" "$runtime") || { echo "@@ NO DEVICE $MODEL on $runtime"; exit 0; }
  name="$(echo "$MODEL" | tr ' ' '_')_${runtime##*.}"
else
# The newest iPhone (no Plus, Max, Air or fold) with the newest iOS on this machine.
read -r id name <<<"$(xcrun simctl list devices available -j | python3 -c '
import json, re, sys
best = None
for runtime, devices in json.load(sys.stdin)["devices"].items():
    m = re.search(r"iOS-(\d+)-(\d+)", runtime)
    if not m: continue
    for d in devices:
        n = re.fullmatch(r"iPhone (\d+)", d["name"])
        if n:
            k = (int(m[1]), int(m[2]), int(n[1]))
            if not best or k > best[0]: best = (k, d["udid"], d["name"].replace(" ", "_") + "_iOS_" + m[1] + "." + m[2])
print(best[1], best[2])')"
fi
echo "@@ DEVICE $name"
xcrun simctl boot "$id"
xcrun simctl bootstatus "$id" >/dev/null
xcrun simctl spawn "$id" defaults write "Apple Global Domain" AppleLanguages -array nl-BE
xcrun simctl spawn "$id" defaults write "Apple Global Domain" AppleLocale -string nl_BE
xcrun simctl shutdown "$id"; xcrun simctl boot "$id"; xcrun simctl bootstatus "$id" >/dev/null
# A face or finger that is always recognised, for the app Wachtwoorden.
xcrun simctl spawn "$id" notifyutil -s com.apple.BiometricKit.enrollmentChanged 1 -p com.apple.BiometricKit.enrollmentChanged
( while sleep 4; do xcrun simctl spawn "$id" notifyutil -p com.apple.BiometricKit_Sim.pearl.match -p com.apple.BiometricKit_Sim.fingerTouch.match >/dev/null 2>&1; done ) &
match=$!
trap 'kill $match 2>/dev/null' EXIT
only=(); for t in $TESTS; do only+=("-only-testing:Walk/Walk/$t"); done
echo "@@ APPS $(xcrun simctl listapps "$id" | grep -oE 'CFBundleIdentifier = "?[A-Za-z0-9.-]+' | sed -E 's/.*= "?//' | sort | tr '\n' ' ')"
xcodebuild test -project Walk.xcodeproj -scheme Walk -destination "id=$id" -resultBundlePath out/walk.xcresult ${only[@]+"${only[@]}"} 2>&1 | tee out/xcodebuild.txt | grep --line-buffered -E '^@@ |Test Case .*(passed|failed)' | cut -c1-6000
grep -E '^@@ ' out/xcodebuild.txt > out/words.txt
if ! grep -q "Test Case.*passed" out/xcodebuild.txt; then echo "Nothing passed. The end of the log:"; grep -vE '^[[:space:]]*$' out/xcodebuild.txt | tail -60 | cut -c1-500; fi
grep -E "error:|Test Case .*(passed|failed)|\*\* " out/xcodebuild.txt | cut -c1-300 | head -60
mkdir -p out/shots
xcrun xcresulttool export attachments --path out/walk.xcresult --output-path out/shots >/dev/null 2>&1
ls out/shots | wc -l
rm -rf out/walk.xcresult
exit 0
