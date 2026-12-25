#!/usr/bin/env bash
# Turns the owner's hero footage into the files the Home page uses.
#
#   bash tools/hero-film/encode-footage.sh path/to/kiribati-hero-draft.mp4
#
# Needs ffmpeg. Writes to public/media/:
#   video/hero-1280.mp4      landscape film (1280x720)
#   video/hero-portrait.mp4  phone film (540x960), cropped to follow the subject
#   hero-start*.jpg          first frame (landscape, portrait)
#   hero-still*.jpg          frame shown to visitors who prefer reduced motion
#
# Made for the 12-second "kiribati-hero-draft" slideshow: three photographs
# dissolving into each other (fish 0-2.8 s, market 3.4-7.2 s, beach 7.9-11 s).
# It is trimmed to 11 s so the film ends on the beach photo, not on the dissolve
# back to the first one. The phone crop moves with each photograph; the x
# positions below are for that footage. For other footage, edit CROP_X.
#
# Every frame is a keyframe (-g 1) so the browser can jump to any frame
# instantly while the visitor scrolls.
set -euo pipefail

SRC="${1:?usage: encode-footage.sh <source.mp4>}"
HERE="$(cd "$(dirname "$0")" && pwd)"
OUT="$HERE/../../public/media"
mkdir -p "$OUT/video"
TRIM=11.0

# Crop window x (source is 1280 wide, window is 405 wide = 9:16 of 720 high).
# fish: 745, market: 800, beach: 330, easing across the two dissolves.
CROP_X="if(lt(t\,2.8)\,745\,if(lt(t\,3.4)\,745+55*(t-2.8)/0.6\,if(lt(t\,7.2)\,800\,if(lt(t\,7.9)\,800-470*(t-7.2)/0.7\,330))))"

ENC=(-an -c:v libx264 -pix_fmt yuv420p -g 1 -movflags +faststart -crf "${CRF:-26}")

ffmpeg -y -loglevel error -i "$SRC" -t "$TRIM" -vf "scale=1280:720" "${ENC[@]}" "$OUT/video/hero-1280.mp4"

FILTER="$(mktemp)"
trap 'rm -f "$FILTER"' EXIT
echo "crop=405:720:x='${CROP_X}':y=0,scale=540:960:flags=lanczos" > "$FILTER"
ffmpeg -y -loglevel error -i "$SRC" -t "$TRIM" -filter_script:v "$FILTER" "${ENC[@]}" "$OUT/video/hero-portrait.mp4"

# Stills: the first frame (shown while the film loads) and, for reduced motion,
# the same photograph.
ffmpeg -y -loglevel error -i "$OUT/video/hero-1280.mp4" -frames:v 1 -q:v 3 "$OUT/hero-start.jpg"
ffmpeg -y -loglevel error -i "$OUT/video/hero-portrait.mp4" -frames:v 1 -q:v 3 "$OUT/hero-start-portrait.jpg"
cp "$OUT/hero-start.jpg" "$OUT/hero-still.jpg"
cp "$OUT/hero-start-portrait.jpg" "$OUT/hero-still-portrait.jpg"

ls -la "$OUT" "$OUT/video"
