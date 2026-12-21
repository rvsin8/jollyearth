"""Render a deterministic, dependency-free atlas from the frozen catalogue."""
from html import escape
import json
from pathlib import Path
import re
from string import Template

HERE = Path(__file__).resolve().parent


def point(lat, lon):
    if not (-90 <= lat <= 90 and -180 <= lon <= 180):
        raise ValueError('Coordinates out of range')
    return (lon + 180) / 3.6, (90 - lat) / 1.8


def load_places():
    places = json.loads((HERE / 'places.json').read_text(encoding='utf-8'))
    ids = set()
    for p in places:
        if not re.fullmatch(r'[a-z][a-z-]+', p['id']) or p['id'] in ids:
            raise ValueError('Invalid or repeated hotspot ID')
        ids.add(p['id'])
        point(p['lat'], p['lon'])
    return places


def build():
    markers, items, entries = [], [], []
    for i, p in enumerate(load_places(), 1):
        x, y = point(p['lat'], p['lon'])
        name, region, biome, summary, pressure = (escape(p[k]) for k in ('name', 'region', 'biome', 'summary', 'pressure'))
        id = p['id']
        n = f'{i:02}'
        lat, lon = p['lat'], p['lon']
        coords = f'{abs(lat):g}° {"S" if lat < 0 else "N"} · {abs(lon):g}° {"W" if lon < 0 else "E"}'
        markers.append(f'<div class="plot-point" data-place="{id}" style="--x:{x:.4f}%;--y:{y:.4f}%"><a class="pin" href="#{id}" aria-label="{name}">{n}</a></div>')
        items.append(f'<li><a href="#{id}"><span class="serial" aria-hidden="true">{n}</span><span><strong>{name}</strong><small>{region}</small></span><span aria-hidden="true">↗</span></a></li>')
        entries.append(f'''<article id="{id}" tabindex="-1" aria-labelledby="title-{id}">
<div class="entry-index" aria-hidden="true">{n}</div><div><p class="coordinates">{coords}</p>
<h3 id="title-{id}">{name}</h3><p class="location">{region} <span aria-hidden="true">/</span> {biome}</p>
<p>{summary}</p><p><strong>Under pressure:</strong> {pressure}</p>
<a href="#directory">Back to the directory</a></div></article>''')
    shell = Template((HERE / 'shell.html').read_text(encoding='utf-8'))
    return shell.substitute(css=(HERE / 'atlas.css').read_text(encoding='utf-8'), markers='\n'.join(markers), items='\n'.join(items), entries='\n'.join(entries))


if __name__ == '__main__':
    (HERE / 'index.html').write_text(build(), encoding='utf-8')
