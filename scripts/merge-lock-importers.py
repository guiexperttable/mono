#!/usr/bin/env python3
"""Takes single importers of a freshly resolved pnpm-lock.yaml into the checked-in one – and nothing else.

Why: a plain `pnpm install` after changing one package.json re-resolves the whole workspace – optional peers are
re-pointed (supports-color of debug, postcss of sugarss), Angular 22 peer keys change (zone.js) … hundreds of lines
that have nothing to do with the change (CLAUDE.md §2). This script keeps the old lockfile and replaces only the
importers that changed, with everything they need.

    cp pnpm-lock.yaml /tmp/lock-old.yaml          # the checked-in lockfile
    (edit the package.json files)
    pnpm install                                   # pnpm writes its full result
    cp pnpm-lock.yaml /tmp/lock-new.yaml
    python3 scripts/merge-lock-importers.py /tmp/lock-old.yaml /tmp/lock-new.yaml \
        apps/webpage-guiexpert,packages/table pnpm-lock.yaml
    pnpm install --frozen-lockfile                 # must accept the result

Rules: the changed importers and everything reachable from them come from NEW (self-consistent as a whole); every
other importer keeps its OLD entries; a shared entry whose text differs is taken from NEW (the count is printed);
entries nobody needs any more are dropped. With OLD == NEW the output is the input, byte for byte.
"""
import re, sys
old_path, new_path, importer, out_path = sys.argv[1:5]

def parse(path):
    text = open(path).read()
    lines = text.split('\n')
    sections, order, cur = {}, [], None
    for l in lines:
        m = re.match(r'^([A-Za-z]+):\s*$', l)
        if m and not l.startswith(' '):
            cur = m.group(1); sections[cur] = []; order.append(cur); continue
        if cur is None:
            sections.setdefault('__head__', []).append(l)
        else:
            sections[cur].append(l)
    return sections, order

def blocks(lines):
    """entries at two spaces indentation → {key: [lines]} in order"""
    res, key = {}, None
    for l in lines:
        m = re.match(r"^  (\S.*):\s*(\{\})?$", l) if l.startswith('  ') and not l.startswith('   ') else None
        if m:
            key = l[2:].rstrip()
            key = key[:-3].rstrip() if key.endswith('{}') else key
            key = key[:-1] if key.endswith(':') else key
            res[key] = [l]
        elif key is not None:
            res[key].append(l)
    for k in res:  # strip trailing blank lines
        while res[k] and res[k][-1] == '':
            res[k].pop()
    return res

def unq(k):
    return k[1:-1] if k.startswith("'") and k.endswith("'") else k

old, old_order = parse(old_path)
new, new_order = parse(new_path)
assert old_order == new_order, (old_order, new_order)
oi, ni = blocks(old['importers']), blocks(new['importers'])
op, np_ = {unq(k): v for k, v in blocks(old['packages']).items()}, {unq(k): v for k, v in blocks(new['packages']).items()}
osn, nsn = {unq(k): v for k, v in blocks(old['snapshots']).items()}, {unq(k): v for k, v in blocks(new['snapshots']).items()}

importers = dict(oi)
for one in importer.split(','):
    assert one in oi and one in ni, one
    importers[one] = ni[one]

changed = set(importer.split(','))
new_reach = set()   # everything the changed importers need – taken from NEW as a whole (self-consistent)

def snap(key):
    if key in new_reach: return nsn[key]
    if key in osn: return osn[key]
    if key in nsn: return nsn[key]
    raise KeyError('missing snapshot ' + key)

def refs_of_importer(lines):
    out, name = [], None
    for l in lines:
        m = re.match(r"^      '?([^':]+(?:/[^':]+)?)'?:\s*$", l)
        if m: name = m.group(1); continue
        m = re.match(r'^        version: (.+)$', l)
        if m and name:
            v = m.group(1)
            if not v.startswith('link:') and not v.startswith('file:'):
                out.append(resolve(name, v))
    return out

def resolve(name, v):
    # alias: "zone.js-for-tests: zone.js@0.14.10" style → version starts with a package name
    if re.match(r"^(@[^/]+/)?[^@/]+@", v) and not re.match(r'^\d', v):
        return v
    return name + '@' + v

def refs_of_snapshot(lines):
    out, sect = [], None
    for l in lines[1:]:
        m = re.match(r'^    (dependencies|optionalDependencies):\s*$', l)
        if m: sect = m.group(1); continue
        if re.match(r'^    \S', l): sect = None; continue
        if sect:
            m = re.match(r"^      '?([^':]+)'?: (.+)$", l)
            if m:
                v = m.group(2).strip()
                if v.startswith('link:') or v.startswith('file:'): continue
                out.append(resolve(m.group(1), v))
    return out

todo = []
for k in changed:
    todo += refs_of_importer(ni[k])
while todo:
    k = todo.pop()
    if k in new_reach: continue
    new_reach.add(k)
    todo += refs_of_snapshot(nsn[k])

reach, todo = set(new_reach), []
for k, lines in importers.items():
    if k not in changed:
        todo += refs_of_importer(lines)
seen = set()
while todo:
    k = todo.pop()
    if k in seen: continue
    seen.add(k); reach.add(k)
    if k not in new_reach:
        todo += refs_of_snapshot(snap(k))
conflicts = [k for k in seen if k in new_reach and k in osn and osn[k] != nsn[k]]
print('shared keys whose content now comes from NEW:', len(conflicts))

def pkg_key(snapkey):
    # name@version without the peer suffix
    m = re.match(r'^((?:@[^/]+/)?[^@]+@[^(]+)', snapkey)
    return m.group(1)

pkgs = {}
for k in reach:
    pk = pkg_key(k)
    pkgs[pk] = op[pk] if pk in op else np_[pk]

def emit(d):
    out = []
    for k in sorted(d):
        out += d[k] + ['']
    return out

res = old.get('__head__', [])[:]
for sec in old_order:
    res.append(sec + ':')
    if sec == 'importers':
        res.append('')
        for k in oi:   # keep the order of the old file
            res += importers[k] + ['']
    elif sec == 'packages':
        res.append(''); res += emit({k: v for k, v in pkgs.items()})
    elif sec == 'snapshots':
        res.append(''); res += emit({k: snap(k) for k in reach})
    else:
        res += old[sec]
text = '\n'.join(res)
text = re.sub(r'\n{3,}', '\n\n', text).rstrip('\n') + '\n'
open(out_path, 'w').write(text)
print('reachable snapshots', len(reach), 'old', len(osn), 'new', len(nsn), '| from new only:', len([k for k in reach if k not in osn]), '| dropped old:', len([k for k in osn if k not in reach]))
