# Writing as objects: a plain ruler laid through marbles (the most popular article), and a pile of books as thick as their reading time.
#   Blender -b -P writing.py -- ruler|pile wide|tall out.png [percent] [open book, 0 at the top]
# `layers` after the numbers makes the whole books, cut out, for hovering: out-plate.png and out-0..5.png with no open book (9), or out-open<i>.png (layers.js).
# Borrows the materials and shapes of ../about-draft/about.py. words.png holds the spines and the ruler's numbers in the site's own type.
import os
HERE = os.path.dirname(os.path.abspath(__file__))
exec(open(os.path.join(HERE, '../about-draft/about.py')).read().split("\nif scene == 'bed':")[0].replace('os.path.dirname(os.path.abspath(__file__))', repr(HERE)).replace('else 1\n', 'else 4\n', 1))
MIN = [7, 6, 6, 7, 8, 10]; ROW = 26; HIGH = 1244
def print_(top, bot, left, right, w, h, g, at_, tone, rot=(90, 0, 0)):      # a piece of words.png, printed
    m = bpy.data.materials.new('words'); m.use_nodes = True; t = m.node_tree; i = t.nodes.new('ShaderNodeTexImage'); i.image = bpy.data.images.load(os.path.join(HERE, 'words.png'), check_existing=True); i.image.colorspace_settings.name = 'Non-Color'; b = t.nodes['Principled BSDF']; b.inputs['Base Color'].default_value = (*lin(tone), 1); b.inputs['Roughness'].default_value = 1; b.inputs['Specular IOR Level'].default_value = 0
    t.links.new(i.outputs['Color'], b.inputs['Alpha'])
    o = mesh([(-w/2, -h/2, 0), (w/2, -h/2, 0), (w/2, h/2, 0), (-w/2, h/2, 0)], [(0, 1, 2, 3)], m, g); o.visible_shadow = False; o.location = at_; o.rotation_euler = [R(a) for a in rot]; uv = o.data.uv_layers.new()
    for l, c in zip(uv.data, ((left, 1 - bot), (right, 1 - bot), (right, 1 - top), (left, 1 - top))): l.uv = c
def cloth(t): return mat(t, .85, grain=.16, size=150)
if scene == 'pile':
    table(); sun((48, -34, 0), 3.3, 5, fill=.7)
    U = .104; W_ = 4.8; D = 3.3; PAGES = mat('#f3ead8', .9, grain=.25, size=60)
    TONES = [('#cdb98f', '#0b0a09'), ('#2a2725', '#f6f0e2'), ('#a99a7d', '#0b0a09'), ('#ddd0b4', '#0b0a09'), ('#857c6b', '#0b0a09'), ('#1d1b1a', '#f6f0e2')]
    MOVE = [(.10, 9), (-.13, -5), (.12, 4), (-.05, -6), (.05, 3), (-.06, 7)]
    z = 0; G = group((.0, 0, 0)); SPOTS = []; WHOLE = {}
    for i in range(5, -1, -1):
        was_ = set(sc.objects); t = MIN[i]*U; open_ = i == PICK; tone, ink_ = ('#15259a', '#fbfaf6') if open_ else TONES[i]; c = cloth(tone); x, a = MOVE[i]
        g = group((x + (.55 if open_ else 0), -.10 if open_ else 0, z), (0, 0, a)); g.parent = G; z += t + .004; b_ = .055
        for zz in (b_/2, t - b_/2): box((W_, D, b_), (0, 0, zz), c, g, .018)
        box((W_ - .22, D - .12, t - 2*b_), (0, .04, t/2), PAGES, g, .01)
        n = 14; pr = [(-D/2 + .02 - .10*math.sin(math.pi*k/n)**.7, b_*.3 + (t - b_*.6)*k/n) for k in range(n + 1)]            # the rounded spine
        smooth(mesh([(s_*W_/2, y, zz) for y, zz in pr for s_ in (-1, 1)], [(2*k, 2*k + 1, 2*k + 3, 2*k + 2) for k in range(n)], c, g, .03))
        for s_ in (-1, 1): box((.02, .012, t*.84), (s_*(W_/2 - .10), -D/2 - .078, t/2), mat(ink_, .6), g, .002)
        y0 = sum(MIN[:i])*ROW/HIGH; y1 = sum(MIN[:i + 1])*ROW/HIGH; print_(y0, y1, 0, 1, W_, t, g, (0, -D/2 - .112, t/2), ink_)

        for name, dx, dy in (('shut', x, 0), ('open', x + .55, -.10)):                 # the spine's corners, in and out of the pile
            for n_, (px, pz) in enumerate(((-W_/2, t), (W_/2, t), (W_/2, 0), (-W_/2, 0))):
                ca, sa = math.cos(R(a)), math.sin(R(a)); py = -D/2 - .08; SPOTS.append(('%s%d%d' % (name, i, n_), (dx + px*ca - py*sa, dy + px*sa + py*ca, z - t - .004 + pz)))
        for o in set(sc.objects) - was_: WHOLE[o] = i
    was_ = set(sc.objects); k = .0094; figure('read', k, G, (.95 + (.55 if PICK == 0 else 0), -D/2 - .17, z + 180*k), (88, 0, 0)); WHOLE.update({o: 0 for o in set(sc.objects) - was_})
    if TALL: look((.24, 0, 4.5), 15, 30, 166); res = (1170, 2532)
    else: look((-2.0, 0, 3.16), 10, 30, 88/1.3125); res = (3024, 1440)
    sc.render.resolution_x, sc.render.resolution_y = res
    for n_, p_ in SPOTS: at(n_, p_)
if scene == 'ruler':
    table(); sun((40, -36, 0), 3.2, 4)
    u = [n for n in sc.world.node_tree.nodes if n.type == 'TEX_NOISE'][0]; u.inputs['Scale'].default_value = .9; u.inputs['Detail'].default_value = 0      # a soft room in the glass
    WOOD = mat('#d9a866', .5, grain=.18, size=6, coat=.25); TICK = mat('#1b1817', .6); BRASS = mat('#c9a24a', .3, .9); L = 13; B = .95
    G = group((0, 0, 0), (0, 0, -27)); box((L, B, .13), (0, 0, .075), WOOD, G, .025); box((L, .035, .15), (0, B/2 + .012, .08), BRASS, G, .006)
    for q in range(121):
        x = -L/2 + .5 + q*.1; h = .34 if q % 10 == 0 else .24 if q % 5 == 0 else .15; box((.016 if q % 10 else .024, h, .002), (x, B/2 - h/2 - .01, .1415), TICK, G, .0005)
    for i in range(13): print_(1144/HIGH, 1, i/13, (i + 1)/13, .36, .36*100/92.3, G, (-L/2 + .5 + i, -.10, .143), '#1b1817', (0, 0, 0))
    BL = mat('#1a2fb0', .06, glass=.0, coat=1); CL = mat('#dfe8f5', .02, glass=.95); BK = mat('#171514', .08, coat=1); CR = mat('#f3ead8', .12, coat=1)
    spots = []; tries = 0; random.seed(11)
    while len(spots) < 46 and tries < 9000:                                    # dots around the line, as on a chart
        tries += 1; r = random.choice((.21, .25, .25, .30)); u = random.uniform(-5.6, 5.6); v = random.gauss(0, 1.35)
        if abs(v) < B/2 + r + .03 or abs(v) > 3.3: continue
        if all(math.hypot(u - a, v - b) > r + q + .05 for a, b, q, _ in spots): spots.append((u, v, r, random.choice((BL, BL, BL, BL, CL, BK, CR))))
    for u, v, r, m in spots: ball(r, (u, v, r), m, G)
    ball(.25, (-1.3, .05, .14 + .25), BL, G); ball(.21, (2.9, -.12, .14 + .21), BL, G)             # two that sit right on it
    if TALL: look((-1.0, 5.2, 0), 58, 40, 128); res = (1170, 2532)
    else: look((-4.5, -.1, 0), 56, 30, 73/1.3125); res = (3024, 1440)
sc.render.engine = 'CYCLES'; sc.cycles.samples = 40 if pct < 60 else 96; sc.cycles.use_denoising = True; sc.cycles.transparent_max_bounces = 16
p = bpy.context.preferences.addons['cycles'].preferences
try:
    p.compute_device_type = 'METAL'; p.get_devices()
    for dd in p.devices: dd.use = True
    sc.cycles.device = 'GPU'
except Exception as e: print('CPU', e)
sc.view_settings.view_transform = 'AgX'; sc.view_settings.look = 'AgX - Medium High Contrast'; sc.view_settings.exposure = .35
sc.render.resolution_x, sc.render.resolution_y = res; sc.render.resolution_percentage = pct; sc.render.filepath = out
if 'layers' in sys.argv:
    sc.cycles.samples = 40
    sc.render.use_persistent_data = True; sc.render.image_settings.color_mode = 'RGBA'; sc.render.use_border = True; sc.render.border_min_x, sc.render.border_max_x, sc.render.border_min_y, sc.render.border_max_y = .44, 1, 0, 1
    for i in ([PICK] if PICK < 9 else ['plate', 0, 1, 2, 3, 4, 5]):
        for lit in ((0, 1) if i != 'plate' else (0,)):   # lit: without the books above it, so its top is not black once it slides out
            for o in sc.objects: o.visible_camera = o not in WHOLE if i == 'plate' else WHOLE.get(o) == i; o.hide_render = bool(lit) and WHOLE.get(o, 9) < i
            sc.render.film_transparent = i != 'plate'; sc.render.filepath = out.replace('.png', '-%s%s%s.png' % ('open' if PICK < 9 else '', i, '-lit' if lit else '')); bpy.ops.render.render(write_still=True)
else: bpy.ops.render.render(write_still=True)
