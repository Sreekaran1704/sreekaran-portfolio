# Three places I worked, as white card models with the front wall off. The open room is painted blue and has me in it.
#   Blender -b -P models.py -- school|site|lab wide|tall|close|door out.png [percent] [room]
import os, sys, random
HERE = os.path.dirname(os.path.abspath(__file__))
src = open(os.path.join(HERE, '../projects-draft/rooms.py')).read().split("\ndef room(wall")
tools = src[1].split("\nif scene == 'shelf':")[0]
exec(src[0].replace('os.path.dirname(os.path.abspath(__file__))', 'HERE_') if False else src[0]); exec('def room(wall' + tools)
nums = [int(a) for a in sys.argv[sys.argv.index('--') + 4:]]; pct = nums[0] if nums else 100; OPEN = nums[1] if len(nums) > 1 else 0
HAND = os.path.join(HERE, '../a24-draft/hand.ttf'); random.seed(4)
CARD = mat('#f3f0e9', .92, grain=.05, size=40); PLY = mat('#d8b483', .7, grain=.05, size=60); CORE = mat('#a77b4b', .8)
BLUE = mat('#2646cf', .85, grain=.05, size=40); _m = {}
def P(tone, rough=.7): return _m.setdefault((tone, rough), mat(tone, rough)) if LIT else CARD
D = 1.0; Y0 = -1.5; T = .05; LIT = False; X = Z = 0
def W(x, y, z): return (X + x, Y0 - .034 - y*.96, Z + z)            # room coordinates: middle, out from the back wall, up
def V(x, y, z): return (X + x, Y0 - y, Z + z)
def B(size, at, m, r=.006, rot=(0, 0, 0)): return box(size, W(*at), m, None, r, rot)
def R_(a, b, r, m): return rod(W(*a), W(*b), r, m)
def wall(size, at):                                      # white card on a plywood core, cut edge to the front
    x, y, z = size; box(size, at, CARD, None, .004)
    f = at[1] - y/2
    thin = x < z
    for k, m in ((.84, PLY), (.22, CORE)): box((x*k if thin else x - .002, .004, z if thin else z*k), (at[0], f - .002 - (.002 if m is CORE else 0), at[2] - (.001 if thin else 0)), m, None, .0005)
KF = 1; DY = 0                                            # the world looks down on them, so they stand smaller and further out there
def cut(name, x, y, foot, k=.0040, flip=1, base=166):
    k *= KF; y += DY    # a paper figure: `base` is the drawing's height that touches `foot`
    if not LIT: return
    m = bpy.data.materials.new('cut'); m.use_nodes = True; t = m.node_tree; i = t.nodes.new('ShaderNodeTexImage'); i.image = bpy.data.images.load(os.path.join(HERE, 'cut', name + '.png')); i.image.alpha_mode = 'CHANNEL_PACKED'; b = t.nodes['Principled BSDF']
    b.inputs['Roughness'].default_value = .9; t.links.new(i.outputs['Color'], b.inputs['Base Color']); t.links.new(i.outputs['Alpha'], b.inputs['Alpha'])
    w, h = 300*k/2, 250*k; top = foot + (base + 62)*k
    for d in (0, .006, .012):
        o = mesh([W(x - w*flip, y - d, top - h), W(x + w*flip, y - d, top - h), W(x + w*flip, y - d, top), W(x - w*flip, y - d, top)], [(0, 1, 2, 3)], m); uv = o.data.uv_layers.new()
        for l, c in zip(uv.data, ((0, 0), (1, 0), (1, 1), (0, 1))): l.uv = c
def say(body, size, at, tone, font=HAND):
    if not LIT: return
    t = text(body, size, W(*at), P(tone), font); t.data.extrude = .001; return t
def desk(x, y, w, h=.36, d=.3): B((w, d, .03), (x, y, h), P('#c48a4f')); B((w - .06, d - .05, h - .02), (x, y, h/2 - .01), P('#9c3a2c'))
def table(x, y, w, h=.36, d=.3):
    B((w, d, .025), (x, y, h), P('#c48a4f'))
    for i in (-1, 1):
        for j in (-1, 1): R_((x + i*(w/2 - .03), y + j*(d/2 - .03), 0), (x + i*(w/2 - .03), y + j*(d/2 - .03), h), .011, P('#3a2a20'))
def chair(x, y):
    m = P('#c48a4f'); B((.16, .16, .016), (x, y, .2), m); B((.016, .15, .14), (x - .075, y, .36), m)
    for i in (-1, 1):
        for j in (-1, 1): R_((x + i*.07, y + j*.065, 0), (x + i*.07, y + j*.065, .42 if i < 0 else .2), .008, m)
def sheet(x, y, z, a=0, tone='#fffdf6', w=.13, h=.17): B((w, h, .004), (x, y, z), P(tone), .001, (0, 0, a))
def frame(x, z, w, h, tone='#fffaf0'): B((w + .03, .02, h + .03), (x, .01, z), P('#3a2a20'), .003); B((w, .01, h), (x, .022, z), P(tone), .001)
def line(pts, r, tone, y=.034): tube([W(x, y, z) for x, z in pts for _ in (0, 1, 2)], r, P(tone))
def hat(x, y, z, tone, s=1):
    bpy.ops.mesh.primitive_uv_sphere_add(radius=.055*s, location=W(x, y, z), segments=32, ring_count=16); o = bpy.context.object; o.scale = (1, 1.15, .9); add(smooth(o), P(tone, .35))
    bpy.ops.mesh.primitive_cylinder_add(radius=.068*s, depth=.008, location=W(x, y, z - .012), vertices=48); add(bpy.context.object, P(tone, .35))
GOLD = '#f0a81e'; INKY = '#191919'

def ads():  # the same ad on two screens, but for one line; 15 areas each
    for x, more in ((.05, 0), (1.15, 1)):
        for i in range(15): B((.05, .03, .05), (x - .24 + (i % 5)*.12, .015, .93 - (i//5)*.1), P('#fffaf0')); mesh([W(x - .27 + (i % 5)*.12, .032, .955 - (i//5)*.1), W(x - .21 + (i % 5)*.12, .032, .955 - (i//5)*.1), W(x - .24 + (i % 5)*.12, .032, .985 - (i//5)*.1)], [(0, 1, 2)], P('#d5493a'), None, .03)
        table(x, .5, .82, .2, .36); B((.74, .3, .44), (x, .5, .435), P('#8f4a2c', .4), .04); B((.52, .02, .36), (x - .07, .65, .435), P(INKY, .3), .03); B((.47, .012, .31), (x - .07, .663, .435), P('#fffaf0', .4), .03)
        for i, w in enumerate((.34, .26, .31)): B((w, .004, .012), (x - .07 - (.34 - w)/2, .671, .55 - i*.045), P(INKY), .001)
        for z in (.53, .43): R_((x + .285, .64, z), (x + .285, .675, z), .024, P('#e8dcc4'))
        for s in (-1, 1): R_((x + s*.02, .45, .65), (x + s*.17, .42, .86), .004, P('#b9bcc0'))
        if more: B((.47, .006, .095), (x - .07, .672, .345), P(GOLD), .002); say('Last date', .085, (x - .07, .677, .345), INKY)
    cut('ads', -1.1, .66, 0); chair(-1.55, .3) if not LIT else None
def marks():  # one reviewer, three empty chairs, one close call
    frame(.36, .76, .62, .36); [B((w, .006, .05), (x, .03, z), P(t), .002) for x, z, w, t in ((.2, .86, .2, '#2646cf'), (.36, .76, .24, GOLD), (.52, .66, .18, '#2646cf'))]; B((.008, .006, .36), (.36, .034, .76), P(INKY), .001)
    for x in (.16, .42, .68): chair(x, .45)
    cut('marks', -.46, .46, .36, .0040, 1, 104); desk(-.46, .62, .72)
    for i in range(7): sheet(-.72 + (i % 2)*.01, .62, .38 + i*.006, i*7)
def savings():  # a year of shopping on one long bill
    B((.62, .14, .02), (.46, .07, .72), P('#c48a4f'))
    for x, r, h, t in ((.24, .055, .16, '#fffaf0'), (.39, .04, .21, '#d5493a'), (.54, .065, .13, '#fffaf0'), (.69, .045, .18, '#e8dcc4')): R_((x, .08, .73), (x, .08, .73 + h), r, P(t, .3))
    cut('savings', -.5, .46, .36, .0040, 1, 104); desk(-.4, .62, .86)
    prof = [(-.28, .38), (.04, .38), (.09, .36), (.105, .30), (.105, .08), (.13, .022), (.2, .008), (.62, .008), (.68, .03), (.69, .075), (.65, .1), (.61, .08)]
    for (a, b), (c, d) in zip(prof, prof[1:]): mesh([W(a, .53, b), W(c, .53, d), W(c, .72, d), W(a, .72, b)], [(0, 1, 2, 3)], P('#fffdf6'), None, .003)
    mesh([W(.109, .53, .27), W(.109, .53, .15), W(.109, .72, .15), W(.109, .72, .27)], [(0, 1, 2, 3)], P(GOLD), None, .004)
    for i in range(8): B((.012, .13 - (i % 3)*.03, .002), (.2 + i*.05, .62, .012), P(INKY), .0005)
def python():
    frame(.36, .78, .86, .3, '#1c2a25'); say('print("hello")', .125, (.36, .03, .78), '#fffaf0'); desk(-.5, .34, .66, .3); cut('python', -.5, .44, .3 if False else .02, .0040)
    for x, n in ((.2, 'plaits'), (.62, 'boy')): cut(n, x, .84 if x < .4 else .80, .0, .0042, 1, 110)
    for x in (.2, .62): B((.3, .14, .2), (x, .9 if not LIT else .95, .1), P('#c48a4f')) if not LIT else None
def fees():
    m = P('#7f93a6', .4); B((.34, .36, .92), (.62, .2, .46), m, .01)
    for z in (.16, .45, .78): B((.3, .02, .25), (.62, .385, z), m, .008); B((.1, .02, .02), (.62, .4, z + .04), P('#e8dcc4', .3))
    B((.3, .26, .03), (.62, .5, .52), m); B((.3, .02, .17), (.62, .63, .55), m); [B((.26, .006, .16), (.62, .42 + i*.035, .6), P('#fffdf6'), .001, (8, 0, 0)) for i in range(6)]
    cut('fees', -.28, .55, 0, .0042, 1, 148)
    for i in range(16): sheet(random.uniform(-.85, .36), random.choice((.25, .78, .86)), .004 + i*.002, random.uniform(-70, 70))
def bids():  # the day we saw old prices would mislead us
    frame(1.44, .72, .72, .46); line(((1.16, .56), (1.28, .62), (1.39, .68), (1.47, .78)), .011, INKY); line(((1.47, .78), (1.56, .68), (1.70, .57)), .016, GOLD); B((.006, .006, .38), (1.13, .032, .72), P(INKY), .001); B((.62, .006, .006), (1.44, .032, .53), P(INKY), .001)
    table(-.06, .62, 2.3, .34, .44)
    # the hill that broke the old prices
    n = 26; v = []; hh = lambda i, j: .2*math.exp(-((i/n - .68)**2*16 + (j/n - .4)**2*9)) + .05*math.exp(-((i/n - .2)**2*30 + (j/n - .6)**2*12)) + .01
    v = [W(.05 + i/n*.74, .44 + j/n*.36, .355 + round(hh(i, j)/.022)*.022) for i in range(n + 1) for j in range(n + 1)]
    mesh(v, [(i*(n+1) + j, (i+1)*(n+1) + j, (i+1)*(n+1) + j + 1, i*(n+1) + j + 1) for i in range(n) for j in range(n)], P('#d8b483'), None, .01)
    for x, y, z in ((.14, .7, .385), (.25, .6, .43), (.36, .73, .385)): B((.055, .055, .05), (x, y, z), P('#fffaf0'), .002); B((.065, .065, .012), (x, y, z + .03), P('#d5493a'), .002)
    cut('desk', -.95, .36, .34, .0040, 1, 104); cut('man', -.42, .3, .34, .0040, -1, 100); cut('woman', .86, .3, .34, .0040, 1, 100); hat(-.68, .7, .37, GOLD)
def clean():
    frame(.05, .7, .5, .5); B((.5, .008, .1), (.05, .03, .9), P(GOLD), .001); say('Cost =', .1, (.05, .037, .9), INKY)
    for i in range(3): B((.36 - i*.04, .004, .01), (.05 - i*.02, .03, .76 - i*.08), P(INKY), .001)
    for z in (.42, .74): B((.42, .18, .02), (.64, .09, z), P('#c48a4f')); [B((.055, .15, .22), (.49 + i*.062, .09, z + .12), P(('#fffaf0', '#7f93a6', '#d5493a')[i % 3]), .004) for i in range(6)]
    cut('pin', -.48, .4, 0)
    for i in range(12): sheet(random.uniform(-.2, .85), random.uniform(.5, .85), .004 + i*.002, random.uniform(-60, 60))
def ceo():
    frame(.0, .76, .66, .4); [B((.1, .008, h), (x, .03, .58 + h/2), P('#2646cf'), .001) for x, h in ((-.22, .24), (-.07, .31), (.23, .27))]; B((.1, .008, .06), (.08, .03, .61), P(GOLD), .001)
    desk(0, .6, 1.5, .34); cut('desk', -.52, .4, .34, .0040, 1, 104); cut('man', .52, .4, .34, .0038, 1, 96); sheet(-.05, .6, .36, 20)
def hire():
    B((1.06, .03, .03), (.36, .03, .97), P('#3a2a20'))
    for i in range(10):
        R_((-.10 + i*.103, .03, .96), (-.10 + i*.103, .09, .96), .006, P('#3a2a20')); hat(-.10 + i*.103, .09, .91, GOLD, .68) if i < 9 else None
    B((.46, .03, .80), (.5, .015, .40), P('#3a2a20')); B((.38, .02, .74), (.5, .03, .37), P('#fffaf0')); cut('manfull', .5, .2, 0, .0037); cut('hat', -.56, .5, 0, .0040)
def video():
    table(-.2, .5, 1.0, .34, .32); B((.7, .03, .42), (-.2, .44, .63), P(INKY, .3), .01); B((.66, .01, .38), (-.2, .46, .63), P('#fffaf0', .4), .004); B((.05, .05, .1), (-.2, .44, .38), P(INKY))
    for x, z, w, t in ((-.36, .52, .24, '#2646cf'), (-.16, .52, .12, GOLD), (.0, .52, .16, '#2646cf'), (-.3, .48, .3, '#d5493a')): B((w, .004, .03), (x, .467, z), P(t), .001)
    line(((-.0, .6), (-.0, .7), (.06, .75), (.12, .7), (.12, .6)), .006, INKY, .467); cut('edit', -.34, .74, .17, .0038, 1, 120); R_((-.34, .74, .15), (-.34, .74, .175), .13, P('#d5493a')); [R_((-.34 + .1*math.cos(q), .74 + .1*math.sin(q), 0), (-.34 + .07*math.cos(q), .74 + .07*math.sin(q), .16), .012, P('#3a2a20')) for q in (.8, 2.4, 3.9, 5.5)]
    top = (.6, .5, .5); [R_(top, (.6 + dx, .5 + dy, 0), .01, P(INKY)) for dx, dy in ((-.16, .1), (.16, .1), (0, -.16))]; B((.26, .13, .17), (.62, .5, .6), P(INKY, .35), .012); R_((.5, .5, .6), (.4, .5, .6), .055, P('#3a2a20', .3)); R_((.56, .44, .74), (.56, .56, .74), .06, P('#d5493a', .4)); R_((.69, .44, .72), (.69, .56, .72), .045, P('#d5493a', .4))
def jam():
    table(-.1, .55, .9, .3, .36); B((.66, .34, .28), (-.1, .55, .45), P('#dfe3e6', .4), .03); B((.52, .02, .03), (-.1, .725, .5), P(INKY), .004); B((.05, .02, .03), (.15, .725, .6), P(GOLD, .3), .01)
    q = [(-.3, .5), (.1, .5), (.12, .3), (.04, .26), (-.03, .31), (-.12, .25), (-.2, .3), (-.3, .27)]; mesh([W(x, .75 + .02*(i % 2), z) for i, (x, z) in enumerate(q)], [tuple(range(8))], P('#fffdf6'), None, .003)
    cut('jam', -.1, .3, .39, .0040, 1, 92); cut('womanfull', .66, .5, 0, .0040); frame(-.68, .75, .26, .34)
    for i in range(4): B((.18, .004, .01), (-.68, .03, .84 - i*.06), P(INKY), .001)
    for i in range(6): sheet(-.3 + i*.13, .85, .004 + i*.002, i*31)
def dots():  # the one dot that doesn't fit
    frame(.02, .74, .6, .42); line(((-.22, .6), (.24, .88)), .007, INKY)
    for x, z in ((-.18, .64), (-.09, .67), (0, .76), (.09, .77), (.18, .86)): R_((x, .03, z), (x, .045, z), .02, P('#2646cf'))
    R_((.18, .03, .63), (.18, .05, .63), .03, P(GOLD)); desk(0, .62, 1.5, .34); B((.3, .2, .012), (.12, .62, .365), P('#b9bcc0', .3)); B((.3, .012, .2), (.12, .52, .46), P('#b9bcc0', .3)); cut('point', -.52, .42, .34, .0040, 1, 104); cut('man', .56, .42, .34, .0038, 1, 96)

FH = 1.1; BW = 3.9; CX = 0 if shape in ('tall', 'fronttall') else {'lab': 1.22}.get(scene, 1.62); HW = BW/4
PLAN = {'school': [(0, 2, BW, ads), (-HW, 1, BW/2, marks), (HW, 1, BW/2, savings), (-HW, 0, BW/2, python), (HW, 0, BW/2, fees)],
        'site': [(0, 2, BW, bids), (-HW, 1, BW/2, clean), (HW, 1, BW/2, ceo), (-HW, 0, BW/2, hire), (HW, 0, BW/2, video)], 'lab': [(-HW, 0, BW/2, jam), (HW, 0, BW/2, dots)]}[scene]
GZ = .09; FL = 1 if scene == 'lab' else 3; TOP = GZ + FL*FH; FY = Y0 - D/2
def shell():
    box((BW + .7, D + .8, .06), (CX, FY - .05, .03), PLY, None, .004)
    for f in range(FL + 1): wall((BW + .1 + (.16 if scene == 'site' else 0), D, T), (CX, FY, GZ + f*FH - T/2 + .01))
    for s in (-1, 1): wall((T, D, FL*FH), (CX + s*(BW/2 + T/2), FY, GZ + FL*FH/2))
    for f in range(min(FL, 2)): wall((T, D, FH - T), (CX, FY, GZ + f*FH + FH/2))
    box((BW, .03, FL*FH), (CX, Y0 + .015, GZ + FL*FH/2), CARD)
    if scene == 'school':
        h = .78; a = math.atan2(h, BW/2 + .12); L = math.hypot(h, BW/2 + .12)
        mesh([(CX - BW/2 - .1, Y0 - .1, TOP), (CX + BW/2 + .1, Y0 - .1, TOP), (CX, Y0 - .1, TOP + h*1.0), (CX - BW/2 - .1, Y0 - D + .04, TOP), (CX + BW/2 + .1, Y0 - D + .04, TOP), (CX, Y0 - D + .04, TOP + h*1.0)], [(0, 1, 2), (3, 4, 5)], CARD, None, .03)
        for s in (-1, 1): box((L + .03, D + .12, .04), (CX + s*(BW/4 + .06), FY, TOP + h/2 + .01), CARD, None, .004, (0, s*math.degrees(a), 0)); box((L + .03, .004, .026), (CX + s*(BW/4 + .06), FY - D/2 - .063, TOP + h/2 + .01), PLY, None, .001, (0, s*math.degrees(a), 0))
        y = Y0 - D; rod((CX, y + .03, TOP + .34), (CX, y - .03, TOP + .34), .17, CARD, None, 64); [box((.008, .006, .03), (CX + .13*math.sin(R(k*30)), y - .034, TOP + .34 + .13*math.cos(R(k*30))), CORE, None, .001, (0, k*30, 0)) for k in range(12)]
        box((.012, .008, .11), (CX, y - .036, TOP + .385), CORE, None, .001); box((.012, .008, .08), (CX + .035, y - .036, TOP + .34), CORE, None, .001, (0, 90, 0))
        rod((CX, FY, TOP + h), (CX, FY, TOP + h + .36), .012, PLY); rod((CX, Y0 - .02, TOP + h + .03), (CX, Y0 - D - .065, TOP + h + .03), .022, PLY); mesh([(CX + .01, FY, TOP + h + .35), (CX + .3, FY + .03, TOP + h + .33), (CX + .24, FY, TOP + h + .26), (CX + .3, FY - .02, TOP + h + .19), (CX + .01, FY, TOP + h + .18)], [(0, 1, 2, 3, 4)], mat('#233fba', .8), None, .006)
    if scene == 'site':  # still going up
        for i in range(8):
            for y in (Y0 - .12, Y0 - D + .1): rod((CX - BW/2 + .1 + i*(BW - .2)/7, y, TOP), (CX - BW/2 + .1 + i*(BW - .2)/7, y, TOP + .2 + .07*((i*3) % 4)), .009, CORE)
        x = CX + 1.25; y = FY + .1; ht = 1.45; q = .09
        for a in (-q, q):
            for b in (-q, q): rod((x + a, y + b, TOP), (x + a, y + b, TOP + ht), .012, PLY)
        for i in range(9):
            z = TOP + i*ht/9; s = 1 if i % 2 else -1
            for b in (-q, q): rod((x - q*s, y + b, z), (x + q*s, y + b, z + ht/9), .007, PLY); rod((x + b, y - q*s, z), (x + b, y + q*s, z + ht/9), .007, PLY)
        z = TOP + ht
        for dz, yy in ((0, -.06), (0, .06), (.12, 0)): rod((x - 2.5, y + yy, z + dz), (x + .8, y + yy, z + dz), .011, PLY)
        for i in range(22): u = x - 2.5 + i*.15; rod((u, y - .06, z), (u + .075, y, z + .12), .006, PLY); rod((u + .075, y, z + .12), (u + .15, y - .06, z), .006, PLY)
        box((.3, .2, .22), (x + .65, y, z - .1), CARD); rod((x, y, z + .1), (x, y, z + .4), .014, PLY); rod((x, y, z + .4), (x - 2.0, y, z + .12), .005, CORE); rod((x, y, z + .4), (x + .7, y, z + .12), .005, CORE)
        u = x - 1.75; rod((u, y, z), (u, y, TOP + .78), .006, CORE); [box((.13, .12, .07), (u - .21 + .14*i + .07*(j % 2), y, TOP + .5 + j*.075), mat('#233fba', .8), None, .006) for j in range(3) for i in range(3)]; rod((u, y, TOP + .8), (u - .2, y, TOP + .7), .005, CORE); rod((u, y, TOP + .8), (u + .2, y, TOP + .7), .005, CORE)
        for px in (-BW/2 - .42, -BW/2 - .14):  # scaffolding
            for py in (Y0 - D + .05, Y0 - D + .4): rod((CX + px, py, .06), (CX + px, py, TOP + .3), .012, PLY)
        for f in range(4): box((.34, .42, .02), (CX - BW/2 - .28, Y0 - D + .22, GZ + .5 + f*.9), PLY, None, .003); rod((CX - BW/2 - .42, Y0 - D + .05, GZ + .5 + f*.9), (CX - BW/2 - .14, Y0 - D + .05, GZ + 1.3 + f*.9), .008, PLY) if f < 3 else None
    if scene == 'lab':
        wall((BW + .5, D + .3, .07), (CX, FY - .05, TOP + .05))
        for i in range(4): box((.5, .34, .1), (CX - 1.3 + i*.87, FY, TOP + .13), CARD)
shell()
SUNS = {}
for i, (x, f, w, fill_) in enumerate(PLAN):
    LIT = i == OPEN; X = CX + x; Z = GZ + f*FH + .012
    if LIT:
        h = FH - T; L0 = -w/2 + (0 if x - w/2 <= -BW/2 + .01 else T/2); L1 = w/2 - (0 if x + w/2 >= BW/2 - .01 else T/2)
        mesh([V(L0, .034, 0), V(L1, .034, 0), V(L1, .034, h), V(L0, .034, h)], [(0, 1, 2, 3)], BLUE); [mesh([V(e, .034, 0), V(e, D - .006, 0), V(e, D - .006, h), V(e, .034, h)], [(0, 1, 2, 3)], BLUE) for e in (L0 + .002, L1 - .002)]
        mesh([V(L0, .004, .001), V(L1, .004, .001), V(L1, D - .006, .001), V(L0, D - .006, .001)], [(0, 1, 2, 3)], PLY)
        for k in ((-.5, .5) if w > 3 else (0,)):
            l = bpy.data.lights.new('lamp', 'AREA'); l.shape = 'RECTANGLE'; l.size = 1.5; l.size_y = .5; l.energy = {'lab': 9}.get(scene, 11); l.color = lin('#ffe3b5'); o = bpy.data.objects.new('lamp', l); o.location = W(k*1.9, .72, FH - T - .03); sc.collection.objects.link(o)
    fill_()
PANEL = []
if shape in ('front', 'fronttall'):  # the front wall alone, closed; the page swings it open on its hinge (lib/models.js)
    LIT = False; before = set(bpy.data.objects); fy = Y0 - D - .035; FW = BW + .1; fh = FL*FH
    bm = box((FW, .05, fh), (CX, fy, GZ + fh/2), CARD, None, .003); bm.modifiers.clear(); [setattr(q, 'use_smooth', False) for q in bm.data.polygons]
    def hole(x, z, w, h, nx=2, nz=2, door=False):
        c = box((w, .3, h), (CX + x, fy, z), CARD, None, .002); k = bm.modifiers.new('h', 'BOOLEAN'); k.object = c; k.operation = 'DIFFERENCE'; c.hide_render = True
        if door: [box((w/2 - .015, .03, h - .02), (CX + x + q*w/4, fy, z), PLY, None, .004) for q in (-1, 1)]; return
        for a in range(1, nx): box((.022, .03, h), (CX + x - w/2 + w*a/nx, fy, z), CARD, None, .002)
        for a in range(1, nz): box((w, .03, .022), (CX + x, fy, z - h/2 + h*a/nz), CARD, None, .002)
    if scene == 'school':
        for f in range(3):
            for a in range(5): hole((a - 2)*.74, GZ + f*FH + (.56 if f or a != 2 else .40), .42 if f or a != 2 else .6, .56 if f or a != 2 else .8, door=not f and a == 2)
    elif scene == 'site':  # no glass yet
        for f in range(3):
            for a in range(4): hole((a - 1.5)*.94, GZ + f*FH + .55, .7, .74, 1, 1)
        for z in (GZ + FH, GZ + 2*FH): box((FW, .012, .03), (CX, fy - .03, z), PLY, None, .002)
    else:
        for x in (-1.3, 1.3): hole(x, GZ + .6, 1.05, .6, 4, 1)
        hole(0, GZ + .44, .78, .88, door=True)
    PANEL = [o for o in bpy.data.objects if o not in before]
    for o in bpy.data.objects:
        if o not in PANEL and o.type not in ('LIGHT', 'CAMERA'): o.visible_camera = False
    sc.render.film_transparent = True

if not PANEL: pass
WALL = mat('#fbfaf6', .95, grain=.05, size=24)
mesh([(-16, 0, 0), (16, 0, 0), (16, -16, 0), (-16, -16, 0)], [(0, 1, 2, 3)], WALL); mesh([(-16, 0, 0), (16, 0, 0), (16, 0, 14), (-16, 0, 14)], [(3, 2, 1, 0)], WALL)
if PANEL: [setattr(o, 'visible_camera', False) for o in bpy.data.objects if o not in PANEL and o.type == 'MESH']
def leaves(x, y):  # morning sun through a neem tree: loose sprays of long leaves, nothing repeated
    a = np.ones(x.shape, bool); random.seed(21)
    for b in range(34):
        bx, by, an = random.uniform(-10, 6), random.uniform(.5, 8), random.uniform(-1.9, -.5); n = random.randint(9, 17)
        for i in range(n):
            t = i*random.uniform(.10, .15); s = random.choice((-1, 1)); lx = bx + t*math.cos(an); ly = by + t*math.sin(an); la = an + s*random.uniform(.35, 1.0); l = random.uniform(.16, .34); k = random.uniform(.05, .085)
            u = (x - lx)*math.cos(la) + (y - ly)*math.sin(la); v = -(x - lx)*math.sin(la) + (y - ly)*math.cos(la) + .5*(u - l)**2; a &= ((u - l)/l)**2 + (v/k)**2 > 1
    return a
ALL = panes(-20, 20, -20, 20, 1, 1)
if scene == 'school': light(leaves, (57, 0, -44), 3.6, '#fff0d6', 1.3, .62, '#f3f6ff', 20, (-1, 0, 2.5))      # morning
elif scene == 'site': light(ALL, (52, 0, 34), 3.5, '#fffaf0', .5, .66, '#eef3ff', 20)                          # noon
else: light(ALL, (74, 0, 52), .42, '#ffc19a', 1.2, .34, '#86a2f2', 20)                                          # evening
def cam(cx, cz, width, px, dist=15):
    c = camera((cx, -dist, cz + .5), (cx, 0, cz + .5), 50); d = dist + Y0 - D; c.lens = 36*d/width; c.shift_y = -.5/width; return c
if shape in ('tall', 'fronttall'): cam(0, {'lab': 2.6, 'site': 2.85}.get(scene, 2.6), {'site': 5.3}.get(scene, 4.75), 0); res = (1170, 2532)
elif shape == 'close': x, f, w, _ = PLAN[OPEN]; cam(CX + x, GZ + f*FH + FH*.5 - .01, 4.0, 0, 9); res = (2400, 660)
else: cam(0, {'lab': 1.42, 'site': 2.9}.get(scene, 2.45), {'lab': 7.15, 'site': 9.6}.get(scene, 8.3)*1.3125, 0); res = (3024, 1440)
sc.render.engine = 'CYCLES'; sc.cycles.samples = 40 if pct < 50 else 64; sc.cycles.use_denoising = True; sc.cycles.transparent_max_bounces = 24
p = bpy.context.preferences.addons['cycles'].preferences
p.compute_device_type = 'METAL'; p.get_devices()
for dd in p.devices: dd.use = True
sc.cycles.device = 'GPU'; sc.view_settings.view_transform = 'AgX'; sc.view_settings.look = 'AgX - Medium High Contrast'; sc.view_settings.exposure = {'lab': .25}.get(scene, .72)
sc.render.resolution_x, sc.render.resolution_y = res; sc.render.resolution_percentage = pct; sc.render.filepath = out
bpy.ops.render.render(write_still=True)
