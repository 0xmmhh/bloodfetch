# Bloodfetch · Crimson V3

A single 1920 × 1080 edit, 600 frames at 60 fps. The terminal is a stylized montage of four separate runs with condensed timing. The commands assume sibling directories. The two-line command and its sound share the keystroke schedule in keys.cjs. The screen does not benchmark elapsed time.

## Sources

Each .rev identifies the local snapshot. The .txt and .json files are the terminal and structured outputs. For the private Bloodfetch main snapshot, the two commits were reconstructed locally from the matching GitHub tree (697fa05aae434a645a4139954989c0a16f81a356), original dates and GitHub author handle. The renderer displays the verified GitHub HEAD in bloodfetch.github instead of the local mirror commit ID. Relative dates are fixed at capture time.

| Linux x86-64 executable | Bytes |
|---|---:|
| Onefetch 3.6.0 | 11977944 |
| git-sizer 1.6.0 | 4064056 |
| Bloodfetch, full LTO | 342816 |

Decimal units. Each executable is stripped. Sizes exclude installed Git and other shared dependencies. The three tools provide different reports. Bloodfetch and git-sizer call Git.

## Render

Run here with Bash, g++, Node 24, DejaVu Sans Mono, FFmpeg and libx264. Keep generated files out of commits.

```sh
npm install --no-save @napi-rs/canvas@0.1.100
curl -fsSL https://raw.githubusercontent.com/google/fonts/main/ofl/instrumentserif/InstrumentSerif-Regular.ttf -o instrumentserif.ttf
curl -fsSL https://raw.githubusercontent.com/google/fonts/main/ofl/dmmono/DMMono-Regular.ttf -o dm.ttf
g++ -O3 -ffast-math ../mist.cpp -o mist
./mist > smoke.raw
bash encode.sh
```
