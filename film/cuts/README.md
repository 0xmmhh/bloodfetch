# Bloodfetch cuts

Three 10-second films at 60 fps with original sound effects. Crimson is a stylized terminal recreation. Pixel and Press use condensed layouts. The animations do not measure execution time. Each local repository has its captured text, JSON and HEAD revision included here. Run the optimized build from the parent directory of those checkouts to refresh the reports.

## Binary sizes

Linux x86-64, decimal units, executable only. This excludes Git and shared libraries. These tools have different features. Git-sizer reports repository size and structure, Onefetch summarizes a project and Bloodfetch uses an external Git installation to gather its statistics.

| Binary | Bytes | Preparation |
|---|---:|---|
| Onefetch 3.6.0 | 11977944 | Upstream Linux release, already stripped |
| git-sizer 1.6.0 | 4064056 | Linux amd64 release, stripped from 6027985 bytes |
| Bloodfetch | 343416 | Experimental build with make optimized, stripped |

## Render from this directory

Requires Bash, Node, FFmpeg with libx264, DejaVu Sans Mono, curl and a C++ compiler. Rendered with Node 24 on Linux. Use a single render at a time. Fonts may vary slightly by version.

```bash
npm install --no-save @napi-rs/canvas@0.1.100
curl -fsSLO https://raw.githubusercontent.com/google/fonts/main/ofl/instrumentserif/InstrumentSerif-Regular.ttf
curl -fsSLO https://raw.githubusercontent.com/google/fonts/main/ofl/dmmono/DMMono-Regular.ttf
curl -fsSL https://raw.githubusercontent.com/google/fonts/main/ofl/anton/Anton-Regular.ttf -o anton.ttf
curl -fsSL https://raw.githubusercontent.com/google/fonts/main/ofl/jersey10/Jersey10-Regular.ttf -o jersey10.ttf
curl -fsSL https://raw.githubusercontent.com/google/fonts/main/ofl/silkscreen/Silkscreen-Regular.ttf -o silkscreen.ttf
g++ -O3 -ffast-math ../mist.cpp -o mist
./mist > smoke.raw
bash encode.sh Crimson
bash encode.sh Pixel
bash encode.sh Press
```
