"""Build the Lettersplus cover lettering with fonttools and brotli.
Drawing grid: ascender 0, x-height 24, baseline 80. Only the lead uses this cut.
"""
from fontTools.fontBuilder import FontBuilder
from fontTools.pens.ttGlyphPen import TTGlyphPen
from fontTools.pens.transformPen import TransformPen
from fontTools.pens.cu2quPen import Cu2QuPen
from fontTools.svgLib.path import parse_path
from pathlib import Path

dot = 'M3 70Q3 59 14 59Q25 59 25 70Q25 81 14 81Q3 81 3 70Z'
bowl = 'M23 52C23 71 25 76 30 76C36 76 37 68 37 52C37 35 36 28 30 28C25 28 23 34 23 52Z'
letters = {
    ' ': (19, ''), '.': (28, dot),
    'I': (40, 'M1 5H39V9Q31 10 31 17V68Q31 75 39 76V80H1V76Q9 75 9 68V17Q9 10 1 9Z'),
    'b': (60, 'M0 4L24 0V30Q29 23 38 23C52 23 58 35 58 51C58 71 48 81 33 81Q23 81 16 76L7 81H5V14Q5 9 0 8Z'+bowl),
    'p': (60, 'M0 27L23 23V31Q28 23 38 23C52 23 58 35 58 51C58 71 48 81 35 81Q27 81 24 77V90Q24 96 32 96V100H0V96Q5 95 5 90V37Q5 32 0 31Z'+bowl),
    'o': (59, 'M2 52C2 33 13 23 30 23C47 23 57 34 57 52C57 71 46 81 30 81C12 81 2 70 2 52ZM23 52C23 72 24 77 30 77C35 77 36 72 36 52C36 32 35 27 30 27C24 27 23 32 23 52Z'),
    'l': (30, 'M0 4L25 0V70Q25 76 30 76V80H0V76Q5 76 5 70V14Q5 9 0 8Z'),
    'i': (30, 'M0 27L25 23V70Q25 76 30 76V80H0V76Q5 76 5 70V37Q5 32 0 31ZM4 10Q4 0 15 0Q26 0 26 10Q26 20 15 20Q4 20 4 10Z'),
    't': (39, 'M0 26Q13 23 21 8H25V24H37V30H25V65Q25 77 36 67L39 70Q33 81 20 81Q5 81 5 65V30H0Z'),
    'n': (62, 'M0 27L24 23V32Q30 23 41 23Q57 23 57 41V70Q57 76 62 76V80H33V76Q37 76 37 70V39Q37 26 25 36V70Q25 76 29 76V80H0V76Q5 76 5 70V37Q5 32 0 31Z'),
    'u': (62, 'M0 25L25 24V65Q25 78 37 68V35Q37 30 31 29V25L57 24V68Q57 74 62 74V78L38 81V73Q32 81 20 81Q5 81 5 64V35Q5 30 0 29Z'),
    'r': (47, 'M0 27L24 23V35C29 18 47 20 47 34C47 45 34 48 30 39L29 35Q25 37 25 51V70Q25 76 34 76V80H0V76Q5 76 5 70V37Q5 32 0 31Z'),
    'a': (57, 'M6 37C6 20 52 14 52 41V68Q52 75 57 71L59 74C54 83 36 84 33 74C24 86 2 83 2 66Q2 52 32 46V35C32 24 23 26 19 29C36 43 6 52 6 37ZM32 51Q22 54 22 65Q22 78 32 70Z'),
    'e': (53, 'M22 50C22 72 39 75 48 61L52 63C44 92 2 85 2 53C2 14 52 13 51 50ZM22 46H33Q34 27 28 27Q22 27 22 46Z'),
    'f': (37, 'M0 24H6C5 -5 45 -5 45 9C45 22 24 21 31 5Q21 2 26 24H37V30H26V70Q26 76 35 76V80H0V76Q6 76 6 70V30H0Z'),
    's': (47, 'M41 25L42 41H38C32 20 8 28 21 38C28 43 45 46 45 61C45 79 28 85 8 79L4 81L3 61H7C12 82 37 79 28 68C23 62 3 60 3 42Q3 18 36 25Z'),
    'w': (79, 'M0 24H29V28Q24 28 26 35L33 59L39 40Q36 28 32 28V24H61V28Q55 28 57 35L64 58L70 36Q72 29 65 28V24H81V28Q78 28 76 34L62 80H50L42 50L32 80H20L5 34Q3 28 0 28Z'),
    'y': (56, 'M0 24H32V28Q25 28 28 36L37 59L45 36Q47 29 39 28V24H57V28Q53 28 51 35L33 84C25 106 2 105 2 92C2 79 23 81 19 95Q24 94 28 81L6 34Q4 28 0 28Z'),
}

font = FontBuilder(1000, isTTF=True)
names = {ord(c): {' ': 'space', '.': 'period'}.get(c, c) for c in letters}
font.setupGlyphOrder(['.notdef', *names.values()])
font.setupCharacterMap(names)
glyphs, metrics = {}, {}
for char, (width, path) in {'.notdef': (50, ''), **letters}.items():
    name = names[ord(char)] if len(char) == 1 else char
    pen = TTGlyphPen(None)
    parse_path(path, TransformPen(Cu2QuPen(pen, 0.6), (10, 0, 0, -10, 10, 800)))
    glyph = glyphs[name] = pen.glyph()
    glyph.recalcBounds(None)
    metrics[name] = (width * 10 + 20, glyph.xMin)
font.setupGlyf(glyphs)
font.setupHorizontalMetrics(metrics)
font.setupHorizontalHeader(ascent=800, descent=-200)
font.setupNameTable(dict(familyName='Saturday Press', styleName='Black'))
font.setupOS2(sTypoAscender=800, sTypoDescender=-200, usWinAscent=820, usWinDescent=220, usWeightClass=900)
font.setupPost()
font.font.flavor = 'woff2'
font.save(Path(__file__).resolve().parents[1] / 'styles/fonts/saturday-press.woff2')
