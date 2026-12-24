#!/usr/bin/env bash
# Turns a screenshot into the 1-bit picture the hero computer shows for a project.
#
#   tools/dither.sh <image> <id> [options]
#
#   -s WxH      largest size, keeping the shape (default 216x190: what fits the little window)
#   -c WxH+X+Y  crop the source first (e.g. 1024x560+0+0 keeps the top of a tall capture)
#   -n          negate (for dark screenshots, so the picture stays mostly cream)
#
# Writes src/computer/<id>.png in the site's ink and cream. Needs ImageMagick 7 (`magick`).
set -euo pipefail

size=216x190 crop= negate=
src=${1:?usage: tools/dither.sh <image> <id> [-s WxH] [-c WxH+X+Y] [-n]}
id=${2:?usage: tools/dither.sh <image> <id> [-s WxH] [-c WxH+X+Y] [-n]}
shift 2
while getopts 's:c:n' opt; do
  case $opt in
    s) size=$OPTARG ;;
    c) crop=$OPTARG ;;
    n) negate=1 ;;
    *) exit 2 ;;
  esac
done

cd "$(dirname "$0")/.."
out=src/computer/$id.png
mkdir -p src/computer

args=("$src")
[[ -n $crop ]] && args+=(-crop "$crop" +repage)
args+=(-resize "$size")
[[ -n $negate ]] && args+=(-negate)
args+=(-colorspace gray -auto-level -dither FloydSteinberg -monochrome
       +level-colors '#14291D,#FBF8F0' -define png:color-type=3 -strip "PNG8:$out")
magick "${args[@]}"
magick identify -format "$out %wx%h, %b\n" "$out"
