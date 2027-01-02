# Rows of empty airplane seats, one of them assigned. Run:
#   Blender -b -P seats.py -- wide|tall out.png
import bpy, math, random, sys
from mathutils import Vector
shape, out = sys.argv[sys.argv.index('--') + 1:][:2]
bpy.ops.wm.read_factory_settings(use_empty=True)
sc = bpy.context.scene
def mat(name, rgb, rough=.8, cloth=False):
    m = bpy.data.materials.new(name); m.use_nodes = True; n = m.node_tree; b = n.nodes['Principled BSDF']
    b.inputs['Base Color'].default_value = (*rgb, 1); b.inputs['Roughness'].default_value = rough
    if cloth:
        b.inputs['Sheen Weight'].default_value = .35
        t = n.nodes.new('ShaderNodeTexNoise'); t.inputs['Scale'].default_value = 260
        u = n.nodes.new('ShaderNodeBump'); u.inputs['Strength'].default_value = .18; u.inputs['Distance'].default_value = .004
        n.links.new(t.outputs['Fac'], u.inputs['Height']); n.links.new(u.outputs['Normal'], b.inputs['Normal'])
    return m
BLUE = mat('blue', (.018, .055, .42), .75, True); DEEP = mat('deep', (.010, .028, .21), .8, True)
CREAM = mat('cream', (.80, .74, .62), .85, True); ARM = mat('arm', (.018, .022, .04), .38)
FLOOR = mat('floor', (.006, .010, .03), .95); PAPER = mat('paper', (.95, .90, .80), .7); INK = mat('ink', (.02, .05, .35), .6)
def box(name, size, at, m, tilt=0, r=.05, puff=0):
    bpy.ops.mesh.primitive_cube_add(size=1); o = bpy.context.object; o.name = name; o.scale = size
    bpy.ops.object.transform_apply(scale=True)
    if puff:
        s = o.modifiers.new('cut', 'SUBSURF'); s.subdivision_type = 'SIMPLE'; s.levels = s.render_levels = 4
        c = o.modifiers.new('puff', 'CAST'); c.factor = puff; c.radius = max(size) * .6
    b = o.modifiers.new('bevel', 'BEVEL'); b.width = r; b.segments = 6; b.limit_method = 'ANGLE'
    o.rotation_euler.x = tilt; o.location = at; o.data.materials.append(m)
    for p in o.data.polygons: p.use_smooth = True
    return o
T = math.radians(-14)  # the back leans away from the knees (the seat faces -y)
parts = [
    box('cushion', (.47, .50, .15), (0, 0, .45), BLUE, math.radians(4), .055, .05),
    box('back', (.47, .13, .66), (0, .31, .80), BLUE, T, .055, .04),
    box('panel', (.27, .03, .54), (0, .247, .80), DEEP, T, .014),
    box('pad', (.33, .36, .03), (0, -.02, .527), DEEP, math.radians(4), .014),
    box('head', (.43, .13, .22), (0, .415, 1.20), BLUE, T, .05),
    box('cloth', (.34, .145, .17), (0, .412, 1.215), CREAM, T, .03),
]
arm = box('arm', (.06, .46, .055), (.28, .0, .69), ARM, 0, .022)
post = box('post', (.045, .07, .34), (.28, .20, .52), ARM, 0, .015)
def copy(o, dx, dy):
    c = o.copy(); c.location = o.location + Vector((dx, dy, 0)); sc.collection.objects.link(c)
W, PITCH = .56, 1.16
cols = [c * W + (0 if c < 0 else .62 if c >= 0 else 0) for c in range(-9, 12)]
for row in range(-3, 15):
    for c, x in enumerate(cols):
        dy = row * PITCH
        for p in parts: copy(p, x, dy)
        for p in (arm, post): copy(p, x, dy)
for o in parts + [arm, post]: o.hide_render = True
bpy.ops.mesh.primitive_plane_add(size=60); bpy.context.object.data.materials.append(FLOOR)
# the one assigned seat: its headrest cloth is marigold, and says which seat it is
k, r = (14, 2) if shape == 'wide' else (11, 3)
GOLD = mat('gold', (.95, .50, .03), .8, True); INK = mat('ink', (.02, .02, .05), .7)
g = bpy.data.objects.new('mine', None); sc.collection.objects.link(g)
c = parts[4].copy(); c.data = parts[4].data.copy(); c.data.materials.clear(); c.data.materials.append(GOLD); c.scale = (1.03, 1.06, 1.05)
c.location = parts[4].location + Vector((cols[k], r * PITCH, 0)); sc.collection.objects.link(c); c.hide_render = False
bpy.ops.object.text_add(); t = bpy.context.object; t.data.body = '12A'; t.data.size = .135; t.data.align_x = 'CENTER'; t.data.align_y = 'CENTER'
t.data.font = bpy.data.fonts.load('/System/Library/Fonts/Supplemental/Georgia Bold.ttf'); t.data.materials.append(INK)
t.rotation_euler.x = math.radians(90) + T; t.location = c.location + Vector((0, -.080, .0)) 
# low evening sun from the windows on the left, and a little blue from the other side
def sun(rgb, e, rot, ang):
    l = bpy.data.lights.new('sun', 'SUN'); l.energy = e; l.color = rgb; l.angle = math.radians(ang)
    o = bpy.data.objects.new('sun', l); o.rotation_euler = [math.radians(a) for a in rot]; sc.collection.objects.link(o)
sun((1, .80, .56), 6.0, (34, -50, 0), 1.0); sun((.45, .6, 1), .3, (20, 48, 0), 30)
w = bpy.data.worlds.new('w'); sc.world = w; w.use_nodes = True; w.node_tree.nodes['Background'].inputs[0].default_value = (.05, .09, .24, 1); w.node_tree.nodes['Background'].inputs[1].default_value = .35
cam = bpy.data.cameras.new('c'); co = bpy.data.objects.new('c', cam); sc.collection.objects.link(co); sc.camera = co
if shape == 'wide':
    co.location = (1.5, -2.9, 6.6); aim = Vector((1.5, 2.5, .6)); cam.lens = 37; res = (1920, 1200)
else:
    co.location = (cols[10] - .05, -2.9, 7.2); aim = Vector((cols[10] - .05, 2.9, .6)); cam.lens = 44; res = (1000, 2000)
co.rotation_euler = (aim - co.location).to_track_quat('-Z', 'Y').to_euler()
sc.render.engine = 'CYCLES'; sc.cycles.samples = int((sys.argv[-1:] or ['x'])[0]) if sys.argv[-1].isdigit() else 40; sc.cycles.use_denoising = True
p = bpy.context.preferences.addons['cycles'].preferences
try:
    p.compute_device_type = 'METAL'; p.get_devices()
    for d in p.devices: d.use = True
    sc.cycles.device = 'GPU'
except Exception as e: print('CPU', e)
sc.view_settings.view_transform = 'AgX'; sc.view_settings.look = 'AgX - Medium High Contrast'
sc.render.resolution_x, sc.render.resolution_y = res; sc.render.filepath = out
if sys.argv[-1].isdigit(): sc.render.resolution_percentage = 45
bpy.ops.render.render(write_still=True)
