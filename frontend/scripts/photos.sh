#!/bin/sh
# Makes the smaller versions of each photo in public/photos that doesn't have them yet:
#   sm, md, lg   AVIF (small files, all current browsers) and WebP (older browsers)
#   phone        upright AVIF crop for full-screen photos on phones, which hide the sides of a wide photo anyway
#   og           share image
# Needs ImageMagick and avifenc (libavif). Works on 3 photos at a time. Delete a file in those folders to make it again.
self=$(realpath "$0")
cd "$(dirname "$self")/../public/photos" || exit 1

if [ -z "$1" ]; then
  mkdir -p sm md lg og phone
  printf '%s\n' *.jpg | xargs -P 3 -I{} sh "$self" {}
  exit
fi

f=$1
n=${f%.jpg}
tmp=$(mktemp -d)
trap 'rm -rf "$tmp"' EXIT

avif() { # folder, size, quality
  [ -f "$1/$n.avif" ] && return
  magick "$f" -auto-orient -strip -resize "$2" "$tmp/$1.png"
  avifenc -s 6 -j 2 -q "$3" -y 420 "$tmp/$1.png" "$1/$n.avif" >/dev/null
}
avif sm '1000x1000>' 46
avif md '1600x1600>' 44
avif lg '100%' 40

# Where the crop sits, from left (0) to right (100). Same as the "focus" of the photo in components/home/Hero.tsx.
case $n in
  ethiopian-family-search-3) x=52 ;;
  ethiopian-family-search-1) x=55 ;;
  *) x=50 ;;
esac
if [ ! -f "phone/$n.avif" ]; then
  magick "$f" -auto-orient -strip "$tmp/full.png"
  set -- $(magick identify -format '%w %h' "$tmp/full.png")
  cw=$(($2 * 3 / 4))
  [ "$cw" -gt "$1" ] && cw=$1
  magick "$tmp/full.png" -crop "${cw}x$2+$((($1 - cw) * x / 100))+0" +repage -resize '1200x1200>' "$tmp/phone.png"
  avifenc -s 6 -j 2 -q 42 -y 420 "$tmp/phone.png" "phone/$n.avif" >/dev/null
fi

[ -f "sm/$n.webp" ] || magick "$f" -auto-orient -strip -resize '1000x1000>' -quality 72 "sm/$n.webp"
[ -f "md/$n.webp" ] || magick "$f" -auto-orient -strip -resize '1600x1600>' -quality 70 "md/$n.webp"
[ -f "lg/$n.webp" ] || magick "$f" -auto-orient -strip -quality 70 "lg/$n.webp"
# The crop sits a little above the middle, where faces usually are.
[ -f "og/$f" ] || magick "$f" -auto-orient -strip -resize '1200x630^' -gravity north -crop "1200x630+0+$(magick "$f" -auto-orient -resize '1200x630^' -format '%[fx:int((h-630)*0.4)]' info:)" +repage -interlace Plane -quality 80 "og/$f"
