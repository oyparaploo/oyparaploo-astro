#!/usr/bin/env python3
"""address_pass.py -- makes a TEST COPY of paraploo.com with every address in the breadcrumb style.

    python address_pass.py --site <folder of the site as it is> --list ALL-ADDRESSES-OLD-TO-NEW.csv
                           --rules <folder with wildcard-rows.txt and new-plain-rows.txt> --out <new empty folder>

It only reads --site. Everything it makes goes into --out. It never commits, pushes or changes the live site.

What it does (step 2 of SITE-ORDER\\BREADCRUMB-ADDRESS-BUILD, after Reach's four answers of December 24, 2026):
  1. moves every page that gets a new address to its new place (20,041 of 22,894 at the time of writing);
  2. changes every mention of an old address, in pages, scripts, data files and the sitemap, to the new one
     (only inside tags, scripts and style blocks: the words a visitor reads are never touched);
  3. writes the new forwarding file (_redirects) and the small forwarding pages, so every old address still arrives;
  4. patches the four small scripts that work from the address itself (theme.js, search-band.js, keep.js, and the
     "Where this picture hangs" data);
  5. writes ADDRESS-PASS-REPORT.json with everything it did and everything it could not place.
"""
import argparse
import collections
import json
import os
import re
import shutil
import sys
import time

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from addresslib import (ORIGIN, load_address_list, list_files, page_file, file_for_new, Redirects, Site,
                        stub_destination, rewrite_text, rewrite_html, text_nodes, TOKEN)

TEXT_EXT = ('.js', '.css', '.json', '.xml', '.txt', '.svg', '.webmanifest', '.mjs')

STUB_PAGE = '''<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<title>This page has moved · Paraploo</title>
<script>location.replace("%(dest)s" + location.search + location.hash);</script>
<meta http-equiv="refresh" content="0; url=%(dest)s">
<link rel="canonical" href="https://paraploo.com%(dest)s">
</head>
<body>
<p>This page now lives at <a href="%(dest)s">%(dest)s</a></p>
</body>
</html>
'''

# The page's ground (theme.js): which of the four colours a page takes from its address.
OLD_GROUND = [(re.compile(r'^/(marks|sumi)(/|\.html|$)|^/words/hand-writings(/|\.html|$)'), 'a'),
              (re.compile(r'^/physical(/|\.html|$)'), 'c'),
              (re.compile(r'^/(digital|loves)(/|\.html|$)|^/about/(a-family|bomayka-identity|brrd-roots)/'), 'b')]
NEW_GROUND = [(re.compile(r'^/look/marks(/|\.html|$)'), 'a'),
              (re.compile(r'^/look/placings(/|\.html|$)'), 'c'),
              (re.compile(r'^/look/(collage|photo-realism)(/|\.html|$)|^/loves(/|\.html|$)'), 'b')]
OLD_GROUND_JS = r"""/^\/(marks|sumi)(\/|\.html|$)|^\/words\/hand-writings(\/|\.html|$)/.test(p) ? 'a' : /^\/physical(\/|\.html|$)/.test(p) ? 'c' : /^\/(digital|loves)(\/|\.html|$)|^\/about\/(a-family|bomayka-identity|brrd-roots)\//.test(p) ? 'b' : 'd'"""
NEW_GROUND_JS = r"""/^\/look\/marks(\/|\.html|$)/.test(p) ? 'a' : /^\/look\/placings(\/|\.html|$)/.test(p) ? 'c' : /^\/look\/(collage|photo-realism)(\/|\.html|$)|^\/loves(\/|\.html|$)/.test(p) ? 'b' : 'd'"""


def ground(rules, path):
    for rx, g in rules:
        if rx.search(path):
            return g
    return 'd'


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--site', required=True)
    ap.add_argument('--list', required=True)
    ap.add_argument('--rules', required=True)
    ap.add_argument('--out', required=True)
    ap.add_argument('--text-only', action='store_true', help='leave pictures and sound out of the copy')
    ap.add_argument('--update', action='store_true',
                    help='--out already holds an earlier copy: write only the files that differ, and list (or with '
                         '--delete-leftovers remove) the files the pass no longer makes')
    ap.add_argument('--delete-leftovers', action='store_true')
    ap.add_argument('--resume', action='store_true',
                    help='carry on a run that was cut short: a file already in --out is taken as written')
    ap.add_argument('--stop-after', type=int, default=0,
                    help='stop cleanly after this many seconds (exit code 3); run again with --resume to carry on')
    a = ap.parse_args()
    t0 = time.time()
    report = collections.OrderedDict()
    notes = []

    mp = load_address_list(a.list)
    old = Site(a.site)
    F = old.files
    report['old_files'] = len(F)

    # ---- every listed page must be a file, and every page file must be listed or be a forwarding page
    # A listed page that has since been taken off the site is left out and named in the report; its old address
    # is carried by whatever forwarding row the site itself now has for it.
    old_file_of = {}
    gone = []
    for o in list(mp):
        f = page_file(o, F)
        if f is None:
            gone.append(o)
            del mp[o]
            continue
        old_file_of[o] = f
    report['pages_in_the_list_no_longer_on_the_site'] = gone
    if gone:
        notes.append('%d page(s) of the list are no longer on the site and were left out.' % len(gone))
    live_files = set(old_file_of.values())
    old_stubs = {}     # address -> (file, destination)
    unlisted = []
    for f in sorted(F):
        if f.endswith('.html') and f not in live_files:
            d = old.is_stub_file(f)
            if d is None:
                unlisted.append(f)
            else:
                addr = f[:-10] if f.endswith('/index.html') else f[:-5]
                if f.endswith('/index.html'):
                    addr = f[:-10]
                old_stubs[addr] = (f, d)
    report['live_pages'] = len(mp)
    report['pages_that_move'] = sum(1 for o, n in mp.items() if o != n)
    report['old_forwarding_pages'] = len(old_stubs)
    report['pages_on_the_site_but_not_in_the_list'] = unlisted
    PLACE_LATER = unlisted

    # ---- which old page keeps the file when two old addresses share one new address (the 38 second copies)
    by_new = collections.defaultdict(list)
    for o, n in mp.items():
        by_new[n].append(o)
    primary = {}
    second_copies = {}
    for n, olds in by_new.items():
        if len(olds) == 1:
            primary[n] = olds[0]
            continue
        same_form = [o for o in olds if o.endswith('/') == n.endswith('/')]
        keep = sorted(same_form or olds, key=lambda o: (o == n, len(o)), reverse=True)[0]
        primary[n] = keep
        for o in olds:
            if o != keep:
                second_copies[o] = n
    report['second_copies_that_become_forwarding_pages'] = len(second_copies)

    # ---- the new forwarding file
    def old_final(dst):
        """An old destination -> the new address of the live page it reaches today."""
        d = dst
        if d.startswith(ORIGIN):
            d = d[len(ORIGIN):] or '/'
        frag = ''
        if '#' in d:
            d, frag = d.split('#', 1)
            frag = '#' + frag
        if d in mp:
            return mp[d] + frag
        fin, hops, trail = old.follow(d)
        if fin is not None and fin in mp:
            return mp[fin] + frag
        return None

    wild = [l.strip() for l in open(os.path.join(a.rules, 'wildcard-rows.txt'), encoding='utf-8') if l.strip()]
    newplain = [l.strip() for l in open(os.path.join(a.rules, 'new-plain-rows.txt'), encoding='utf-8') if l.strip()]
    old_static_rows = [(s, d, st) for (s, d, st) in old.redirects.rows
                       if not ('*' in s or re.search(r'/:[A-Za-z]', s))]
    static_srcs = {s for s, d, st in old_static_rows}
    plain_out = []
    seen_src = set()
    dropped_html = 0
    unresolved_rows = []
    for s, d, st in old_static_rows:
        if s in seen_src:
            continue
        if s.endswith('.html') and s[:-5] in static_srcs and old.redirects.static.get(s[:-5]) == d:
            dropped_html += 1        # "/*.html /:splat 301" sends it to its twin row
            continue
        nd = old_final(d)
        if nd is None:
            unresolved_rows.append((s, d))
            nd = d
        seen_src.add(s)
        plain_out.append((s, nd, st))
    added_plain = 0
    for l in newplain:
        s, d, st = l.split()
        if s in seen_src:
            continue
        seen_src.add(s)
        plain_out.append((s, d, st))
        added_plain += 1
    lines = ['# paraploo.com forwards. Made by address_pass.py (the breadcrumb addresses, step 2).',
             '# Every plain row comes first. The rows with * come last, because Cloudflare counts every row after the',
             '# first * as a * row and reads only 100 of them. Limits: 2,000 plain rows, 100 rows with *.',
             '']
    for s, d, st in plain_out:
        lines.append('%s %s %s' % (s, d, st))
    lines.append('')
    lines.append('# Rows with *: keep these last, and in this order.')
    lines.extend(wild)
    new_redirects_text = '\n'.join(lines) + '\n'
    newr = Redirects(new_redirects_text)
    report['forwarding_file'] = {'plain_rows': len(newr.static), 'rows_with_a_star': len(newr.dynamic),
                                 'old_plain_rows': len(old.redirects.static), 'html_twin_rows_dropped': dropped_html,
                                 'new_plain_rows_added': added_plain,
                                 'old_rows_whose_destination_was_not_found': unresolved_rows}

    # ---- a page that was added to the site after the list was made: placed the way its neighbours were placed
    def split_addr(addr):
        if addr.endswith('/'):
            head = addr[:-1]
            return head[:head.rindex('/') + 1], head[head.rindex('/') + 1:] + '/'
        return addr[:addr.rindex('/') + 1], addr[addr.rindex('/') + 1:]

    def place_by_rule(addr, table):
        d, last = split_addr(addr)
        dirs = set()
        for o, n in table.items():
            if o == addr:
                continue
            od, ol = split_addr(o)
            if od == d:
                nd, nl = split_addr(n)
                if nl == ol:
                    dirs.add(nd)
        if len(dirs) == 1:
            return dirs.pop() + last, 'as the other pages of its folder'
        n = newr.match(addr)
        if n is not None:
            return n.split('#')[0], 'by the row with * for its section'
        return addr, 'kept where it is'

    placed = []
    for f in PLACE_LATER:
        addr = f[:-10] if f.endswith('/index.html') else f[:-5]
        if f.endswith('/index.html'):
            addr = f[:-10]
        if f == '/index.html':
            addr = '/'
        n, how = place_by_rule(addr, mp)
        placed.append((addr, n, how))
    for addr, n, how in placed:
        mp[addr] = n
        old_file_of[addr] = page_file(addr, F)
        live_files.add(old_file_of[addr])
        by_new[n].append(addr)
        if len(by_new[n]) == 1:
            primary[n] = addr
    report['pages_not_in_the_list_placed_by_rule'] = placed
    if placed:
        notes.append('%d page(s) are on the site but not in the list. Each was placed by rule; look them over.' % len(placed))
    report['pages_that_move'] = sum(1 for o, n in mp.items() if o != n)

    def rows_only(path, limit=6):
        """Where the rows alone send a path (no files looked at)."""
        hops = 0
        while hops < limit:
            n = newr.match(path)
            if n is None:
                break
            path = n.split('#')[0]
            hops += 1
        return path, hops

    # ---- where every file goes
    new_file_of = {}       # old file -> new file
    asset_moves = {}       # old asset path -> new asset path
    for n, o in primary.items():
        new_file_of[old_file_of[o]] = file_for_new(n)
    for f in sorted(F):
        if f == '/_redirects' or f in live_files:
            continue
        if f.endswith('.html'):
            continue           # an old forwarding page: placed below
        r, hops = rows_only(f)
        if hops:
            asset_moves[f] = r
            new_file_of[f] = r
        else:
            new_file_of[f] = f
    report['files_that_are_not_pages_and_move_with_their_folder'] = len(asset_moves)
    # two files must never land on one place
    rev = collections.defaultdict(list)
    for of, nf in new_file_of.items():
        rev[nf].append(of)
    clashes = {nf: ofs for nf, ofs in rev.items() if len(ofs) > 1}
    if clashes:
        sys.exit('Two files would land on one place: ' + json.dumps(dict(list(clashes.items())[:10]), indent=1))
    new_files = set(new_file_of.values())
    new_pages = set(mp.values())

    # ---- changing a mention of an old address
    cache = {}

    def resolve(p):
        if p in cache:
            return cache[p]
        out = None
        if p in mp:
            out = mp[p]
        elif p in asset_moves:
            out = asset_moves[p]
        elif p in F:
            out = None
        else:
            fin, hops, trail = old.follow(p)
            if fin is not None and fin in mp:
                out = mp[fin]
            elif fin is not None and fin in asset_moves:
                out = asset_moves[fin]
        if out == p:
            out = None
        cache[p] = out
        return out

    # ---- write the copy
    out_root = os.path.abspath(a.out)
    if os.path.abspath(a.site) == out_root:
        sys.exit('--out must be another folder than --site.')
    if os.path.exists(out_root) and os.listdir(out_root) and not (a.update or a.resume):
        sys.exit('The --out folder must be new or empty (or give --update): ' + out_root)
    os.makedirs(out_root, exist_ok=True)
    before = list_files(out_root) if a.update else set()
    produced = set()
    wrote = [0, 0]      # written, left alone because already the same
    # new files take the line endings the site's own files have (Windows checkouts use CRLF)
    with open(os.path.join(old.root, 'index.html'), 'rb') as fh:
        EOL = '\r\n' if b'\r\n' in fh.read(4000) else '\n'

    def out_path(f):
        return os.path.join(out_root, f.lstrip('/').replace('/', os.sep))

    have = list_files(out_root) if a.resume else set()

    def out_of_time():
        if a.stop_after and time.time() - t0 > a.stop_after:
            print('NOT FINISHED: stopped after %d seconds with %d files written this time. Run again with --resume.'
                  % (a.stop_after, wrote[0]))
            sys.exit(3)

    def put(p, data):
        """Write under another name first, then rename: a run that is cut short never leaves half a file."""
        os.makedirs(os.path.dirname(p), exist_ok=True)
        if os.path.exists(p):
            with open(p, 'wb') as fh:      # a file that is already there is rewritten in place
                fh.write(data)
            return
        tmp = p + '.part'
        with open(tmp, 'wb') as fh:
            fh.write(data)
        os.replace(tmp, p)

    def write(f, text):
        p = out_path(f)
        produced.add(f)
        if a.resume and f in have:
            wrote[1] += 1
            return
        out_of_time()
        data = text.encode('utf-8')
        if a.update and os.path.exists(p):
            with open(p, 'rb') as fh:
                if fh.read() == data:
                    wrote[1] += 1
                    return
        put(p, data)
        wrote[0] += 1

    def copy(src_f, dst_f):
        p = out_path(dst_f)
        produced.add(dst_f)
        if a.resume and dst_f in have:
            wrote[1] += 1
            return
        out_of_time()
        src = os.path.join(old.root, src_f.lstrip('/').replace('/', os.sep))
        if a.update and os.path.exists(p) and os.path.getsize(p) == os.path.getsize(src):
            with open(p, 'rb') as x, open(src, 'rb') as y:
                if x.read() == y.read():
                    wrote[1] += 1
                    return
        with open(src, 'rb') as fh:
            put(p, fh.read())
        wrote[0] += 1

    def read(f):
        with open(os.path.join(old.root, f.lstrip('/').replace('/', os.sep)), encoding='utf-8', newline='') as fh:
            return fh.read()

    # ---- the scripts that work from the address itself: changed by name, in memory, before they are written
    patches = collections.OrderedDict()

    def search_band(t):
        old_block = ("    if (/^\\/physical\\//.test(h)) return 'Placings gallery';\n"
                     "    if (/^\\/digital\\//.test(h)) return 'Collage gallery';\n"
                     "    if (/^\\/(marks|sumi|mind-mapping)\\b|^\\/words\\/hand-writings\\//.test(h)) return 'Marks gallery';\n")
        new_block = ("    if (/^\\/look\\/placings\\//.test(h)) return 'Placings gallery';\n"
                     "    if (/^\\/look\\/(collage|photo-realism)\\//.test(h)) return 'Collage gallery';\n"
                     "    if (/^\\/look\\/marks\\b(?!\\/logotypes\\/)/.test(h)) return 'Marks gallery';\n")
        return t.replace(old_block, new_block) if old_block in t else None

    def keep_js(t):
        old_read = ("  function read() {\n"
                    "    try { var a = JSON.parse(store.getItem(KEY) || '[]'); return Array.isArray(a) ? a : []; } catch (e) { return []; }\n"
                    "  }\n")
        if old_read not in t:
            return None
        add = old_read + (
            "  // The breadcrumb addresses (step 2): a thing kept before the addresses changed is remembered under its old\n"
            "  // address. Once per kept thing, ask the site where that address leads now and remember the new one, so the\n"
            "  // Keep button on its page still reads Kept. Nothing is sent anywhere but paraploo.com itself.\n"
            "  (function () {\n"
            "    var a = read(), todo = [];\n"
            "    for (var i = 0; i < a.length; i++) if (a[i] && a[i].u && !a[i].a2) todo.push(a[i].u);\n"
            "    if (!todo.length || !window.fetch) return;\n"
            "    function done(oldU, newU) {\n"
            "      var b = read(), had = false;\n"
            "      for (var j = 0; j < b.length; j++) if (b[j] && b[j].u === oldU) { if (newU) b[j].u = newU; b[j].a2 = 1; had = true; }\n"
            "      if (!had) return;\n"
            "      write(b);\n"
            "      var bs = document.querySelectorAll('.keep[data-keep-u]:not([data-keep-page])');\n"
            "      for (var k = 0; k < bs.length; k++) if (bs[k].__keep) show(bs[k], isKept(bs[k].dataset.keepU));\n"
            "    }\n"
            "    todo.forEach(function (u) {\n"
            "      fetch(u, { credentials: 'same-origin' }).then(function (r) {\n"
            "        if (!r.ok) { if (r.status === 404) done(u, null); return; }\n"
            "        return r.text().then(function (t) {\n"
            "          var p = new URL(r.url).pathname.replace(/\\.html$/, '');\n"
            "          var m = /location\\.replace\\(\"([^\"]+)\"/.exec(t.slice(0, 4000));\n"
            "          if (m && /http-equiv=\"refresh\"/.test(t.slice(0, 4000))) p = m[1];\n"
            "          done(u, p !== u ? p : null);\n"
            "        });\n"
            "      }).catch(function () {});\n"
            "    });\n"
            "  })();\n")
        t = t.replace(old_read, add)
        made = "var it = { u: d.keepU, k: d.keepK || 'writing', t: d.keepT || '', m: d.keepM || '', at: Date.now() };"
        if made not in t:
            return None
        # a thing kept from now on already has its new address: marked, so it is never asked about
        return t.replace(made, made[:-3] + ", a2: 1 };")

    # The Search page lists the Marks drawings by the start of their address. Handwritten Every Which Way and the
    # Logotypes now also begin with /look/marks/; they were not in that list before, so they are kept out of it.
    def search_page(t):
        rx = re.compile(r"""ex\.h\.indexOf\('[^']*'\) !== 0 \|\| !ex\.m""")
        if len(rx.findall(t)) != 1:
            return None
        return rx.sub("ex.h.indexOf('/look/marks/') !== 0 || ex.h.indexOf('/look/marks/hand-writings/') === 0 || "
                      "ex.h.indexOf('/look/marks/logotypes/') === 0 || !ex.m", t)

    # "Where this picture hangs": each gallery's file gives one starting address and the picture numbers after it
    hangs_bad = []
    hangs_changed = [0]
    HANG = re.compile(r'(window\.PP_HANGS=\{"b":")([^"]+)(")')

    def hangs(t, name, original):
        m = HANG.match(original)
        if not m:
            hangs_bad.append((name, 'not in the usual shape'))
            return t
        b = m.group(2)
        d = json.loads(original[original.index('{'):original.rindex('}') + 1])
        bases = set()
        for row in d['t']:
            n = mp.get(b + row[0])
            bases.add(n[:-len(row[0])] if n and n.endswith('/' + row[0]) else None)
        if len(bases) != 1 or None in bases:
            hangs_bad.append((name, 'its pictures do not share one new folder', sorted(str(x) for x in bases)[:5]))
            return t
        nb = bases.pop()
        m2 = HANG.match(t)
        if m2.group(2) != nb:
            hangs_changed[0] += 1
            t = m2.group(1) + nb + m2.group(3) + t[m2.end():]
        return t

    BY_NAME = {'/theme.js': lambda t: t.replace(OLD_GROUND_JS, NEW_GROUND_JS) if OLD_GROUND_JS in t else None,
               '/search-band.js': search_band, '/keep.js': keep_js, '/search.html': search_page}

    def by_name(f, t2, original):
        """Apply the named change for this file, if it has one. Works the same on Windows line endings."""
        if f.startswith('/works/hangs/') and f.endswith('.js'):
            return hangs(t2, f, original)
        fn = BY_NAME.get(f)
        if fn is None:
            return t2
        crlf = '\r\n' in t2
        out = fn(t2.replace('\r\n', '\n'))
        if out is None:
            patches[f] = 'NOT CHANGED: the text to change was not found'
            return t2
        patches[f] = 'changed'
        return out.replace('\n', '\r\n') if crlf else out

    changed_mentions = [0]
    per_kind = collections.Counter()
    ground_fixed = 0
    words_with_old_addresses = []     # pages whose visible words name a moved address (left as they are)
    HTML_TAG = re.compile(r'<html\b[^>]*>', re.I)
    PRINT_LINE = re.compile(r'(<p class="print-address">paraploo\.com)(/[^<\s]*)(</p>)')
    print_lines = [0]

    file_addr = {old_file_of[o]: o for o in mp}
    for f in sorted(F):
        if f == '/_redirects':
            continue
        if a.resume and f in new_file_of and new_file_of[f] in have and not f.endswith('.html.part'):
            produced.add(new_file_of[f])
            wrote[1] += 1
            if not (f in live_files and file_addr[f] in second_copies):
                continue
        if f in live_files:
            o = file_addr[f]
            if o in second_copies:
                continue                     # becomes a forwarding page, below
            n = mp[o]
            t = read(f)
            c0 = changed_mentions[0]
            t2 = rewrite_html(t, resolve, changed_mentions)
            per_kind['.html'] += changed_mentions[0] - c0
            # the one line of visible words that IS an address: a writing prints its own address at the foot of
            # the paper (<p class="print-address">paraploo.com/...</p>). It takes the new address.
            def print_line(m):
                new_addr = resolve(m.group(2))
                if new_addr:
                    print_lines[0] += 1
                    return m.group(1) + new_addr + m.group(3)
                return m.group(0)
            t2 = PRINT_LINE.sub(print_line, t2)
            # the ground: keep the colour the page has today
            m = HTML_TAG.search(t2)
            if m and 'data-ground' not in m.group(0):
                g_old, g_new = ground(OLD_GROUND, o), ground(NEW_GROUND, n)
                if g_old != g_new:
                    tag = m.group(0)
                    t2 = t2[:m.start()] + tag[:-1] + ' data-ground="%s">' % g_old + t2[m.end():]
                    ground_fixed += 1
            # visible words that name a moved address: counted, never changed
            if len(words_with_old_addresses) < 400:
                for tm in TOKEN.finditer(text_nodes(PRINT_LINE.sub('', t))):
                    p = tm.group('path')
                    if (tm.group('pre') or p.count('/') > 1) and resolve(p):
                        words_with_old_addresses.append((o, tm.group(0)))
                        break
            write(new_file_of[f], by_name(f, t2, t))
        elif f.endswith('.html'):
            continue                         # old forwarding page
        elif f.endswith(TEXT_EXT) or '.' not in os.path.basename(f):
            try:
                t = read(f)
            except UnicodeDecodeError:
                copy(f, new_file_of[f])
                continue
            c0 = changed_mentions[0]
            t2 = rewrite_text(t, resolve, changed_mentions)
            per_kind[os.path.splitext(f)[1] or '(no ending)'] += changed_mentions[0] - c0
            write(new_file_of[f], by_name(f, t2, t))
        else:
            if a.text_only:
                continue
            copy(f, new_file_of[f])
    write('/_redirects', new_redirects_text.replace('\n', EOL))
    report['mentions_changed'] = {'all': changed_mentions[0], 'by_kind_of_file': dict(per_kind)}
    report['pages_given_their_ground_by_name'] = ground_fixed
    report['printed_address_lines_changed'] = print_lines[0]
    report['pages_whose_visible_words_name_a_moved_address'] = words_with_old_addresses

    # ---- the forwarding pages
    need = {}          # old address -> final new address
    for o, n in mp.items():
        if o != n:
            need[o] = n
    stub_text = {}
    lost_stubs = []
    for addr, (f, d) in old_stubs.items():
        fin = old_final(d)
        if fin is None:
            lost_stubs.append((addr, d))
            continue
        need.setdefault(addr, fin.split('#')[0])
        stub_text[addr] = f
    stubs = {}         # address where a forwarding page stands -> (final address, old address it serves)
    by_rows = 0
    stub_clash = []
    for A, T in sorted(need.items()):
        R, hops = rows_only(A)
        if R == T:
            by_rows += 1
            continue
        # Cloudflare's own slash handling may finish the job
        alt = R[:-1] if R.endswith('/') else R + '/'
        if alt == T and file_for_new(R) not in new_files:
            by_rows += 1
            continue
        if R in new_pages or file_for_new(R) in new_files:
            stub_clash.append((A, R, T, 'a real page or file is already there'))
            continue
        if R in stubs and stubs[R][0] != T:
            stub_clash.append((A, R, T, 'another forwarding page is already there, to ' + stubs[R][0]))
            continue
        stubs[R] = (T, A)
    wrote_stub = 0
    kept_old_stub_pages = 0
    for R, (T, A) in sorted(stubs.items()):
        if A in stub_text:
            # one of the site's own forwarding pages: keep its page, with the final address in it
            t = read(stub_text[A])
            t = rewrite_html(t, resolve)
            t = re.sub(r'(http-equiv=["\']refresh["\'][^>]*content=["\'])\s*\d+\s*;', r'\g<1>0;', t)
            kept_old_stub_pages += 1
        else:
            t = (STUB_PAGE % {'dest': T}).replace('\n', EOL)
        f = file_for_new(R)
        if f in produced:
            stub_clash.append((A, R, T, 'a file was written there'))
            continue
        write(f, t)
        wrote_stub += 1
    report['forwards'] = {'old_addresses_that_must_keep_working': len(need), 'carried_by_rows_alone': by_rows,
                          'forwarding_pages_written': wrote_stub, 'of_them_the_sites_own_old_ones': kept_old_stub_pages,
                          'old_forwarding_pages_whose_destination_was_not_found': lost_stubs,
                          'could_not_place': stub_clash}

    for f in BY_NAME:
        patches.setdefault(f, 'written in an earlier part of this run' if (a.resume and f in have) else 'not found on the site')
    if a.resume:
        report['resumed'] = ('This run carried on an earlier one that was cut short: %d files were already there. '
                             'The counts of mentions and named changes above cover this part only.' % len(have))
    patches['/works/hangs/*.js'] = {'set_by_their_pictures': hangs_changed[0], 'could_not_set': hangs_bad}
    report['scripts_patched'] = patches

    # ---- with --update: what the folder held before that the pass no longer makes
    if a.update:
        left = sorted(f for f in (before - produced) if not f.endswith('.part'))
        removed = 0
        if a.delete_leftovers:
            for f in left:
                try:
                    os.remove(out_path(f))
                    removed += 1
                except OSError:
                    pass
        report['update'] = {'files_written': wrote[0], 'files_already_the_same': wrote[1],
                            'files_the_pass_no_longer_makes': len(left), 'of_them_removed': removed,
                            'examples': left[:40]}
    else:
        report['files_written'] = wrote[0]

    report['notes'] = notes
    report['seconds'] = round(time.time() - t0, 1)
    with open(os.path.join(os.path.dirname(out_root), 'ADDRESS-PASS-REPORT.json'), 'w', encoding='utf-8') as fh:
        json.dump(report, fh, indent=1, ensure_ascii=False)
    short = {k: v for k, v in report.items() if not isinstance(v, list) or len(v) < 6}
    print(json.dumps(short, indent=1, ensure_ascii=False)[:6000])


if __name__ == '__main__':
    main()
