"""python3 bench.py BASELINE OPTIMIZED ONEFETCH SCC REPO... > measurements.csv"""
from pathlib import Path
import random, json, statistics, subprocess, sys, time, csv
base, fast, one, scc = [str(Path(p).resolve()) for p in sys.argv[1:5]]
commands = {'release':[base,'--json'],'optimized':[fast,'--json'],'Onefetch':[one,'-o','json'],'scc':[scc,'--format','json','--count-as','blood:rust']}
out=csv.writer(sys.stdout)
out.writerow(['repo','revision','tool','bytes','round','ms'])
rng=random.Random(123)
for path in sys.argv[5:]:
    revision=subprocess.check_output(['git','rev-parse','HEAD'],cwd=path,text=True).strip()
    times={k:[] for k in commands}
    for i in range(8):
        keys=list(commands)
        rng.shuffle(keys)
        results={}
        for k in keys:
            start=time.perf_counter_ns()
            data=subprocess.check_output(commands[k],cwd=path)
            ms=(time.perf_counter_ns()-start)/1e6
            results[k]=json.loads(data)
            if i:
                times[k].append(ms)
                out.writerow([Path(path).name,revision,k,Path(commands[k][0]).stat().st_size,i,round(ms,3)])
                sys.stdout.flush()
        for k in ['release','optimized']:
            results[k].pop('last_commit')
        assert results['release']==results['optimized']
    print(path,{k:round(statistics.median(v),2) for k,v in times.items()},file=sys.stderr)
