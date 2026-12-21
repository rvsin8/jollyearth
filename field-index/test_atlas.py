from html.parser import HTMLParser
from pathlib import Path
import unittest

from build import build, load_places, point


class Navigation(HTMLParser):
    def __init__(self):
        super().__init__()
        self.ids, self.hrefs, self.scripts = [], [], 0

    def handle_starttag(self, tag, attrs):
        attr = dict(attrs)
        if 'id' in attr:
            self.ids.append(attr['id'])
        if tag == 'a':
            self.hrefs.append(attr.get('href'))
        if tag == 'script':
            self.scripts += 1


class AtlasTests(unittest.TestCase):
    def test_bounds_and_orientation(self):
        self.assertEqual(point(90, -180), (0, 0))
        self.assertEqual(point(-90, 180), (100, 100))
        self.assertEqual(point(0, 0), (50, 50))
        with self.assertRaises(ValueError):
            point(91, 0)

    def test_every_internal_link_has_a_unique_destination(self):
        nav = Navigation()
        nav.feed(build())
        self.assertEqual(len(nav.ids), len(set(nav.ids)))
        self.assertTrue(all(h[1:] in nav.ids for h in nav.hrefs if h and h.startswith('#')))
        for p in load_places():
            self.assertEqual(nav.hrefs.count('#' + p['id']), 2)
        self.assertEqual(nav.scripts, 0)

    def test_generated_entry_matches_source(self):
        self.assertEqual((Path(__file__).parent / 'index.html').read_text(), build())
