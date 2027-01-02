# Ask Me as a film scene: a dark room, one lamp, two chairs. The blue one is the visitor's. The words go under it like subtitles.
#   Blender -b -P ask.py -- chairs wide|tall out.png [percent]
import os, sys
HERE = os.path.dirname(os.path.abspath(__file__))
src = open(os.path.join(HERE, '../about-draft/about.py')).read().split("\nif scene == 'bed':")[0].replace('os.path.dirname(os.path.abspath(__file__))', repr(os.path.join(HERE, '../about-draft')))
exec(src)
OAK = mat('#b38555', .42, grain=.25, size=9, coat=.2); BLUEP = mat('#1b39cf', .38, coat=.4); WALL = mat('#6d5d41', .95, grain=.06, size=6); FLOOR = mat('#3d2e23', .85, grain=.25, size=4)
SHADE = mat('#1d2b22', .35, coat=.4); INNER = mat('#f6e7c8', .7); CHINA = mat('#f3ece0', .25, coat=.5); TEA = mat('#7a3d17', .12, coat=.6); CORD = mat('#15110e', .6); PAPER = mat('#efe2c6', .9)
mesh([(-9, -9, 0), (9, -9, 0), (9, 1.25, 0), (-9, 1.25, 0)], [(0, 1, 2, 3)], FLOOR); mesh([(-9, 1.25, 0), (9, 1.25, 0), (9, 1.25, 7), (-9, 1.25, 7)], [(0, 1, 2, 3)], WALL); box((18, .03, .12), (0, 1.235, .06), mat('#4a3829', .7), None, .006)
def chair(x, turn, m):                                       # a plain bentwood chair; its back is on the -x side before turning
    g = group((x, 0, 0), (0, 0, turn)); s = .215
    bpy.ops.mesh.primitive_cylinder_add(radius=s, depth=.032, location=(0, 0, .455), vertices=96); o = bpy.context.object; b = o.modifiers.new('b', 'BEVEL'); b.width = .013; b.segments = 5; add(smooth(o), m, g)
    for a, k in ((45, .235), (-45, .235)): q = R(a); rod((.15*math.cos(q), .15*math.sin(q), .45), (k*math.cos(q), k*math.sin(q), 0), .0155, m, g)
    def bent(pts, r):
        c = bpy.data.curves.new('b', 'CURVE'); c.dimensions = '3D'; c.bevel_depth = r; c.bevel_resolution = 6; sp = c.splines.new('NURBS'); sp.points.add(len(pts) - 1); sp.use_endpoint_u = True; sp.order_u = 4; sp.resolution_u = 24
        for p_, v in zip(sp.points, pts): p_.co = (*v, 1)
        o = bpy.data.objects.new('b', c); o.data.materials.append(m); sc.collection.objects.link(o); o.parent = g
    bent([(-.25, -.19, 0), (-.20, -.17, .25), (-.185, -.165, .46), (-.215, -.17, .7), (-.27, -.165, .93), (-.285, -.06, 1.0), (-.285, .06, 1.0), (-.27, .165, .93), (-.215, .17, .7), (-.185, .165, .46), (-.20, .17, .25), (-.25, .19, 0)], .0165)
    bent([(-.19, -.085, .46), (-.215, -.085, .65), (-.25, -.08, .82), (-.262, 0, .88), (-.25, .08, .82), (-.215, .085, .65), (-.19, .085, .46)], .0115)
    bpy.ops.mesh.primitive_torus_add(major_radius=.165, minor_radius=.0085, location=(0, 0, .24)); add(smooth(bpy.context.object), m, g)
chair(-1.0, 24, BLUEP); chair(1.0, 156, OAK)
tb = group((0, .05, 0)); top = group((0, .05, 0)); top.scale = (2.0, 1, 1); lathe([(.0005, .705), (.40, .705), (.425, .715), (.43, .728), (.42, .74), (.0005, .74)], OAK, top, 192)
lathe([(.20, 0), (.20, .018), (.12, .035), (.045, .07), (.032, .14), (.028, .40), (.040, .62), (.10, .69), (.16, .706)], OAK, tb, 96)
CW, CH, CY = 1.30, .25, .06; lean = .05                   # a folded card stands between them: the question is written on it
mesh([(-CW/2, CY, .742), (CW/2, CY, .742), (CW/2, CY + lean, .742 + CH), (-CW/2, CY + lean, .742 + CH), (CW/2, CY + 2.6*lean, .742), (-CW/2, CY + 2.6*lean, .742)], [(0, 1, 2, 3), (3, 2, 4, 5)], mat('#fbe6bd', .92, grain=.05, size=40), None, .004)
PY = -.2; rod((.10, PY, .749), (.33, PY - .035, .749), .0085, BLUEP); rod((.075, PY + .004, .749), (.10, PY, .749), .0088, mat('#d98a86', .9))   # and the pencil to write it with
bpy.ops.mesh.primitive_cone_add(radius1=.0085, radius2=.001, depth=.035, location=(.347, PY - .0376, .749), rotation=(0, R(90), R(-8.6))); add(smooth(bpy.context.object), mat('#d8a777', .75))
for x, y in ((-.735, -.02), (.735, .0)):                     # two cups of tea
    c = group((x, y, .74)); lathe([(.0005, .004), (.04, .004), (.07, .012), (.078, .017), (.07, .017), (.0005, .009)], CHINA, c, 96)
    lathe([(.0005, .012), (.022, .012), (.033, .03), (.039, .055), (.041, .074), (.038, .074), (.036, .055), (.030, .032), (.0005, .022)], CHINA, c, 96); lathe([(.037, .064), (.0005, .0641)], TEA, c, 64)
    bpy.ops.mesh.primitive_torus_add(major_radius=.016, minor_radius=.0042, location=(.052 if x > 0 else -.052, 0, .045), rotation=(R(90), 0, 0)); add(smooth(bpy.context.object), CHINA, c)
pl = group((.40, -.34, .0), (0, 0, 205)); pl.scale = (.085,)*3; t_, wg, ke = 1.7, .78, .34                # the paper plane has followed us in
mesh([(t_, 0, ke), (-t_, .10, ke), (-t_, wg + .1, ke + .22), (-t_, -.10, ke), (-t_, -wg - .1, ke + .22), (-t_, 0, 0.02)], [(0, 1, 2), (0, 4, 3), (0, 5, 1), (0, 3, 5)], PAPER, pl, .012)
LZ = 1.36 if TALL else 1.27; LY = -.22; la = group((0, LY, LZ))
lathe([(.205, 0), (.20, .035), (.165, .10), (.10, .15), (.035, .175), (.022, .20), (.0005, .205)][::-1], SHADE, la, 128); lathe([(.202, .001), (.196, .035), (.16, .096), (.097, .145), (.0005, .165)][::-1], INNER, la, 128); rod((0, LY, LZ + .2), (0, LY, 7), .0045, CORD)
GLOW = bpy.data.materials.new('glow'); GLOW.use_nodes = True; e = GLOW.node_tree.nodes['Principled BSDF']; e.inputs['Emission Color'].default_value = (1, .72, .40, 1); e.inputs['Emission Strength'].default_value = 14; bulb = ball(.036, (0, LY, LZ + .07), GLOW); bulb.visible_shadow = False; bulb.visible_glossy = False
def light(kind, at_, power, tone, size, aim=None):
    l = bpy.data.lights.new('l', kind); l.energy = power; l.color = lin(tone); o = bpy.data.objects.new('l', l); o.location = at_; sc.collection.objects.link(o)
    if kind == 'AREA': l.size = size; o.rotation_euler = (Vector(aim) - Vector(at_)).to_track_quat('-Z', 'Y').to_euler()
    else: l.shadow_soft_size = size
light('POINT', (0, LY, LZ + .03), float(os.environ.get('LAMP', 26)), '#ffd6a0', .05); light('AREA', (-3.4, -3.6, .95), 85, '#a9b6ff', 1.6, (-.6, 0, .6)); light('AREA', (2.6, -4, .95), 60, '#ffe2bd', 2, (.5, 0, .7)); light('SPOT' if 0 else 'AREA', (0, .55, 2.5), 16, '#ffc983', .9, (0, 1.25, 1.1))
w = bpy.data.worlds.new('w'); sc.world = w; w.use_nodes = True; w.node_tree.nodes['Background'].inputs[0].default_value = (*lin('#5a4a3c'), 1); w.node_tree.nodes['Background'].inputs[1].default_value = .3
D = 6.0
if TALL: res = (1170, 2532); W_ = 2.66; mid = -.42
else: res = (3024, 1440); W_ = 5.8; mid = .47
p = camera((0, -D, 1.5), (0, 0, 1.5), D*36/W_); cam = sc.camera; cam.data.sensor_fit = 'HORIZONTAL'; cam.data.sensor_width = 36; cam.data.shift_y = (mid - 1.5)/W_; cam.data.dof.use_dof = False
exec(open(os.path.join(HERE, '../writing-draft/writing.py')).read().split("\nsc.render.engine")[1].join(['sc.render.engine', '']).split("\nif 'layers'")[0])
bpy.context.view_layer.update(); q = [world_to_camera_view(sc, cam, Vector(v)) for v in ((-CW/2, CY, .742), (CW/2, CY + lean, .742 + CH))]
print('CARD left, top, right, bottom in %:', *(round(v*100, 2) for v in (q[0].x, 1 - q[1].y, q[1].x, 1 - q[0].y)))
bpy.ops.render.render(write_still=True)
