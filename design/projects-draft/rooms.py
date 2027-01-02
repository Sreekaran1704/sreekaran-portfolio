# The four lead projects as rooms of one color, each with one strange object played straight. Run:
#   Blender -b -P rooms.py -- letter|apply|seal|back|looks|seats|receipts|after|twins|penny|deal|change|phone|corners|down|twelve|sliders|reset|bank|hidden|score|slipped|five|shelf (or pipe, the loan's old room) wide|tall out.png [percent]
# The shelf also takes `hover` before the percent: seven pictures, out-<name>.png, for moving each object and its shadow apart (props.js).
#   bare0/bare1: the shelf without the even/odd objects. shade0/shade1: the same, with their shadows left. cut0/cut1/loose: only those objects, cut out.
# The shelf holds the other ten, one prop each. `screen.png` (the Nothing X home screen) is read from the folder of out.png.
import bpy, math, os, sys
import numpy as np
from mathutils import Vector
scene, shape, out = sys.argv[sys.argv.index('--') + 1:][:3]
pct = int(sys.argv[-1]) if sys.argv[-1].isdigit() else 100
ONLY = 'hover' if 'hover' in sys.argv else None; LOOSE = set()
HERE = os.path.dirname(os.path.abspath(__file__)); TALL = shape == 'tall'
bpy.ops.wm.read_factory_settings(use_empty=True)
sc = bpy.context.scene; R = math.radians
def lin(h): return [((int(h[i:i+2], 16) / 255 + .055) / 1.055) ** 2.4 if int(h[i:i+2], 16) > 10 else int(h[i:i+2], 16) / 255 / 12.92 for i in (1, 3, 5)]
def mat(tone, rough=.8, metal=0, grain=0, size=90, glass=0, coat=0):
    m = bpy.data.materials.new('m'); m.use_nodes = True; n = m.node_tree; b = n.nodes['Principled BSDF']
    b.inputs['Base Color'].default_value = (*lin(tone), 1); b.inputs['Roughness'].default_value = rough; b.inputs['Metallic'].default_value = metal
    b.inputs['Transmission Weight'].default_value = glass; b.inputs['Coat Weight'].default_value = coat
    if grain:
        c = n.nodes.new('ShaderNodeTexCoord'); t = n.nodes.new('ShaderNodeTexNoise'); t.inputs['Scale'].default_value = size; t.inputs['Detail'].default_value = 6
        u = n.nodes.new('ShaderNodeBump'); u.inputs['Strength'].default_value = grain; u.inputs['Distance'].default_value = .01
        n.links.new(c.outputs['Object'], t.inputs['Vector']); n.links.new(t.outputs['Fac'], u.inputs['Height']); n.links.new(u.outputs['Normal'], b.inputs['Normal'])
    return m
def add(o, m, parent=None):
    o.data.materials.append(m)
    if parent: o.parent = parent
    return o
def smooth(o):
    for p in o.data.polygons: p.use_smooth = True
    return o
def group(at=(0, 0, 0), rot=(0, 0, 0)):
    e = bpy.data.objects.new('g', None); sc.collection.objects.link(e); e.location = at; e.rotation_euler = [R(a) for a in rot]; return e
def box(size, at, m, parent=None, r=.01, rot=(0, 0, 0), puff=0):
    bpy.ops.mesh.primitive_cube_add(size=1); o = bpy.context.object; o.scale = size; bpy.ops.object.transform_apply(scale=True)
    if puff:
        s = o.modifiers.new('cut', 'SUBSURF'); s.subdivision_type = 'SIMPLE'; s.levels = s.render_levels = 4
        c = o.modifiers.new('puff', 'CAST'); c.factor = puff; c.radius = max(size) * .6
    b = o.modifiers.new('b', 'BEVEL'); b.width = r; b.segments = 5; b.limit_method = 'ANGLE'
    o.location = at; o.rotation_euler = [R(a) for a in rot]; return add(smooth(o), m, parent)
def mesh(v, f, m, parent=None, thick=0, r=0):
    d = bpy.data.meshes.new('d'); d.from_pydata(v, [], f); o = bpy.data.objects.new('o', d); sc.collection.objects.link(o)
    if thick: s = o.modifiers.new('s', 'SOLIDIFY'); s.thickness = thick
    if r: b = o.modifiers.new('b', 'BEVEL'); b.width = r; b.segments = 4
    return add(o, m, parent)
def rod(a, b, r, m, parent=None, seg=32):
    a, b = Vector(a), Vector(b); bpy.ops.mesh.primitive_cylinder_add(radius=r, depth=(b - a).length, vertices=seg, location=(a + b) / 2); o = bpy.context.object
    o.rotation_euler = (b - a).to_track_quat('Z', 'Y').to_euler(); k = o.modifiers.new('b', 'BEVEL'); k.width = r * .15; k.segments = 3; k.limit_method = 'ANGLE'
    return add(smooth(o), m, parent)
def tube(pts, r, m, parent=None, kind='POLY'):
    c = bpy.data.curves.new('c', 'CURVE'); c.dimensions = '3D'; c.bevel_depth = r; c.bevel_resolution = 10; c.use_fill_caps = True
    s = c.splines.new('NURBS'); s.points.add(len(pts) - 1); s.order_u = 4; s.use_endpoint_u = True; s.resolution_u = 6
    for p, q in zip(s.points, pts): p.co = (*q[:3], 1); p.radius = q[3] if len(q) > 3 else 1
    o = bpy.data.objects.new('c', c); sc.collection.objects.link(o); return add(o, m, parent)
def text(body, size, at, m, font, parent=None, rot=(90, 0, 0), align='CENTER'):
    bpy.ops.object.text_add(); t = bpy.context.object; t.data.body = body; t.data.size = size; t.data.align_x = align; t.data.align_y = 'CENTER'
    t.data.font = bpy.data.fonts.load(font); t.location = at; t.rotation_euler = [R(a) for a in rot]; return add(t, m, parent)
def receipt(name, x, ln, wd, top, PIN):
    """A till receipt pinned to the wall, printed by receipts.js and read from the folder of out.png."""
    n = 260; nx = 90; zz, yy, v = top, -.03, []; seed_ = 1 if 'long' in name else 2.2
    for i in range(n + 1):
        q = i/n*ln; left = ln - q; a = .035*math.sin(q*2.3 + seed_) + (max(0, .46 - left)/.46)**1.6*.85
        for j in range(nx + 1):
            u = j/nx; d = 0 if i < n else .026*(1 - abs((u*22) % 2 - 1))          # torn off on the till's teeth
            v.append(((u - .5)*wd, yy - .012*math.sin(u*math.pi) - .010*math.sin(q*3.1 + u*2 + seed_), zz - d))
        zz -= math.cos(a)*ln/n; yy -= math.sin(a)*ln/n if a > 0 else 0
    f = [(i*(nx+1)+j, (i+1)*(nx+1)+j, (i+1)*(nx+1)+j+1, i*(nx+1)+j+1) for i in range(n) for j in range(nx)]
    m = mat('#ffffff', .6, grain=.05, size=40); t = m.node_tree; im = t.nodes.new('ShaderNodeTexImage'); im.image = bpy.data.images.load(os.path.join(os.path.dirname(os.path.abspath(out)), 'receipt-' + name + '.png')); t.links.new(im.outputs['Color'], t.nodes['Principled BSDF'].inputs['Base Color'])
    o = smooth(mesh(v, f, m, group((x, 0, 0), (0, 0, 0)))); uv = o.data.uv_layers.new()
    for l in o.data.loops: i, j = divmod(l.vertex_index, nx + 1); uv.data[l.index].uv = (j/nx, 1 - i/n)
    rod((x, -.03, top - .065), (x, -.055, top - .065), .020, PIN); rod((x, -.05, top - .065), (x, -.085, top - .065), .044, PIN, seg=48)

HAND = os.path.join(HERE, '../a24-draft/hand.ttf'); SERIF = '/System/Library/Fonts/Supplemental/Georgia.ttf'

def phone(name, x, H, y=-.42, z=0, lean=-7, turn=0, glow=1.6):
    """A phone with a real screen on it: name.png, read from the folder of out.png."""
    W = H * 780 / 1718; k = H / 3; g = group((x, y, z), (lean, 0, turn)); box((W + .13*k, .15*k, H + .13*k), (0, 0, H/2 + .065*k), mat('#0c0c0d', .25, .3, coat=.5), g, .07*k)
    m = bpy.data.materials.new('screen'); m.use_nodes = True; t = m.node_tree; i = t.nodes.new('ShaderNodeTexImage'); i.image = bpy.data.images.load(os.path.join(os.path.dirname(os.path.abspath(out)), name + '.png'))
    b = t.nodes['Principled BSDF']; b.inputs['Base Color'].default_value = (0, 0, 0, 1); b.inputs['Roughness'].default_value = .12; t.links.new(i.outputs['Color'], b.inputs['Emission Color']); b.inputs['Emission Strength'].default_value = glow
    u = -.0765*k; e = .065*k; o = mesh([(-W/2, u, e), (W/2, u, e), (W/2, u, H + e), (-W/2, u, H + e)], [(0, 1, 2, 3)], m, g); uv = o.data.uv_layers.new()
    for l, c in zip(uv.data, ((0, 0), (1, 0), (1, 1), (0, 1))): l.uv = c
    return g

def room(wall, floor=None, rough=.9):
    w = mat(wall, rough, grain=.10, size=26); f = mat(floor or wall, .62, grain=.05, size=14)
    c = .02; n = 8; L = 14
    prof = [(-16, 0)] + [(-c + c * math.sin(a), c - c * math.cos(a)) for a in [i / n * math.pi / 2 for i in range(n + 1)]] + [(0, 12)]
    mesh([(-L, 0, 0), (L, 0, 0), (L, -16, 0), (-L, -16, 0)], [(0, 1, 2, 3)], f)
    mesh([(-L, 0, 0), (L, 0, 0), (L, 0, 12), (-L, 0, 12)], [(3, 2, 1, 0)], w)
    box((28, .035, .15), (0, -.017, .075), w, r=.008)

def light(mask, rot, energy, tone='#ffe2b8', ang=.5, fill=.5, sky='#ffffff', size=8, aim=(0, 0, 1.4)):
    """Hard sun through a mask (1 lets light through), which only the shadows can see."""
    l = bpy.data.lights.new('sun', 'SUN'); l.energy = energy; l.color = lin(tone); l.angle = R(ang)
    o = bpy.data.objects.new('sun', l); o.rotation_euler = [R(a) for a in rot]; sc.collection.objects.link(o)
    bpy.context.view_layer.update(); d = o.matrix_world.to_quaternion() @ Vector((0, 0, 1))
    n = 1024; yy, xx = np.mgrid[0:n, 0:n] / n * 2 - 1; a = mask(xx * size / 2, yy * size / 2).astype('f4')
    img = bpy.data.images.new('mask', n, n, float_buffer=True); img.colorspace_settings.name = 'Non-Color'; px = np.ones((n, n, 4), 'f4'); px[..., :3] = a[..., None]; img.pixels.foreach_set(px.ravel()); img.update(); img.pack()
    bpy.ops.mesh.primitive_plane_add(size=size); p = bpy.context.object; p.location = Vector(aim) + d * 9; p.rotation_euler = o.rotation_euler
    m = bpy.data.materials.new('mask'); m.use_nodes = True; t = m.node_tree; t.nodes.clear(); i = t.nodes.new('ShaderNodeTexImage'); i.image = img
    k, s, x, q = [t.nodes.new(z) for z in ('ShaderNodeBsdfDiffuse', 'ShaderNodeBsdfTransparent', 'ShaderNodeMixShader', 'ShaderNodeOutputMaterial')]
    t.links.new(i.outputs['Color'], x.inputs['Fac']); t.links.new(k.outputs[0], x.inputs[1]); t.links.new(s.outputs[0], x.inputs[2]); t.links.new(x.outputs[0], q.inputs['Surface'])
    p.data.materials.append(m); p.visible_camera = p.visible_diffuse = p.visible_glossy = p.visible_transmission = False
    # everything outside the mask is shadow too
    for dx, dy in ((1, 0), (-1, 0), (0, 1), (0, -1)):
        bpy.ops.mesh.primitive_plane_add(size=1); e = bpy.context.object; e.scale = (size * (1 if dx else 5), size * (1 if dy else 1), 1) if dx else (size * 5, size * 2, 1)
        e.scale = (size * 2, size * 5, 1) if dx else (size, size * 2, 1); e.rotation_euler = o.rotation_euler
        e.location = p.location + o.matrix_world.to_quaternion() @ Vector((dx * size * 1.5, dy * size * 1.5, 0))
        e.visible_camera = e.visible_diffuse = e.visible_glossy = e.visible_transmission = False
    w = bpy.data.worlds.new('w'); sc.world = w; w.use_nodes = True; b = w.node_tree.nodes['Background']; b.inputs[0].default_value = (*lin(sky), 1); b.inputs[1].default_value = fill

def camera(at, aim, lens):
    c = bpy.data.cameras.new('c'); o = bpy.data.objects.new('c', c); sc.collection.objects.link(o); sc.camera = o; c.sensor_fit = 'HORIZONTAL'
    o.location = at; o.rotation_euler = (Vector(aim) - Vector(at)).to_track_quat('-Z', 'Y').to_euler(); c.lens = lens; return c
def panes(x0, x1, y0, y1, nx, ny, bar=.09):
    def f(x, y):
        ok = (x > x0) & (x < x1) & (y > y0) & (y < y1)
        for i in range(1, nx): ok &= abs(x - (x0 + (x1 - x0) * i / nx)) > bar / 2
        for i in range(1, ny): ok &= abs(y - (y0 + (y1 - y0) * i / ny)) > bar / 2
        return ok
    return f

# The other projects' own pages: scene -> the color of its wall. Each first scene is the shelf's object, as tall as the wall.
PAGES = {}
for tone, names in (('#1c5fb0', 'bag storm plan'), ('#b93d14', 'dial louder tries jobs'), ('#9cb9dd', 'photos print alike'), ('#e3b3a4', 'headphones tug friend'), ('#0f5a63', 'sign tally abacus'),
                    ('#5b3b73', 'books marked margin'), ('#8cc3b8', 'pills mistakes chairs'), ('#efce7d', 'car notebook bell tied'), ('#23264a', 'corn ratings genres'), ('#a63a2c', 'cap records papers')):
    for n in names.split(): PAGES[n] = tone
if scene == 'shelf' or scene in PAGES:  # the ten little objects
    BLUE = mat('#233fba', .5); WINE = mat('#7d1230', .55); GOLD = mat('#e9a21c', .6); RED = mat('#d8211d', .42, coat=.3); INKY = mat('#17171a', .4); CREAM = mat('#f6ecd8', .8); WHITE = mat('#fbfaf6', .6); STEEL = mat('#c9ccce', .25, .95); WOOD = mat('#b98a55', .5, grain=.1, size=20); GREY = mat('#4a4b50', .5); SKY = mat('#7f9ce8', .6); ORANGE = mat('#e8611a', .45)
    def T(body, size, at, m, g, rot=(90, 0, 0), font=SERIF, align='CENTER'):
        t = text(body, size, at, m, font, g, rot, align); t.visible_shadow = False; return t
    def ball(r, at, m, g, sc=(1, 1, 1)):
        bpy.ops.mesh.primitive_uv_sphere_add(radius=r, location=at, segments=32, ring_count=20); o = bpy.context.object; o.scale = sc; return add(smooth(o), m, g)
    def fan(g):  # a fan's foam hand, FanHouse's place here until it got a room
        F = mat('#e9a21c', .9, grain=.3, size=160)
        box((.34, .13, .32), (0, 0, .165), F, g, .06); box((.145, .13, .46), (-.095, 0, .44), F, g, .064); box((.12, .125, .27), (.20, 0, .23), F, g, .058, (0, 24, 0))
        for i in range(3): box((.088, .04, .12), (.0 + i*.064, -.062, .275), F, g, .034)
        T('#1', .15, (-.035, -.068, .125), BLUE, g)
    def dial(g):  # the real CMF Buds Pro 2: dark grey case, its dial on the corner, both earbuds out
        D = mat('#3b3d42', .55, grain=.06, size=300); G = mat('#2b2d31', .16, coat=.5); M = mat('#63666c', .3, .9); L = mat('#8a8e95', .5); K = mat('#1d1e21', .75)
        def slab(w, h, d, r, m, parent, at):  # a rounded square, standing up
            o = box((w, d, h), at, m, parent, .018); q = 14; v = [(sx*(w/2 - r) + r*math.cos(t), sz*(h/2 - r) + r*math.sin(t)) for sx, sz, t0 in ((1, 1, 0), (-1, 1, 1), (-1, -1, 2), (1, -1, 3)) for t in [(t0 + i/q)*math.pi/2 for i in range(q + 1)]]
            n = len(v); e = bpy.data.meshes.new('d'); e.from_pydata([(x, y, z) for y in (-d/2, d/2) for x, z in v], [], [tuple(range(n)), tuple(range(2*n - 1, n - 1, -1))] + [(i, i + n, (i + 1) % n + n, (i + 1) % n) for i in range(n)])
            o.data = e; e.materials.append(m); smooth(o); return o
        c = group((-.175, .03, 0), (0, 0, -9)); c.parent = g; slab(.47, .47, .20, .115, D, c, (0, 0, .235))
        slab(.474, .474, .003, .117, K, c, (0, .035, .235))
        rod((-.135, -.09, .37), (-.135, -.128, .37), .104, M, c, 96); rod((-.135, -.126, .37), (-.135, -.131, .37), .097, L, c, 96); box((.004, .003, .075), (-.165, -.132, .40), K, c, .001, (0, 45, 0))
        bpy.ops.mesh.primitive_torus_add(major_radius=.023, minor_radius=.0035, major_segments=48, location=(.045, -.101, .085), rotation=(R(90), 0, 0)); add(smooth(bpy.context.object), L, c)
        for i in range(5):
            for j in range(5):
                if abs(i - 2) + abs(j - 2) < 4: rod((.100 + (i - 2)*.0095, -.099, .085 + (j - 2)*.0095), (.100 + (i - 2)*.0095, -.1025, .085 + (j - 2)*.0095), .0031, L, c, 10)
        rod((.155, -.099, .085), (.155, -.1025, .085), .0265, L, c, 48)
        was_ = set(sc.objects)
        for x, s_, t in ((.155, -1, -7), (.285, 1, 9)):
            e = group((x, -.13, .0), (0, t, 0)); e.parent = g
            ball(.066, (s_*.022, .05, .205), G, e, (1.0, .8, 1.05)); rod((s_*.06, .05, .185), (s_*.105, .05, .158), .040, K, e, 48); ball(.040, (s_*.105, .05, .158), K, e, (.7, 1, 1))
            slab(.056, .262, .036, .0279, D, e, (0, 0, .133)); rod((0, -.018, .233), (0, -.021, .233), .013, G, e, 32)
            bpy.ops.mesh.primitive_torus_add(major_radius=.0095, minor_radius=.0017, major_segments=32, location=(0, -.0195, .088), rotation=(R(90), 0, 0)); add(bpy.context.object, L, e); rod((0, -.018, .035), (0, -.0205, .035), .0105, L, e, 32)
            for i in range(9): rod(((i % 3 - 1)*.007, -.018, .061 + (i//3 - 1)*.007), ((i % 3 - 1)*.007, -.0205, .061 + (i//3 - 1)*.007), .0021, L, e, 8)
        LOOSE.update(set(sc.objects) - was_)
    def photos(g):  # near-twin photos
        for i, (x, y, r) in enumerate(((-.155, .05, -13), (.155, .02, 12), (0, -.03, -1))):
            p = group((x, y, .012), (-8, r, 0)); p.parent = g
            box((.35, .014, .43), (0, 0, .225), WHITE, p, .006); box((.295, .006, .295), (0, -.007, .265), SKY, p, .002)
            rod((.06, -.008, .335), (.06, -.013, .335), .036, GOLD, p); mesh([(-.1475, -.0125, .1175), (.1475, -.0125, .1175), (.1475, -.0125, .20), (.05, -.0125, .25), (-.055, -.0125, .315), (-.1475, -.0125, .23)], [(0, 1, 2, 3, 4, 5)], WINE, p)
    def phones(g):  # the real Sony ULT Wear, in Forest Gray: cups that taper to a flat disc, one smooth band
        F = mat('#5d6c65', .48); K = mat('#222826', .7); S_ = mat('#68776f', .42)
        h = group((0, 0, 0), (0, 0, 36)); h.parent = g
        def sweep(path, size, m, n=40):  # a rounded strap along a path in the x-z plane
            v = []; L = len(path)
            for i, (x, z) in enumerate(path):
                x0, z0 = path[max(0, i - 1)]; x1, z1 = path[min(L - 1, i + 1)]; l = math.hypot(x1 - x0, z1 - z0); nx, nz = -(z1 - z0)/l, (x1 - x0)/l; r, d = size(i/(L - 1))
                for j in range(n):
                    q = 2*math.pi*j/n; c_, s_ = math.cos(q), math.sin(q); k = 2/2.7; c_ = math.copysign(abs(c_)**k, c_); s_ = math.copysign(abs(s_)**k, s_); v.append((x + nx*r*c_, d*s_, z + nz*r*c_))
            return smooth(mesh(v, [(i*n + j, i*n + (j + 1) % n, (i + 1)*n + (j + 1) % n, (i + 1)*n + j) for i in range(L - 1) for j in range(n)] + [tuple(range(n))[::-1], tuple(range((L - 1)*n, L*n))], m, h))
        def lathe(prof, m, parent, n=128, sm=True):  # turned round the x axis
            v = [(x, r*math.cos(2*math.pi*j/n), r*1.05*math.sin(2*math.pi*j/n)) for x, r in prof for j in range(n)]
            o = mesh(v, [(i*n + j, i*n + (j + 1) % n, (i + 1)*n + (j + 1) % n, (i + 1)*n + j) for i in range(len(prof) - 1) for j in range(n)] + [tuple(range(n))[::-1], tuple(range((len(prof) - 1)*n, len(prof)*n))], m, parent); return smooth(o) if sm else o
        def rounded(pts, r=.008, q=6):  # soften the corners of a profile
            out = [pts[0]]
            for a_, b_, c_ in zip(pts, pts[1:], pts[2:]):
                a_, b_, c_ = Vector(a_), Vector(b_), Vector(c_); u_ = (a_ - b_); w_ = (c_ - b_); k = min(r, u_.length*.45, w_.length*.45); p0 = b_ + u_.normalized()*k; p1 = b_ + w_.normalized()*k
                out += [tuple((1-t)**2*p0 + 2*t*(1-t)*b_ + t*t*p1) for t in [i/q for i in range(q + 1)]]
            return out + [pts[-1]]
        X, ZC, RZ, n = .250, .345, .240, 120
        arc = [(-X*math.cos(t), ZC + RZ*math.sin(t)) for t in [math.pi*i/n for i in range(n + 1)]]; leg = [(-X + .012*t*t, ZC - .085*t) for t in [i/14 for i in range(14, 0, -1)]]
        path = leg + arc + [(-x, z) for x, z in leg[::-1]]; fat = lambda t: max(0, math.sin(math.pi*t))**.8
        size = lambda t: (.0235 + .0105*fat(t), .040 + .008*fat(t))
        sweep(path, size, F); L = len(path)
        for i in (15, 48, 51, L - 52, L - 49, L - 16):  # the seams in the band
            a_, b_ = path[i], path[i + 1]; c_ = (a_[0] + (b_[0] - a_[0])*.22, a_[1] + (b_[1] - a_[1])*.22); r_, d_ = size(i/(L - 1)); sweep([a_, c_], lambda t: (r_ + .0006, d_ + .0006), K)
        for s_ in (-1, 1):
            c = group((s_*.208, 0, .165), (0, -s_*13 if s_ > 0 else 13, 0)); c.parent = h
            e = group((0, 0, 0), (0, 0, 0 if s_ > 0 else 180)); e.parent = c  # outward is +x
            lathe(rounded([(-.030, .148), (.012, .152), (.030, .146), (.082, .089), (.0825, .088)]), F, e)
            lathe([(.080, .0865), (.0838, .0865), (.0842, .0855)], S_, e, sm=False)
            lathe([(-.036, .1465), (-.030, .1465)], K, e); lathe([(-.036, .140)] + [(-.066 - .034*math.sin(a), .113 + .038*math.cos(a)) for a in [-math.pi*.28 + math.pi*1.2*i/28 for i in range(29)]], F, e); lathe([(-.085, .080), (-.084, .080)], K, e)
            lathe([(.0315, .1452), (.0330, .1436)], K, e)  # the line around the face
            d_ = group((.0565, 0, .1235), (0, 0, 0)); d_.parent = e; o = ball(.030, (0, 0, 0), mat('#8b9791', .5, .5, grain=.6, size=420), d_, (.18, 1.0, .62)); o.rotation_euler = (0, R(-48), 0)
    def sign(g):  # a shop's hiring sign
        for r, y in ((-11, -.11), (11, .14)):
            b = group((0, y, 0), (r, 0, 0)); b.parent = g; box((.46, .026, .58), (0, 0, .31), WOOD, b, .008)
            if y < 0: box((.40, .012, .46), (0, -.012, .335), INKY, b, .003); T('We’re', .115, (0, -.021, .425), CREAM, b); T('hiring', .135, (0, -.021, .295), GOLD, b)
    def books(g):  # stories sorted by genre
        for i, (w, m, t, k, dx, r) in enumerate((('Sci-fi', WINE, .15, CREAM, 0, 2), ('Romance', BLUE, .14, CREAM, -.03, -3), ('Fantasy', GOLD, .13, INKY, .02, 4))):  # the three kinds it was taught
            z = [.0, .152, .294][i]; b = group((dx, 0, z), (0, 0, r)); b.parent = g
            box((.60, .38, t), (0, 0, t/2), m, b, .014); box((.575, .37, t - .035), (.018, .012, t/2), CREAM, b, .002); T(w, .088, (0, -.192, t/2), k, b)
    def pills(g):  # a prescription bottle
        A = mat('#f08a1c', .12, glass=.75); rod((0, 0, 0), (0, 0, .40), .155, A, g, 64); rod((0, 0, .40), (0, 0, .52), .175, WHITE, g, 64)
        for i in range(30): a = i/30*2*math.pi; rod((math.cos(a)*.175, math.sin(a)*.175, .415), (math.cos(a)*.175, math.sin(a)*.175, .505), .007, WHITE, g, 8)
        n = 40; v = [(math.sin(a)*.158, -math.cos(a)*.158, z) for z in (.07, .32) for a in [(-1.25 + 2.5*i/(n-1)) for i in range(n)]]; smooth(mesh(v, [(i, i+1, n+i+1, n+i) for i in range(n-1)], WHITE, g))
        T('Come back', .058, (0, -.163, .240), INKY, g); T('in 30 days?', .058, (0, -.163, .165), INKY, g); LOOSE.update((rod((.25, -.10, .03), (.33, -.14, .03), .03, WHITE, g), rod((.29, -.12, .03), (.33, -.14, .03), .0305, RED, g)))
    def car(g):  # a small car under an umbrella
        c = group((0, 0, 0), (0, 0, 14)); c.parent = g
        box((.54, .25, .12), (0, 0, .125), RED, c, .045); box((.30, .215, .13), (-.02, 0, .225), RED, c, .05); box((.235, .222, .075), (-.02, 0, .232), INKY, c, .02); box((.306, .17, .07), (-.02, 0, .232), INKY, c, .02)
        for x in (-.165, .165):
            for s in (-1, 1): rod((x, s*.085, .065), (x, s*.135, .065), .065, INKY, c); rod((x, s*.13, .065), (x, s*.139, .065), .032, STEEL, c)
        for s in (-1, 1): ball(.022, (.262, s*.08, .135), CREAM, c)
        rod((0, 0, .28), (0, 0, .66), .009, WOOD, g); n, m = 8, 7; R0 = .34; v = []
        for j in range(m):
            t = j/(m-1)*1.28
            for i in range(n*6): a = i/(n*6)*2*math.pi; d = 1 - .07*abs(math.sin(a*n/2))*(j/(m-1)); v.append((R0*math.sin(t)*math.cos(a)*d, R0*math.sin(t)*math.sin(a)*d, .455 + .19*math.cos(t) + .02*(1-d)*6*(j/(m-1))))
        k = n*6; smooth(mesh(v, [(j*k+i, j*k+(i+1) % k, (j+1)*k+(i+1) % k, (j+1)*k+i) for j in range(m-1) for i in range(k)], BLUE, g, .006))
    def corn(g):  # a box of popcorn
        n = 7
        for f in range(4):
            q = group((0, 0, 0), (0, 0, f*90 + 20)); q.parent = g
            for i in range(n):
                a, b = -.5 + i/n, -.5 + (i+1)/n; w0, w1, h = .27, .37, .38; lip = h + .035*math.cos((i % 2)*math.pi)
                mesh([(a*w0, -w0/2, 0), (b*w0, -w0/2, 0), (b*w1, -w1/2, lip), (a*w1, -w1/2, lip)], [(0, 1, 2, 3)], WHITE if i % 2 else RED, q)
        import random; random.seed(7); K = [mat('#f7e7b4', .8, grain=.5, size=60), mat('#fbf3d6', .8, grain=.5, size=60), mat('#f0cf7a', .8, grain=.5, size=60)]
        for i in range(70):
            a = random.random()*6.28; r = .19*math.sqrt(random.random()); z = .385 + .13*(1 - (r/.2)**2)*random.uniform(.75, 1); p = Vector((r*math.cos(a), r*math.sin(a), z)); m = K[i % 3]
            for _ in range(4): ball(random.uniform(.020, .030), p + Vector([random.uniform(-.021, .021) for _ in range(3)]), m, g)
        LOOSE.update((ball(.03, (.27, -.13, .028), K[0], g), ball(.024, (.295, -.12, .03), K[1], g)))
    def cap(g):  # a graduation cap
        c = group((0, 0, .13), (24, 0, 0)); c.parent = g
        bpy.ops.mesh.primitive_cylinder_add(radius=.17, depth=.20, vertices=64, location=(0, 0, .06)); add(smooth(bpy.context.object), INKY, c)
        box((.50, .50, .022), (0, 0, .17), INKY, c, .006, (0, 0, 42)); ball(.022, (0, 0, .185), GOLD, c, (1, 1, .6))
        tube([(0, 0, .188), (.10, -.07, .19), (.22, -.16, .188), (.265, -.19, .17), (.27, -.195, .06), (.27, -.195, -.02)], .0075, GOLD, c); rod((.27, -.195, -.13), (.27, -.195, -.01), .024, GOLD, c); ball(.022, (.27, -.195, .0), GOLD, c)
    def bank(g):  # the loan forecast: a little bank that lends
        W_ = mat('#07855a', .6, grain=.06, size=40); S_ = mat('#f6ecd8', .6); D_ = mat('#044a33', .5)
        for i, (w, d) in enumerate(((.66, .34), (.61, .31), (.56, .28))): box((w, d, .034), (0, 0, .017 + i*.034), S_, g, .006)
        box((.50, .16, .32), (0, .045, .26), W_, g, .006); box((.115, .02, .215), (0, -.042, .21), D_, g, .004); ball(.0085, (.036, -.057, .205), GOLD, g)
        for x in (-.215, -.1, .1, .215):
            rod((x, -.088, .125), (x, -.088, .395), .0235, S_, g); box((.066, .066, .022), (x, -.088, .113), S_, g, .005); box((.066, .066, .022), (x, -.088, .405), S_, g, .005)
        box((.56, .27, .092), (0, -.005, .462), W_, g, .006); T('LOANS', .106, (0, -.1415, .459), S_, g); box((.61, .30, .024), (0, -.005, .520), S_, g, .006)
        v = [(x, y, z) for y in (-.145, .135) for x, z in ((-.29, .532), (.29, .532), (0, .700))]
        mesh(v, [(0, 1, 2), (5, 4, 3), (0, 3, 4, 1), (1, 4, 5, 2), (2, 5, 3, 0)], W_, g, 0, .006)
        for x in (-1, 1): rod((x*.305, -.15, .533), (0, -.15, .712), .0125, S_, g)
        rod((0, -.145, .592), (0, -.160, .592), .038, GOLD, g, 48); T('$', .058, (0, -.1625, .591), D_, g)
if scene == 'shelf':
    # Ten projects, one prop each, on white shelves. Flat camera: 1 unit is one column.
    WALL = mat('#f6f5f3', .95, grain=.05, size=30); SH = mat('#fbfaf6', .7)
    mesh([(-9, 0, -9), (9, 0, -9), (9, 0, 9), (-9, 0, 9)], [(0, 1, 2, 3)], WALL)
    props = [bank, dial, photos, phones, sign, books, pills, car, corn, cap]
    U, PX = (175, 1500) if TALL else (235.2, 900); cols = 2 if TALL else 5; tops = [290 + i*250 for i in range(5)] if TALL else [395, 727]
    for r, px in enumerate(tops):
        z = (PX/2 - px)/U + .03; box((cols*1.0 - .04 if TALL else 4.92, .44, .05), (0, -.22, z - .025), SH, None, .006)
        for c in range(cols):
            k = 1.05 if TALL else 1.15; g = group(((c - (cols-1)/2)*1.0, -.25, z)); g.scale = (k, k, k); was = set(sc.objects); props[r*cols + c](g)
            for o in set(sc.objects) - was: o['prop'] = 2 if o in LOOSE else (r*cols + c) % 2
    if ONLY:
        sc.render.image_settings.color_mode = 'RGBA'; kind = {o: o.get('prop', 3) for o in sc.objects}
    light(panes(-9, 9, -9, 9, 1, 1), (74, 0, -38), 1.95, '#fffcf7', .6, .57, '#fbfcff', size=20, aim=(0, 0, 0))
elif scene in PAGES:
    room(PAGES[scene]); PAPER = mat('#fbf4e4', .7, grain=.05, size=40); SHADE = mat('#d9cfbc', .85); DARK = mat('#17150f', .7); BRASS = mat('#d79a2b', .3, .8); CX = 0 if TALL else 1.40
    def say(body, size, at, m, g=None, align='CENTER', font=SERIF, rot=(90, 0, 0)): t = text(body, size, at, m, font, g, rot, align); t.visible_shadow = False; return t
    def pin(x, z, y=-.03, m=RED): rod((x, y, z), (x, y - .03, z), .016, m); rod((x, y - .025, z), (x, y - .055, z), .036, m, seg=48)
    def card(x, z, w, h, lines=(), size=.2, tilt=0, ink=None, y=-.03, m=None, pinned=True, font=SERIF):
        g = group((x, y, z), (0, tilt, 0)); box((w, .014, h), (0, 0, 0), m or PAPER, g, .002)
        for i, t in enumerate(lines): say(t, size, (0, -.009, ((len(lines) - 1)/2 - i)*size*1.28), ink or DARK, g, font=font)
        if pinned: pin(x + math.sin(R(tilt))*(h/2 - .07), z + math.cos(R(tilt))*(h/2 - .07), y)
        return g
    def cross(g, k, m=None, at=(0, 0)):
        for a in (-1, 1): box((k*1.3, .010, k*.17), (at[0], -.014, at[1]), m or RED, g, .002, (0, a*45, 0))
    def tick(g, k, m=None, at=(0, 0)): tube([(at[0] - k*.5, -.014, at[1] + 0), (at[0] - k*.16, -.014, at[1] - k*.38), (at[0] + k*.55, -.014, at[1] + k*.48)], k*.075, m or BLUE, g)
    def prop(f, at, k, turn=0): g = group(at, (0, 0, turn)); g.scale = (k, k, k); f(g); return g
    def pile(x, y, top, w, d, mats, tab=None, seed=7):
        import random; random.seed(seed); z = 0; dx = 0; n = 0
        while z < top:
            h = random.choice((.022, .03, .04)); dx = dx*.9 + random.uniform(-.016, .018); a = random.uniform(-4, 4); box((w, d, h - .005), (x + dx, y, z + h/2), random.choice(mats), None, .003, (0, 0, a)); n += 1
            if tab and n % 2: q = random.uniform(-.38, .38); box((.15, .05, h*.62), (x + dx + q*w, y - d/2 - .012, z + h/2), random.choice(tab), None, .002, (0, 0, a))
            z += h
    def laptop(x, y, k, turn=0):
        g = group((x, y, 0), (0, 0, turn)); g.scale = (k, k, k); box((1.0, .66, .035), (0, 0, .0175), STEEL, g, .012); box((.84, .30, .004), (0, .08, .036), INKY, g, .004); box((.30, .18, .003), (0, -.20, .036), GREY, g, .004)
        b = group((0, .33, .035), (-14, 0, 0)); b.parent = g; box((1.0, .022, .66), (0, 0, .33), STEEL, b, .012); box((.95, .004, .60), (0, -.012, .33), INKY, b, .006); return g, b
    def handset(x, y, k, turn=0):
        g = group((x, y, 0), (-12, 0, turn)); g.scale = (k, k, k); box((.36, .035, .74), (0, 0, .37), INKY, g, .016); box((.325, .004, .69), (0, -.018, .37), SKY, g, .012); return g
    def cord(a, b, m, sag=.0, r_=.028): a, b = Vector(a), Vector(b); tube([tuple(a.lerp(b, i/12) - Vector((0, 0, sag*math.sin(math.pi*i/12)))) for i in range(13)], r_, m)
    def chair(x, y, turn, m, k=1):
        c = group((x, y, 0), (0, 0, turn)); c.scale = (k, k, k); box((.44, .42, .05), (0, 0, .45), m, c, .02); box((.44, .04, .38), (0, .21, .78), m, c, .02, (-7, 0, 0))
        for x_ in (-.17, .17): rod((x_, -.16, 0), (x_, -.15, .44), .014, STEEL, c); rod((x_, .18, 0), (x_, .18, .62), .014, STEEL, c)
    if scene == 'dial': prop(dial, (CX - (.16 if TALL else .22), -.95, 0), 3.4 if TALL else 3.9)
    elif scene == 'photos': prop(photos, (CX, -.75, 0), 3.4 if TALL else 4.0)
    elif scene == 'headphones': prop(phones, (CX, -1.1, 0), 4.0 if TALL else 4.7)
    elif scene == 'sign': prop(sign, (CX, -1.0, 0), 4.6 if TALL else 4.7, -6)
    elif scene == 'books': prop(books, (CX, -1.0, 0), 3.9 if TALL else 4.1)
    elif scene == 'pills': prop(pills, (CX - (.26 if TALL else .46), -1.0, 0), 4.6 if TALL else 5.0)
    elif scene == 'car': prop(car, (CX, -1.1, 0), 3.9 if TALL else 4.3)
    elif scene == 'corn': prop(corn, (CX - (.05 if TALL else .28), -1.1, 0), 4.8 if TALL else 4.9)
    elif scene == 'cap': g = prop(cap, (CX - .08, -1.0, 1.28 if TALL else 1.15), 4.2 if TALL else 4.7); pile(CX - .05, -.95, 1.60 if TALL else 1.50, 1.5, .9, (PAPER, SHADE, WHITE))
    # Southwest: a bag with a price on it, one storm over two planes, and a plan pinned up first
    elif scene == 'bag':
        g = group((CX, -.85, 0), (0, 0, 9)); k = 1.0 if TALL else 1.12; g.scale = (k, k, k); B = mat('#e5a22a', .45, grain=.05, size=60); box((1.45, .56, 1.96), (0, 0, 1.14), B, g, .14)
        for x in (-.52, -.26, 0, .26, .52): box((.05, .02, 1.66), (x, -.285, 1.14), B, g, .012)
        for x in (-.5, .5): rod((x - .05, 0, .09), (x + .05, 0, .09), .09, INKY, g)
        for x in (-.28, .28): rod((x, .1, 2.08), (x, .1, 2.66), .022, STEEL, g)
        rod((-.32, .1, 2.66), (.32, .1, 2.66), .042, INKY, g); tube([(.30, .06, 2.62), (.46, -.25, 2.36), (.50, -.33, 2.12)], .010, INKY, g)
        t = group((.50, -.36, 1.66), (0, -7, 0)); t.parent = g; box((.62, .014, .86), (0, 0, 0), PAPER, t, .004); say('Bag fee', .140, (0, -.010, .20), DARK, t); say('$', .44, (0, -.010, -.14), RED, t)
    elif scene == 'storm':
        C = mat('#c9ccd4', .95); z = 3.02 if TALL else 2.86
        for dx, dz, r_ in ((-.86, -.06, .30), (-.50, .12, .42), (0, .20, .50), (.48, .10, .42), (.86, -.05, .30), (-.25, -.10, .36), (.28, -.10, .36)): ball(r_, (CX + dx*(1 if TALL else 1.15), -.9, z + dz), C, None, (1, .8, .82))
        for i in range(26): x = CX + (-1.05 + 2.1*((i*.618) % 1))*(1 if TALL else 1.15); q = z - .62 - 1.55*((i*.381) % 1); rod((x, -.9, q), (x - .03, -.9, q - .17), .009, mat('#dbe6f7', .4))
        for dx, m, a in ((-.62, GOLD, 'Southwest'), (.62, WHITE, 'The others')):                     # two toy planes under it
            g = group((CX + dx*(1 if TALL else 1.18), -1.0, .62), (0, 0, 0)); g.scale = (1.12,)*3; ball(.13, (0, -.02, 0), m, g, (1, 2.4, 1)); box((1.02, .17, .022), (0, .02, -.03), m, g, .010); box((.42, .10, .018), (0, .27, .05), m, g, .008); box((.018, .14, .24), (0, .27, .16), m, g, .008)
            for s_ in (-1, 1): rod((s_*.28, -.13, -.085), (s_*.28, .06, -.085), .048, GREY, g)
            box((.13, .01, .035), (0, -.305, .055), INKY, g, .004, (35, 0, 0)); rod((0, 0, -.13), (0, 0, -.52), .012, STEEL, g); rod((0, 0, -.555), (0, 0, -.52), .16, STEEL, g); say(a, .135, (0, -.34, -.33), WHITE, g)
    elif scene == 'plan':
        g = card(CX, 1.92, 1.98 if TALL else 2.14, 2.44 if TALL else 2.56, tilt=-1.6, pinned=False); pin(CX - .04, 3.02); w = 1.98 if TALL else 2.14
        say('My plan', .30, (-w*.40, -.010, .90), DARK, g, 'LEFT'); box((w*.8, .003, .012), (0, -.009, .68), DARK, g, .0004)
        for i, t in enumerate(('1. What I’ll ask', '2. What I’ll count', '3. What I’ll compare')): say(t, .20, (-w*.40, -.010, .40 - i*.34), DARK, g, 'LEFT')
        say('written before the data', .22, (0, -.010, -.84), BLUE, g, font=HAND)
    # DialHack
    elif scene == 'louder':
        M = mat('#63666c', .3, .9); L_ = mat('#8a8e95', .5); k = .78 if TALL else .88; z = 1.95; rod((CX, -.02, z), (CX, -.34, z), k, mat('#3b3d42', .55), None, 128); rod((CX, -.34, z), (CX, -.50, z), k*.84, M, None, 128); rod((CX, -.50, z), (CX, -.52, z), k*.78, L_, None, 128); box((.05, .02, k*.5), (CX, -.525, z + k*.42), INKY, None, .006)
        for s_, t in ((-1, 'quieter'), (1, 'louder')):
            pts = [(CX + math.sin(R(s_*a))*(k + .22), -.10, z + math.cos(R(s_*a))*(k + .22)) for a in range(18, 74, 4)]; tube(pts, .026, PAPER); e = Vector(pts[-1]); d = (e - Vector(pts[-3])).normalized(); n = Vector((-d.z, 0, d.x)); mesh([tuple(e + d*.20), tuple(e + n*.11), tuple(e - n*.11)], [(0, 1, 2)], PAPER, None, .02)
            card(CX + s_*(.62 if TALL else .82), .62, .98 if TALL else 1.14, .40, (t,), .24, s_*2, pinned=False)
    elif scene == 'tries':
        for i in range(10): c_ = i % (2 if TALL else 5); q = i//(2 if TALL else 5); w = .58; g = card(CX + (c_ - (.5 if TALL else 2))*(.84 if TALL else .66), (2.96 - q*.62) if TALL else (2.52 - q*1.02), w if not TALL else .74, .84 if not TALL else .52, tilt=[-2, 1.5, -1, 2, -1.5][i % 5]); say(str(i + 1), .15, (-.20 if not TALL else -.27, -.009, .27 if not TALL else .13), DARK, g); cross(g, .24 if not TALL else .20, at=(0 if not TALL else .06, -.05))
    elif scene == 'jobs':
        prop(dial, ((-.05 if TALL else .55), -.95, 0), 2.5 if TALL else 2.9); L5 = ('scroll a page', 'move a video', 'run a shortcut', 'open a lock', 'change the volume')
        for i, t in enumerate(L5): card(.0 if TALL else 2.02, (3.62 if TALL else 2.94) - i*(.44 if TALL else .48), 1.56 if TALL else 1.44, .36 if TALL else .38, (t,), .185 if TALL else .168, [-1.2, 1, -.6, 1.3, -1][i], pinned=False, font=SERIF)
    # PhotoCull
    elif scene == 'print':
        def snap(x, z, k, sun=.06): p_ = group((x, -.03, z), (0, -2, 0)); p_.scale = (k, k, k); box((.35, .014, .43), (0, 0, 0), WHITE, p_, .004); box((.295, .006, .295), (0, -.007, .04), SKY, p_, .002); rod((sun, -.008, .11), (sun, -.013, .11), .036, GOLD, p_); mesh([(-.1475, -.0125, -.1075), (.1475, -.0125, -.1075), (.1475, -.0125, -.025), (.05, -.0125, .025), (-.055, -.0125, .09), (-.1475, -.0125, .005)], [(0, 1, 2, 3, 4, 5)], WINE, p_)
        snap(CX - (0 if TALL else .78), 3.02 if TALL else 2.0, 3.0 if TALL else 3.5); x, z, c_ = (0, 1.05, .165) if TALL else (2.24, 2.0, .152)
        box((c_*8 + .12, .014, c_*8 + .12), (x, -.03, z), WHITE, None, .004)
        for i in range(8):
            for j in range(8):
                dark = (j > 4) or (j > 3 and i < 5) or (j > 2 and 1 < i < 4) or (j == 1 and i in (5, 6)) or (j == 2 and i == 5); box((c_*.92, .02, c_*.92), (x + (i - 3.5)*c_, -.045, z - (j - 3.5)*c_), DARK if dark else SHADE, None, .004)
    elif scene == 'alike':
        for q, (moon, t) in enumerate(((0, -2.2), (1, 1.8))):
            p_ = group((CX + (q*2 - 1)*(.60 if TALL else .78), -.03, 2.0), (0, t, 0)); k = 3.15 if TALL else 4.1; p_.scale = (k, k, k); box((.35, .014, .43), (0, 0, 0), WHITE, p_, .004); box((.295, .006, .295), (0, -.007, .04), BLUE if moon else SKY, p_, .002)
            rod((.06, -.008, .11), (.06, -.013, .11), .036, WHITE if moon else GOLD, p_); mesh([(-.1475, -.0125, -.1075), (.1475, -.0125, -.1075), (.1475, -.0125, -.025), (.05, -.0125, .025), (-.055, -.0125, .09), (-.1475, -.0125, .005)], [(0, 1, 2, 3, 4, 5)], INKY if moon else WINE, p_); pin(p_.location.x, 2.0 + .195*k)
    # Connect Head
    elif scene in ('tug', 'friend'):
        if scene == 'tug':
            prop(phones, (CX, -.95, .0), 2.1 if TALL else 2.6); laptop(CX - (.0 if TALL else 1.38), -2.1 if TALL else -1.25, .95, 14)[0].location.x = -1.02 if TALL else .0; handset(1.10 if TALL else 2.66, -1.3, 1.0 if TALL else 1.2, -14)
            for a, b in (((-.72, -1.55, .62), (-.42, -1.0, .62)) if TALL else ((.36, -1.05, .72), (.92, -1.0, .72)), ((.44, -1.0, .62), (.95, -1.3, .62)) if TALL else ((1.90, -1.0, .72), (2.44, -1.25, .72))): cord(a, b, RED, 0, .030)
        else:
            if TALL: handset(-1.12, -1.3, 1.0, 12); laptop(-.20, -1.25, .86, 0); prop(phones, (1.02, -1.0, 0), 1.75); cord((-.94, -1.32, .42), (-.60, -1.05, .42), BLUE); cord((.22, -1.0, .42), (.66, -1.0, .42), BLUE)
            else: handset(-.02, -1.25, 1.15, 12); laptop(1.12, -1.2, 1.12, 0); prop(phones, (2.52, -1.0, 0), 2.15); cord((.18, -1.27, .5), (.58, -.95, .5), BLUE); cord((1.66, -.95, .5), (2.06, -.98, .5), BLUE)
    # Market Pulse
    elif scene == 'tally':
        for q in range(4 if TALL else 5):
            for c_ in range(3 if TALL else 4):
                x = CX + (c_ - (1 if TALL else 1.5))*(.82 if TALL else .74); z = (3.35 if TALL else 2.98) - q*(.66 if TALL else .54); n = 5 if (q, c_) != ((3, 2) if TALL else (4, 3)) else 3
                for i in range(min(n, 4)): rod((x + (i - 1.5)*.12, -.03, z - .19), (x + (i - 1.5)*.12 + .015*math.sin(i*7 + q), -.03, z + .19), .020, PAPER, None, 12)
                if n == 5: rod((x - .27, -.055, z - .12), (x + .27, -.055, z + .13), .020, PAPER, None, 12)
    elif scene == 'abacus':
        w, h = (2.0, 2.0) if TALL else (2.5, 2.25); g = group((CX, -.9, 0), (-9, 0, 4)); cols_ = [GOLD, RED, PAPER, SKY, ORANGE]
        for x in (-w/2, w/2): box((.13, .16, h), (x, 0, h/2), WOOD, g, .03)
        for z in (.10, h - .07): box((w + .13, .16, .14), (0, 0, z), WOOD, g, .03)
        for i, n in enumerate((7, 3, 5, 2, 6)):
            z = .42 + i*(h - .72)/4; rod((-w/2, 0, z), (w/2, 0, z), .014, STEEL, g)
            for b in range(8): u = -w/2 + .20 + b*.185*w/2.2 if b < n else w/2 - .20 - (7 - b)*.185*w/2.2; ball(.102*w/2.2, (u, 0, z), cols_[i], g, (.82, 1, 1.35))
        card(CX + (.15 if TALL else .1), 3.45 if TALL else 2.90, 1.9 if TALL else 2.0, .62 if TALL else .56, ('“That’s 23.”',), .30, 2, BLUE, pinned=False)
    # Genre stories
    elif scene == 'marked': pile(CX, -.8, 2.9, 1.25, .86, (PAPER, WHITE, SHADE), (RED, GOLD, SKY)); card(CX + (.1 if TALL else .2), .68, .1, .1, pinned=False, y=.5)
    elif scene == 'margin':
        g = group((CX, -.72, .06), (-14, 0, 0)); w, h = (1.14, 1.86) if TALL else (1.34, 2.12); box((w*2 + .10, .05, h + .10), (0, .05, h/2), WINE, g, .012)
        for s_ in (-1, 1):
            n = 24; v = [(s_*w*i/n, -.02 - .10*math.sin(math.pi*min(1, i/n*1.15))*.9, z) for z in (.05, h) for i in range(n + 1)]; smooth(mesh(v, [(i, i + 1, n + i + 2, n + i + 1) for i in range(n)], PAPER, g, .01))
            for i in range(11): q = .62 if i % 4 != 3 else .40; box((w*q, .003, .020), (s_*w*(.52 if s_ > 0 else .46) - (w*(.62 - q)/2), -.128, h*.90 - i*h*.075), SHADE, g, .0005)
        for i, (t, dz) in enumerate((('stay here', .80), ('keep this', .52), ('end it', .24))): say(t, .125 if TALL else .145, (w*.985, -.130, h*dz), RED, g, 'RIGHT', HAND)
    # MedPredicts
    elif scene == 'mistakes':
        for i in range(5): x, z = ((-.48, 3.30), (.48, 3.18), (-.46, 2.10), (.50, 1.98), (0, .92))[i] if TALL else ((.52, 2.56), (1.42, 2.66), (2.32, 2.52), (.96, 1.26), (1.90, 1.30))[i]; g = card(x, z, .80, .96, tilt=[-3, 2, -1.5, 3, -2][i]); cross(g, .36, at=(0, -.08))
    elif scene == 'chairs':
        for i in range(10):
            c_, q = (i % 2, i//2) if TALL else (i % 5, i//5)
            if TALL: chair(-.52 + c_*1.04, -.55 - q*.0, -6, GOLD if i < 3 else WHITE, 1.0) if q == 0 else None
        if TALL:
            for i in range(10): c_, q = i % 2, i//2; g_ = group((0, 0, 0)); card(-.52 + c_*1.04, 3.90 - q*.80, .90, .66, pinned=False, m=GOLD if i < 3 else PAPER, lines=(str(i + 1),), size=.34)
        else:
            for i in range(10): chair(.10 + (i % 5)*.62, -.55 - (i//5 == 0)*0 if i > 4 else -1.55, -8, GOLD if i < 3 else WHITE, 1.0 if i < 5 else 1.0)
    # Vehicle insurance
    elif scene == 'notebook':
        g = group((CX, -.8, 0), (-12, 0, -3)); w, h = (1.95, 2.6) if TALL else (2.1, 2.75); box((w, .20, h), (0, 0, h/2), BLUE, g, .05); box((w - .08, .17, h - .08), (.05, 0, h/2), PAPER, g, .01); box((.14, .215, h + .01), (w*.34, 0, h/2), INKY, g, .008)
        box((w*.56, .012, .62), (-w*.08, -.105, h*.66), PAPER, g, .004); say('My model', .215, (-w*.08, -.114, h*.66), DARK, g)
    elif scene == 'bell':
        W2 = mat('#8a5a2e', .45, grain=.08, size=14); box((2.9 if TALL else 3.0, .9, .95), (CX + (0 if TALL else .25), -.85, .475), W2, None, .02); box((3.0 if TALL else 3.15, 1.02, .08), (CX + (0 if TALL else .25), -.85, .98), WOOD, None, .02); z = 1.02; x = CX - (.50 if TALL else .55)
        rod((x, -1.0, z), (x, -1.0, z + .07), .42, INKY, None, 96); n, m = 64, 16; v = [(.37*math.cos(a)*math.cos(b), .37*math.sin(a)*math.cos(b), .33*math.sin(b)) for b in [math.pi/2*i/m*.985 for i in range(m + 1)] for a in [2*math.pi*j/n for j in range(n)]]
        smooth(mesh(v, [(i*n + j, i*n + (j + 1) % n, (i + 1)*n + (j + 1) % n, (i + 1)*n + j) for i in range(m) for j in range(n)], mat('#d9dcde', .14, 1), group((x, -1.0, z + .08)))); rod((x, -1.0, z + .39), (x, -1.0, z + .49), .035, STEEL)
        for i, (t, m_) in enumerate((('Yes', BLUE), ('No', RED))): card(CX + (.58 if TALL else .78), z + 1.16 - i*.66, .98, .56, (t,), .36, [-2, 2][i], m_, y=-.03, pinned=False)
    elif scene == 'tied':
        for i, (t, m_, k) in enumerate((('The data', WOOD, 1.15), ('The model', BLUE, .95))):
            z = 0 if not i else 1.17; w = (1.9 if TALL else 2.1) - i*.22; box((w, 1.0 - i*.1, k), (CX, -.85, z + k/2), m_, None, .02); box((w*.58, .012, .36), (CX - w*.14, -.85 - (1.0 - i*.1)/2 - .006, z + k*.5), PAPER, None, .003); say(t, .215, (CX - w*.14, -.85 - (1.0 - i*.1)/2 - .014, z + k*.5), DARK)
        w, x = (1.9 if TALL else 2.1), CX + .62; tube([(x, -1.375, .0), (x, -1.38, 1.14), (x, -1.325, 1.2), (x, -1.33, 2.13), (x, -.85, 2.145)], .022, RED); tube([(x, -.85, 2.145), (x + .22, -1.05, 2.34), (x + .30, -1.15, 2.20), (x, -1.1, 2.15)], .020, RED); tube([(x, -.85, 2.145), (x - .22, -1.05, 2.34), (x - .30, -1.15, 2.20), (x, -1.1, 2.15)], .020, RED)
    # RecommenderX
    elif scene in ('ratings', 'genres'):
        def star(x, z, r_, m, g): v = [(x + math.sin(i*math.pi/5)*(r_ if i % 2 == 0 else r_*.42), -.012, z + math.cos(i*math.pi/5)*(r_ if i % 2 == 0 else r_*.42)) for i in range(10)] + [(x, -.012, z)]; mesh(v, [(10, i, (i + 1) % 10) for i in range(10)], m, g, .008)
        rows = ((('You', 5, 1, 4), ('Her', 5, 1, 4)) if scene == 'ratings' else (('Comedy', 5), ('Comedy', 1)))
        if scene == 'ratings':
            for q, (who, *n) in enumerate((('You', 5, 2, 4), ('Someone like you', 5, 2, 4))):
                g = card(CX, (3.02 if TALL else 2.72) - q*(1.52 if TALL else 1.36), 2.30 if TALL else 2.46, 1.32 if TALL else 1.20, tilt=[-1.4, 1.2][q], pinned=False); say(who, .20, (-1.02, -.010, .44 if TALL else .40), DARK, g, 'LEFT')
                for i, k in enumerate(n):
                    for j in range(5): star(-.93 + j*.225, .17 - i*.27, .095, GOLD if j < k else SHADE, g)
                if q: say('also loved', .15, (.62, -.010, .16), DARK, g); box((.50, .012, .50), (.62, -.010, -.24), RED, g, .01); say('?', .36, (.62, -.020, -.24), PAPER, g)
        else:
            for q, k in enumerate((5, 1)):
                g = card(CX, (3.0 if TALL else 2.70) - q*(1.46 if TALL else 1.34), 2.24 if TALL else 2.44, 1.20 if TALL else 1.12, tilt=[-2, 1.6][q], pinned=False, m=RED if q else GOLD); say('Comedy', .36, (0, -.010, .20), PAPER if q else DARK, g)
                for j in range(5): star(-.56 + j*.28, -.24, .12, (PAPER if q else DARK) if j < k else mat('#8f1713' if q else '#b57a10', .8), g)
    # Student success
    elif scene == 'records':
        for i, (t, m_) in enumerate((('Course', BLUE), ('Grades', GOLD), ('Fees paid', SKY))):
            g = group((CX + (i - 1)*(.10 if TALL else .46), -.35 - i*.34, 0), (-9, 0, [-3, 1, -2][i])); w, h = 1.74 if TALL else 1.66, 2.55 - i*.62; box((w, .07, h), (0, 0, h/2), m_, g, .015); box((.66, .06, .20), (-w/2 + .42, 0, h + .05), m_, g, .03); box((w*.94, .03, .03), (0, .0, h + .005), PAPER, g, .002); say(t, .24, (-w/2 + .14, -.040, h - .24), PAPER if i == 0 else DARK, g, 'LEFT')
    elif scene == 'papers':
        for q, (who, n) in enumerate((('Students it knew', (1, 2)), ('New students', (2, 1)))):
            g = card(CX + (0 if TALL else (q*2 - 1)*.74), (3.0 - q*1.62) if TALL else 1.95, 2.1 if TALL else 1.36, 1.42 if TALL else 2.0, tilt=[-1.6, 1.4][q], pinned=True)
            w, h = (2.1, 1.42) if TALL else (1.36, 2.0); say(who, .175 if not TALL else .21, (0, -.010, h*.29), DARK, g)
            for i, t in enumerate(('Fancy', 'Plain')): say(t, .22, (-w*.38, -.010, h*.06 - i*h*.25), DARK, g, 'LEFT'); say(('1st', '2nd')[n[i] - 1], .30 if n[i] == 1 else .22, (w*.38, -.010, h*.06 - i*h*.25), BLUE if n[i] == 1 else DARK, g, 'RIGHT')
    light(panes(-9, 9, -9, 9, 1, 1), (50, 0, -32), 2.5, '#fffaf0', .5, .50, '#fff9ee', size=20)
elif scene == 'letter':
    room('#5a1030', '#4a0c27')
    PAPER = mat('#f3ead6', .85, grain=.12, size=60); EDGE = mat('#c79a4b', .5); WAX = mat('#7d0f2c', .32, grain=.25, size=9, coat=.5); CREAM = mat('#f6ecd8', .6); INK = mat('#1f2f7d', .6)
    W, H = (2.9, 1.95) if TALL else (3.25, 2.19); g = group((0 if TALL else 1.22, -.74, .01), (-13, 0, -4))
    box((W, .05, H), (0, 0, H / 2), PAPER, g, .018)
    y = -.027
    mesh([(-W/2+.02, y, .02), (W/2-.02, y, .02), (0, y-.022, H*.56)], [(0, 1, 2)], PAPER, g, .012, .004)
    mesh([(-W/2+.01, y-.012, H-.012), (0, y-.05, H*.40), (W/2-.01, y-.012, H-.012)], [(0, 1, 2)], PAPER, g, .016, .006)
    for s in (-1, 1): rod((s*(W/2-.20), y-.032, H-.115), (s*.035, y-.064, H*.465), .0055, EDGE, g)
    bpy.ops.mesh.primitive_cylinder_add(radius=.235, depth=.05, vertices=96, location=(0, y-.075, H*.44), rotation=(R(90), 0, 0)); o = bpy.context.object
    b = o.modifiers.new('b', 'BEVEL'); b.width = .022; b.segments = 6
    for v in o.data.vertices: a = math.atan2(v.co.y, v.co.x); k = 1 + .035*math.sin(a*3+1) + .022*math.sin(a*7); v.co.x *= k; v.co.y *= k
    add(smooth(o), WAX, g)
    yy = y - .104
    for i in range(12):
        a = i*math.pi/6; r1 = .165; r0 = .125 if i % 3 == 0 else .142
        rod((math.sin(a)*r0, yy, H*.44+math.cos(a)*r0), (math.sin(a)*r1, yy, H*.44+math.cos(a)*r1), .0065, CREAM, g, 12)
    rod((0, yy, H*.44), (0, yy, H*.44+.105), .0085, CREAM, g, 12); rod((0, yy, H*.44), (.062, yy, H*.44-.045), .0085, CREAM, g, 12)
    text('To me, in a year', .235, ((1 if TALL else -1)*(W/2-.17), y-.050, .30), INK, HAND, g, align='RIGHT' if TALL else 'LEFT').visible_shadow = False
    # a plain kitchen chair, to say how big the letter is
    WOOD = mat('#b98a55', .5, grain=.1, size=20); c = group((-1.02 if TALL else -.78, -1.5, 0), (0, 0, 28))
    box((.42, .40, .035), (0, 0, .45), WOOD, c, .012)
    for x in (-.18, .18):
        rod((x, -.17, 0), (x*.95, -.16, .44), .017, WOOD, c); rod((x, .19, 0), (x, .17, .45), .017, WOOD, c); rod((x, .17, .45), (x, .235, .90), .016, WOOD, c)
        rod((x, -.165, .2), (x, .185, .2), .010, WOOD, c)
    for z, yb in ((.86, .229), (.72, .209), (.58, .189)): box((.37, .018, .062), (0, yb, z), WOOD, c, .006, (-8, 0, 0))
    light(panes(-2.75, 2.5, -1.65, 1.9, 4, 3, .10), (58, 0, -34), 5.0, '#ffd9a8', .45, .42, '#ffd9d9', aim=(.3 if TALL else .9, 0, 1.25))
elif scene in ('apply', 'seal', 'back', 'looks'):  # the Lettersplus page: the same wine-red room and window light
    room('#5a1030', '#4a0c27')
    PAPER = mat('#f3ead6', .85, grain=.12, size=60); WHITE = mat('#f6f1e6', .8); SHADE = mat('#d9cfbc', .85); EDGE = mat('#c79a4b', .5); WAX = mat('#7d0f2c', .32, grain=.25, size=9, coat=.5); INK = mat('#1f2f7d', .6); DARK = mat('#17150f', .7); WOOD = mat('#b98a55', .5, grain=.1, size=20)
    def chair(x, y, turn, k=1):
        c = group((x, y, 0), (0, 0, turn)); c.scale = (k, k, k); box((.42, .40, .035), (0, 0, .45), WOOD, c, .012)
        for x in (-.18, .18):
            rod((x, -.17, 0), (x*.95, -.16, .44), .017, WOOD, c); rod((x, .19, 0), (x, .17, .45), .017, WOOD, c); rod((x, .17, .45), (x, .235, .90), .016, WOOD, c); rod((x, -.165, .2), (x, .185, .2), .010, WOOD, c)
        for z, yb in ((.86, .229), (.72, .209), (.58, .189)): box((.37, .018, .062), (0, yb, z), WOOD, c, .006, (-8, 0, 0))
    def write(lines, size, x, top, y, g, gap=1.45):
        for i, l in enumerate(lines): t = text(l, size, (x, y, top - i*size*gap), INK, HAND, g, align='LEFT'); t.visible_shadow = False
    if scene == 'apply':                                                                            # 6,500 job applications
        import random; random.seed(7); gx = .22 if TALL else 1.62; z = 0; dx = 0
        while z < 2.92:
            h = random.choice((.018, .026, .034, .05)); dx = dx*.9 + random.uniform(-.022, .026); box((.98 if TALL else 1.12, .74, h - .004), (gx + dx + .035*math.sin(z*2.1), -.72, z + h/2), random.choice((WHITE, WHITE, PAPER, SHADE)), None, .003, (0, 0, random.uniform(-5, 5))); z += h
        w, h = (.86, 1.14) if TALL else (1.02, 1.36); q = group((gx - .22 if TALL else gx + .18, -1.52, 0), (-15, 0, 5)); box((w, .014, h), (0, 0, h/2), WHITE, q, .002)
        for i, l in enumerate(('Job application', 'No. 6,500')): text(l, (.094 if i == 0 else .165)*h, (-w*.40, -.009, h*(.87 - i*.155)), DARK, SERIF, q, align='LEFT').visible_shadow = False
        for i, n in enumerate((.8, .8, .74, .8, .46)): box((w*n, .002, .011*h), (-w*.40 + w*n/2, -.008, h*(.54 - i*.085)), SHADE, q, .0004)
        chair(-1.06 if TALL else .30, -1.35, 24)
    elif scene == 'seal':                                                                           # today's letter, on a phone as tall as the wall
        phone('lp-long', .32 if TALL else 1.66, 3.0, -.46, glow=.85); chair(-1.06 if TALL else .22, -1.35, 24)
    elif scene == 'looks':                                                                          # three versions of the same app
        h, dx, x0 = (1.98, 1.05, 0) if TALL else (2.24, 1.18, 1.30)
        for q, nm, glow in ((-1, 'lp-early', .62), (0, 'lp-leather', 1.3), (1, 'lp-years', 1.5)): phone(nm, x0 + q*dx, h, -.46, glow=glow)
    else:                                                                                           # the letter, a year later
        W, H = (2.74, 1.42) if TALL else (3.02, 1.56); g = group((0 if TALL else 1.36, -.78, .01), (-11, 0, -3)); wd = W*.84
        box((W, .03, H), (0, .05, H/2), SHADE, g, .010); mesh([(-W/2 + .01, .045, H - .01), (W/2 - .01, .045, H - .01), (0, .09, H*1.74)], [(0, 1, 2)], PAPER, g, .012, .004)
        box((wd, .012, 2.30), (0, .018, 1.92), WHITE, g, .002, (0, -1.2, 0))
        write(('Dear me,', 'would you still feel', 'the same about today,', 'a year from now?'), .225 if TALL else .25, -wd*.42, 2.76 if TALL else 2.78, .004, g, 1.28)
        mesh([(-W/2, -.012, 0), (-W/2, -.012, H), (0, -.030, H*.50), (W/2, -.012, H), (W/2, -.012, 0)], [(0, 1, 2, 3, 4)], PAPER, g, .014, .003)
        for s in (-1, 1): rod((s*(W/2 - .06), -.030, H - .09), (s*.03, -.046, H*.50 - .03), .0055, EDGE, g)
        text('To me, in a year', .20, (W/2 - .17, -.052, .22), INK, HAND, g, align='RIGHT').visible_shadow = False
    light(panes(-2.75, 2.5, -1.65, 1.9, 4, 3, .10), (58, 0, -34), 5.0, '#ffd9a8', .45, .42, '#ffd9d9', aim=(.3 if TALL else .9, 0, 1.25))
elif scene == 'seats':
    room('#2c40c6', '#2538ae')
    SEAT = mat('#2d42ce', .85, grain=.25, size=220); DEEP = mat('#2437b2', .9, grain=.25, size=220); PAPER = mat('#faf6ea', .85, grain=.2, size=180); ARM = mat('#dfe3ee', .35); INK = mat('#233fba', .6); LEG = mat('#c9ceda', .28, .9)
    k = 1.75; g = group((0 if TALL else 1.12, -.95, .0), (0, 0, 0)); g.scale = (k, k, k); T = -12
    for i in (-1, 0, 1):
        x = i * .54
        box((.46, .50, .14), (x, 0, .44), SEAT, g, .065, (4, 0, 0), .07); box((.33, .38, .03), (x, -.02, .512), DEEP, g, .014, (4, 0, 0))
        box((.46, .12, .66), (x, .29, .79), SEAT, g, .06, (T, 0, 0), .05); box((.30, .03, .50), (x, .208, .768), DEEP, g, .014, (T, 0, 0))
        box((.40, .12, .22), (x, .385, 1.19), SEAT, g, .045, (T, 0, 0))
        if i == 1:
            box((.335, .136, .20), (x, .383, 1.20), PAPER, g, .03, (T, 0, 0))
            text('12A', .125, (x, .312, 1.195), INK, SERIF, g, (90 + T, 0, 0))
    for i in range(4):
        x = (i - 1.5) * .54; box((.055, .44, .045), (x, 0, .67), ARM, g, .02); box((.04, .06, .30), (x, .17, .52), ARM, g, .012)
    for x in (-.5, .5):
        rod((x, -.16, 0), (x, -.10, .37), .018, LEG, g); rod((x, .22, 0), (x, .10, .37), .018, LEG, g)
    rod((-.78, -.1, .36), (.78, -.1, .36), .018, LEG, g); rod((-.78, .12, .36), (.78, .12, .36), .018, LEG, g)
    def port(x, y):  # the light of a row of cabin windows
        r = np.zeros_like(x, bool)
        for c in range(-4, 5):
            px, py = abs(x - c * 1.30) - .44 + .32, abs(y) - .68 + .32
            r |= (np.hypot(np.maximum(px, 0), np.maximum(py, 0)) + np.minimum(np.maximum(px, py), 0)) < .32
        return r
    light(port, (54, 0, -24), 6.5, '#fff0d2', .4, 1.0, '#eceeff', size=12, aim=(.33 if TALL else 1.45, -.6, 1.55 if TALL else 1.95))
elif scene in ('receipts', 'after'):  # 'after' is the same wall once the membership had opened: 96 cents and 78.5
    # Two till receipts as tall as the wall, as long as what people spent per day before the membership existed: 92.2 cents and 65.6.
    # receipts.js prints them; they are read from the folder of out.png.
    room('#dfa012', '#d2940c')
    PIN = mat('#d8211d', .35, coat=.5); BAG = mat('#1f3ac0', .75, grain=.08, size=30); IN_ = mat('#152a90', .9); PALE = mat('#fbf4e4', .7); RED = mat('#d8211d', .8, grain=.2, size=120); WOOD = mat('#c99a63', .6)
    wd, top, xs = (1.0, 3.14, (-.74, .62)) if TALL else (1.11, 3.30, (.84, 2.14))
    for name, x, ln in ((('after-long', xs[0], wd*2.72*96/92.2), ('after-short', xs[1], wd*2.72*78.5/92.2)) if scene == 'after' else (('long', xs[0], wd*2.72), ('short', xs[1], wd*2.72*65.6/92.2))):
        receipt(name, x, ln, wd, top, PIN)
    # an ordinary shopping bag from the same store, to say how big they are
    b = group((.72 if TALL else 2.16, -.95, 0), (0, 0, -14)); w, d, h = .46, .19, .56
    for sz, at_ in (((w, .008, h), (0, -d/2, h/2)), ((w, .008, h), (0, d/2, h/2)), ((.008, d, h), (-w/2, 0, h/2)), ((.008, d, h), (w/2, 0, h/2)), ((w, d, .01), (0, 0, .01))): box(sz, at_, BAG, b, .003)
    box((w - .02, d - .02, .01), (0, 0, h - .09), IN_, b, .002); t = text('FanHouse', .104, (0, -d/2 - .006, h*.50), PALE, SERIF, b); t.visible_shadow = False
    for y_ in (-d/2, d/2): tube([(-.09, y_, h - .03), (-.088, y_, h + .07), (-.05, y_, h + .135), (.05, y_, h + .135), (.088, y_, h + .07), (.09, y_, h - .03)], .0085, PALE, b)
    rod((-.15, 0, .3), (-.27, .0, 1.02), .0085, WOOD, b); e = Vector((-.267, 0, 1.0)); dn = (Vector((-.15, 0, .3)) - Vector((-.27, 0, 1.02))).normalized()
    mesh([tuple(e), tuple(e + dn*.25), tuple(e + dn*.125 + Vector((-.46, -.02, .05)))], [(0, 1, 2)], RED, b, .006)                       # a pennant
    light(panes(-9, 9, -9, 9, 1, 1), (50, 0, -32), 2.35, '#fff9ec', .5, .42, '#fff9ee', size=20)
elif scene in ('bank', 'hidden', 'score', 'slipped', 'five'):  # the bank loans page: one green room, and one chart with its end covered up
    room('#0a7d55', '#086c49')
    W_ = mat('#07855a', .6, grain=.06, size=40); S_ = mat('#f6ecd8', .6); D_ = mat('#044a33', .5); GOLD = mat('#f0a31c', .4); RED = mat('#d8211d', .7, grain=.08, size=60); PIN = mat('#d8211d', .35, coat=.5); PAPER = mat('#fbf4e4', .7, grain=.05, size=40); INK = mat('#1f3ac0', .6); DARK = mat('#17150f', .7)
    def T(body, size, at, m, g=None, align='CENTER', rot=(90, 0, 0)): t = text(body, size, at, m, SERIF, g, rot, align); t.visible_shadow = False; return t
    def pin(x, z, y=-.03, m=PIN): rod((x, y, z), (x, y - .03, z), .020, m); rod((x, y - .025, z), (x, y - .06, z), .044, m, seg=48)
    if scene == 'bank':
        k = 3.55 if TALL else 3.95; g = group((-.06 if TALL else 1.30, -.95, 0), (0, 0, -7)); g.scale = (k, k, k)
        for i, (w, d) in enumerate(((.66, .34), (.61, .31), (.56, .28))): box((w, d, .034), (0, 0, .017 + i*.034), S_, g, .003)
        box((.50, .16, .32), (0, .045, .26), W_, g, .003); box((.115, .02, .215), (0, -.042, .21), D_, g, .002); bpy.ops.mesh.primitive_uv_sphere_add(radius=.0085, location=(.036, -.057, .205)); add(smooth(bpy.context.object), GOLD, g)
        for x in (-.215, -.1, .1, .215):
            rod((x, -.088, .125), (x, -.088, .395), .0235, S_, g, 64); box((.066, .066, .022), (x, -.088, .113), S_, g, .003); box((.066, .066, .022), (x, -.088, .405), S_, g, .003)
        box((.56, .27, .092), (0, -.005, .462), W_, g, .003); T('LOANS', .106, (0, -.1415, .459), S_, g); box((.61, .30, .024), (0, -.005, .520), S_, g, .003)
        mesh([(x, y, z) for y in (-.145, .135) for x, z in ((-.29, .532), (.29, .532), (0, .700))], [(0, 1, 2), (5, 4, 3), (0, 3, 4, 1), (1, 4, 5, 2), (2, 5, 3, 0)], W_, g, 0, .003)
        for x in (-1, 1): rod((x*.305, -.15, .533), (0, -.15, .712), .0125, S_, g)
        rod((0, -.145, .592), (0, -.160, .592), .038, GOLD, g, 64); T('$', .058, (0, -.1625, .591), D_, g)
        q = group((.74 if TALL else 2.20, -1.98, 0), (-13, 0, 9)); w, h = (.56, .74) if TALL else (.64, .84)                                            # one loan that is late
        box((w, .014, h), (0, 0, h/2), PAPER, q, .003); T('Loan', .15*h, (-w*.40, -.009, h*.86), DARK, q, 'LEFT')
        for i, n in enumerate((.80, .80, .52)): box((w*n, .002, .012*h), (-w*.40 + w*n/2, -.008, h*(.70 - i*.085)), DARK, q, .0004)
        st = group((0, -.012, h*.27), (0, -13, 0)); st.parent = q; T('LATE', .26*h, (0, 0, 0), RED, st)
        for a, b in (((-1, -1), (1, -1)), ((1, -1), (1, 1)), ((1, 1), (-1, 1)), ((-1, 1), (-1, -1))): box((w*.80 + .018 if a[1] == b[1] else .018, .002, .018 if a[1] == b[1] else .27*h + .018), ((a[0] + b[0])/2*w*.40, 0, (a[1] + b[1])/2*.135*h), RED, st, .0004)
    elif scene in ('hidden', 'slipped'):
        LATE = [6.05, 6.11, 5.93, 5.78, 5.51, 5.37, 5.16, 4.8, 4.47, 4.16, 3.83, 3.36, 3.14, 2.86, 2.65, 2.51, 2.52, 2.49, 2.49, 2.46, 2.42, 2.46, 2.42, 2.39, 2.36, 2.3, 2.24, 2.23, 2.21, 2.16, 2.15, 2.17, 2.16, 2.13, 2.16, 2.02, 2.05, 2.12, 2.17, 2.31, 2.39, 2.53, 2.69, 2.68, 2.68, 2.68, 2.61, 2.52, 2.48, 2.37, 2.17, 2.1, 1.91, 1.81, 1.72, 1.62, 1.58, 1.56, 1.55, 1.53, 1.5, 1.51, 1.58, 1.69, 1.73, 1.86, 2.13, 2.47, 2.86, 3.3, 3.7, 4.7, 5.59, 6.33, 6.88, 7.25, 7.35, 7.16, 6.85, 6.34, 6.16, 5.93, 5.66, 5.42, 5.24, 5.09, 5.0, 4.62, 4.37, 4.11, 3.74, 3.49, 3.28, 3.06, 2.88, 2.68, 2.47, 2.37, 2.26, 2.17, 2.16, 2.13, 2.05, 2.01, 1.92, 1.83, 1.81, 1.77, 1.7, 1.64, 1.58, 1.51, 1.52, 1.49, 1.45, 1.41, 1.49, 1.53, 1.58, 1.57, 1.46, 1.35, 1.28, 1.25, 1.23, 1.22, 1.19, 1.19, 1.2, 1.25, 1.33, 1.37, 1.42, 1.48, 1.5, 1.5, 1.51, 1.49, 1.46, 1.46, 1.45, 1.42]  # FRED DRALACBS, every quarter from January 1991 to April 2026
        x, z, w, h = (-.06, 2.02, 2.34, 1.78) if TALL else (1.14, 1.92, 2.86, 2.10)
        box((w, .016, h), (x, -.04, z), PAPER, r=.002); x0, z0, pw, ph = x - w/2 + .16, z - h/2 + .30, w - .32, h - .76
        T('Loans paid late', .17 if TALL else .19, (x0, -.050, z + h/2 - .22), DARK, align='LEFT'); box((pw, .002, .010), (x0 + pw/2, -.049, z0), DARK, r=.0004)
        for i, y in ((0, '1991'), (36, '2000'), (76, '2010')): T(y, .115, (x0 + pw*i/141 + (.02 if not i else 0), -.050, z0 - .12), DARK, align='LEFT' if not i else 'CENTER')
        o = tube([(x0 + pw*i/141, -.056, z0 + ph*v/7.9) for i, v in enumerate(LATE)], .0135 if TALL else .016, INK)
        for q in (-1, 1): pin(x + q*(w/2 - .07), z + h/2 - .07) if q < 0 or scene == 'slipped' else None
        cw, ch = w*.235, h + .16; cx, top = x + w/2 - cw/2 + .05, z + ch/2; px, pz = cx + cw/2 - .07, top - .07                                       # the card over the end, held by its corners
        c = group((px, -.085 if scene == 'hidden' else -.10, pz), (0, 0 if scene == 'hidden' else -16, 0)); box((cw, .018, ch), (-cw/2 + .07, 0, -ch/2 + .07), RED, c, .003)
        T('?', .62 if TALL else .78, (-cw/2 + .07, -.0105, -ch/2 + .07), PAPER, c)
        for q in ((0, 1) if scene == 'hidden' else (0,)): pin(px - q*(cw - .14), pz, -.09, GOLD)
    elif scene == 'score':
        x, z, w, h = (0, 1.92, 1.98, 2.42) if TALL else (1.46, 1.88, 2.16, 2.56); g = group((x, -.04, z), (0, 2.2, 0)); box((w, .016, h), (0, 0, 0), PAPER, g, .002); pin(x + .05, z + h/2 - .10, -.045, GOLD)
        T('Test result', .25, (-w*.40, -.010, h*.335), DARK, g, 'LEFT'); box((w*.80, .002, .010), (0, -.009, h*.265), DARK, g, .0004)
        T('Missed by', .18, (-w*.40, -.010, h*.17), DARK, g, 'LEFT'); T('2.5%', .70, (0, -.010, -h*.045), INK, g); T('A simple guess: 100%', .165, (-w*.40, -.010, -h*.37), DARK, g, 'LEFT')
        n = 90; tube([((.83 + .045*i/n)*math.cos(R(125 + 385*i/n)), -.016, -h*.045 + (.42 + .035*i/n)*math.sin(R(125 + 385*i/n)) + .012*math.sin(i*.16)) for i in range(n + 1)], .016, RED, g)
    else:
        x0, k, top, step = (-1.24, 2.48/149, 3.24, .62) if TALL else (-.02, 2.86/149, 3.12, .57)                                                        # how far each missed: the classic, and the better of the two newer ones
        for i, (name, a, b) in enumerate((('All loans', 27, 51), ('Credit cards', 33, 77), ('Business', 24, 64), ('Mortgages', 35, 149), ('Commercial property', 14, 52))):
            z = top - i*step; T(name, .175 if TALL else .160, (x0, -.012, z), S_, align='LEFT')
            for v, dz, m in ((a, -.165, GOLD), (b, -.285, S_)): box((v*k, .09, .105), (x0 + v*k/2, -.045, z + dz), m, r=.008)
    light(panes(-9, 9, -9, 9, 1, 1), (50, 0, -32), 2.35, '#fff9ec', .5, .42, '#fff9ee', size=20)
elif scene in ('twins', 'penny', 'deal', 'change'):  # four more screens of FanHouse's own page
    room('#dfa012', '#d2940c')
    BAG = mat('#1f3ac0', .75, grain=.08, size=30); IN_ = mat('#152a90', .9); PALE = mat('#fbf4e4', .75); RED = mat('#d8211d', .8, grain=.2, size=120); WOOD = mat('#c99a63', .6); CREAM = mat('#f6ecd8', .9, grain=.4, size=90); INK = mat('#1f3ac0', .6)
    def bag(at, k, turn, member=False, full=True):
        b = group(at, (0, 0, turn)); b.scale = (k, k, k); w, d, h = .46, .19, .56
        for sz, at_ in (((w, .008, h), (0, -d/2, h/2)), ((w, .008, h), (0, d/2, h/2)), ((.008, d, h), (-w/2, 0, h/2)), ((.008, d, h), (w/2, 0, h/2)), ((w, d, .01), (0, 0, .01))): box(sz, at_, BAG, b, .002)
        box((w - .02, d - .02, .01), (0, 0, h - .07), IN_, b, .002); t = text('FanHouse', .104, (0, -d/2 - .006, h*.42), PALE, SERIF, b); t.visible_shadow = False
        for y_ in (-d/2, d/2): tube([(.09*math.cos(a)*-1, y_, h - .03 + (.17*math.sin(a) if 0 < a < math.pi else 0)) for a in [i/24*math.pi for i in range(25)]], .0075, PALE, b)
        if full:
            rod((-.13, .03, .2), (-.19, .03, 1.0), .0075, WOOD, b); e = Vector((-.1885, .03, .985)); dn = (Vector((-.13, .03, .2)) - Vector((-.19, .03, 1.0))).normalized()
            mesh([tuple(e), tuple(e + dn*.20), tuple(e + dn*.10 + Vector((.36, -.02, .0)))], [(0, 1, 2)], RED, b, .005)
            rod((.10, .02, .2), (.155, .02, .79), .036, CREAM, b); rod((.1552, .02, .7902), (.1555, .02, .7915), .026, IN_, b)                 # a rolled poster
            rod((.045, .03, .2), (.05, .03, .68), .030, RED, b)
        if member:                                                                                                                                  # the only difference: a card on a string
            tube([(.085, -d/2 - .008, h + .04), (.12, -d/2 - .018, h - .03), (.135, -d/2 - .02, h - .075)], .003, PALE, b)
            c = group((.135, -d/2 - .020, h - .145), (0, 9, 0)); c.parent = b; box((.20, .006, .126), (0, 0, 0), PALE, c, .003)
            t = text('Member', .046, (0, -.006, -.014), INK, SERIF, c); t.visible_shadow = False
    if scene == 'twins':
        if TALL: bag((-.66, -.55, 0), 2.35, 7); bag((.66, -.55, 0), 2.35, 7, True)
        else: bag((.80, -.55, 0), 2.75, 6); bag((2.24, -.55, 0), 2.75, 6, True)
    elif scene == 'deal':                                                                                                                           # the twin's little card, as big as the wall
        PIN = mat('#d8211d', .35, coat=.5); CARD = mat('#fbf4e4', .55, grain=.05, size=40); x, z, w, h = (0, 2.02, 2.36, 1.50) if TALL else (1.46, 1.96, 2.72, 1.72); top = z + h/2 + (.36 if TALL else .40)
        c = .13; cr = [(x + sx*(w/2 - c) + c*math.cos(a), -.06, z + sz*(h/2 - c) + c*math.sin(a)) for sx, sz, a0 in ((1, 1, 0), (-1, 1, 90), (-1, -1, 180), (1, -1, 270)) for a in [R(a0 + 90*i/16) for i in range(17)]]
        mesh(cr, [tuple(range(len(cr)))], CARD, thick=.03, r=.006)
        for body, size, at in (('FanHouse', .17, (0, .33)), ('Member', .46, (0, .09)), ('$99 a year', .27, (-.215, -.30)), ('10% off', .27, (.245, -.30))):
            t = text(body, size*w/2.5, (x + at[0]*w, -.094, z + at[1]*h), INK, SERIF); t.visible_shadow = False
        line = box((w*.86, .002, .007), (x, -.0915, z - .14*h), INK, r=.0005); line.visible_shadow = False
        for q in (-1, 1): tube([(x, -.06, top), (x + q*.10, -.075, z + h/2 - .03), (x + q*.10, -.095, z + h/2 - .07)], .009, PALE); rod((x + q*.10, -.088, z + h/2 - .07), (x + q*.10, -.094, z + h/2 - .07), .022, INK)
        rod((x, -.02, top), (x, -.085, top), .020, PIN); rod((x, -.08, top), (x, -.115, top), .044, PIN, seg=48)
        bag((.72, -1.0, 0) if TALL else (2.35, -1.05, 0), .78 if TALL else .90, -10)
    elif scene == 'change':                                                                                                                         # 93.1 cents and 94.03, each over its own bag
        PIN = mat('#d8211d', .35, coat=.5); wd, top, xs = (1.0, 3.14, (-.66, .62)) if TALL else (1.11, 3.24, (.84, 2.16))
        for name, x, v, card in (('twin', xs[0], 94.03, False), ('long-member', xs[1], 93.1, True)): receipt(name, x, wd*1.95*v/94.03, wd, top, PIN); bag((x, -.62, 0), 1.22 if TALL else 1.30, 6, card, False)
    else:
        k = 1.14 if TALL else 1.30; x = .02 if TALL else 1.45; COP = mat('#c9713a', .33, 1, grain=.18, size=14); g = group((x, -.50, k + .0), (-11, 0, 0))
        rod((0, .07, 0), (0, -.045, 0), k, COP, g, 256)
        for q, r_ in ((k - .045, .045), (k*.80, .010)):
            bpy.ops.mesh.primitive_torus_add(major_radius=q, minor_radius=r_, major_segments=256, minor_segments=24, rotation=(R(90), 0, 0), location=(0, -.045, 0)); add(smooth(bpy.context.object), COP, g)
        t = text('1¢', 1.30*k, (0, -.05, -.02*k), COP, SERIF, g); t.data.extrude = .030; t.data.bevel_depth = .010; t.data.bevel_resolution = 4
        bag((-.98, -1.5, 0) if TALL else (.16, -1.35, 0), .62 if TALL else .78, -10)
    light(panes(-9, 9, -9, 9, 1, 1), (50, 0, -32), 2.35, '#fff9ec', .5, .42, '#fff9ee', size=20)
elif scene == 'pipe':
    room('#dfa012', '#d2940c')
    LATE = [6.05,6.11,5.93,5.78,5.51,5.37,5.16,4.8,4.47,4.16,3.83,3.36,3.14,2.86,2.65,2.51,2.52,2.49,2.49,2.46,2.42,2.46,2.42,2.39,2.36,2.3,2.24,2.23,2.21,2.16,2.15,2.17,2.16,2.13,2.16,2.02,2.05,2.12,2.17,2.31,2.39,2.53,2.69,2.68,2.68,2.68,2.61,2.52,2.48,2.37,2.17,2.1,1.91,1.81,1.72,1.62,1.58,1.56,1.55,1.53,1.5,1.51,1.58,1.69,1.73,1.86,2.13,2.47,2.86,3.3,3.7,4.7,5.59,6.33,6.88,7.25,7.35,7.16,6.85,6.34,6.16,5.93,5.66,5.42,5.24,5.09,5.0,4.62,4.37,4.11,3.74,3.49,3.28,3.06,2.88,2.68,2.47,2.37,2.26,2.17,2.16,2.13,2.05,2.01,1.92,1.83,1.81,1.77,1.7,1.64,1.58,1.51,1.52,1.49,1.45,1.41,1.49,1.53,1.58,1.57,1.46,1.35,1.28,1.25,1.23,1.22,1.19,1.19,1.2,1.25,1.33,1.37,1.42,1.48,1.5,1.5,1.51,1.49,1.46,1.46,1.45,1.42]
    BLACK = mat('#17150f', .22, .25, coat=.6); BRASS = mat('#c8923a', .22, 1); ZINC = mat('#c9ccce', .32, .95, grain=.12, size=7); WATER = mat('#ffffff', .0, glass=1); WATER.node_tree.nodes['Principled BSDF'].inputs['IOR'].default_value = 1.33
    span, low, step = (3.15, 1.62, .285) if TALL else (6.9, 1.84, .285); n = len(LATE); Y = -.20
    P = lambda i: ((i / (n - 1) - .5) * span, low + (LATE[i] - 1.19) * step)
    pts = [(P(0)[0] - 1.5, Y, P(0)[1])] + [(P(i)[0], Y, P(i)[1]) for i in range(n)] + [(P(n-1)[0] + 1.5, Y, P(n-1)[1])]
    HR = .060 if TALL else .078
    def canvas(tone, stripe):  # woven cloth with one stitched stripe; damp where the joint leaks
        m = bpy.data.materials.new('canvas'); m.use_nodes = True; n = m.node_tree; L_ = n.links.new; bs = n.nodes['Principled BSDF']; bs.inputs['Roughness'].default_value = .95; bs.inputs['Sheen Weight'].default_value = .25
        uv = n.nodes.new('ShaderNodeUVMap'); sep = n.nodes.new('ShaderNodeSeparateXYZ'); L_(uv.outputs[0], sep.inputs[0]); hs = []
        for ax, k in ((0, 2.1), (1, 30.0)):
            q = n.nodes.new('ShaderNodeMath'); q.operation = 'MULTIPLY'; q.inputs[1].default_value = k*6.2832; L_(sep.outputs[ax], q.inputs[0]); w = n.nodes.new('ShaderNodeMath'); w.operation = 'SINE'; L_(q.outputs[0], w.inputs[0]); hs.append(w)
        mul = n.nodes.new('ShaderNodeMath'); mul.operation = 'MULTIPLY'; L_(hs[0].outputs[0], mul.inputs[0]); L_(hs[1].outputs[0], mul.inputs[1])
        bump = n.nodes.new('ShaderNodeBump'); bump.inputs['Strength'].default_value = .55; bump.inputs['Distance'].default_value = .006; L_(mul.outputs[0], bump.inputs['Height']); L_(bump.outputs[0], bs.inputs['Normal'])
        ramp = n.nodes.new('ShaderNodeValToRGB'); ramp.color_ramp.interpolation = 'CONSTANT'; e = ramp.color_ramp.elements; e[0].color = (*lin(tone), 1); e[1].position = .70; e[1].color = (*lin(stripe), 1); z_ = e.new(.755); z_.color = (*lin(tone), 1); L_(sep.outputs[1], ramp.inputs[0])
        at = n.nodes.new('ShaderNodeAttribute'); at.attribute_name = 'wet'; mx = n.nodes.new('ShaderNodeMix'); mx.data_type = 'RGBA'; mx.blend_type = 'MULTIPLY'; mx.inputs[7].default_value = (.38, .42, .40, 1); L_(at.outputs['Fac'], mx.inputs[0]); L_(ramp.outputs[0], mx.inputs[6]); L_(mx.outputs[2], bs.inputs['Base Color']); return m
    PX_ = np.array([[q[0], q[2]] for q in pts]); d_ = np.r_[0, np.cumsum(np.hypot(*np.diff(PX_, axis=0).T))]; M = 2600; u = np.linspace(0, d_[-1], M); C = np.c_[np.interp(u, d_, PX_[:, 0]), np.interp(u, d_, PX_[:, 1])]
    sg = (.040 if TALL else .055)/(u[1] - u[0]); kn = np.exp(-.5*(np.arange(-int(4*sg), int(4*sg) + 1)/sg)**2); kn /= kn.sum(); h_ = len(kn)//2
    ext = np.r_[C[0] + (np.arange(-h_, 0)[:, None])*(C[1] - C[0]), C, C[-1] + (np.arange(1, h_ + 1)[:, None])*(C[-1] - C[-2])]; C = np.c_[np.convolve(ext[:, 0], kn, 'valid'), np.convolve(ext[:, 1], kn, 'valid')]
    tg = np.gradient(C, axis=0); tg /= np.hypot(*tg.T)[:, None]; cu = np.gradient(np.unwrap(np.arctan2(tg[:, 1], tg[:, 0])))/(u[1] - u[0]); nr = np.c_[-tg[:, 1], tg[:, 0]]
    K_ = 72; ph = np.linspace(0, 2*np.pi, K_, endpoint=False); uu, pp = np.meshgrid(u/HR, ph, indexing='ij'); rng = np.random.default_rng(5); wr = np.zeros_like(uu)
    for _ in range(9):  # soft diagonal folds
        fq = rng.uniform(.7, 2.6); k_ = rng.integers(-2, 3); wr += (1 - np.abs(np.sin(uu*fq/2 + k_*pp/2*2/2 + rng.uniform(0, 6.3))))**3*rng.uniform(.045, .085)
    gate = .5 + .5*np.sin(uu*.21 + 1.3); wr *= gate*.9; bend = np.clip(np.abs(cu)*HR, 0, .8)[:, None]; inner = np.clip(np.cos(pp)*np.sign(cu)[:, None], 0, 1)
    wr += -bend*inner*.55*np.abs(np.sin(uu*2.6 + np.sin(uu*.9))); rad = HR*(.95 + wr - .09*np.sin(pp)**2*0)
    px_ = C[:, None, 0] + nr[:, None, 0]*np.cos(pp)*rad; pz_ = C[:, None, 1] + nr[:, None, 1]*np.cos(pp)*rad; py_ = Y + .9*np.sin(pp)*rad
    hose = mesh(np.stack([px_, py_, pz_], -1).reshape(-1, 3).tolist(), [(i*K_ + j, i*K_ + (j + 1) % K_, (i + 1)*K_ + (j + 1) % K_, (i + 1)*K_ + j) for i in range(M - 1) for j in range(K_)], canvas('#07855a', '#f3ead2')); smooth(hose)
    lay = hose.data.uv_layers.new(name='UVMap'); ii, jj = np.meshgrid(np.arange(M - 1), np.arange(K_), indexing='ij'); ii = ii.ravel(); jj = jj.ravel(); uvx = np.stack([uu[ii, 0], jj/K_, uu[ii, 0], (jj + 1)/K_, uu[ii + 1, 0], (jj + 1)/K_, uu[ii + 1, 0], jj/K_], 1); lay.data.foreach_set('uv', uvx.ravel().astype('f4'))
    jx, jz = P(80); far = np.hypot(C[:, 0] - jx, C[:, 1] - jz); wet = np.clip(1.15 - far/(1.0 if TALL else 1.15), 0, 1); wet = wet*wet*(3 - 2*wet); at_ = hose.data.attributes.new('wet', 'FLOAT', 'POINT'); at_.data.foreach_set('value', np.repeat(wet, K_).astype('f4')*(.75 + .25*np.sin(pp*3 + uu*1.7)).ravel().astype('f4'))
    rr = 1.28 if not TALL else 1.0
    for i in (22, 58, 104, 130) if not TALL else (30, 112):  # brass hooks it hangs from
        x, z = P(i); k = int(np.argmin(np.abs(C[:, 0] - x))); x, z = C[k]; t_ = Vector((tg[k, 0], 0, tg[k, 1])); up = Vector((nr[k, 0], 0, nr[k, 1])); m0 = Vector((x, Y, z))
        tube([tuple(m0 + up*(math.cos(a)*HR*1.10) + Vector((0, math.sin(a)*HR*1.06, 0))) for a in [q*2*math.pi/24 for q in range(25)]], .011, BRASS); rod((x, 0, z + HR*.9), (x, Y, z + HR*1.1), .012, BRASS); rod((x, -.012, z + HR*.9), (x, 0, z + HR*.9), .042, BRASS)
    # the joint at the first quarter of 2011, where training ends and the first test begins
    x, z = P(80); a, b = P(78), P(82); d = Vector((b[0]-a[0], 0, b[1]-a[1])).normalized(); m0 = Vector((x, Y, z))
    rod(m0 - d*.11*rr, m0 + d*.11*rr, .083*rr, BRASS, seg=6); rod(m0 - d*.15*rr, m0 - d*.10*rr, .074*rr, BRASS); rod(m0 + d*.10*rr, m0 + d*.15*rr, .074*rr, BRASS)
    bx, by = x - .02, -.62
    import random; random.seed(4)
    st = []
    zt = z - .05
    for i in range(40):
        t = i / 39; st.append((x - .03 + .03*t, Y - .09 - .30*math.sqrt(t)*1.0, zt - (zt - .30)*t**1.55, .9 - .45*t + .14*math.sin(i*1.9)))
    tube(st, .030*rr, WATER)
    for i in range(26):
        t = random.random(); s = random.uniform(.010, .024)*rr
        bpy.ops.mesh.primitive_uv_sphere_add(radius=s, location=(x + random.uniform(-.13, .13)*(.3+t), Y - .1 - .3*math.sqrt(t) + random.uniform(-.05, .05), zt - (zt-.4)*t**1.3)); o = bpy.context.object; o.scale.z = 1.5; add(smooth(o), WATER)
    N = 96; R0, R1, HH = .24, .32, .50; c = group((bx, by, 0))
    v = [(r*math.cos(2*math.pi*i/N), r*math.sin(2*math.pi*i/N), zz) for r, zz in ((R0, .01), (R0+.25*(R1-R0), HH*.25), (R0+.75*(R1-R0), HH*.75), (R1, HH)) for i in range(N)]
    f = [(k*N+i, k*N+(i+1) % N, (k+1)*N+(i+1) % N, (k+1)*N+i) for k in range(3) for i in range(N)] + [tuple(range(N))[::-1]]
    smooth(mesh(v, f, ZINC, c, .008))
    for zz, r in ((HH, R1), (HH*.25, R0+.25*(R1-R0)), (HH*.75, R0+.75*(R1-R0))):
        bpy.ops.mesh.primitive_torus_add(major_radius=r, minor_radius=.011 if zz == HH else .006, major_segments=96, location=(0, 0, zz)); add(smooth(bpy.context.object), ZINC, c)
    tube([(-R1*math.cos(t), -.10 - .17*math.sin(t), HH*.93 - .26*math.sin(t)) for t in [i/20*math.pi for i in range(21)]], .008, ZINC, c)
    bpy.ops.mesh.primitive_cylinder_add(radius=R1*.93, depth=.01, vertices=96, location=(0, 0, HH*.8)); add(bpy.context.object, WATER, c)
    light(panes(-9, 9, -9, 9, 1, 1), (50, 0, -32), 2.35, '#fff9ec', .5, .42, '#fff9ee', size=20)
else:
    room('#c9c8c4', '#bdbcb8')
    RED = mat('#d8211d', .42, coat=.3); FOOT = mat('#171717', .8)
    def ring(g, across, down, H, wide=.098, high=.098):
        """A red ring around a button, `across` and `down` the screen in percent."""
        W = H * 780 / 1718; bpy.ops.mesh.primitive_torus_add(major_radius=1, minor_radius=.1, major_segments=96, minor_segments=20); o = bpy.context.object
        o.scale = (wide, high, .14); o.location = ((across/100 - .5)*W, -.088, .065 + H*(1 - down/100)); o.rotation_euler = (R(90), 0, 0); add(smooth(o), RED, g)
    def ladder(A, top, s, n=10):
        d = (top - A).normalized(); L = (top - A).length
        for q in (-1, 1): box((.045, .085, L), (A + top)/2 + s*q, RED, None, .008).rotation_euler = (top - A).to_track_quat('Z', 'Y').to_euler()
        for q in (-1, 1): box((.065, .105, .06), A + s*q + d*.03, FOOT, None, .01).rotation_euler = (top - A).to_track_quat('Z', 'Y').to_euler()
        for j in range(n): p = A + d*(L*(j + .8)/(n + .4)); rod(p - s, p + s, .021, RED)
    gx = -.12 if TALL else .95; H = 3.0; W = H * 780 / 1718
    if scene in ('phone', 'reset'):                                                                 # a ladder up to the buttons in the corner; the second one is there on purpose
        up = .40 if scene == 'reset' else 0; g = phone('screen' if scene == 'phone' else 'after-controls', gx, H)
        A = Vector((gx + W/2 + (.55 if TALL else .78), -1.75, 0)); B = Vector((gx + W/2 + (.10 if up else 0), -.27, 2.18 + up)); d = (B - A).normalized(); ladder(A, B + d*(.05 if up else .26), Vector((-d.y, d.x, 0)).normalized()*.21)
        if up: ring(g, 88.4, 8.4, H, .19, .11)
    elif scene == 'corners':                                                                        # the three I tap most, and a ladder far too short
        g = phone('before-home', gx, H); [ring(g, a, b, H) for a, b in ((91.4, 8.8), (91.4, 15.9), (7.95, 15.9))]
        A = Vector((gx + W/2 + (.40 if TALL else .52), -1.20, 0)); B = Vector((gx + W/2 - .02, -.40, .98)); d = (B - A).normalized(); ladder(A, B, Vector((-d.y, d.x, 0)).normalized()*.21, 3)
    elif scene == 'down':                                                                           # the buttons came down, so the ladder can lie on the floor
        g = phone('after-home', gx, H); [ring(g, a, 92.1, H) for a in (15.4, 41.4, 86.6)]
        ladder(Vector((gx - (1.20 if TALL else 1.05), -1.30, .05)), Vector((gx + (1.50 if TALL else 1.68), -.98, .05)), Vector((-.03, .21, 0)), 10)
    elif scene == 'twelve':                                                                         # all 12 screens, on the wall
        names = ['home', 'audio', 'device', 'settings', 'about', 'controls', 'add', 'pair', 'eq', 'presets', 'ub', 'profile']
        h = .94; dx, dz = (.62, 1.08) if TALL else (.72, 1.07); x0 = (0 if TALL else 1.30) - 1.5*dx
        for k, nm in enumerate(names): phone('after-' + nm, x0 + (k % 4)*dx, h, -.07, .28 + (2 - k//4)*dz, 0)
    elif scene == 'sliders':                                                                        # the round dial, and the sliders that replaced it
        h = 2.5 if not TALL else 2.35; dx = .70 if not TALL else .66; x0 = 1.22 if not TALL else 0
        for q, nm in ((-1, 'before-eq'), (1, 'after-eq')): phone(nm, x0 + q*dx, h)
    light(panes(-9, 9, -9, 9, 1, 1), (50, 0, -34), 3.0, '#fff4e2', .5, .62, '#f2f5ff', size=20)

if scene == 'shelf':
    p = R(7); cam = camera((0, -10*math.cos(p), 10*math.sin(p)), (0, 0, 0), 50); cam.type = 'ORTHO'; cam.ortho_scale = (390 if TALL else 1440)/U; res = (1170, 4500) if TALL else (2880, 1800)
elif TALL: camera((0, -11.5, 1.75), (0, 0, 2.55), {'letter': 110, 'apply': 110, 'seal': 110, 'back': 110, 'looks': 110, 'seats': 104, 'pipe': 118, 'receipts': 112, 'after': 112, 'twins': 112, 'penny': 112, 'deal': 112, 'change': 112}.get(scene, 112)); res = (1170, 2532)
else: camera((0, -9.6, 1.55), (0, 0, {'pipe': 1.98}.get(scene, 1.75)), 50); res = (2880, 1800)
sc.render.engine = 'CYCLES'; sc.cycles.samples = 48 if pct < 60 else 96; sc.cycles.use_denoising = True; sc.cycles.transparent_max_bounces = 16
p = bpy.context.preferences.addons['cycles'].preferences
try:
    p.compute_device_type = 'METAL'; p.get_devices()
    for dd in p.devices: dd.use = True
    sc.cycles.device = 'GPU'
except Exception as e: print('CPU', e)
if scene in PAGES or scene in ('pipe', 'receipts', 'after', 'twins', 'penny', 'deal', 'change', 'shelf', 'bank', 'hidden', 'score', 'slipped', 'five'): sc.view_settings.view_transform = 'Standard'  # AgX turns a lit marigold wall peach
else: sc.view_settings.view_transform = 'AgX'; sc.view_settings.look = 'AgX - Medium High Contrast'
sc.render.resolution_x, sc.render.resolution_y = res; sc.render.resolution_percentage = pct; sc.render.filepath = out
if ONLY:
    sc.render.use_persistent_data = True
    for name, gone, unseen in (('bare0', (0,), ()), ('bare1', (1,), ()), ('shade0', (), (0,)), ('shade1', (), (1,)), ('cut0', (), (1, 2, 3)), ('cut1', (), (0, 2, 3)), ('loose', (), (0, 1, 3))):
        for o, k in kind.items(): o.hide_render = k in gone; o.visible_camera = k not in unseen
        sc.render.film_transparent = 3 in unseen; sc.render.filepath = out.replace('.png', '-' + name + '.png'); bpy.ops.render.render(write_still=True)
else: bpy.ops.render.render(write_still=True)
