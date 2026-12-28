set -euo pipefail
node foley.cjs > audio.f32
node spot.cjs | ffmpeg -y -loglevel error -f rawvideo -pix_fmt rgba -s 1920x1080 -framerate 60 -i - -f f32le -ar 48000 -ac 1 -i audio.f32 -vf 'format=yuv420p,noise=alls=2:allf=t' -c:v libx264 -threads 5 -preset veryfast -crf 15 -pix_fmt yuv420p -c:a aac -b:a 192k -movflags +faststart -progress render.log Bloodfetch-Crimson-v3.mp4
