# Bloodfetch · Crimson and Pixel, take two

Two 10-second, 1920 × 1080 edits at 60 fps. Both use the same timeline, layout, data, command and sound effects. The first shot starts on the product name for autoplay. The last shot ends on Bloodfetch analyzing itself.

The terminal is a stylized montage of four separate runs with recorded values. It illustrates the output, not how long a command takes. Filenames ending in .rev identify the snapshots, .txt files preserve stdout and .json files hold the structured reports. The private Bloodfetch main snapshot uses a local reconstruction of the two GitHub commits with matching dates, distinct author count and verified tree 697fa05aae434a645a4139954989c0a16f81a356. The relative times in the montage refer to the captures.

The table uses stripped Linux x86-64 executable sizes, in decimal units. Onefetch 3.6.0 was 11,977,944 bytes, git-sizer 1.6.0 was 4,064,056 after stripping and the experimental Bloodfetch build was 343,416. No external dependencies are included. Both Bloodfetch and git-sizer require Git, and the three reports cover different features.

## Reproduce

From this directory on Linux with Node 24, Bash, curl, a C++ compiler, DejaVu Sans Mono and FFmpeg with libx264 available, run the following. The display fonts are Instrument Serif and Jersey 10. Run the scripts sequentially on low-memory systems.

```bash
npm install --no-save @napi-rs/canvas@0.1.100
curl -fsSL https://raw.githubusercontent.com/google/fonts/main/ofl/instrumentserif/InstrumentSerif-Regular.ttf -o instrumentserif.ttf
curl -fsSL https://raw.githubusercontent.com/google/fonts/main/ofl/jersey10/Jersey10-Regular.ttf -o jersey10.ttf
curl -fsSL https://raw.githubusercontent.com/google/fonts/main/ofl/dmmono/DMMono-Regular.ttf -o dm.ttf
g++ -O3 -ffast-math ../mist.cpp -o mist
./mist > smoke.raw
bash encode.sh Crimson
bash encode.sh Pixel
```
