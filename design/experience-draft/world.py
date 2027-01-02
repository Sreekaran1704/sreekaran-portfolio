# The first screen of Experience: all three places as one miniature world on a table.
#   Blender -b -P world.py -- wide|tall out.png [percent]
import os, sys, random
HERE = os.path.dirname(os.path.abspath(__file__)); a_ = sys.argv[sys.argv.index('--') + 1:]; VIEW, OUT = a_[:2]; PCT = a_[2] if len(a_) > 2 else '100'
sys.argv = sys.argv[:sys.argv.index('--') + 1] + ['school', 'wide', OUT, PCT, '0']
src = open(os.path.join(HERE, 'models.py')).read()
head, rest = src.split('\nFH = 1.1;'); exec(head.replace("BLUE = mat('#2646cf'", "BLUE = mat('#4464e6'").replace("HERE = os.path.dirname(os.path.abspath(__file__))\n", '', 1))
build = ('FH = 1.1;' + rest.split('\nPANEL = []')[0]).replace("    box((BW + .7, D + .8, .06), (CX, FY - .05, .03), PLY, None, .004)\n", '')
from mathutils import noise
from bpy_extras.object_utils import world_to_camera_view
TALLV = VIEW == 'tall'; KF, DY = (.84, .07) if TALLV else (.92, .05); Y0 = D/2; shape = 'tall'      # 'tall' puts each model in the middle of its own origin
GROUND = .42                                          # top of the land
def place(name, at, turn, s=1):
    global scene
    scene = name; before = set(bpy.data.objects); exec(build, globals())
    if name != 'site':                                # windows in the side walls
        for sx in (-1, 1):
            for f in range(FL):
                for y in (-.22, .22): box((.02, .24, .42), (sx*(BW/2 + T + .004), y, GZ + f*FH + .56), CARD, None, .004); box((.03, .19, .37), (sx*(BW/2 + T + .004), y, GZ + f*FH + .56), mat('#2646cf', .3), None, .002)
    g = group((*at, GROUND - .05), (0, 0, turn)); g.scale = (s,)*3
    for o in set(bpy.data.objects) - before - {g}:
        if not o.parent: o.parent = g
        if o.type == 'LIGHT': o.data.energy *= .8
    return g

WOOD = mat('#d8b483', .7, grain=.05, size=30); SEA = mat('#5f7be4', .42, grain=.10, size=3.2, coat=.12); SAND = mat('#f4efe4', .95, grain=.08, size=30); GRASS = mat('#c3c9a0', 1, grain=.5, size=90)
ROAD = mat('#b4b2ae', .9, grain=.1, size=80); DASH = mat('#fbfaf6', .8); ROCK = mat('#b9aa98', .95, grain=.5, size=12); TRUNK = mat('#7a5638', .9)
LEAVES = [mat(t, .95, grain=.9, size=38) for t in ('#6d9a63', '#86a86c', '#5b8a68', '#a3b778')]; PALM = mat('#76a065', .7); GUL = mat('#dd7a5f', .95, grain=.9, size=38)

def blob(cx, cy, rx, ry, seed, rough=.10, n=3.0, k=140):
    p = []
    for i in range(k):
        t = 2*math.pi*i/k; c, s = math.cos(t), math.sin(t); r = (abs(c)**n + abs(s)**n)**(-1/n); w = 1 + rough*noise.noise(Vector((c*1.5 + seed, s*1.5, seed*.7))) + rough*.35*noise.noise(Vector((c*5 + seed, s*5, 2)))
        p.append((cx + rx*r*c*w, cy + ry*r*s*w))
    return p
def slab_(pts, z0, z1, side, top):                    # one sheet of card: plywood edge, coloured top
    n = len(pts); d = bpy.data.meshes.new('d'); d.from_pydata([(x, y, z) for z in (z0, z1) for x, y in pts], [], [tuple(range(n, 2*n))] + [(i, (i + 1) % n, n + (i + 1) % n, n + i) for i in range(n)])
    d.materials.append(side); d.materials.append(top); d.polygons[0].material_index = 1; o = bpy.data.objects.new('o', d); sc.collection.objects.link(o); return o
def land(cx, cy, rx, ry, seed, rot=0):
    def spin(p): c, s = math.cos(R(rot)), math.sin(R(rot)); return [(cx + (x - cx)*c - (y - cy)*s, cy + (x - cx)*s + (y - cy)*c) for x, y in p]
    for i, (g, top) in enumerate(((.42, SAND), (.22, SAND), (0, GRASS))): slab_(spin(blob(cx, cy, rx + g, ry + g, seed)), .10*i + .1, .10*(i + 1) + .1 + (.02 if i == 2 else 0), WOOD, top)
def hill(cx, cy, r, n, seed, top=None):
    for i in range(n): f = 1 - (i/n)**1.25; slab_(blob(cx + .06*i, cy + .05*i, r*f, r*.72*f, seed + i*.05, .22, 2), GROUND - .02 + i*.17, GROUND + .17*(i + 1) - .02, WOOD, top or GRASS)
def ground_path(pts, w, m, z, closed=False):
    c = bpy.data.curves.new('c', 'CURVE'); c.dimensions = '3D'; s = c.splines.new('NURBS'); s.points.add(len(pts) - 1); s.order_u = 4; s.use_endpoint_u = True; s.resolution_u = 14
    for p, q in zip(s.points, pts): p.co = (q[0], q[1], 0, 1)
    o = bpy.data.objects.new('c', c); sc.collection.objects.link(o); d = bpy.context.evaluated_depsgraph_get(); L = [v.co.copy() for v in o.evaluated_get(d).to_mesh().vertices]; bpy.data.objects.remove(o)
    def strip(a, b, w_, zz, mm):
        v = []; f = []
        for i in range(a, b):
            t = (L[min(i + 1, len(L) - 1)] - L[max(i - 1, 0)]).normalized(); s_ = Vector((-t.y, t.x, 0))*w_/2; v += [(*(L[i] + s_)[:2], zz), (*(L[i] - s_)[:2], zz)]
        mesh(v, [(2*i, 2*i + 1, 2*i + 3, 2*i + 2) for i in range(len(v)//2 - 1)], mm)
    strip(0, len(L), w + .1, z + .002, SAND); strip(0, len(L), w, z + .006, m)
    for i in range(3, len(L) - 4, 5): strip(i, i + 3, .035, z + .010, DASH)
    return L
def clump(seed, m, parts):                            # foam foliage, kept to copy
    random.seed(seed); obs = []
    for x, y, z, r in parts:
        bpy.ops.mesh.primitive_ico_sphere_add(radius=r, subdivisions=5, location=(0, 0, 0)); o = bpy.context.object
        for v in o.data.vertices: q = v.co.normalized(); v.co *= 1 + .17*noise.noise(q*3.2 + Vector((seed, x, z))) + .13*noise.noise(q*9 + Vector((seed, 0, 0))) + .07*noise.noise(q*24)
        o.location = (x, y, z); add(smooth(o), m); obs.append(o)
    return obs
def tree(kind, x, y, s, turn=0):
    g = group((x, y, GROUND), (0, 0, turn)); g.scale = (s,)*3
    if kind not in MADE:
        if kind.startswith('round'):
            i = int(kind[5:]); m = GUL if i == 9 else LEAVES[i % 4]; random.seed(i + 5); parts = [(0, 0, 1.2, .46)] + [(.34*math.cos(a), .34*math.sin(a), 1.05 + random.uniform(-.1, .28), random.uniform(.25, .36)) for a in [j*1.26 + i for j in range(5)]]
            o = clump(i, m, parts) + [rod((0, 0, 0), (0, 0, .95), .055, TRUNK)] + [rod((0, 0, .55), (.28*math.cos(a), .28*math.sin(a), 1.0), .025, TRUNK) for a in (1, 3, 5)]
        elif kind == 'pine':
            o = [rod((0, 0, 0), (0, 0, .4), .05, TRUNK)]
            for j in range(5): bpy.ops.mesh.primitive_cone_add(radius1=.44 - j*.07, radius2=.05, depth=.46, vertices=40, location=(0, 0, .5 + j*.25)); c = bpy.context.object; [setattr(v, 'co', v.co*(1 + .12*math.sin(7*math.atan2(v.co.y, v.co.x) + j))) for v in c.data.vertices]; o.append(add(smooth(c), LEAVES[2]))
        elif kind == 'bush': o = clump(3, LEAVES[1], [(0, 0, .12, .2), (.2, .05, .1, .15), (-.17, .06, .1, .16)])
        else:                                         # a toddy palm
            o = [tube([(0, 0, 0, 1.3), (.03, 0, .7, 1), (.0, .03, 1.4, .85), (.04, 0, 2.0, .8)], .05, TRUNK)]
            for j in range(15):
                a = j*2.4; e = .75 - j*.09; v = []; n = 7
                for i in range(n + 1): t = i/n; r = .62*t; z = 2.02 + math.sin(e)*r - .5*t*t*(.45 + j*.02); w = .10*math.sin(math.pi*min(1, t*.9 + .08)); ca, sa = math.cos(a), math.sin(a); rr = math.cos(e)*r; v += [(.04 + ca*rr - sa*w, sa*rr + ca*w, z - .02), (.04 + ca*rr, sa*rr, z + .015), (.04 + ca*rr + sa*w, sa*rr - ca*w, z - .02)]
                o.append(smooth(mesh(v, [q for i in range(n) for q in ((3*i, 3*i + 1, 3*i + 4, 3*i + 3), (3*i + 1, 3*i + 2, 3*i + 5, 3*i + 4))], PALM)))
        for q in o: q.parent = g
        MADE[kind] = o; return
    for q in MADE[kind]: c = bpy.data.objects.new('t', q.data); c.matrix_local = q.matrix_local.copy(); [c.modifiers.new(z.name, z.type) for z in ()]; sc.collection.objects.link(c); c.parent = g; c.location = q.location; c.rotation_euler = q.rotation_euler
MADE = {}
def gateway(x, y, turn, s):                           # the Warangal gate
    g = group((x, y, GROUND), (0, 0, turn)); g.scale = (s,)*3
    for k in (-1, 1):
        for dx, w in ((.62, .17), (.34, .13)): box((w, .18, 1.25), (k*dx, 0, .62), CARD, g, .01); box((w + .07, .22, .07), (k*dx, 0, .035), CARD, g, .008); box((w + .07, .22, .07), (k*dx, 0, 1.2), CARD, g, .008); box((w + .05, .2, .04), (k*dx, 0, .7), CARD, g, .006)
        mesh([(k*.28, -.08, 1.2), (k*.10, -.08, 1.2), (k*.28, -.08, .86), (k*.28, .08, 1.2), (k*.10, .08, 1.2), (k*.28, .08, .86)], [(0, 1, 2), (3, 4, 5), (1, 4, 5, 2), (0, 3, 4, 1)], CARD, g)
        rod((k*.55, 0, 1.6), (k*.55, 0, 1.68), .05, CARD, g); rod((k*.55, 0, 1.66), (k*.55, 0, 1.80), .022, CARD, g)
    box((1.72, .2, .11), (0, 0, 1.30), CARD, g, .01); box((1.52, .17, .09), (0, 0, 1.44), CARD, g, .01); box((1.66, .22, .06), (0, 0, 1.56), CARD, g, .01)
def charminar(x, y, turn, s):
    g = group((x, y, GROUND), (0, 0, turn)); g.scale = (s,)*3; b = box((1.0, 1.0, 1.05), (0, 0, .525), CARD, g, .01); b.modifiers.clear()
    for ax in (0, 90):
        c = box((.46, 1.4, .52), (0, 0, .24), CARD, g, .001, (0, 0, ax)); bpy.ops.mesh.primitive_cylinder_add(radius=.23, depth=1.4, vertices=48, location=(0, 0, .5), rotation=(R(90), 0, R(ax))); d = bpy.context.object; d.parent = g
        for q in (c, d): k = b.modifiers.new('h', 'BOOLEAN'); k.object = q; q.hide_render = True
    for p in b.data.polygons: p.use_smooth = False
    box((1.1, 1.1, .05), (0, 0, 1.06), CARD, g, .008); box((.86, .86, .24), (0, 0, 1.2), CARD, g, .008); box((1.02, 1.02, .05), (0, 0, 1.34), CARD, g, .008)
    for i in range(7):
        for sgn in (-1, 1): box((.05, .03, .15), (-.33 + i*.11, sgn*.435, 1.2), PLY, g, .003); box((.03, .05, .15), (sgn*.435, -.33 + i*.11, 1.2), PLY, g, .003)
    for i in (-1, 1):
        for j in (-1, 1):
            rod((i*.5, j*.5, 0), (i*.5, j*.5, 2.05), .105, CARD, g)
            for z in (.55, 1.06, 1.5, 1.85): rod((i*.5, j*.5, z), (i*.5, j*.5, z + .05), .145, CARD, g)
            bpy.ops.mesh.primitive_uv_sphere_add(radius=.125, location=(i*.5, j*.5, 2.12), segments=32, ring_count=16); o = bpy.context.object; o.scale.z = 1.15; add(smooth(o), CARD, g); rod((i*.5, j*.5, 2.2), (i*.5, j*.5, 2.4), .012, PLY, g)
def fountain(x, y, s):                                # Kansas City is full of them
    g = group((x, y, GROUND)); g.scale = (s,)*3; W_ = mat('#fdfdfd', .2)
    for r, z, h in ((.8, 0, .14), (.4, .42, .07), (.2, .74, .05)): bpy.ops.mesh.primitive_cylinder_add(radius=r, depth=h, vertices=72, location=(0, 0, z + h/2)); add(bpy.context.object, CARD, g); bpy.ops.mesh.primitive_cylinder_add(radius=r*.88, depth=.01, vertices=72, location=(0, 0, z + h + .003)); add(bpy.context.object, SEA, g)
    rod((0, 0, 0), (0, 0, .8), .07, CARD, g)
    for i in range(14): a = i/14*2*math.pi; tube([(math.cos(a)*r, math.sin(a)*r, z) for r, z in ((.02, .8), (.06, 1.12), (.2, 1.16), (.31, .9), (.36, .5))], .009, W_, g); tube([(math.cos(a)*r, math.sin(a)*r, z) for r, z in ((.36, .48), (.47, .5), (.58, .36), (.62, .14))], .009, W_, g)
def boulders(x, y, s, seed):                          # Hyderabad's stacked granite
    random.seed(seed)
    for dx, dy, z, r in ((0, 0, .28, .36), (.55, .1, .22, .3), (-.45, .15, .2, .27), (.22, .1, .72, .26), (.15, .1, 1.05, .17)):
        bpy.ops.mesh.primitive_ico_sphere_add(radius=r*s, subdivisions=4, location=(x + dx*s, y + dy*s, GROUND + z*s)); o = bpy.context.object
        for v in o.data.vertices: v.co *= 1 + .22*noise.noise(v.co*2.2/s + Vector((seed + dx*9, 0, 0)))
        o.scale.z = .85; add(smooth(o), ROCK)
def car(x, y, turn, tone, L=.42, bus=False):
    g = group((x, y, GROUND + .03), (0, 0, turn)); m = mat(tone, .35, coat=.4); gl = mat('#22303f', .15)
    if bus: box((.95, .32, .34), (0, 0, .26), m, g, .05); box((.84, .33, .11), (-.02, 0, .33), gl, g, .01); [box((.02, .335, .12), (-.3 + i*.17, 0, .33), m, g, .002) for i in range(5)]; L = .8
    else: box((L, .2, .1), (0, 0, .1), m, g, .03); box((L*.55, .18, .1), (-.02, 0, .19), gl, g, .035)
    for i in (-1, 1):
        for j in (-1, 1): rod((i*L*.32, j*(.15 if bus else .09), .05), (i*L*.32, j*(.17 if bus else .11), .05), .05, mat('#1b1b1c', .8), g)
def auto(x, y, turn):                                 # an auto-rickshaw
    g = group((x, y, GROUND + .03), (0, 0, turn)); box((.3, .2, .12), (-.02, 0, .12), mat('#f0b21e', .4), g, .03); box((.28, .2, .05), (-.03, 0, .3), mat('#17171a', .5), g, .025); [rod((i, j, .15), (i, j, .29), .008, mat('#17171a', .5), g) for i in (-.14, .09) for j in (-.085, .085)]; [rod((i, j - .012, .04), (i, j + .012, .04), .04, mat('#17171a', .8), g) for i, j in ((-.11, -.09), (-.11, .09), (.14, 0))]
def plane(x, y, z, turn, s):                          # the white airliner from the opening, on a wire
    g = group((x, y, z), (0, -7, turn)); g.scale = (s,)*3; w = mat('#fdfcf8', .35, coat=.4); b = mat('#233fba', .4, coat=.3)
    bpy.ops.mesh.primitive_uv_sphere_add(radius=1, segments=48, ring_count=32); o = bpy.context.object; o.scale = (1.3, .15, .16); add(smooth(o), w, g)
    def fin(v, m, t=.03): mesh(v, [tuple(range(len(v)))], m, g, t, .006)
    for k in (-1, 1): fin([(.28, k*.1, -.04), (-.12, k*.1, -.04), (-.62, k*1.2, .08), (-.42, k*1.2, .08)], w); fin([(-.92, k*.05, .04), (-1.16, k*.05, .04), (-1.34, k*.42, .07), (-1.2, k*.42, .07)], w); rod((-.02, k*.48, -.10), (-.3, k*.48, -.10), .07, b, g)
    fin([(-.82, 0, .1), (-1.2, 0, .08), (-1.42, 0, .56), (-1.24, 0, .56)], b); rod((x, y, .2), (x, y, z - .1*s), .012, mat('#b9bcc0', .3, .9))
    return g

# ---------- the map ----------
if TALLV: A, B_, C_ = (-.7, 8.6), (.75, .2), (-.4, -6.6); SEAB = (0, 1.0, 4.4, 11.6)
else: A, B_, C_ = (-5.5, -.3), (-.1, 2.2), (5.9, -1.9); SEAB = (.0, .1, 9.9, 6.0)
def rounded(cx, cy, w, h, r, k=10): return [(cx + sx*(w - r) + r*math.cos(t), cy + sy*(h - r) + r*math.sin(t)) for sx, sy, q in ((1, 1, 0), (-1, 1, 1), (-1, -1, 2), (1, -1, 3)) for t in [(q + i/k)*math.pi/2 for i in range(k + 1)]]
slab_(rounded(SEAB[0], SEAB[1], SEAB[2], SEAB[3], .5), -.16, .14, WOOD, SEA)
if TALLV:
    land(.0, 4.6, 3.55, 6.8, 2.0); land(-.2, -6.5, 3.5, 2.7, 5.0)
    road = ground_path([(-3.3, 6.0), (-1.5, 6.4), (1.6, 6.5), (3.1, 4.6), (3.0, 1.2), (2.2, -1.15), (-.4, -1.35), (-3.1, -1.2)], .52, ROAD, GROUND); r2 = ground_path([(-3.4, -8.25), (-1, -8.15), (1.2, -8.2), (3.0, -7.9)], .5, ROAD, GROUND)
else:
    land(-3.35, .8, 5.35, 3.75, 2.0, 11); land(6.15, -1.65, 2.75, 2.7, 5.0)
    road = ground_path([(-8.4, -2.25), (-6.2, -2.05), (-3.6, -2.15), (-2.6, -.7), (-1.1, .4), (.9, .3), (1.8, 1.0)], .55, ROAD, GROUND); r2 = ground_path([(3.7, -3.4), (5.1, -3.5), (7.0, -3.45), (8.7, -3.1)], .52, ROAD, GROUND)
SP = [(A, 8 if not TALLV else 6, 'school'), (B_, -2 if not TALLV else -6, 'site'), (C_, -10 if not TALLV else 5, 'lab')]
SC = .92
for (x, y), t, n in SP: place(n, (x, y), t, SC)
if TALLV: gateway(2.35, 7.6, -14, .8); charminar(-2.45, 1.0, 14, .62); boulders(-2.2, 3.0, .8, 3); fountain(2.4, -6.7, .6); hill(1.9, 10.2, 1.3, 5, 4); PL = (2.75, -2.6, 1.9, 205, .62)
else: gateway(-2.75, -1.35, 8, .85); charminar(-3.05, 2.0, 14, .8); boulders(1.15, 1.35, .6, 3); fountain(8.15, -2.5, .5); hill(-6.3, 3.2, 1.9, 6, 4); PL = (2.75, -.9, 2.9, -28, .85)
PP = plane(*PL)
if TALLV: car(-.2, 6.48, 3, '#f2b51d', bus=True); auto(1.0, -1.3, 185); car(-1.6, -1.3, 180, '#d5493a'); car(.6, -8.18, 0, '#fbfaf6'); car(-1.8, -8.17, 0, '#d5493a')
else: car(-5.0, -2.1, -2, '#f2b51d', bus=True); auto(-1.6, .1, 28); car(.3, .36, -4, '#d5493a'); car(5.5, -3.5, 0, '#d5493a'); car(7.4, -3.38, 8, '#fbfaf6')
# trees stand where nothing else does
def inside_(x, y):
    c, s = math.cos(R(-11)), math.sin(R(-11))
    if TALLV: return (abs(x/3.2)**3 + abs((y - 4.6)/6.4)**3 < 1) or (abs((x + .2)/3.15)**3 + abs((y + 6.5)/2.35)**3 < 1)
    u, v = x + 3.35, y - .8; u, v = u*c - v*s, u*s + v*c; return (abs(u/4.95)**3 + abs(v/3.35)**3 < 1) or (abs((x - 6.15)/2.4)**3 + abs((y + 1.65)/2.35)**3 < 1)
def free(x, y, r):
    if not inside_(x, y): return False
    for (bx, by), t, _n in SP:
        if abs(x - bx) < 2.15 + r*.6 and -1.9 - r < y - by < 1.05 + r: return False
    for p in road[::3] + r2[::3]:
        if (p.x - x)**2 + (p.y - y)**2 < (.38 + r*.5)**2: return False
    for px, py, pr in (((2.35, 7.6, .9), (-2.45, 1.0, .75), (-2.2, 3.0, .8), (2.4, -6.7, .7)) if TALLV else ((-2.75, -1.35, 1.0), (-3.05, 2.0, .95), (1.15, 1.35, .6), (8.15, -2.5, .6))):
        if (px - x)**2 + (py - y)**2 < (pr + r)**2: return False
    return all((x - q[0])**2 + (y - q[1])**2 > ((r + q[2])*.72)**2 for q in STOOD)
STOOD = []; rnd = random.Random(12)
for i in range(5200):
    x, y = rnd.uniform(-9, 9), rnd.uniform(-10, 12); us = y < -3.4 if TALLV else x > 3.4 and y < 1.2; big = i < 2600
    s = rnd.uniform(.72, 1.15) if big else rnd.uniform(.5, .8); r = .42*s if big else .16
    if not free(x, y, r) or len([q for q in STOOD if q[2] > .2]) > 74 and big: continue
    front = any(abs(x - b[0]) < 2.6 and 0 < b[1] - y < 4.6 for b, _t, _n in SP)     # nothing tall in front of a building
    if front and big: continue
    kind = 'bush' if not big else rnd.choice(('pine', 'pine', 'round1', 'round3', 'round2')) if us else rnd.choice(('palm', 'palm', 'round0', 'round1', 'round2', 'round3', 'round9'))
    STOOD.append((x, y, r)); tree(kind, x, y, s*(.85 if kind == 'palm' else 1), rnd.uniform(0, 360))
print('TREES', len(STOOD))

# ---------- the table, the light, the camera ----------
TABLE = mat('#ffffff', .95, grain=.04, size=20); mesh([(-90, -90, -.17), (90, -90, -.17), (90, 90, -.17), (-90, 90, -.17)], [(0, 1, 2, 3)], TABLE)
l = bpy.data.lights.new('sun', 'SUN'); l.energy = 3.9; l.color = lin('#ffe9c8'); l.angle = R(1.1); o = bpy.data.objects.new('sun', l); o.rotation_euler = (R(63), 0, R(-46)); sc.collection.objects.link(o)
w = bpy.data.worlds.new('w'); sc.world = w; w.use_nodes = True; b = w.node_tree.nodes['Background']; b.inputs[0].default_value = (*lin('#f6f8ff'), 1); b.inputs[1].default_value = .8
pitch = R(25.5 if TALLV else 19); dist = 46; aim = Vector((0, 0, 0)); W_ = 8.4 if TALLV else 19.7*1.3125
c = camera(aim + Vector((0, -math.cos(pitch), math.sin(pitch)))*dist, aim, 36*dist/W_); c.clip_end = 300; c.shift_y = .39 if TALLV else .165/1.3125
c.dof.use_dof = True; c.dof.focus_distance = dist - (.5 if TALLV else 1.2); c.dof.aperture_fstop = .55 if TALLV else .42
bpy.context.view_layer.update()
res = (1170, 2532) if TALLV else (3024, 1440); sc.render.resolution_x, sc.render.resolution_y = res
for (x, y), t, n in SP:
    for h in (.4, {'school': 4.5, 'site': 4.0, 'lab': 1.95}[n]): p_ = world_to_camera_view(sc, sc.camera, Vector((x, y - .5, h))); print('AT', n, h, round(p_.x*100, 1), round(100 - p_.y*100, 1))
sc.render.engine = 'CYCLES'; sc.cycles.samples = 32 if int(PCT) < 50 else 80; sc.cycles.use_denoising = True; sc.cycles.transparent_max_bounces = 24
p = bpy.context.preferences.addons['cycles'].preferences; p.compute_device_type = 'METAL'; p.get_devices()
for dd in p.devices: dd.use = True
sc.cycles.device = 'GPU'; sc.view_settings.view_transform = 'AgX'; sc.view_settings.look = 'AgX - Base Contrast'; sc.view_settings.exposure = 1.0
print('VIEW', sc.view_settings.view_transform, sc.view_settings.look, sc.display_settings.display_device, [(l.name, round(l.energy, 1)) for l in bpy.data.lights]); sc.render.resolution_percentage = int(PCT); sc.render.filepath = OUT; bpy.ops.render.render(write_still=True)
