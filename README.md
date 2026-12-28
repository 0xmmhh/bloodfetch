# Bloodfetch

A terminal snapshot of a local Git repository, written in [Blood](https://github.com/anomalyco/blood) and inspired by [Onefetch](https://github.com/o2sh/onefetch). Git is the only external command used at runtime.

## Blood analyzing Blood

Captured on anomalyco/blood at f3debcfbd. Relative times describe the capture.

![bloodfetch analyzing anomalyco/blood](assets/demo.png)

<details>
<summary>More examples</summary>

### TypeScript — en-croissant

![bloodfetch analyzing en-croissant](assets/example-typescript.png)

### C# — graftui

![bloodfetch analyzing graftui](assets/example-csharp.png)

### Rust — pinchline

![bloodfetch analyzing pinchline](assets/example-rust.png)

</details>

## Install

Use Blood **0.0.25**, Git, Make and a native linker. On Apple Silicon use macOS 15+ with Xcode Command Line Tools (`xcode-select --install` if missing). On Linux use Clang 16+ and lld. Blood is pre-alpha and newer versions can break builds.

If Blood is missing, download the pinned upstream installer, review it and run it.

```sh
curl -fsSL https://raw.githubusercontent.com/anomalyco/blood/v0.0.25/tools/install/install.sh -o install-blood.sh
sh install-blood.sh --version 0.0.25
export PATH="$HOME/.blood/bin:$HOME/.local/bin:$PATH"
blood --version
```

Clone the public repository and install locally.

```sh
git clone https://github.com/0xmmhh/bloodfetch.git
cd bloodfetch
make install
"$HOME/.local/bin/bloodfetch" .
```

Add the export above to ~/.zshrc for future shells. To choose another destination, use `make install PREFIX=/your/path`. To uninstall the default installation, remove ~/.local/bin/bloodfetch.

## Update

From a clean checkout with the same build tools, run the following. Use your original PREFIX if you installed to a custom location.

```sh
git switch main
git pull --ff-only
make install
type -a bloodfetch
"$HOME/.local/bin/bloodfetch" .
```

The standard build uses full LTO and strips the binary. The Linux x86-64 build measured 356,288 bytes (356 kB, 348 KiB). Sizes depend on the target and toolchain.

## Usage

```sh
bloodfetch
bloodfetch ~/Projects/Pinchline
bloodfetch --compact
bloodfetch --full-blocks
bloodfetch --no-logo --no-color
bloodfetch --json
bloodfetch --theme blood
```

Bloodfetch selects a logo based on the largest share of lines. It recognizes 25 languages and formats including Blood, C, C++, C#, Rust, Zig, Go, Python, JavaScript, TypeScript, Java, Kotlin, Swift, Ruby, PHP, Lua, Shell, HTML, CSS, Markdown, JSON, YAML, SQL, Dart and PowerShell.

YAML matches `.yaml` and `.yml`, SQL matches `.sql`, Dart matches `.dart` and PowerShell matches `.ps1`, `.psm1` and `.psd1`. Extension matching ignores case.

Blood, PowerShell and unknown file types use the drop. Force it with `--theme blood`. Marks use half blocks by default for finer detail. If half-block glyphs look misaligned or missing in your terminal font, use `--full-blocks` for logos drawn only with spaces and `█`. Redirected output and NO_COLOR disable ANSI. Use a UTF-8 terminal with at least 85 columns or select --compact.

## What gets counted

- Local HEAD, including reachable merges. Shallow clones report only locally available history. Contributors are distinct author email strings. The sparkline covers 30 UTC days by committer date, oldest first.
- Files and bytes count committed blobs including symlinks, excluding submodule contents and Git metadata. Uncommitted edits only affect Pending, which counts porcelain status rows with normal untracked-directory grouping.
- HEAD shows the short hash and branch. Refs counts local branches and tags. Version uses the nearest reachable tag, and Since tag counts additional reachable commits.
- First commit uses the earliest committer timestamp in available history. Top author follows Git shortlog by name. Churn (100) identifies the most frequently touched file in the last 100 commits, with renames treated as separate paths. JSON retains its full path.
- Manifest shows one recognized root manifest. License is a best-effort match for MIT or Apache 2.0 in the root LICENSE file. A dash means unavailable or unrecognized.
- Lines come from Git grep for large trees without symlinks, otherwise from Git numstat additions against the empty tree. This includes comments, blank lines, docs and vendored files. Binary entries contribute zero lines. Language shares use extensions and line counts, not GitHub Linguist. The view groups the tail as Rest and assigns remaining percentage points to the last group. JSON gives raw counts.
- Standard GitHub origins display owner/name. Other remotes fall back to the directory name. Use complete local checkouts. Git may fetch missing objects in partial clones. No GitHub API calls.
- History and file lists are buffered in memory. Scanning large histories or large blobs may take time.

## Verification

```sh
make test
python3 verify.py ./bloodfetch ../blood ../opencode
```

Python 3 is only used for integration tests. Pass any additional working trees with at least one commit. The tests compare the binary with Git and create temporary fixtures for all 25 languages and formats (24 distinct logos) in both display modes.

Verified on Debian 13 x86-64 with Blood 0.0.25 and Clang 19. The maintainer also confirmed that the previous build worked on macOS. The latest logo changes were tested on Linux.

| Repository | HEAD | Commits | Author emails | Files | Lines | Bytes |
|---|---|---:|---:|---:|---:|---:|
| anomalyco/blood | f3debcfbd | 5306 | 16 | 7794 | 4882633 | 247348247 |
| anomalyco/opencode | a8fe76841 | 32585 | 1142 | 18345 | 4331117 | 321307254 |
| anomalyco/bloodshot | d81a62fd2 | 267 | 7 | 1935 | 563425 | 30376726 |
| 0xmmhh/bloodfetch (main mirror) | e473fa90d | 2 | 1 | 10 | 452 | 20356 |
