#!/usr/bin/env bash
# Generate the cafe image with Nano Banana 2 (Gemini 3 Pro Image) at 2K.
#
#   export GEMINI_API_KEY=...
#   ./generate.sh                 # 16:9, writes cafe-<timestamp>.png
#   ./generate.sh 4:3 out.png     # custom aspect ratio and filename
#
# aspect ratio options: 1:1 4:5 5:4 3:4 4:3 9:16 16:9 21:9
set -euo pipefail

cd "$(dirname "$0")"

: "${GEMINI_API_KEY:?set GEMINI_API_KEY first}"

MODEL="${MODEL:-gemini-3-pro-image-preview}"
ASPECT="${1:-16:9}"
OUT="${2:-cafe-$(date +%Y%m%d-%H%M%S).png}"

body=$(ASPECT="$ASPECT" python3 -c '
import json, os, sys
prompt = open("prompt.txt", encoding="utf-8").read()
json.dump({
    "contents": [{"role": "user", "parts": [{"text": prompt}]}],
    "generationConfig": {
        "responseModalities": ["TEXT", "IMAGE"],
        "imageConfig": {"aspectRatio": os.environ["ASPECT"], "imageSize": "2K"},
    },
}, sys.stdout)
')

echo "requesting $MODEL, 2K, $ASPECT ..." >&2

response=$(curl -sS -X POST \
    "https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:generateContent" \
    -H "x-goog-api-key: ${GEMINI_API_KEY}" \
    -H "Content-Type: application/json" \
    -d "$body")

OUT="$OUT" python3 -c '
import base64, json, os, sys
data = json.load(sys.stdin)
if "error" in data:
    sys.exit("API error: " + json.dumps(data["error"], indent=2))
parts = data["candidates"][0]["content"]["parts"]
for part in parts:
    inline = part.get("inlineData") or part.get("inline_data")
    if inline:
        out = os.environ["OUT"]
        with open(out, "wb") as fh:
            fh.write(base64.b64decode(inline["data"]))
        print(f"wrote {out} ({os.path.getsize(out) // 1024} KB)")
        break
else:
    sys.exit("no image in response:\n" + json.dumps(data, indent=2)[:2000])
' <<< "$response"
