set -eu
node render.cjs | ffmpeg -y -loglevel error -f rawvideo -pix_fmt rgba -s 1920x1080 -framerate 60 -i - -vf "format=yuv420p,noise=alls=2:allf=t" -c:v libx264 -threads 5 -preset veryfast -crf 16 -pix_fmt yuv420p silent.mp4
node sound.cjs >foley.f32
ffmpeg -loglevel error -y -i silent.mp4 -f f32le -ar 48000 -ac 1 -i foley.f32 -c:v copy -c:a aac -b:a 160k -movflags +faststart -t 10 Bloodfetch.mp4
