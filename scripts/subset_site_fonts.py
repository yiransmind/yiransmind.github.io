"""Rebuild the optional webfonts after adding new Chinese text.

Install fonttools and brotli, then run this script with the path to a local
google/fonts checkout. Uses ofl/notoserifsc and ofl/tinos. Keep the matching
OFL notices with the generated webfonts. The built site needs no Python.
"""

from pathlib import Path
import sys

from fontTools import subset
from fontTools.ttLib import TTFont
from fontTools.varLib.instancer import instantiateVariableFont

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / 'assets/fonts'


def build(source, filename, codes, song=False):
    font = TTFont(source)
    options = subset.Options()
    options.name_IDs.extend([0, 13, 14])
    options.layout_features = ['kern', 'liga', 'locl', 'ccmp', 'mark', 'mkmk']
    options.recalc_average_width = True
    if song:
        options.hinting = False
        options.drop_tables += ['vhea', 'vmtx', 'VORG', 'BASE']
        options.layout_features = []
    subsets = subset.Subsetter(options=options)
    subsets.populate(unicodes=codes)
    subsets.subset(font)
    if song:
        # A little more stroke contrast at phone sizes, mapped to regular text.
        instantiateVariableFont(font, {'wght': 440}, inplace=True, updateFontNames=False)
        font['OS/2'].usWeightClass = 400
        names = {1: 'Noto Serif SC', 2: 'Regular', 4: 'Noto Serif SC Regular',
                 6: 'NotoSerifSC-Regular', 16: 'Noto Serif SC', 17: 'Regular'}
        for key, value in names.items():
            font['name'].setName(value, key, 3, 1, 0x409)
    font.flavor = 'woff2'
    font.save(OUT / filename)
    return set(TTFont(OUT / filename).getBestCmap())


def main(sources):
    pages = ['about', 'publications', 'contact', 'education', 'academic-service']
    files = ['_includes/research-sidebar.html', 'assets/js/language.js',
             'assets/js/research-console.js'] + [f'_pages/{name}.md' for name in pages]
    text = ''.join((ROOT / path).read_text(encoding='utf-8') for path in files)
    han = {ord(c) for c in text if 0x2e80 <= ord(c) <= 0x9fff or 0xff01 <= ord(c) <= 0xffef}
    punctuation = set(map(ord, '、。《》【】！（），：；？「」『』〈〉〔〕﹏～…—“”‘’　'))
    mapped = build(sources / 'notoserifsc/NotoSerifSC[wght].ttf',
                   'noto-serif-sc-site.woff2', han | punctuation, song=True)
    if han - mapped:
        raise ValueError('Missing Chinese characters: ' + ''.join(map(chr, sorted(han - mapped))))

    latin = (set(range(0x20, 0x7f)) | set(range(0xa0, 0x180)) | set(range(0x2000, 0x2070))
             | set(map(ord, '−✓™€ﬀﬁﬂﬃﬄαβγΔµμ²₀₁₂₃₄₅₆₇₈₉')))
    for face in ('Regular', 'Italic', 'Bold'):
        build(sources / f'tinos/Tinos-{face}.ttf', f'tinos-{face.lower()}.woff2', latin)


if __name__ == '__main__':
    main(Path(sys.argv[1]) / 'ofl')
