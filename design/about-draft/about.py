# For the bed, piece 0 shows the clock at 11:59. Wide pictures are wider than the site's 16:10 frame, for wide windows.
# About as chocolate: a bar that is a bed, a box with one piece per moment, and the last empty cup.
# `objects` after the numbers renders only the chocolates, cut out, for hovering (piece 8: all in blue, 9: none).
#   Blender -b -P about.py -- bed|box|cup wide|tall out.png [percent] [piece in blue foil]
import os, sys, textwrap, random
HERE = os.path.dirname(os.path.abspath(__file__))
src = open(os.path.join(HERE, '../projects-draft/rooms.py')).read(); head, rest = src.split("\ndef room(wall")
exec(head); nums = [int(a) for a in sys.argv[sys.argv.index('--') + 4:] if a.isdigit()]; pct = nums[0] if nums else 100; PICK = nums[1] if len(nums) > 1 else 1
from mathutils import noise
from bpy_extras.object_utils import world_to_camera_view
random.seed(3); FONT = os.environ.get('ABOUT_FONT', SERIF)
DARK = mat('#4a2414', .34, grain=.03, size=14, coat=.25); MILK = mat('#8a4e2c', .36, grain=.03, size=14, coat=.2); IVORY = mat('#f1dfbf', .42, coat=.15)
BLUE = mat('#0e1e8e', .62, grain=.05, size=30); WHITE = mat('#fbfaf6', .8); CREAM = mat('#f4ecdd', .9, grain=.05, size=40); FOIL = mat('#eceef1', .20, 1, grain=.35, size=9); BLUEFOIL = mat('#1830b0', .34, .5); STEEL = mat('#c9ccd0', .35, .9); INKY = mat('#1b1817', .5)
PAPERCUP = mat('#3b1d12', .75); LINEN = mat('#fffdf8', .9, grain=.12, size=30)
exec('def camera(' + rest.split('\ndef camera(')[1].split('\ndef panes')[0])
def ball(r, at, m, g=None, sc_=(1, 1, 1)):
    bpy.ops.mesh.primitive_uv_sphere_add(radius=r, location=at, segments=48, ring_count=32); o = bpy.context.object; o.scale = sc_; return add(smooth(o), m, g)
def lathe(prof, m, g=None, n=96, wave=None, thick=0):  # turned round z; wave(angle, k) makes pleats
    v = []
    for i, (r, z) in enumerate(prof):
        for j in range(n):
            a = 2*math.pi*j/n; q = r*(1 + (wave(a, i/(len(prof) - 1)) if wave else 0)); v.append((q*math.cos(a), q*math.sin(a), z))
    return smooth(mesh(v, [(i*n + j, i*n + (j + 1) % n, (i + 1)*n + (j + 1) % n, (i + 1)*n + j) for i in range(len(prof) - 1) for j in range(n)] + [tuple(range(n))[::-1]], m, g, thick))
def figure(name, k, g, at, rot):                          # a paper cut-out of the drawn me
    m = bpy.data.materials.new('cut'); m.use_nodes = True; t = m.node_tree; i = t.nodes.new('ShaderNodeTexImage'); i.image = bpy.data.images.load(os.path.join(HERE, 'cut', name + '.png')); i.image.alpha_mode = 'CHANNEL_PACKED'; b = t.nodes['Principled BSDF']
    b.inputs['Roughness'].default_value = .9; t.links.new(i.outputs['Color'], b.inputs['Base Color']); t.links.new(i.outputs['Alpha'], b.inputs['Alpha'])
    h = group(at, rot); h.parent = g
    for d in (0, .012, .024):                             # x across, y up the figure from the drawing's top edge
        o = mesh([(-150*k, -250*k, d), (150*k, -250*k, d), (150*k, 0, d), (-150*k, 0, d)], [(0, 1, 2, 3)], m, h); uv = o.data.uv_layers.new()
        for l, c in zip(uv.data, ((0, 0), (1, 0), (1, 1), (0, 1))): l.uv = c
    return h
def words(part, w, g, at, m_tone='#fbfaf6', rot=(0, 0, 0)):  # 'name' is the wrapper's print and 'time' the clock, in the site's own type (words.png)
    top, bot = {'name': (15/900, 462/900), 'time': (500/900, 700/900), 'before': (700/900, 900/900)}[part]; h = w*(bot - top)*900/1200
    m = bpy.data.materials.new('words'); m.use_nodes = True; t = m.node_tree; i = t.nodes.new('ShaderNodeTexImage'); i.image = bpy.data.images.load(os.path.join(HERE, 'words.png')); i.image.colorspace_settings.name = 'Non-Color'; b = t.nodes['Principled BSDF']; b.inputs['Base Color'].default_value = (*lin(m_tone), 1); b.inputs['Roughness'].default_value = .7
    t.links.new(i.outputs['Color'], b.inputs['Alpha'])
    o = mesh([(-w/2, -h/2, 0), (w/2, -h/2, 0), (w/2, h/2, 0), (-w/2, h/2, 0)], [(0, 1, 2, 3)], m, g); o.visible_shadow = False; o.location = at; o.rotation_euler = [R(a) for a in rot]; uv = o.data.uv_layers.new()
    for l, c in zip(uv.data, ((0, 1 - bot), (1, 1 - bot), (1, 1 - top), (0, 1 - top))): l.uv = c
    return o
def bar(g, w, l, cols, rows, m, h=.34):                    # a chocolate bar lying down, its top at y = l/2
    box((w, l, h*.55), (0, 0, h*.275), m, g, .05); a, b = (w - .12)/cols, (l - .12)/rows
    for i in range(cols):
        for j in range(rows):
            x, y = -w/2 + .06 + a*(i + .5), -l/2 + .06 + b*(j + .5); q = .035; e = .13; z0, z1 = h*.5, h
            v = [(x + sx*(a/2 - q), y + sy*(b/2 - q), z0) for sx, sy in ((-1, -1), (1, -1), (1, 1), (-1, 1))] + [(x + sx*(a/2 - e), y + sy*(b/2 - e), z1) for sx, sy in ((-1, -1), (1, -1), (1, 1), (-1, 1))]
            smooth(mesh(v, [(3, 2, 1, 0), (4, 5, 6, 7), (0, 1, 5, 4), (1, 2, 6, 5), (2, 3, 7, 6), (3, 0, 4, 7)], m, g, 0, .035))
def sleeve(g, w, y0, y1, h, m, edge=0, puff=0, crumple=0, seed=0, nx=160, ny=90, t=.012, soft=2):   # paper or foil over the top and sides
    half = w/2; prof = []; per = [h, w, h]; tot = w + 2*h; v = []
    for j in range(ny + 1):
        f = j/ny
        for i in range(nx + 1):
            s = tot*i/nx
            if s < h: x, z, n_ = -half, s, 0
            elif s < h + w: x, z, n_ = -half + s - h, h, 1
            else: x, z, n_ = half, h - (s - h - w), 0
            top = y1 + edge*(noise.noise(Vector((s*2.1, seed, 0)))*1.0 + noise.noise(Vector((s*7, seed, 4)))*.45); y = y0 + (top - y0)*f
            u = min(1, max(0, 1 - abs(x)/half)); z += puff*math.sin(math.pi*min(1, u*1.1)/2)*n_*(f**soft); c = crumple*(noise.noise(Vector((x*3.1, y*3.1, seed))) + .6*abs(noise.noise(Vector((x*7, y*7, seed)))))*(min(1, max(0, (y - .62)/.3)) if soft < 1 else 1)
            v.append((x + (c*.5 if not n_ else 0), y, max(.005, z + c*n_)))
    return smooth(mesh(v, [(j*(nx + 1) + i, j*(nx + 1) + i + 1, (j + 1)*(nx + 1) + i + 1, (j + 1)*(nx + 1) + i) for j in range(ny) for i in range(nx)], m, g, t))
def cup(g, r, h, m, n=46, thick=.008):
    return lathe([(r*.74, .0), (r*.76, .01), (r*.82, h*.3), (r*.91, h*.65), (r, h)], m, g, n*10, lambda a, k: .045*k*math.sin(a*n) if k else 0, thick)
def table(tone='#f7f5f1'):
    m = mat(tone, .9, grain=.04, size=30); mesh([(-60, -60, 0), (60, -60, 0), (60, 700, 0), (-60, 700, 0)], [(0, 1, 2, 3)], m)
def sun(rot, energy, ang=6, tone='#fff1de', fill=.8):
    l = bpy.data.lights.new('s', 'SUN'); l.energy = energy; l.color = lin(tone); l.angle = R(ang); o = bpy.data.objects.new('s', l); o.rotation_euler = [R(a) for a in rot]; sc.collection.objects.link(o)
    w = bpy.data.worlds.new('w'); sc.world = w; w.use_nodes = True; b = w.node_tree.nodes['Background']; b.inputs[0].default_value = (*lin('#f4f6ff'), 1); b.inputs[1].default_value = fill
    n = w.node_tree.nodes; c = n.new('ShaderNodeTexCoord'); f = n.new('ShaderNodeTexNoise'); f.inputs['Scale'].default_value = 3.2; u = n.new('ShaderNodeValToRGB'); u.color_ramp.elements[0].position = .42; u.color_ramp.elements[1].position = .58; u.color_ramp.elements[0].color = (.24, .25, .28, 1); u.color_ramp.elements[1].color = (1.5, 1.5, 1.5, 1)
    b2 = n.new('ShaderNodeBackground'); lp = n.new('ShaderNodeLightPath'); x = n.new('ShaderNodeMixShader'); K = w.node_tree.links; K.new(c.outputs['Generated'], f.inputs['Vector']); K.new(f.outputs['Fac'], u.inputs['Fac']); K.new(u.outputs['Color'], b2.inputs['Color'])
    K.new(lp.outputs['Is Glossy Ray'], x.inputs['Fac']); K.new(b.outputs[0], x.inputs[1]); K.new(b2.outputs[0], x.inputs[2]); K.new(x.outputs[0], n['World Output'].inputs['Surface'])  # foil needs a room to shine in
def at(name, p):
    bpy.context.view_layer.update(); q = world_to_camera_view(sc, sc.camera, Vector(p)); print('AT', shape, name, round(q.x*100, 2), round(100 - q.y*100, 2))
def look(aim, pitch, dist, lens):
    p = R(pitch); return camera((aim[0], aim[1] - dist*math.cos(p), aim[2] + dist*math.sin(p)), aim, lens)
def laptop(g, m, screen, words_):
    box((1.5, 1.0, .07), (0, 0, .035), m, g, .03); box((1.2, .42, .012), (0, .16, .075), screen, g, .01); box((.44, .26, .01), (0, -.28, .074), screen, g, .01)
    h = group((0, .5, .07), (-22, 0, 0)); h.parent = g; box((1.5, .05, .98), (0, 0, .49), m, h, .03); box((1.36, .012, .84), (0, -.027, .5), screen, h, .005)
    words('before' if scene == 'bed' and PICK == 0 else 'time', 2.0, h, (0, -.036, .5), words_[0], (90, 0, 0))

if scene == 'bed':
    table(); sun((38, -24, 0), 3.4)
    G = group((0, 0, 0), (0, 0, -9 if not TALL else -5)); W_, L_ = 3.3, 6.6
    bar(G, W_, L_, 4, 9, DARK)
    sleeve(G, W_ + .10, -.2, 1.5, .41, FOIL, edge=.24, puff=.40, crumple=.08, seed=2, soft=.55)
    sleeve(G, W_ + .16, -L_/2 - .10, .72, .47, BLUE, puff=.36, crumple=.006, seed=5); box((W_ + .16, .03, .46), (0, -L_/2 - .1, .235), BLUE, G, .01)
    o = box((1.9, .95, .30), (0, 2.42, .36), LINEN, G, .09, puff=.10)
    figure('sleep', .0165, G, (0, 3.42, .62), (0, 0, 0))
    words('name', 3.9, G, (0, -1.55, .74), rot=(3, 0, 0))
    H = group((4.15, .55, 0), (0, 0, 7)) if not TALL else group((2.9, -3.9, 0), (0, 0, 9))
    box((W_, L_, .40), (0, 0, .2), BLUE, H, .05); sleeve(H, W_ - .02, L_/2 - .1, L_/2 + .45, .30, FOIL, edge=.08, crumple=.05, seed=8); sleeve(H, W_ - .02, -L_/2 - .45, -L_/2 + .1, .30, FOIL, edge=.04, crumple=.05, seed=9)
    K = group((-.15, .55, .41), (0, 0, -6)); K.parent = H; K.scale = (1.55,)*3; laptop(K, STEEL, INKY, ('#fbfaf6',))
    words('name', 3.9, H, (0, -1.75, .41))
    if TALL: look((1.12, .55, 0), 58, 40, 154); res = (1170, 2532)
    else: look((-.92, .05, 0), 56, 30, 70/1.3125); res = (3024, 1440)
if scene == 'box':
    table(); sun((34, -28, 0), 3.0)
    CW, CD = (1.75, 2.12); nx, ny = (2, 4) if TALL else (4, 2); BWD, BDP = nx*CW, ny*CD; HB = .55
    box((BWD + .36, BDP + .36, .08), (0, 0, .04), BLUE, None, .02); box((BWD, BDP, .03), (0, 0, .095), CREAM, None, .005)
    for s_ in (-1, 1): box((.14, BDP + .36, HB), (s_*(BWD/2 + .11), 0, HB/2), BLUE, None, .03); box((BWD + .1, .14, HB), (0, s_*(BDP/2 + .11), HB/2), BLUE, None, .03)
    for i in range(1, nx): box((.03, BDP, .34), (-BWD/2 + i*CW, 0, .27), CREAM, None, .004)
    for j in range(1, ny): box((BWD, .03, .34), (0, -BDP/2 + j*CD, .27), CREAM, None, .004)
    def cell(i): c, r = i % nx, i // nx; return (-BWD/2 + CW*(c + .5), BDP/2 - CD*(r + .5) + .2, .11)
    def m_(i, base): return BLUEFOIL if PICK in (i, 8) else base
    def piece(i): g = group(cell(i)); cup(g, .76, .34, PAPERCUP if i != 7 else WHITE); return g
    def tilt(g, z=.16, y=-.30, a=-48, s_=1):
        h = group((0, y, z), (a, 0, 0)); h.parent = g; h.scale = (s_,)*3; return h
    was = set(sc.objects)
    # the script that sent it
    g = piece(0); h = tilt(g, .2, -.02, -14, .72); q = m_(0, DARK); h.location = (0, -.22, .2); laptop(h, q, q, ('#f1dfbf' if PICK else '#fbfaf6',))
    # the cat on the blackboard
    g = piece(1); h = tilt(g, .22, -.34, -50); q = m_(1, MILK); ball(.47, (0, 0, .46), q, h, (1.08, .55, .92))
    for s_ in (-1, 1): mesh([(s_*.46, -.05, .62), (s_*.10, -.05, .84), (s_*.42, -.02, 1.10), (s_*.30, .20, .72)], [(0, 1, 2), (0, 2, 3), (1, 3, 2), (0, 3, 1)], q, h, 0, .03); box((.34, .07, .21), (s_*.20, -.275, .54), DARK, h, .05, (4, 0, 0)); [rod((s_*.20, -.262, .33 + k*.05), (s_*.55, -.18, .28 + k*.12), .010, DARK, h) for k in (0, 1)]
    box((.2, .05, .05), (0, -.285, .58), DARK, h, .02); ball(.045, (0, -.285, .385), DARK, h, (1.2, .6, .8))
    # the hard hat
    g = piece(2); h = tilt(g, .24, -.10, -16); q = m_(2, IVORY); ball(.50, (0, .04, .05), q, h, (1, 1.12, .86)); o = lathe([(.02, .0), (.56, .0), (.64, -.02), (.645, .02), (.56, .05)], q, h); o.scale = (1, 1.2, 1); o.location = (0, -.03, .03)
    for x in (-.15, 0, .15): tube([(x, .58*math.cos(a) + .04, .46*math.sin(a) + .05) for a in [math.pi*k/14 for k in range(1, 14)]], .035, q, h)
    # the flight to Kansas City
    g = piece(3); h = group((0, 0, .44), (-6, 0, 62)); h.parent = g; h.scale = (.50,)*3; q = m_(3, DARK); ball(1, (0, 0, 0), q, h, (1.25, .2, .2))
    def fin(v, t=.09): mesh(v, [tuple(range(len(v)))], q, h, t, .02)
    for k in (-1, 1): fin([(.32, k*.1, -.02), (-.18, k*.1, -.02), (-.62, k*1.12, .03), (-.36, k*1.12, .03)]); fin([(-.88, k*.05, .03), (-1.16, k*.05, .03), (-1.32, k*.48, .05), (-1.12, k*.48, .05)]); rod((.06, k*.46, -.10), (-.26, k*.46, -.10), .085, q, h)
    fin([(-.82, 0, .1), (-1.2, 0, .1), (-1.42, 0, .55), (-1.22, 0, .55)], .07)
    # the big win that wasn't: a gold coin, peeled, and it was chocolate all along
    g = piece(4); h = tilt(g, .26, -.42, -62); q = m_(4, MILK); COIN = m_(4, mat('#e0a526', .28, .9)); c_ = group((0, 0, .56), (90, 0, 0)); c_.parent = h
    ring = [(.02, .0), (.56, .0), (.585, .03), (.585, .10), (.56, .13), (.50, .13), (.48, .10), (.02, .10)]; lathe(ring, q, c_, 128)
    gold = lathe([(r_*1.018 + .004, z_ + (.008 if z_ > .05 else -.008)) for r_, z_ in ring], COIN, c_, 128); cutb = box((2, 2, 1), (1.12, .30, .05), q, c_, .001, (0, 0, 24)); cutb.hide_render = True; k = gold.modifiers.new('b', 'BOOLEAN'); k.object = cutb; k.operation = 'DIFFERENCE'
    f_ = group((.112, .0, .125), (0, 0, 24)); f_.parent = c_; v = []; nu, nv = 24, 30                     # the foil that came off, curling back
    for a in range(nu + 1):
        for b in range(nv + 1):
            t_ = a/nu; y_ = (b/nv - .5)*(1.04 - .42*t_) + .03; an = t_*math.pi*1.15; rr = .15 + .02*noise.noise(Vector((y_*6, t_*3, 1))); v.append((-rr*math.sin(an) + .02, y_, rr*(1 - math.cos(an)) + .02*noise.noise(Vector((y_*9, t_*5, 7)))))
    smooth(mesh(v, [(a*(nv + 1) + b, a*(nv + 1) + b + 1, (a + 1)*(nv + 1) + b + 1, (a + 1)*(nv + 1) + b) for a in range(nu) for b in range(nv)], COIN, f_, .008))
    # the headphones, as on the shelf
    g = piece(5); h = tilt(g, .2, -.30, -46, 1.62); q = m_(5, DARK); part = src[src.index("    def phones(g):"):src.index("    def sign(g):")]
    exec(textwrap.dedent(part).replace("F = mat('#5d6c65', .48); K = mat('#222826', .7); S_ = mat('#68776f', .42)", "F = K = S_ = q").replace("mat('#8b9791', .5, .5, grain=.6, size=420)", 'q').replace('(0, 0, 36)', '(0, 0, 24)').replace('smooth(mesh(', 'smooth(mesh(')); phones(h)
    # the letter
    g = piece(6); h = tilt(g, .28, -.38, -58); q = m_(6, IVORY); box((1.06, .13, .72), (0, 0, .42), q, h, .03, (0, -7, 0)); e = group((0, -.07, .42), (0, -7, 0)); e.parent = h
    for a, b in (((-.5, 0, .33), (0, 0, -.06)), ((.5, 0, .33), (0, 0, -.06)), ((-.5, 0, -.33), (-.14, 0, .03)), ((.5, 0, -.33), (.14, 0, .03))): rod(a, b, .016, q, e)
    rod((0, .0, -.05), (0, -.05, -.05), .11, MILK, e)
    piece(7)
    if ONLY:
        sc.render.film_transparent = True; sc.render.image_settings.color_mode = 'RGBA'
        for o in was: o.visible_camera = False
    if TALL: look((0, 2.1, 0), 66, 40, 187); res = (1170, 2532)
    else: look((-2.12, 0, 0), 62, 30, 82/1.3125); res = (3024, 1440)
    sc.render.resolution_x, sc.render.resolution_y = res
    for i in range(8): x, y, z = cell(i); at('name%d' % i, (x, y - .2 - CD/2 + .24, .11)); at('tl%d' % i, (x - CW/2, y - .2 + CD/2, .4)); at('br%d' % i, (x + CW/2, y - .2 - CD/2, .2))
if scene == 'cup':
    table(); sun((52, -42, 0), 3.6, 4, fill=.55)
    g = group((.9 if not TALL else .45, 0, 0)); cup(g, 1.55, 1.62, mat('#e6dfd0', .85), 40, .018)
    figure('peek', .0150, None, (-1.55 if not TALL else -1.75, -.2, 3.42), (84, 0, 0))
    if TALL: look((-.15, 0, 2.35), 16, 30, 190); res = (1170, 2532)
    else: look((-1.75, 0, 1.55), 16, 30, 108/1.3125); res = (3024, 1440)
sc.render.engine = 'CYCLES'; sc.cycles.samples = 40 if pct < 60 else 96; sc.cycles.use_denoising = True; sc.cycles.transparent_max_bounces = 16
p = bpy.context.preferences.addons['cycles'].preferences
try:
    p.compute_device_type = 'METAL'; p.get_devices()
    for dd in p.devices: dd.use = True
    sc.cycles.device = 'GPU'
except Exception as e: print('CPU', e)
sc.view_settings.view_transform = 'AgX'; sc.view_settings.look = 'AgX - Medium High Contrast'; sc.view_settings.exposure = .35
sc.render.resolution_x, sc.render.resolution_y = res; sc.render.resolution_percentage = pct; sc.render.filepath = out
bpy.ops.render.render(write_still=True)
