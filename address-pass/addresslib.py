#!/usr/bin/env python3
"""addresslib.py -- shared pieces of the whole-site address change for paraploo.com (step 2, December 24, 2026).

Nothing here touches a website by itself. It is used by address_pass.py (which writes a TEST COPY of the site
with the new addresses) and by check_pass.py (which checks that copy).

Plain Python 3, no extra packages, so it runs the same on Reach's Windows computer and in a workspace.
"""
import csv
import os
import re

ORIGIN = 'https://paraploo.com'

# ---------------------------------------------------------------------------------------------------------
# The address list
# ---------------------------------------------------------------------------------------------------------

def load_address_list(csv_path):
    """ALL-ADDRESSES-OLD-TO-NEW.csv -> {old address path: new address path}, every live page, moved or not."""
    mp = {}
    with open(csv_path, encoding='utf-8-sig', newline='') as fh:
        for r in csv.DictReader(fh):
            o = r['old address']
            n = r['proposed new address']
            assert o.startswith(ORIGIN) and n.startswith(ORIGIN), (o, n)
            o = o[len(ORIGIN):] or '/'
            n = n[len(ORIGIN):] or '/'
            assert o not in mp, o
            mp[o] = n
    return mp


def list_files(root):
    """Every file under root as '/a/b.html' style paths (forward slashes, leading slash)."""
    out = set()
    root = os.path.abspath(root)
    for d, _, fs in os.walk(root):
        for f in fs:
            p = os.path.join(d, f)[len(root):].replace(os.sep, '/')
            out.add(p)
    return out


def page_file(addr, files):
    """The file that serves a page address, or None. '/a/b' -> '/a/b.html'; '/a/b/' -> '/a/b/index.html'."""
    if addr == '/':
        return '/index.html' if '/index.html' in files else None
    if addr.endswith('/'):
        f = addr + 'index.html'
        return f if f in files else None
    f = addr + '.html'
    return f if f in files else None


def file_for_new(addr):
    """Where a page with this address is written."""
    if addr == '/':
        return '/index.html'
    if addr.endswith('/'):
        return addr + 'index.html'
    return addr + '.html'


# ---------------------------------------------------------------------------------------------------------
# Cloudflare's _redirects, as the site uses it: three columns, status 301, exact rows and rows with a *.
# The order Cloudflare applies: an exact row first, then the rows with * from top to bottom; a row wins over a file.
# ---------------------------------------------------------------------------------------------------------

class Redirects:
    def __init__(self, text):
        self.static = {}
        self.dynamic = []   # (source, regex, destination)
        self.rows = []      # (source, destination, status) in file order
        for line in text.splitlines():
            s = line.strip()
            if not s or s.startswith('#'):
                continue
            parts = s.split()
            if len(parts) < 2:
                continue
            src, dst = parts[0], parts[1]
            status = parts[2] if len(parts) > 2 else '302'
            self.rows.append((src, dst, status))
            if '*' in src or re.search(r'/:[A-Za-z]', src):
                rx = ''
                i = 0
                while i < len(src):
                    c = src[i]
                    if c == '*':
                        rx += '(?P<splat>.*)'
                        i += 1
                    elif c == ':' and i + 1 < len(src) and src[i + 1].isalpha():
                        j = i + 1
                        while j < len(src) and (src[j].isalnum() or src[j] == '_'):
                            j += 1
                        rx += '(?P<%s>[^/]+)' % src[i + 1:j]
                        i = j
                    else:
                        rx += re.escape(c)
                        i += 1
                self.dynamic.append((src, re.compile('^' + rx + '$'), dst))
            else:
                if src not in self.static:      # the first row for an address is the one Cloudflare keeps
                    self.static[src] = dst

    def match(self, path):
        """The address this path is forwarded to, or None."""
        if path in self.static:
            return self.static[path]
        for src, rx, dst in self.dynamic:
            m = rx.match(path)
            if m:
                out = dst
                for k, v in m.groupdict().items():
                    out = out.replace(':' + k, v or '')
                return out
        return None

    def counts(self):
        return len(self.static), len(self.dynamic)


STUB_RE = re.compile(r'''location\.replace\(\s*["']([^"']+)["']''')
STUB_META_RE = re.compile(r'''http-equiv=["']refresh["'][^>]*content=["']\s*\d+\s*;\s*url=([^"']+)["']''', re.I)


def stub_destination(html_text):
    """If this page is one of the site's small forwarding pages, the address it forwards to; else None."""
    if len(html_text) > 60000:
        return None
    head = html_text[:6000]
    m = STUB_RE.search(head)
    if m and 'http-equiv="refresh"' in head.lower().replace("'", '"'):
        return m.group(1)
    return None


class Site:
    """A folder of the site with its forwarding file, able to say where an address ends up."""

    def __init__(self, root, live_pages=None):
        self.root = os.path.abspath(root)
        self.files = list_files(self.root)
        rp = os.path.join(self.root, '_redirects')
        self.redirects = Redirects(open(rp, encoding='utf-8').read() if os.path.exists(rp) else '')
        self.stubs = {}        # page address -> destination
        self._stub_checked = {}
        self.live = live_pages  # optional set of live page addresses

    def read(self, f):
        with open(os.path.join(self.root, f.lstrip('/').replace('/', os.sep)), encoding='utf-8') as fh:
            return fh.read()

    def is_stub_file(self, f):
        if f not in self._stub_checked:
            self._stub_checked[f] = stub_destination(self.read(f)) if f.endswith('.html') else None
        return self._stub_checked[f]

    def serve(self, path):
        """What Cloudflare's own file handling does with a path no row matched.
        Returns ('file', file) | ('redirect', path) | ('none', None). html_handling is auto-trailing-slash."""
        F = self.files
        if path.endswith('/index.html') or path.endswith('/index'):
            base = path[:path.rindex('/') + 1]
            if base + 'index.html' in F:
                return ('redirect', base)
        if path.endswith('.html'):
            if path in F:
                return ('redirect', path[:-5])
        if path.endswith('/'):
            if path + 'index.html' in F:
                return ('file', path + 'index.html')
            if path != '/' and path[:-1] + '.html' in F:
                return ('redirect', path[:-1])
            return ('none', None)
        if path + '.html' in F:
            return ('file', path + '.html')
        if path + '/index.html' in F:
            return ('redirect', path + '/')
        if path in F:
            return ('file', path)
        return ('none', None)

    def follow(self, path, max_hops=8):
        """Follow rows, Cloudflare's own slash handling and forwarding pages.
        Returns (final address or None, hops, trail)."""
        trail = [path]
        hops = 0
        seen = {path}
        while True:
            nxt = self.redirects.match(path)
            if nxt is None:
                kind, val = self.serve(path)
                if kind == 'none':
                    return None, hops, trail
                if kind == 'redirect':
                    nxt = val
                else:
                    dest = self.is_stub_file(val) if val.endswith('.html') else None
                    if dest is None:
                        return path, hops, trail
                    nxt = dest
            # strip an origin and a # part if a destination carries one
            if nxt.startswith(ORIGIN):
                nxt = nxt[len(ORIGIN):] or '/'
            nxt = nxt.split('#')[0].split('?')[0]
            hops += 1
            trail.append(nxt)
            if nxt in seen or hops > max_hops:
                return None, hops, trail
            seen.add(nxt)
            path = nxt


# ---------------------------------------------------------------------------------------------------------
# Finding addresses inside text
# ---------------------------------------------------------------------------------------------------------

# An address as it is written in the site's files: with or without https://paraploo.com in front.
# media.paraploo.com is another host and is never matched. Slashes written \/ are the patterns inside two scripts
# (theme.js, search-band.js); those are never matched here and are changed by name in address_pass.py.
TOKEN = re.compile(
    r'''(?P<pre>(?:https?:)?//(?:www\.)?paraploo\.com)?'''
    r'''(?P<path>(?:/[A-Za-z0-9\-_~.%+]+)+/?)''')
_BAD_BEFORE = re.compile(r'[A-Za-z0-9.\-_~%+:/\\<]')


_OK_BEFORE = set('"\'`>=(')
_OK_AFTER = set('"\'`<?#\\)')


def rewrite_text(text, resolve, counter=None):
    """Replace every whole address in text that resolve() gives a new address for.
    An address is changed only where it stands as a value: straight after a quote mark, a > or a = (or url( ),
    and ending at a quote mark, a <, a ? or a #. A mention in the middle of a sentence or a note is left alone."""
    n = len(text)

    def sub(m):
        pre = m.group('pre') or ''
        path = m.group('path')
        s, e = m.start(), m.end()
        if s > 0:
            b = text[s - 1]
            if b not in _OK_BEFORE:
                return m.group(0)
        if e < n and text[e] not in _OK_AFTER:
            return m.group(0)
        new = resolve(path)
        if new is None or new == path:
            return m.group(0)
        if counter is not None:
            counter[0] += 1
        return pre + new
    return TOKEN.sub(sub, text)


# In a page, addresses are changed only inside tags (href, src, content, data-...) and inside script and style
# blocks. The words a visitor reads between the tags are never touched, and neither are comments.
HTML_PARTS = re.compile(
    r'''<!--.*?-->'''
    r'''|<script\b(?:"[^"]*"|'[^']*'|[^>"'])*>.*?</script\s*>'''
    r'''|<style\b(?:"[^"]*"|'[^']*'|[^>"'])*>.*?</style\s*>'''
    r'''|<[A-Za-z/!?](?:"[^"]*"|'[^']*'|[^>"'])*>''',
    re.S | re.I)


def rewrite_html(text, resolve, counter=None):
    def sub(m):
        part = m.group(0)
        if part.startswith('<!--'):
            return part
        return rewrite_text(part, resolve, counter)
    return HTML_PARTS.sub(sub, text)


def text_nodes(text):
    """The words between the tags (for the check that none of them changed)."""
    return HTML_PARTS.sub('\x00', text)
