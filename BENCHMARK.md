# Bloodfetch on Linux x86-64

The optimized executable is 34.1% smaller than the original. It took 36.7% less time to produce the Blood report. The two smaller repositories did not improve. Onefetch finished the Blood run faster, and uses a different set of metrics.

| Tool | Executable bytes | anomalyco/blood | chalk/chalk | sindresorhus/is |
|---|---:|---:|---:|---:|
| Bloodfetch original | 521032 | 2201.05 ms | 42.41 ms | 39.70 ms |
| Bloodfetch optimized | 343416 | 1394.35 ms | 56.69 ms | 40.59 ms |
| Onefetch 3.6.0 | 11977944 | 546.88 ms | 327.33 ms | 265.61 ms |
| scc 4.1.0 | 18018464 | 510.56 ms | 63.75 ms | 29.37 ms |

## Scope

[Raw samples and full revisions](measurements.csv) · [Benchmark script](bench.py) · [Film source](film/)

Median wall-clock time in milliseconds, one warmup then seven measured runs per tool per repository, fixed shuffled order, one process at a time. Includes startup, child processes and collecting stdout. Excludes parsing captured JSON in the harness. Shared Linux x86-64 environment, AMD EPYC 9V74, Git 2.56.1, Blood 0.0.25, Clang 19. Small differences can be noise. The film uses decimal kB and MB.

- Bloodfetch reads committed HEAD and shells out to Git. Sizes exclude Git, system libraries and other dependencies. The release executable is unstripped. The optimized one combines size optimization, thin LTO, stripping and an algorithm change. This comparison does not isolate compiler performance.
- For trees of at least 10 MiB without symlinks, this branch uses git grep with eight threads to count text lines. Other trees use the original numstat path. Grep may consume more CPU and Git attributes can affect file classification. The script compares both Bloodfetch JSON reports except the relative timestamp.
- Onefetch is a broader Git summary with different filters and fields. scc only counts working-tree source and complexity, without Git history. For scc the .blood extension was mapped to Rust to include the files. Its language classification is therefore approximate. Both comparison binaries are upstream Linux releases. Only the two Bloodfetch variants perform the same report.

## Repeat

Use the original revision for the baseline. From this experiment branch with a clean checkout, run the following. Substitute the absolute paths for the three checked-out repos at the revisions in the CSV. Onefetch and scc must be on PATH.

```sh
git worktree add --detach ../bf-base e473fa90d3b8743530318b6d84acfae97c3dce1b
make -C ../bf-base build
make optimized
python3 verify.py ./bloodfetch-opt /path/chalk /path/is /path/blood
python3 bench.py ../bf-base/bloodfetch ./bloodfetch-opt "$(command -v onefetch)" "$(command -v scc)" /path/chalk /path/is /path/blood > rerun.csv
```
