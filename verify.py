"""Black-box checks. Additional arguments are local Git working trees."""
import json
from pathlib import Path
import subprocess as sp
import sys
import tempfile

exe = Path(sys.argv[1]).resolve()

def git(path, *args):
    return sp.check_output(['git', '-C', path, *args])

def read(path):
    return json.loads(sp.check_output([exe, '--json', path]))

def verify(path):
    report = read(path)
    assert report['head'] == git(path,'rev-parse','HEAD').decode().strip()[:9]
    assert report['tags'] == len(git(path,'tag','--list').splitlines())
    assert report['branches'] == len(git(path,'branch','--list','--format=%(refname)').splitlines())
    assert report['recent'] == sum(report['activity'])
    most = git(path,'shortlog','-sn','HEAD').decode().splitlines()[0].strip().split('\t',1)
    assert report['top_author'] == most[1] and report['top_commits'] == int(most[0])
    from collections import Counter
    root = git(path,'rev-parse','--show-toplevel').decode().strip()
    changes = Counter(t.decode() for t in git(root,'log','-100','--format=','--name-only','-z','--no-renames','HEAD','--').split(b'\0') if t)
    if changes:
        assert report['churn_count'] == max(changes.values()) == changes[report['churn_path']]
    history = git(path, 'log', '--format=%ae').splitlines()
    assert report['commits'] == int(git(path, 'rev-list', '--count', 'HEAD'))
    assert report['contributors'] == len(set(history))
    entries = git(path, 'ls-tree', '-rzl', '--full-tree', 'HEAD').split(b'\0')
    sizes = [int(e.split(b'\t',1)[0].split()[3]) for e in entries if b' blob ' in e[:13]]
    assert report['files'] == len(sizes)
    assert report['bytes'] == sum(sizes)
    empty = sp.check_output(['git','-C',path,'hash-object','-t','tree','--stdin'],input=b'').strip()
    diff = git(path,'diff','--no-ext-diff','--no-textconv','--ignore-submodules=all','--numstat',empty,'HEAD')
    assert report['lines'] == sum(int(row.split()[0]) for row in diff.splitlines() if row[:1].isdigit())
    assert sum(x['lines'] for x in report['languages']) == report['lines']
    assert len(report['activity']) == 30
    print(report['repository'], report['commits'], report['contributors'], report['files'], report['lines'], report['bytes'])
    return report

with tempfile.TemporaryDirectory() as temp:
    root = Path(temp)
    p = root / 'repo with spaces'
    git(root,'init','-q','-b','main',p)
    assert read(p)['commits'] == 0
    (p/'src').mkdir()
    (p/'src'/'weird\nfile.blood').write_bytes(b'a\nb\nc')
    (p/'x.py').write_bytes(b'print(1)\n')
    (p/'bin').write_bytes(b'\0\n')
    git(p,'add','.')
    git(p,'-c','user.name=Tester','-c','user.email=test@example.org','-c','commit.gpgsign=false','commit','-qm','test')
    git(p,'tag','v0.1.0')
    git(p,'branch','test-branch')
    assert read(p)['pending'] == 'clean'
    (p/'x.py').write_text('ignored')
    report = verify(p/'src')
    assert report['pending'] == '1 change'
    assert report['version'] == 'v0.1.0' and report['since_tag'] == '0'
    assert report['top_author'] == 'Tester'
    assert report['tags'] == 1 and report['branches'] == 2
    assert report['lines'] == 4 and report['bytes'] == 16
    assert report['languages'][0] == {'name':'Blood','lines':3}
    assert report['activity'][-1] == 1
    labels = ['HEAD', 'Refs', 'Version', 'Since tag', 'Pending', 'First commit',
              'Last commit', 'Commits', 'Contributors', 'Top author', 'Files',
              'Lines', 'Manifest', 'License', 'Churn (100)', 'URL']
    for options in [[], ['--no-logo']]:
        output = sp.check_output([exe, *options], cwd=p, text=True)
        for label in labels:
            assert label.ljust(13) in output, label
    assert b'4 lines' in sp.check_output([exe,'--compact'],cwd=p)
    assert b'\x1b' not in sp.check_output([exe,'--no-logo'],cwd=p)
    assert '▓' in sp.check_output([exe,'--theme','blood'],cwd=p,text=True)
    git(p,'checkout','--detach','-q')
    assert read(p)['branch'] == 'detached'
    git(root,'clone','-q','--depth=1',p.as_uri(),'small')
    assert read(root/'small')['shallow']
    for args in [[],['--oops'],['--theme'],['--theme','other'],[p,p]]:
        result = sp.run([exe,*args],cwd=root,capture_output=True)
        assert result.returncode == 1 and result.stderr and not result.stdout
    print('CLI fixtures passed')

for repo in sys.argv[2:]:
    verify(repo)

with tempfile.TemporaryDirectory() as temp:
    repo = Path(temp)
    git(repo, 'init', '-q', '-b', 'main')
    drop = {}
    marks = {False: set(), True: set()}
    extensions = 'blood py go rs cs c cpp ts js rb java swift sh php html css kt zig md json lua yaml sql dart ps1'
    names = 'Blood Python Go Rust C# C C++ TypeScript JavaScript Ruby Java Swift Shell PHP HTML CSS Kotlin Zig Markdown JSON Lua YAML SQL Dart PowerShell'
    for ext, name in zip(extensions.split(), names.split()):
        sample = repo / ('sample.' + ext)
        sample.write_text('sample\n')
        git(repo, 'add', '-A')
        git(repo, '-c', 'user.name=Tester', '-c', 'user.email=test@example.org',
            '-c', 'commit.gpgsign=false', 'commit', '-qm', name)
        assert read(repo)['languages'] == [{'name': name, 'lines': 1}], name
        for full in marks:
            args = ['--full-blocks'] if full else []
            lines = sp.check_output([exe, '--no-color', *args], cwd=repo, text=True).splitlines()
            start, end = (1, 24) if name == 'Java' else (2, 20)
            art = tuple(line[start:end] for line in lines[5:18])
            assert len(art) == 13 and all(line[end:end+2] == '  ' for line in lines[5:18]), name
            if name == 'Blood':
                drop[full] = art
            if name == 'PowerShell':
                assert art == drop[full]
            else:
                assert '█' in ''.join(art) and art not in marks[full], name
            if full:
                assert set(''.join(art)) <= set(' █'), name
            marks[full].add(art)
        sample.unlink()
    assert all(len(group) == 24 for group in marks.values())
    print('25 languages and 24 marks passed in both modes')
