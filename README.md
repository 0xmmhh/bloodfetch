# Bloodfetch

> **Experimental build** · [Measurements and method](BENCHMARK.md) · [10-second film source](film/) · Run `make optimized` for `./bloodfetch-opt`. Large trees without symlinks use parallel Git grep. See the benchmark notes for exceptions.

A terminal snapshot of a local Git repository, written in [Blood](https://github.com/anomalyco/blood) and inspired by [Onefetch](https://github.com/o2sh/onefetch). Git is the only external command used at runtime.

## Blood analyzing Blood

Sample from anomalyco/blood at a272ce9, with terminal colors stripped.

```text

          ▄▄           anomalyco/blood
         ▄██▄          ────────────────────────────────────────
        ▄████▄         Branch       dev
       ▄██████▄        Commits      5059
      ▄████████▄       Contributors 16
     ▄█░████████▄      Last commit  22 minutes ago
    ▄█░██████████▄     Files        7762
   ▄█░████████████▄    Lines        4850435
   ██░█████████████    Size         234 MiB
   █████████████▓▓█    ████████████████████████████████████████
   ▀███████████▓▓▓▀    Blood 94%  C 2%  Rest 4%
    ▀████████▓▓▓▓▀
      ▀▀████▓▓▀▀       30d  ·············▁▁········▁█▇▇▇▆▁

```

## Install

Use Blood **0.0.25**, Git, Make and a native linker. On Apple Silicon use macOS 15+ with Xcode Command Line Tools (`xcode-select --install` if missing). On Linux use Clang 16+ and lld. Blood is pre-alpha and newer versions can break builds.

If Blood is missing, download the pinned upstream installer, review it and run it.

```sh
curl -fsSL https://raw.githubusercontent.com/anomalyco/blood/v0.0.25/tools/install/install.sh -o install-blood.sh
sh install-blood.sh --version 0.0.25
export PATH="$HOME/.blood/bin:$HOME/.local/bin:$PATH"
blood --version
```

Clone using an authenticated GitHub CLI session with read access to this private repo.

```sh
gh repo clone 0xmmhh/bloodfetch
cd bloodfetch
make install
"$HOME/.local/bin/bloodfetch" .
```

Add the export above to ~/.zshrc for future shells. To choose another destination, use `make install PREFIX=/your/path`. To uninstall the default installation, remove ~/.local/bin/bloodfetch.

## Usage

```sh
bloodfetch
bloodfetch ~/Projects/Pinchline
bloodfetch --compact
bloodfetch --no-logo --no-color
bloodfetch --json
bloodfetch --theme blood
```

Auto-selects a terminal mark for TS, JS, Python, C#, Go and Rust. The drop is the default for other languages. Force the drop with --theme blood. Redirected output and NO_COLOR disable ANSI. Use a UTF-8 terminal with at least 75 columns or select --compact.

## What gets counted

- Local HEAD, including reachable merges. Shallow clones report only locally available history. Contributors are distinct author email strings. The sparkline covers 30 UTC days by committer date, oldest first.
- Files and bytes count committed blobs including symlinks, excluding submodule contents and Git metadata. Uncommitted edits are ignored.
- Lines come from Git grep for large trees without symlinks, otherwise from Git numstat additions against the empty tree. This includes comments, blank lines, docs and vendored files. Binary entries contribute zero lines. Language shares use extensions and line counts, not GitHub Linguist. The view groups the tail as Rest and assigns remaining percentage points to the last group. JSON gives raw counts.
- Standard GitHub origins display owner/name. Other remotes fall back to the directory name. Use complete local checkouts. Git may fetch missing objects in partial clones. No GitHub API calls.
- History and file lists are buffered in memory. Scanning large histories or large blobs may take time.

## Verification

```sh
make test
python3 verify.py ./bloodfetch ../blood ../chalk ../is
```

Python 3 is only used for integration tests. Pass any additional working trees with at least one commit. The tests compare the binary with Git and create temporary fixtures.

Verified on Debian 13 x86-64 with Blood 0.0.25 and Clang 19. macOS remains untested.

| Repository | HEAD | Commits | Author emails | Files | Lines | Bytes |
|---|---|---:|---:|---:|---:|---:|
| anomalyco/blood | a272ce9 | 5059 | 16 | 7762 | 4850435 | 245802466 |
| chalk/chalk | 96a79b9 | 381 | 71 | 35 | 2798 | 426320 |
| sindresorhus/is | ebf76d9 | 268 | 56 | 19 | 6647 | 1142131 |
