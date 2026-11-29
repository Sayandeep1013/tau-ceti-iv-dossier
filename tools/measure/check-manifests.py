"""Check that every image under assets/official is catalogued exactly once.

Every jpg/jpeg/png/gif/svg/webp file under assets/official (the _contact-*.jpg
sheets excluded) must appear in exactly one of manifest.json or
manifest-refs.json. Also checks manifest-refs.json entries for required fields,
valid tiers, existing duplicate_of / same_image_as targets and correct
width/height.

Run:  python -I tools/measure/check-manifests.py [path/to/assets/official]
Exit code 0 = all checks pass, 1 = problems found.
"""
import json
import os
import sys
from collections import Counter

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.abspath(sys.argv[1] if len(sys.argv) > 1 else
                       os.path.join(HERE, '..', '..', 'assets', 'official'))
EXTS = {'jpg', 'jpeg', 'png', 'gif', 'svg', 'webp'}
TIERS = {'first-party', 'rehost', 'capture', 'artstation', 'derived'}
REQUIRED = ['file', 'category', 'tier', 'depicts', 'source_url', 'page_url',
            'credit', 'width', 'height', 'notes']


def load(name):
    with open(os.path.join(ROOT, name), encoding='utf-8') as fh:
        return json.load(fh)


def image_files():
    found = []
    for dirpath, _, files in os.walk(ROOT):
        for f in files:
            if f.rsplit('.', 1)[-1].lower() not in EXTS or f.startswith('_contact-'):
                continue
            rel = os.path.relpath(os.path.join(dirpath, f), ROOT).replace(os.sep, '/')
            found.append(rel)
    return sorted(found)


def size_of(path):
    if path.lower().endswith('.svg'):
        import re
        head = open(path, encoding='utf-8').read(600)
        w = re.search(r'width="([\d.]+)"', head)
        h = re.search(r'height="([\d.]+)"', head)
        return (int(float(w.group(1))), int(float(h.group(1)))) if w and h else None
    from PIL import Image
    with Image.open(path) as im:
        return im.size


def main():
    problems = []
    main_m = load('manifest.json')
    refs_m = load('manifest-refs.json')
    main_files = [e['file'] for e in main_m]
    refs_files = [e['file'] for e in refs_m]
    on_disk = image_files()
    disk = set(on_disk)

    # duplicates inside / across manifests
    for label, lst in (('manifest.json', main_files), ('manifest-refs.json', refs_files)):
        for f, n in Counter(lst).items():
            if n > 1:
                problems.append(f'{label}: {f} listed {n} times')
    both = set(main_files) & set(refs_files)
    for f in sorted(both):
        problems.append(f'in BOTH manifests: {f}')

    # coverage
    listed = set(main_files) | set(refs_files)
    for f in sorted(disk - listed):
        problems.append(f'NOT catalogued: {f}')
    for f in sorted(listed - disk):
        problems.append(f'catalogued but missing on disk: {f}')

    # manifest-refs.json entry checks
    for e in refs_m:
        f = e.get('file', '?')
        for k in REQUIRED:
            if k not in e:
                problems.append(f'{f}: missing field {k}')
        if e.get('tier') not in TIERS:
            problems.append(f'{f}: bad tier {e.get("tier")!r}')
        if e.get('category') != f.split('/')[0]:
            problems.append(f'{f}: category {e.get("category")!r} != folder')
        if e.get('source_url') is None and not e.get('notes'):
            problems.append(f'{f}: null source_url without notes')
        for k in ('duplicate_of', 'same_image_as'):
            if k in e and e[k] not in disk:
                problems.append(f'{f}: {k} target missing: {e[k]}')
        path = os.path.join(ROOT, f)
        if os.path.isfile(path):
            sz = size_of(path)
            if sz != (e.get('width'), e.get('height')):
                problems.append(f'{f}: size {sz} != manifest {e.get("width")}x{e.get("height")}')

    # report
    contact = [f for f in os.listdir(ROOT) if f.startswith('_contact-')]
    print(f'image files on disk (excl. {len(contact)} _contact-* sheets): {len(on_disk)}')
    print(f'manifest.json entries:      {len(main_files)}')
    print(f'manifest-refs.json entries: {len(refs_files)}')
    print(f'catalogued exactly once:    {len(listed & disk) - len(both)}')
    print('manifest-refs.json by tier:')
    for t, n in sorted(Counter(e.get('tier') for e in refs_m).items()):
        print(f'  {t:12s} {n}')
    nulls = [e['file'] for e in refs_m if e.get('source_url') is None]
    print(f'manifest-refs.json with null source_url: {len(nulls)}')
    for f in nulls:
        print(f'  {f}')
    print(f'manifest-refs.json with duplicate_of: {sum("duplicate_of" in e for e in refs_m)}')
    if problems:
        print(f'\nFAIL: {len(problems)} problem(s)')
        for p in problems:
            print('  ' + p)
        return 1
    print('\nOK: every image is in exactly one manifest')
    return 0


if __name__ == '__main__':
    sys.exit(main())
