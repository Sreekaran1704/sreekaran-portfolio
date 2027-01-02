"""Build navigation capitals with the masthead's original pen. Requires Chrome, fontTools and Brotli."""
import json
import os
import subprocess
import tempfile
from pathlib import Path
from fontTools.fontBuilder import FontBuilder
from fontTools.pens.ttGlyphPen import TTGlyphPen
from fontTools.pens.transformPen import TransformPen
from fontTools.pens.cu2quPen import Cu2QuPen
from fontTools.svgLib.path import parse_path

root = Path(__file__).resolve().parents[1]
drawing = (root / 'design/nameplate.html').read_text().split('window.line=')[0]
capitals = """
const down = {d:'M 34,-153 C 29,-102 28,-42 34,-6'};
const flag = {d:'M 2,-127 C 4,-200 92,-138 122,-169',a:'drop:12'};
const bar = {d:'M 8,-70 C 42,-89 70,-68 93,-89',k:.8};
Object.assign(G, {
 S:G.$,
 F:{s:[down,flag,bar]},
 E:{s:[down,flag,bar,{d:'M 32,-10 C 64,-24 98,14 120,-21',b:'drop:11'}]},
 C:{s:[{d:'M 128,-126 C 119,-194 12,-182 12,-80 C 12,6 92,29 131,-33',a:'drop:16',b:'drop:13'}]},
 A:{s:[{d:'M 5,-6 C 18,-53 43,-134 74,-166',k:.72},
        {d:'M 33,-141 C 88,-232 98,-63 132,-6',a:'drop:12'},
        {d:'M 9,-53 C 50,-75 88,-47 114,-68',k:.78}]},
 W:{s:[{d:'M 0,-148 C 33,-203 28,-39 59,-5',a:'drop:13'},
        {d:'M 59,-5 C 82,-45 84,-100 101,-141',k:.72},
        {d:'M 101,-141 C 119,-109 118,-49 144,-6'},
        {d:'M 144,-6 C 161,-67 211,-168 166,-163',b:'drop:13',k:.85}]}
});
Q=1.1; FLAT=1;
window.INK=points=>points.forEach(p=>p.w=Math.max(15,p.w));
const out={};
for(const c of 'FPECAWS') out[c]=G[c].s.map(s=>pen(s,34,16)).join('');
document.body.textContent=JSON.stringify(out);
})();</script>
"""
chrome = os.getenv('CHROME', '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome')
with tempfile.TemporaryDirectory() as tmp:
    html = Path(tmp) / 'caps.html'
    html.write_text(drawing + capitals)
    page = subprocess.check_output([chrome, '--headless', '--disable-background-networking',
                                    '--user-data-dir='+tmp+'/profile', '--dump-dom', html.as_uri()],
                                   text=True)
    paths = json.loads(page.split('<body')[1].split('>',1)[1].split('</body>')[0])

font = FontBuilder(1000, isTTF=True)
font.setupGlyphOrder(['.notdef', *paths])
font.setupCharacterMap({ord(c): c for c in paths})
glyphs, metrics = {}, {}
for name, path in {'.notdef':'', **paths}.items():
    pen = TTGlyphPen(None)
    parse_path(path, TransformPen(Cu2QuPen(pen, .9, reverse_direction=True), (4.45,0,0,-4.65,0,4)))
    glyph = glyphs[name] = pen.glyph()
    glyph.recalcBounds(None)
    metrics[name] = (glyph.xMax - glyph.xMin + 75, 28)
font.setupGlyf(glyphs)
font.setupHorizontalMetrics(metrics)
font.setupHorizontalHeader(ascent=1000, descent=-250)
font.setupNameTable(dict(familyName='Nameplate Initials', styleName='Bold'))
font.setupOS2(sTypoAscender=1000, sTypoDescender=-250, usWinAscent=1000, usWinDescent=250, usWeightClass=700)
font.setupPost()
font.font.flavor='woff2'
font.save(root / 'styles/fonts/menu-initials.woff2')
