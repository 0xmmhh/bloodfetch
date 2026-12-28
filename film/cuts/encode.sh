set -euo pipefail
m=$1
dim=1920x1080
if [[ "$m" == "Press" ]]; then dim=1080x1920; fi
node audio.cjs "$m" > $m.f32
node render.cjs "$m" | ffmpeg -y -loglevel error -f rawvideo -pix_fmt rgba -s "$dim" -framerate 60 -i - -f f32le -ar 48000 -ac 1 -i $m.f32 -vf 'format=yuv420p,noise=alls=2:allf=t' -c:v libx264 -threads 5 -preset veryfast -crf 16 -pix_fmt yuv420p -c:a aac -b:a 160k -movflags +faststart -progress $m.log Bloodfetch-$m.mp4
