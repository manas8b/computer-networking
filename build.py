"""Rebuild the standalone study page with Python 3. No third-party packages needed."""
from pathlib import Path
from base64 import b64encode

base = Path(__file__).resolve().parent
source = base / 'src'
def read(name):
    return (source / name).read_text(encoding='utf-8')

font = b64encode((source / 'files/inter-latin-wght-normal.woff2').read_bytes()).decode()
css = read('style.css').replace('INTER_FONT_DATA', font)
js = '\n'.join(read(name + '.js') for name in ('art', 'diagrams', 'units', 'reader'))
html = read('page.html').replace('/*FONT_LICENSE*/', '/* Inter font\n' + read('LICENSE') + '\n*/')
html = html.replace('/*STYLE*/', css).replace('/*SCRIPT*/', js)
(base / 'index.html').write_text(html, encoding='utf-8')
publish = base / 'dist'
publish.mkdir(exist_ok=True)
(publish / 'index.html').write_bytes((base / 'index.html').read_bytes())
