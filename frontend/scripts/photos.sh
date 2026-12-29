#!/bin/sh
# Makes the WebP versions (sm, md, lg) and the share image (og) of each photo in public/photos that doesn't have them yet.
# Needs ImageMagick. Delete a file in those folders to make it again.
cd "$(dirname "$0")/../public/photos" || exit 1
mkdir -p sm md lg og
for f in *.jpg; do
  n=${f%.jpg}
  [ -f "sm/$n.webp" ] || magick "$f" -auto-orient -strip -resize '1000x1000>' -quality 72 "sm/$n.webp"
  [ -f "md/$n.webp" ] || magick "$f" -auto-orient -strip -resize '1600x1600>' -quality 70 "md/$n.webp"
  [ -f "lg/$n.webp" ] || magick "$f" -auto-orient -strip -quality 70 "lg/$n.webp"
  # The crop sits a little above the middle, where faces usually are.
  [ -f "og/$f" ] || magick "$f" -auto-orient -strip -resize '1200x630^' -gravity north -crop "1200x630+0+$(magick "$f" -auto-orient -resize '1200x630^' -format '%[fx:int((h-630)*0.4)]' info:)" +repage -interlace Plane -quality 80 "og/$f"
done
