# Ten-second Bloodfetch spot

Run in this directory on Linux with Node.js, npm, DejaVu Sans Mono, FFmpeg and g++. Install Instrument Serif Regular and DM Mono Regular as local font files using the commands below. Original procedural smoke, Canvas typography, synthesized effects and FFmpeg encoding. No external soundtrack. This is a motion design reconstruction of the captured output in output.txt, with timing condensed. The two charts use fixed data from the recorded benchmark, not live measurements.

```sh
npm install --no-save @napi-rs/canvas@0.1.100
curl -fsSLO https://raw.githubusercontent.com/google/fonts/main/ofl/instrumentserif/InstrumentSerif-Regular.ttf
curl -fsSLO https://raw.githubusercontent.com/google/fonts/main/ofl/dmmono/DMMono-Regular.ttf
g++ -O3 -ffast-math mist.cpp -o mist
./mist > smoke.raw
bash encode.sh
```
