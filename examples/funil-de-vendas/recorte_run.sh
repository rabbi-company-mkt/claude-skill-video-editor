#!/bin/zsh
# Recorte da apresentadora: Vision (primeiro plano) -> máscara -> WebM com alfa (VP9)
APP="/Volumes/HD /MATHEUS DESIGNER VIDEOS/04-projeto/funil-reel1-app/public/video"
cd "$(dirname $0)"
ffmpeg -y -loglevel error -i "$APP/principal.mp4" -f rawvideo -pix_fmt bgra - | ./mascara | ffmpeg -y -loglevel error -i "$APP/principal.mp4" -f rawvideo -pix_fmt gray -s 1080x1920 -r 30 -i - -filter_complex "[1:v]tmedian=radius=1,gblur=sigma=1.2[m];[0:v][m]alphamerge,format=yuva420p" -c:v libvpx-vp9 -b:v 6M -auto-alt-ref 0 -an "$APP/recorte.webm"
echo FIM
