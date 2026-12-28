set -euo pipefail
m=$1
case "$m" in Pixel|Crimson) ;; *) exit 2 ;; esac
node foley.cjs > "$m.f32"
node spot.cjs "$m" | ffmpeg -y -loglevel error -f rawvideo -pix_fmt rgba -s 1920x1080 -framerate 60 -i - -f f32le -ar 48000 -ac 1 -i "$m.f32" -vf 'format=yuv420p,noise=alls=2:allf=t' -c:v libx264 -threads 4 -preset veryfast -crf 15 -pix_fmt yuv420p -c:a aac -b:a 192k -movflags +faststart -progress "$m.log" "Bloodfetch-$m-v2.mp4"
