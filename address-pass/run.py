#!/usr/bin/env python3
"""run.py -- gives every page of paraploo.com its breadcrumb address, at the moment the site is published.

Cloudflare runs this by itself each time the site is pushed (package.json: "build").
Nobody runs it by hand, and it changes nothing on Reach's computer.

The folder `public` in this repository stays exactly as the build scripts write it, with the addresses they know
(/digital/..., /physical/..., /words/...). On Cloudflare, just before the site is packaged, this script:

  1. makes a copy of `public` in which every page stands at its breadcrumb address (address_pass.py);
  2. runs every check on that copy (check_pass.py);
  3. only if every check passes, puts the copy in the place of `public` for the packaging that follows.

If anything fails, it stops with an error. Cloudflare then does not publish, and the website stays as it was.

To take the breadcrumb addresses off again: in package.json, change "build" back to "astro build".
"""
import json
import os
import shutil
import subprocess
import sys
import time

HERE = os.path.dirname(os.path.abspath(__file__))
REPO = os.path.dirname(HERE)
PUBLIC = os.path.join(REPO, 'public')
WORK = os.path.join(REPO, '.address-pass-work')
OUT = os.path.join(WORK, 'public')
BEFORE = os.path.join(REPO, '.public-before-addresses')
LIST = os.path.join(HERE, 'ALL-ADDRESSES-OLD-TO-NEW.csv')
RULES = os.path.join(HERE, 'rules')
CHECKS_EXPECTED = 26


def stop(why):
    print('\nADDRESS PASS FAILED: ' + why, flush=True)
    print('Nothing is published. The website stays as it was.', flush=True)
    sys.exit(1)


def main():
    t0 = time.time()
    print('The breadcrumb addresses: making the published copy of the site.', flush=True)
    if not os.path.isdir(os.path.join(PUBLIC, 'digital')) or os.path.isdir(os.path.join(PUBLIC, 'look', 'collage')):
        stop('the folder public does not look like the site the build scripts write (no /digital, or /look/collage '
             'is already there). Was it changed by hand?')
    if os.path.exists(BEFORE):
        stop('.public-before-addresses is already there: this script has already run in this folder.')
    if os.path.exists(WORK):
        shutil.rmtree(WORK)
    os.makedirs(WORK)

    r = subprocess.run([sys.executable, os.path.join(HERE, 'address_pass.py'), '--site', PUBLIC, '--list', LIST,
                        '--rules', RULES, '--out', OUT])
    if r.returncode != 0:
        stop('address_pass.py stopped (see the lines above).')
    with open(os.path.join(WORK, 'ADDRESS-PASS-REPORT.json'), encoding='utf-8') as fh:
        rep = json.load(fh)
    print('Pages that move: %d. Forwarding rows: %d plain, %d with a star. Forwarding pages: %d.'
          % (rep['pages_that_move'], rep['forwarding_file']['plain_rows'], rep['forwarding_file']['rows_with_a_star'],
             rep['forwards']['forwarding_pages_written']), flush=True)
    for key, words in (('pages_in_the_list_no_longer_on_the_site', 'In the list, no longer on the site (left out)'),
                       ('pages_not_in_the_list_placed_by_rule', 'On the site, not in the list (placed by rule)')):
        rows = rep.get(key) or []
        if rows:
            print('%s: %d' % (words, len(rows)), flush=True)
            for row in rows[:200]:
                print('   ' + (row if isinstance(row, str) else '  ->  '.join(str(x) for x in row)), flush=True)
    trouble = []
    if rep['forwards']['could_not_place']:
        trouble.append('%d forwarding pages could not be placed' % len(rep['forwards']['could_not_place']))
    for k, v in rep['scripts_patched'].items():
        if isinstance(v, str) and v != 'changed':
            trouble.append('%s: %s' % (k, v))
        if isinstance(v, dict) and v.get('could_not_set'):
            trouble.append('%s: %d could not be set' % (k, len(v['could_not_set'])))
    if trouble:
        stop('; '.join(trouble))

    r = subprocess.run([sys.executable, os.path.join(HERE, 'check_pass.py'), '--site', PUBLIC, '--new', OUT,
                        '--list', LIST, '--report', os.path.join(WORK, 'CHECK-REPORT.json')],
                       capture_output=True, text=True, encoding='utf-8', errors='replace')
    print(r.stdout, flush=True)
    if r.stderr.strip():
        print(r.stderr, flush=True)
    passes = [l for l in r.stdout.splitlines() if l.startswith('PASS')]
    fails = [l for l in r.stdout.splitlines() if l.startswith('FAIL')]
    if r.returncode != 0 or fails or len(passes) < CHECKS_EXPECTED:
        stop('%d checks passed, %d failed.' % (len(passes), len(fails)))

    os.rename(PUBLIC, BEFORE)
    os.rename(OUT, PUBLIC)
    print('Every check passed (%d of %d). The site is packaged with the breadcrumb addresses. %.0f seconds.'
          % (len(passes), len(passes), time.time() - t0), flush=True)
    return 0


if __name__ == '__main__':
    sys.exit(main())
