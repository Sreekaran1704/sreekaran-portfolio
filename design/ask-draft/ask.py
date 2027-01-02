# Ask Me: the drawn me in a big blue armchair, facing the visitor, with the question card on the low table between us.
# The character moves on the site, so the room comes in two plates that he sits between.
#   Blender -b -P ask.py -- back|front|light wide|tall out.png [percent]
#   back: room, chair and lamp, with his shadow.  front: table, card, cups, on nothing.  light: how bright it is where he sits (white paper).
import os, sys
HERE = os.path.dirname(os.path.abspath(__file__))
src = open(os.path.join(HERE, '../about-draft/about.py')).read().split("\nif scene == 'bed':")[0].replace('os.path.dirname(os.path.abspath(__file__))', repr(os.path.join(HERE, '../about-draft')))
exec(src)
OAK = mat('#a5794c', .42, grain=.25, size=9, coat=.2); VELVET = mat('#1b36c4', .85, grain=.10, size=30); WALL = mat('#6d5d41', .95, grain=.06, size=6); FLOOR = mat('#3d2e23', .85, grain=.25, size=4)
CHINA = mat('#f3ece0', .25, coat=.5); TEA = mat('#7a3d17', .12, coat=.6); BLACK = mat('#15110e', .5, .4); BLUEP = mat('#1b39cf', .38, coat=.4); PAPER = mat('#efe2c6', .9); CARD = mat('#fbe6bd', .92, grain=.05, size=40)
def kept(make):
    was = set(sc.objects); make(); return set(sc.objects) - was
def light(kind, at_, power, tone, size, aim=None):
    l = bpy.data.lights.new('l', kind); l.energy = power; l.color = lin(tone); o = bpy.data.objects.new('l', l); o.location = at_; sc.collection.objects.link(o)
    if kind == 'AREA': l.size = size; o.rotation_euler = (Vector(aim) - Vector(at_)).to_track_quat('-Z', 'Y').to_euler()
    else: l.shadow_soft_size = size
def room():
    mesh([(-9, -9, 0), (9, -9, 0), (9, 1.1, 0), (-9, 1.1, 0)], [(0, 1, 2, 3)], FLOOR); mesh([(-9, 1.1, 0), (9, 1.1, 0), (9, 1.1, 7), (-9, 1.1, 7)], [(0, 1, 2, 3)], WALL); box((18, .03, .12), (0, 1.085, .06), mat('#4a3829', .7), None, .006)
    for x in (-.33, .33):                                    # the armchair
        for y in (-.27, .25): rod((x, y, .17), (x*1.08, y*1.08, 0), .021, OAK)
    smooth(box((.80, .66, .17), (0, 0, .235), VELVET, None, .05)); smooth(box((.60, .60, .14), (0, -.05, .375), VELVET, None, .055)); smooth(box((.82, .19, .84), (0, .27, .74), VELVET, None, .09, (-9, 0, 0)))
    for x in (-.40, .40): smooth(box((.17, .68, .44), (x, -.01, .40), VELVET, None, .075))
    LX, LH = (.70, 0) if TALL else (.92, -.17)                                # a standing lamp
    lathe([(.0005, 0), (.135, 0), (.135, .012), (.05, .024), (.0005, .025)][::-1], BLACK, group((LX, .30, 0)), 96); rod((LX, .30, .02), (LX, .30, 1.34 + LH), .0085, BLACK)
    m = bpy.data.materials.new('shade'); m.use_nodes = True; b = m.node_tree.nodes['Principled BSDF']; b.inputs['Base Color'].default_value = (*lin('#f2d9a6'), 1); b.inputs['Emission Color'].default_value = (1, .62, .27, 1); b.inputs['Emission Strength'].default_value = 1.5
    sh = lathe([(.175, 1.16), (.115, 1.43), (.113, 1.43), (.173, 1.16)], m, group((LX, .30, LH)), 96); sh.visible_shadow = False
    light('POINT', (LX, .30, 1.29 + LH), 34, '#ffc27a', .07)
def things():
    lathe([(.0005, .42), (.57, .42), (.595, .43), (.60, .442), (.59, .455), (.0005, .455)], OAK, group((0, TY, 0)), 160)
    lathe([(.24, 0), (.24, .018), (.14, .035), (.05, .07), (.036, .14), (.036, .32), (.06, .40), (.16, .421)], OAK, group((0, TY, 0)), 96)
    lean = .045; w = CW/2; mesh([(-w, CY, .457), (w, CY, .457), (w, CY + lean, .457 + CH), (-w, CY + lean, .457 + CH), (w, CY + 2.6*lean, .457), (-w, CY + 2.6*lean, .457)], [(0, 1, 2, 3), (3, 2, 4, 5)], CARD, None, .004)
    PY = TY - .36; rod((.02, PY, .464), (.25, PY - .03, .464), .0085, BLUEP); bpy.ops.mesh.primitive_cone_add(radius1=.0085, radius2=.001, depth=.035, location=(.267, PY - .0322, .464), rotation=(0, R(90), R(-7.4))); add(smooth(bpy.context.object), mat('#d8a777', .75))
    c = group((-.33, TY - .30, .455)); c.scale = (1.15,)*3; lathe([(.0005, .004), (.04, .004), (.07, .012), (.078, .017), (.07, .017), (.0005, .009)], CHINA, c, 96)
    lathe([(.0005, .012), (.022, .012), (.033, .03), (.039, .055), (.041, .074), (.038, .074), (.036, .055), (.030, .032), (.0005, .022)], CHINA, c, 96); lathe([(.037, .064), (.0005, .0641)], TEA, c, 64)
    bpy.ops.mesh.primitive_torus_add(major_radius=.016, minor_radius=.0042, location=(-.052, 0, .045), rotation=(R(90), 0, 0)); add(smooth(bpy.context.object), CHINA, c)
TY = -.86; CW, CH, CY = 1.06, .17, TY + .10
ROOM_ = kept(room); FRONT = kept(things)
# he is flat paper: 900 x 750 drawn, 1 unit (3 drawn) = K; sits at (150, 230) of 300 x 250
K = .0044; FX, FY, FZ = -150*K, -.37, .452 + 230*K
def plane(m): return mesh([(FX, FY, FZ - 250*K), (FX + 300*K, FY, FZ - 250*K), (FX + 300*K, FY, FZ), (FX, FY, FZ)], [(0, 1, 2, 3)], m)
if scene == 'light': me = plane(mat('#ffffff', .95))
else:
    m = bpy.data.materials.new('me'); m.use_nodes = True; t = m.node_tree; i = t.nodes.new('ShaderNodeTexImage'); i.image = bpy.data.images.load(os.path.join(HERE, 'cut/shape.png')); t.links.new(i.outputs['Alpha'], t.nodes['Principled BSDF'].inputs['Alpha'])
    me = plane(m); uv = me.data.uv_layers.new()
    for l, c in zip(uv.data, ((0, 0), (1, 0), (1, 1), (0, 1))): l.uv = c
    me.visible_camera = False
light('AREA', (-2.2, -4.2, 1.9), 120, '#ffe3c0', 1.6, (0, -.3, .8)); light('AREA', (2.4, -3.6, 1.1), 24, '#aab8ff', 1.6, (0, -.3, .7)); light('AREA', (.3, .5, 2.9), 14, '#ffc983', .9, (.1, 1.1, 1.1))
w_ = bpy.data.worlds.new('w'); sc.world = w_; w_.use_nodes = True; w_.node_tree.nodes['Background'].inputs[0].default_value = (*lin('#5a4a3c'), 1); w_.node_tree.nodes['Background'].inputs[1].default_value = .45
D = 6.0
if TALL: res = (1170, 2532); W_ = 2.0; mid = -.183
else: res = (3024, 1440); W_ = 5.5; mid = .375
camera((0, -D, 1.12), (0, 0, 1.12), D*36/W_); cam = sc.camera; cam.data.shift_y = (mid - 1.12)/W_
exec(open(os.path.join(HERE, '../writing-draft/writing.py')).read().split("\nsc.render.engine")[1].join(['sc.render.engine', '']).split("\nif 'layers'")[0])
sc.cycles.samples = 64
for o in FRONT: o.visible_camera = scene == 'front'
if scene == 'front':
    for o in ROOM_ | {me}: o.visible_camera = False
    sc.render.film_transparent = True; sc.render.image_settings.color_mode = 'RGBA'
bpy.context.view_layer.update(); see = lambda v: (lambda q: (round(q.x*100, 3), round(100 - q.y*100, 3)))(world_to_camera_view(sc, cam, Vector(v)))
print('PLACE', scene, 'card', *see((-CW/2, CY, .457)), *see((CW/2, CY + .045, .457 + CH)), 'me', *see((FX, FY, FZ)), *see((FX + 300*K, FY, FZ - 250*K)))
bpy.ops.render.render(write_still=True)
