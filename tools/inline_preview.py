#!/usr/bin/env python3
"""
Builds a single self-contained preview.html from dist/ so the site can be opened
with a double-click, no server and no build step.

Usage:  npm run build && python3 tools/inline_preview.py
"""
import base64
import mimetypes
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
DIST = ROOT / 'dist'
OUT = ROOT / 'preview.html'

MIME = {
    '.jpg': 'image/jpeg',
    '.jpeg': 'image/jpeg',
    '.png': 'image/png',
    '.svg': 'image/svg+xml',
    '.woff2': 'font/woff2',
    '.woff': 'font/woff',
}


def data_uri(path: Path) -> str:
    mime = MIME.get(path.suffix.lower()) or mimetypes.guess_type(path.name)[0] or 'application/octet-stream'
    return f'data:{mime};base64,' + base64.b64encode(path.read_bytes()).decode('ascii')


def main() -> int:
    html = (DIST / 'index.html').read_text(encoding='utf-8')

    assets = {p.name: p for p in (DIST / 'assets').iterdir() if p.is_file()}
    uris = {name: data_uri(p) for name, p in assets.items() if p.suffix.lower() != '.map'}

    def inline_refs(text: str) -> str:
        # Vite emits: new URL(`name-hash.jpg`, import.meta.url).href
        def url_repl(m):
            name = m.group(1).split('/')[-1]
            return '"' + uris[name] + '"' if name in uris else m.group(0)

        text = re.sub(
            r'new URL\(\s*[`\'"]([^`\'"]+)[`\'"]\s*,\s*import\.meta\.url\s*\)\.href',
            url_repl,
            text,
        )

        def repl(m):
            name = m.group(1).split('/')[-1]
            return uris.get(name, m.group(0))

        # then any remaining bare or ./assets/ reference (CSS url(), plain strings)
        text = re.sub(r'(?:\\./)?assets/([A-Za-z0-9._\-]+)', repl, text)
        names = sorted(uris, key=len, reverse=True)
        if names:
            text = re.sub(
                '|'.join(re.escape(n) for n in names),
                lambda m: uris[m.group(0)],
                text,
            )
        # a bare name replacement can leave a leading ./ in front of a data URI
        text = re.sub(r'\./(?=data:)', '', text)
        return text

    css_link = re.search(r'<link[^>]+rel="stylesheet"[^>]*>', html)
    js_tag = re.search(r'<script[^>]*type="module"[^>]*></script>', html)
    if not css_link or not js_tag:
        print('Could not find the built CSS/JS tags in dist/index.html', file=sys.stderr)
        return 1

    css_href = re.search(r'href="([^"]+)"', css_link.group(0)).group(1)
    js_src = re.search(r'src="([^"]+)"', js_tag.group(0)).group(1)
    css_file = DIST / css_href.replace('./', '')
    js_file = DIST / js_src.replace('./', '')

    css = inline_refs(css_file.read_text(encoding='utf-8'))
    js = inline_refs(js_file.read_text(encoding='utf-8')).replace('</script>', '<\\/script>')

    out = html
    out = out.replace(css_link.group(0), f'<style>{css}</style>')
    out = out.replace(js_tag.group(0), f'<script type="module">{js}</script>')
    # strip module preload hints that point at files that no longer exist
    out = re.sub(r'<link[^>]+rel="modulepreload"[^>]*>', '', out)

    OUT.write_text(out, encoding='utf-8')
    print(f'preview.html written: {OUT.stat().st_size / 1_048_576:.2f} MB')
    return 0


if __name__ == '__main__':
    raise SystemExit(main())
