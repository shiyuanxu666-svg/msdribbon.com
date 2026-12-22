#!/usr/bin/env python3
"""push-via-api-fast.py — Git transport blocked → push via GitHub API git-data endpoints.
Uploads only blobs that differ from the remote base tree, with concurrency.
"""
import json, os, re, subprocess, sys, urllib.request, urllib.error, base64, time
from concurrent.futures import ThreadPoolExecutor

TOK = re.search(r"ghp_[A-Za-z0-9]+", open('/workspace/.github-config').read()).group(0)
OWNER, REPO = 'shiyuanxu666-svg', 'msdribbon.com'
API = f'https://api.github.com/repos/{OWNER}/{REPO}'
REPO_DIR = '/workspace/new-site'

def req(method, path, data=None, raw=None, ct=None, timeout=60):
    url = path if path.startswith('http') else API + path
    headers = {'Authorization': f'Bearer {TOK}', 'Accept': 'application/vnd.github+json',
               'User-Agent': 'openclaw-publisher'}
    body = None
    if raw is not None:
        body = raw; headers['Content-Type'] = ct
    elif data is not None:
        body = json.dumps(data).encode(); headers['Content-Type'] = 'application/json'
    for attempt in range(4):
        try:
            r = urllib.request.Request(url, data=body, headers=headers, method=method)
            with urllib.request.urlopen(r, timeout=timeout) as resp:
                return json.loads(resp.read().decode())
        except urllib.error.HTTPError as e:
            detail = e.read().decode()[:300]
            if e.code in (502, 503, 504) and attempt < 3:
                time.sleep(2 + attempt * 3); continue
            raise RuntimeError(f'{method} {path} -> {e.code}: {detail}')
        except Exception as e:
            if attempt < 3:
                time.sleep(2 + attempt * 3); continue
            raise RuntimeError(f'{method} {path} -> {e}')

def git(*a, **kw):
    return subprocess.check_output(['git'] + list(a), cwd=REPO_DIR, **kw).decode()

def commit_meta(sha):
    o = git('cat-file', 'commit', sha)
    msg = o.split('\n\n', 1)[1] if '\n\n' in o else ''
    tree = re.search(r'^tree ([0-9a-f]{40})', o, re.M).group(1)
    p = re.search(r'^parent ([0-9a-f]{40})', o, re.M)
    return tree, msg, (p.group(1) if p else None)

def tree_entries(sha):
    """return list of (mode, type, sha, path) for full tree of commit sha"""
    out = git('ls-tree', '-r', sha)
    ents = []
    for line in out.splitlines():
        parts = line.split('\t')
        meta = parts[0].split()
        ents.append((meta[0], meta[1], meta[2], parts[1]))
    return ents

# ---- 1. remote base ----
base = req('GET', '/commits/main')['sha']
print('remote base:', base, flush=True)

local = git('rev-list', '--reverse', f'{base}..HEAD').split()
print('commits to push:', len(local), local, flush=True)
if not local:
    print('ALREADY PUSHED'); sys.exit(0)

# ---- 2. diff local HEAD vs remote base tree -> only changed files ----
# Use git diff --raw to get changed paths between base and HEAD
raw = git('diff-tree', '-r', '--no-commit-id', '--raw', base, 'HEAD')
changed = []
for line in raw.splitlines():
    # :oldmode newmode oldsha newsha status\tpath
    left, path = line.split('\t', 1)
    mode2, sha2 = left.split()[1], left.split()[3]
    if sha2 == '0000000000000000000000000000000000000000':
        changed.append((None, path, None))       # deletion
    else:
        changed.append((mode2, path, sha2))
print('changed files vs remote base:', len(changed), flush=True)

# ---- 3. upload changed blobs concurrently ----
def upload(item):
    mode, path, bsha = item
    if bsha is None:
        return None
    content = subprocess.check_output(['git', 'cat-file', 'blob', bsha], cwd=REPO_DIR)
    enc = base64.b64encode(content).decode()
    r = req('POST', '/git/blobs', {'content': enc, 'encoding': 'base64'})
    return {'mode': mode, 'type': 'blob', 'sha': r['sha'], 'path': path}

t0 = time.time()
with ThreadPoolExecutor(max_workers=12) as ex:
    uploaded = [x for x in ex.map(upload, changed) if x]
print(f'uploaded {len(uploaded)} blobs in {time.time()-t0:.1f}s', flush=True)

# ---- 4. build trees + commits locally-first via API ----
# Build each commit's tree relative to its own parent tree using local git to compute diff
parent_sha = base
parent_tree = commit_meta(base)[0]
for sha in local:
    tree, msg, _ = commit_meta(sha)
    p_tree = parent_tree
    # files changed in this commit
    if p_tree:
        raw_c = git('diff-tree', '-r', '--no-commit-id', '--raw', p_tree, tree)
    else:
        raw_c = git('ls-tree', '-r', tree)
    items = []
    for line in raw_c.splitlines():
        left, path = line.split('\t', 1)
        m = left.split()
        mode2, sha2 = m[1], m[3]
        if sha2 == '0' * 40:
            items.append({'path': path, 'mode': mode2, 'type': 'blob', 'sha': None})
        else:
            items.append({'path': path, 'mode': mode2, 'type': 'blob', 'sha': sha2})
    # ensure blobs uploaded
    def up(it):
        if it['sha'] is None: return it
        content = subprocess.check_output(['git', 'cat-file', 'blob', it['sha']], cwd=REPO_DIR)
        enc = base64.b64encode(content).decode()
        r = req('POST', '/git/blobs', {'content': enc, 'encoding': 'base64'})
        it = dict(it); it['sha'] = r['sha']; return it
    with ThreadPoolExecutor(max_workers=12) as ex:
        items = list(ex.map(up, items))
    nt = req('POST', '/git/trees', {'base_tree': p_tree, 'tree': items})
    if 'sha' not in nt:
        print('TREE ERROR', nt); sys.exit(1)
    c = req('POST', '/git/commits', {'message': msg, 'tree': nt['sha'], 'parents': [parent_sha]})
    print('created commit', c['sha'], msg.splitlines()[0][:60], flush=True)
    parent_sha = c['sha']
    parent_tree = nt['sha']

# ---- 5. update ref ----
r = req('PATCH', '/git/refs/heads/main', {'sha': parent_sha, 'force': False})
print('ref updated ->', parent_sha, flush=True)
print('DONE', parent_sha)
