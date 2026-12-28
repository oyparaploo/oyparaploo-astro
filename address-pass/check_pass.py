#!/usr/bin/env python3
"""check_pass.py -- checks the TEST COPY that address_pass.py made against the site as it is.

    python check_pass.py --site <folder of the site as it is> --new <the copy> --list ALL-ADDRESSES-OLD-TO-NEW.csv
                         [--report CHECK-REPORT.json]

It only reads. Every check prints PASS or FAIL with a count; the report file holds examples of anything that failed.
"""
import argparse
import collections
import json
import os
import re
import sys
import time

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from addresslib import (ORIGIN, load_address_list, page_file, file_for_new, Site, TOKEN, _BAD_BEFORE,
                        HTML_PARTS, text_nodes)

RESULTS = []
REPORT = collections.OrderedDict()


def result(name, ok, detail, examples=None):
    RESULTS.append((name, ok, detail))
    REPORT[name] = {'pass': bool(ok), 'detail': detail}
    if examples:
        REPORT[name]['examples'] = examples[:40]
    print(('PASS  ' if ok else 'FAIL  ') + name + ': ' + detail, flush=True)


def tokens(text):
    """Every address-like piece of text, as (start, end, origin or '', path)."""
    for m in TOKEN.finditer(text):
        pre = m.group('pre') or ''
        if not pre:
            s = m.start()
            if s > 0 and _BAD_BEFORE.match(text[s - 1]):
                continue
        yield m.start(), m.end(), pre, m.group('path')


def skeleton(text):
    """The text with every address taken out, so two pages can be compared apart from their addresses."""
    out = []
    last = 0
    for s, e, pre, path in tokens(text):
        out.append(text[last:s])
        out.append('\x01')
        last = e
    out.append(text[last:])
    return ''.join(out)


def code_parts(html):
    """The parts of a page where an address works: tags, scripts and style blocks (not comments, not the words)."""
    out = []
    for m in HTML_PARTS.finditer(html):
        p = m.group(0)
        if not p.startswith('<!--'):
            out.append(p)
    return '\n'.join(out)


CANON = re.compile(r'<link\b[^>]*rel=["\']canonical["\'][^>]*href=["\']([^"\']+)["\']', re.I)
OGURL = re.compile(r'<meta\b[^>]*property=["\']og:url["\'][^>]*content=["\']([^"\']+)["\']', re.I)
KEEPU = re.compile(r'data-keep-u=["\']([^"\']+)["\']')
ATTR_LINK = re.compile(r'''\b(?:href|src|data-first-href|data-last-href|data-keep-u|action|poster)\s*=\s*["']([^"'#?]+)''', re.I)
GROUND_ATTR = re.compile(r'(<html\b[^>]*?) data-ground="[a-d]"(>)', re.I)

OLD_GROUND = [(re.compile(r'^/(marks|sumi)(/|\.html|$)|^/words/hand-writings(/|\.html|$)'), 'a'),
              (re.compile(r'^/physical(/|\.html|$)'), 'c'),
              (re.compile(r'^/(digital|loves)(/|\.html|$)|^/about/(a-family|bomayka-identity|brrd-roots)/'), 'b')]
NEW_GROUND = [(re.compile(r'^/look/marks(/|\.html|$)'), 'a'),
              (re.compile(r'^/look/placings(/|\.html|$)'), 'c'),
              (re.compile(r'^/look/(collage|photo-realism)(/|\.html|$)|^/loves(/|\.html|$)'), 'b')]


def ground(rules, path, html):
    m = re.search(r'<html\b[^>]*data-ground="([a-d])"', html[:3000], re.I)
    if m:
        return m.group(1)
    for rx, g in rules:
        if rx.search(path):
            return g
    return 'd'


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--site', required=True)
    ap.add_argument('--new', required=True)
    ap.add_argument('--list', required=True)
    ap.add_argument('--report', default='CHECK-REPORT.json')
    a = ap.parse_args()
    t0 = time.time()

    mp = load_address_list(a.list)
    old = Site(a.site)
    new = Site(a.new)
    # The site changes after the list was made. A listed page that was taken off the site is left out, as
    # address_pass.py leaves it out; a page added since is checked at the place address_pass.py gave it by rule
    # (read from ADDRESS-PASS-REPORT.json, which the pass writes beside its copy).
    gone = [o for o in mp if page_file(o, old.files) is None]
    for o in gone:
        del mp[o]
    added = []
    rep_path = os.path.join(os.path.dirname(os.path.abspath(a.new)), 'ADDRESS-PASS-REPORT.json')
    if os.path.exists(rep_path):
        with open(rep_path, encoding='utf-8') as fh:
            for addr, n, how in json.load(fh).get('pages_not_in_the_list_placed_by_rule', []):
                if addr not in mp and page_file(addr, old.files) is not None:
                    mp[addr] = n
                    added.append(addr)
    REPORT['pages_in_the_list_no_longer_on_the_site'] = gone
    REPORT['pages_on_the_site_placed_by_rule'] = added
    if gone or added:
        print('left out, no longer on the site: %d; placed by rule, not in the list: %d' % (len(gone), len(added)), flush=True)
    moved = {o: n for o, n in mp.items() if o != n}
    new_pages = set(mp.values())
    print('old files %d, new files %d, pages %d, pages that move %d' % (len(old.files), len(new.files), len(mp), len(moved)), flush=True)

    # 1 ---- every page stands at its new address, and serves itself
    missing = [n for n in sorted(new_pages) if page_file(n, new.files) is None]
    result('Every page is at its new address', not missing, '%d of %d pages found' % (len(new_pages) - len(missing), len(new_pages)), missing)
    not_self = []
    for n in sorted(new_pages):
        fin, hops, trail = new.follow(n)
        if fin != n or hops:
            not_self.append((n, trail))
    result('Every new address opens its own page with no forward', not not_self, '%d pages opened directly' % (len(new_pages) - len(not_self)), not_self)

    # 2 ---- the pages: words unchanged, nothing changed but addresses
    words_changed, skel_changed, comments_changed = [], [], []
    PRINT_LINE = re.compile(r'<p class="print-address">paraploo\.com(/[^<\s]*)</p>')
    print_bad, print_total = [], [0]
    canon_bad, og_bad, keep_bad, ground_bad = [], [], [], []
    old_left = collections.Counter()
    old_left_ex = []
    broken_new, broken_same_as_before, through_forward = [], collections.Counter(), []
    link_total = 0
    second = 0
    primary_of = {}
    by_new = collections.defaultdict(list)
    for o, n in mp.items():
        by_new[n].append(o)
    link_cache = {}

    def link_state(p):
        if p in link_cache:
            return link_cache[p]
        if p in new.files:
            st = 'file'
        else:
            fin, hops, trail = new.follow(p)
            if fin is None:
                st = 'none'
            elif hops == 0:
                st = 'page'
            else:
                st = 'forward'
        link_cache[p] = st
        return st

    old_link_cache = {}

    def old_link_state(p):
        if p not in old_link_cache:
            if p in old.files:
                old_link_cache[p] = 'file'
            else:
                fin, hops, trail = old.follow(p)
                old_link_cache[p] = 'none' if fin is None else ('page' if hops == 0 else 'forward')
        return old_link_cache[p]

    for o in sorted(mp):
        n = mp[o]
        of = page_file(o, old.files)
        nf = page_file(n, new.files)
        if nf is None:
            continue
        if len(by_new[n]) > 1:
            # the copy that keeps the page is the one whose text the new page has
            pass
        ot = old.read(of)
        nt = new.read(nf)
        if len(by_new[n]) > 1:
            # second copies: only the kept copy is compared
            same_form = [x for x in by_new[n] if x.endswith('/') == n.endswith('/')]
            keep = sorted(same_form or by_new[n], key=lambda x: (x == n, len(x)), reverse=True)[0]
            if o != keep:
                second += 1
                continue
        # the one line of visible words that is an address: the address a writing prints at its foot
        po = PRINT_LINE.findall(ot)
        pn = PRINT_LINE.findall(nt)
        if po or pn:
            print_total[0] += len(pn)
            if len(po) != len(pn) or any(mp.get(x, x) != y for x, y in zip(po, pn)) or any(y != n for y in pn):
                print_bad.append((n, po[:1], pn[:1]))
            ot = PRINT_LINE.sub('<p class="print-address"></p>', ot)
            nt_words = PRINT_LINE.sub('<p class="print-address"></p>', nt)
        else:
            nt_words = nt
        if text_nodes(ot) != text_nodes(nt_words):
            words_changed.append(o)
        oc = [m.group(0) for m in HTML_PARTS.finditer(ot) if m.group(0).startswith('<!--')]
        nc = [m.group(0) for m in HTML_PARTS.finditer(nt) if m.group(0).startswith('<!--')]
        if oc != nc:
            comments_changed.append(o)
        nt_cmp = nt_words
        if not re.search(r'<html\b[^>]*data-ground=', ot[:3000], re.I):
            nt_cmp = GROUND_ATTR.sub(r'\1\2', nt_words, count=1)
        if o == '/search':
            # the one line of the Search page that address_pass.py changes by name (checked on its own below)
            nt_cmp = nt_cmp.replace("ex.h.indexOf('/look/marks/') !== 0 || ex.h.indexOf('/look/marks/hand-writings/') === 0 || "
                                    "ex.h.indexOf('/look/marks/logotypes/') === 0 || !ex.m", "ex.h.indexOf('/marks/') !== 0 || !ex.m")
        if skeleton(ot) != skeleton(nt_cmp):
            skel_changed.append(o)
        # canonical, og:url, Keep
        m = CANON.search(nt)
        mo = CANON.search(ot)
        if mo and mo.group(1) == ORIGIN + (o if o != '/' else '/'):
            if not m or m.group(1) != ORIGIN + n:
                canon_bad.append((n, m.group(1) if m else None))
        elif mo and (not m or m.group(1) != ORIGIN + mp.get(mo.group(1)[len(ORIGIN):], mo.group(1)[len(ORIGIN):])):
            canon_bad.append((n, m.group(1) if m else None, 'old canonical was ' + mo.group(1)))
        m = OGURL.search(nt)
        mo = OGURL.search(ot)
        if mo and mo.group(1) == ORIGIN + o and (not m or m.group(1) != ORIGIN + n):
            og_bad.append((n, m.group(1) if m else None))
        ko = KEEPU.findall(ot)
        kn = KEEPU.findall(nt)
        if len(ko) != len(kn) or any(mp.get(x, x) != y for x, y in zip(ko, kn)):
            keep_bad.append((n, ko[:2], kn[:2]))
        # the ground
        if ground(OLD_GROUND, o, ot) != ground(NEW_GROUND, n, nt):
            ground_bad.append((o, n, ground(OLD_GROUND, o, ot), ground(NEW_GROUND, n, nt)))
        # no old address left where an address works, and every link arrives
        cp = code_parts(nt)
        for s, e, pre, path in tokens(cp):
            if path in moved and path not in new_pages:
                old_left['.html'] += 1
                if len(old_left_ex) < 40:
                    old_left_ex.append((n, pre + path))
        for m in ATTR_LINK.finditer(cp):
            v = m.group(1)
            if v.startswith(ORIGIN):
                v = v[len(ORIGIN):] or '/'
            elif not v.startswith('/') or v.startswith('//'):
                continue
            link_total += 1
            st = link_state(v)
            if st == 'none':
                # was the matching link already dead on the site as it is?
                broken_new.append((n, v))
            elif st == 'forward':
                through_forward.append((n, v))
    REPORT['second copies not compared (they become forwarding pages)'] = second
    result('The words on every page are unchanged (apart from that printed address)', not words_changed, '%d pages compared, %d with a changed word' % (len(mp) - second, len(words_changed)), words_changed)
    result('The address a writing prints at its foot is its new address', not print_bad, '%d printed lines, %d wrong' % (print_total[0], len(print_bad)), print_bad)
    result('The comments inside every page are unchanged', not comments_changed, '%d pages with a changed comment' % len(comments_changed), comments_changed)
    result('Nothing on any page changed but addresses (and the one named line on the Search page)', not skel_changed, '%d pages differ in something else' % len(skel_changed), skel_changed)
    result('The canonical line of every page names its new address', not canon_bad, '%d wrong' % len(canon_bad), canon_bad)
    result('The share-card address (og:url) of every page names its new address', not og_bad, '%d wrong' % len(og_bad), og_bad)
    result('Every Keep button carries the new address', not keep_bad, '%d wrong' % len(keep_bad), keep_bad)
    result('Every page keeps the ground colour it has today', not ground_bad, '%d would change colour' % len(ground_bad), ground_bad)

    # links that were already dead before are not this build's doing
    old_dead = set()
    for o in mp:
        pass
    really_new = []
    inv = {}
    for o, n in mp.items():
        inv.setdefault(n, o)
    for n, v in broken_new:
        # find the old page and see whether the same place held a dead link
        really_new.append((n, v))
    # compare by counting dead links in the old site with the same method
    old_dead_links = collections.Counter()
    for o in sorted(mp):
        of = page_file(o, old.files)
        cp = code_parts(old.read(of))
        for m in ATTR_LINK.finditer(cp):
            v = m.group(1)
            if v.startswith(ORIGIN):
                v = v[len(ORIGIN):] or '/'
            elif not v.startswith('/') or v.startswith('//'):
                continue
            if old_link_state(v) == 'none':
                old_dead_links[v] += 1
    new_dead = collections.Counter(v for n, v in broken_new)
    fresh = {v: c for v, c in new_dead.items() if old_dead_links.get(v, 0) != c}
    result('Every link on every page arrives', not fresh,
           '%d links followed; %d lead nowhere, all %d of them the same dead links the site has today' % (link_total, sum(new_dead.values()), sum(old_dead_links.values()))
           if not fresh else '%d links followed; %d dead links are new' % (link_total, len(fresh)),
           sorted(fresh.items(), key=lambda x: -x[1]))
    REPORT['dead links the site already has today'] = sorted(old_dead_links.items(), key=lambda x: -x[1])[:60]
    result('No link on any page goes through a forward', not through_forward,
           '%d links still go through a forward' % len(through_forward),
           collections.Counter(v for n, v in through_forward).most_common(40))
    result('No old address is left in any page', not old_left, '%d left' % sum(old_left.values()), old_left_ex)

    # 3 ---- scripts and data files
    left = collections.Counter()
    left_ex = []
    mention = []
    json_bad = []
    OKB, OKA = set('"\'`>=('), set('"\'`<?#\\)')
    for f in sorted(new.files):
        if f.endswith('.html') or f == '/_redirects':
            continue
        if not (f.endswith(('.js', '.css', '.json', '.xml', '.txt', '.svg')) or '.' not in os.path.basename(f)):
            continue
        try:
            t = new.read(f)
        except UnicodeDecodeError:
            continue
        for s, e, pre, path in tokens(t):
            if path in moved and path not in new_pages:
                value = (s == 0 or t[s - 1] in OKB) and (e >= len(t) or t[e] in OKA)
                if value:
                    left[f] += 1
                    if len(left_ex) < 40:
                        left_ex.append((f, pre + path))
                else:
                    mention.append((f, t[max(0, s - 60):e + 30].replace('\n', ' ')))
        if f.endswith('.json'):
            try:
                json.loads(t)
            except Exception as ex:
                json_bad.append((f, str(ex)[:80]))
    result('No old address is left in any script, data file or the sitemap', not left, '%d left in %d files; %d mentions inside notes were left as written' % (sum(left.values()), len(left), len(mention)), left_ex)
    REPORT['old addresses mentioned inside notes in scripts and style sheets (left as written)'] = mention[:60]
    result('Every data file (.json) still reads', not json_bad, '%d broken' % len(json_bad), json_bad)

    # 3b ---- the search band and the Search page sort things by the start of their address
    try:
        so = json.loads(old.read('/search-index.json'))
        sn = json.loads(new.read('/search-index.json'))

        def okind(h):
            if re.search(r'^/physical/', h): return 'Placings gallery'
            if re.search(r'^/digital/', h): return 'Collage gallery'
            if re.search(r'^/(marks|sumi|mind-mapping)\b|^/words/hand-writings/', h): return 'Marks gallery'
            if re.search(r'^/writings/', h): return 'Writings gallery'
            return 'Gallery'
        band = new.read('/search-band.js')
        rxs = re.findall(r"if \(/(.+?)/\.test\(h\)\) return '([^']+)';", band)

        def nkind(h):
            for rx, name in rxs:
                if re.search(rx.replace('\\/', '/'), h):
                    return name
            return 'Gallery'
        gk = [(x['t'], x['h'], y['h'], okind(x['h']), nkind(y['h'])) for x, y in zip(so['galleries'], sn['galleries']) if okind(x['h']) != nkind(y['h'])]
        result('The search band gives every gallery the same label as today', not gk and len(rxs) == 4, '%d galleries compared, %d labels differ' % (len(so['galleries']), len(gk)), gk)
        page = new.read('/search.html')
        m = re.search(r"if \((ex\.h\.indexOf.+?) \|\| !ex\.m\) continue;", page)
        cond = m.group(1) if m else ''
        parts = re.findall(r"ex\.h\.indexOf\('([^']+)'\) (!==|===) 0", cond)

        def skipped(h):
            return any((h.startswith(p) if op == '===' else not h.startswith(p)) for p, op in parts)
        od = [i for i, x in enumerate(so['explicit']) if x['h'].startswith('/marks/') and x.get('m')]
        nd = [i for i, x in enumerate(sn['explicit']) if not skipped(x['h']) and x.get('m')]
        result('The Search page lists the same Marks drawings as today', od == nd and len(parts) == 3, '%d today, %d in the copy' % (len(od), len(nd)))
    except Exception as ex:
        result('The search band and the Search page sort as today', False, 'could not be checked: %r' % (ex,))

    # 4 ---- the sitemap
    sm_old = re.findall(r'<loc>([^<]+)</loc>', old.read('/sitemap.xml'))
    sm_new = re.findall(r'<loc>([^<]+)</loc>', new.read('/sitemap.xml'))
    exp = [ORIGIN + mp.get(u[len(ORIGIN):] or '/', u[len(ORIGIN):] or '/') if u.startswith(ORIGIN) else u for u in sm_old]
    not_page = [u for u in sm_new if (u[len(ORIGIN):] or '/') not in new_pages]
    dup = [u for u, c in collections.Counter(sm_new).items() if c > 1]
    result('The sitemap names the same pages, each at its new address', sm_new == exp and not not_page and not dup,
           '%d addresses, %d not a live page, %d named twice' % (len(sm_new), len(not_page), len(dup)), not_page + dup)

    # 5 ---- every old address still arrives
    need = dict(moved)
    old_stub_addrs = {}
    for f in old.files:
        if f.endswith('.html') and old.is_stub_file(f):
            addr = f[:-10] if f.endswith('/index.html') else f[:-5]
            fin, hops, trail = old.follow(addr)
            if fin is not None and fin in mp:
                old_stub_addrs[addr] = mp[fin]
    for k, v in old_stub_addrs.items():
        need.setdefault(k, v)
    wrong = []
    hop_count = collections.Counter()
    variants_wrong = []
    vh = collections.Counter()
    for A, T in sorted(need.items()):
        fin, hops, trail = new.follow(A)
        hop_count[hops] += 1
        if fin != T:
            wrong.append((A, T, trail))
        for V in ((A + '.html') if not A.endswith('/') else (A + 'index.html'),
                  (A[:-1] if A.endswith('/') else A + '/')):
            fin, hops, trail = new.follow(V)
            vh[hops] += 1
            if fin != T:
                variants_wrong.append((V, T, trail))
    result('Every old address forwards to the right new page', not wrong,
           '%d old addresses tried; forwards needed: %s' % (len(need), dict(sorted(hop_count.items()))), wrong)
    result('The same with .html on the end, and with the ending slash added or removed', not variants_wrong,
           '%d tried; forwards needed: %s' % (2 * len(need), dict(sorted(vh.items()))), variants_wrong)
    rows_wrong = []
    for src in sorted(old.redirects.static):
        fo, ho, to = old.follow(src)
        fn, hn, tn = new.follow(src)
        expn = mp.get(fo) if fo is not None else None
        if fo is not None and fo in mp and fn != expn:
            rows_wrong.append((src, expn, tn))
    result('Every forward the site already has still arrives', not rows_wrong, '%d plain rows tried' % len(old.redirects.static), rows_wrong)
    stay_wrong = []
    for o, n in mp.items():
        if o == n:
            fin, hops, trail = new.follow(o)
            if fin != o or hops:
                stay_wrong.append((o, trail))
    result('Every page that keeps its address still opens directly', not stay_wrong, '%d pages' % sum(1 for o, n in mp.items() if o == n), stay_wrong)

    # 6 ---- Cloudflare's limits and the order of the rows
    text = new.read('/_redirects')
    seen_star = False
    order_bad = 0
    longest = 0
    for line in text.splitlines():
        s = line.strip()
        if not s or s.startswith('#'):
            continue
        longest = max(longest, len(s))
        star = '*' in s.split()[0]
        if star:
            seen_star = True
        elif seen_star:
            order_bad += 1
    ns, nd = new.redirects.counts()
    result('The forwarding file is inside Cloudflare\'s limits', ns <= 2000 and nd <= 100 and longest <= 1000 and not order_bad,
           '%d plain rows (limit 2,000), %d rows with * (limit 100), longest row %d characters (limit 1,000), %d plain rows after a * row' % (ns, nd, longest, order_bad))
    stub_files = [f for f in new.files if f.endswith('.html') and new.is_stub_file(f)]
    REPORT['counts'] = {'files in the copy': len(new.files), 'files on the site today': len(old.files),
                        'forwarding pages in the copy': len(stub_files), 'pages': len(new_pages)}
    result('The number of files is inside Cloudflare\'s paid-plan limit (100,000)', len(new.files) < 100000,
           '%d files in the copy; the site has %d today, already over the free limit of 20,000' % (len(new.files), len(old.files)))
    # a forwarding page hidden behind a row would never be seen
    hidden = [f for f in stub_files if new.redirects.match(f[:-10] if f.endswith('/index.html') else f[:-5]) is not None]
    result('No forwarding page sits behind a row that would hide it', not hidden, '%d hidden' % len(hidden), hidden)

    # 7 ---- "Where this picture hangs"
    hang_bad = []
    hd = os.path.join(new.root, 'works', 'hangs')
    n_h = 0
    if os.path.isdir(hd):
        for name in sorted(os.listdir(hd)):
            t = new.read('/works/hangs/' + name)
            d = json.loads(t[t.index('{'):t.rindex('}') + 1])
            for row in d['t']:
                n_h += 1
                if d['b'] + row[0] not in new_pages:
                    hang_bad.append((name, d['b'] + row[0]))
    result('"Where this picture hangs" leads to a live page for every picture', not hang_bad, '%d pictures in %s' % (n_h, 'works/hangs'), hang_bad)

    REPORT['seconds'] = round(time.time() - t0, 1)
    npass = sum(1 for r in RESULTS if r[1])
    print('\n%d of %d checks passed.' % (npass, len(RESULTS)))
    with open(a.report, 'w', encoding='utf-8') as fh:
        json.dump(REPORT, fh, indent=1, ensure_ascii=False)


if __name__ == '__main__':
    main()
