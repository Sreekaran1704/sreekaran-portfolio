# One impossibly long double-ended pencil, as the laptop navbar. 1 unit = 100 screen pixels.
# blender -b -P pencil.py -- blue|black|wood out.png
import bpy, sys, math
import numpy as np
kind, out = sys.argv[sys.argv.index('--') + 1:][:2]
L, R, TIP, LEAD, END = 13.76, .27, 1.12, .062, 2.72   # END: where the other color starts, from the right
bpy.ops.wm.read_factory_settings(use_empty=True)
sc = bpy.context.scene
T = 384
th = np.linspace(0, 2 * np.pi, T, endpoint=False)
ap = R * math.cos(math.pi / 6)
# a hexagon with a flat face to the camera and softened edges
hexr = (sum(np.maximum(np.cos(th - k * math.pi / 3), 0) ** 34 for k in range(6))) ** (-1 / 34) * ap
if kind == 'wood': hexr = hexr - .006
xs = np.unique(np.concatenate([np.linspace(0, TIP * 1.35, 1100), np.linspace(TIP * 1.35, L - TIP * 1.35, 900), np.linspace(L - TIP * 1.35, L, 1100)]))
def cone(x):
	d = min(x, L - x)
	return .010 + max(d, 0) * (R * 1.02) / TIP
verts, kinds = [], []
for x in xs:
	c = cone(x)
	wob = 1 + .012 * np.sin(5 * th + 1.3) + .010 * np.sin(11 * th + x)
	r = np.minimum(hexr, c * wob)
	cut = c * wob < hexr
	k = np.where(cut, np.where(r < LEAD, 2, 1), 0)
	verts += [(x, -rr * math.cos(t), rr * math.sin(t)) for rr, t in zip(r, th)]
	kinds += list(k)
n = len(xs)
faces = [(i * T + j, i * T + (j + 1) % T, (i + 1) * T + (j + 1) % T, (i + 1) * T + j) for i in range(n - 1) for j in range(T)]
me = bpy.data.meshes.new('p'); me.from_pydata(verts, [], faces); me.update()
ob = bpy.data.objects.new('p', me); sc.collection.objects.link(ob)
for p in me.polygons: p.use_smooth = True
def lin(h): return tuple(((int(h[i:i + 2], 16) / 255 + .055) / 1.055) ** 2.4 if int(h[i:i + 2], 16) > 10 else int(h[i:i + 2], 16) / 255 / 12.92 for i in (1, 3, 5)) + (1,)
def mat(name, color, rough, coat=0, metal=0):
	m = bpy.data.materials.new(name); m.use_nodes = True
	b = m.node_tree.nodes['Principled BSDF']
	b.inputs['Base Color'].default_value = lin(color); b.inputs['Roughness'].default_value = rough
	b.inputs['Coat Weight'].default_value = coat; b.inputs['Coat Roughness'].default_value = .12; b.inputs['Metallic'].default_value = metal
	me.materials.append(m); return m, b
mat('blue', '#1a33b0', .3, .8); mat('black', '#111114', .3, .8)
w, wb = mat('wood', '#dba878', .8); mat('leadblue', '#2440c8', .6); mat('leadblack', '#1d1d20', .42); mat('foil', '#d9b25f', .28, 0, 1)
nt = w.node_tree; N = nt.nodes
tc = N.new('ShaderNodeTexCoord'); mp = N.new('ShaderNodeMapping'); mp.inputs['Scale'].default_value = (1.1, 15, 15)
ns = N.new('ShaderNodeTexNoise'); ns.inputs['Scale'].default_value = 2.4; ns.inputs['Detail'].default_value = 9; ns.inputs['Roughness'].default_value = .62
cr = N.new('ShaderNodeValToRGB'); cr.color_ramp.elements[0].position = .32; cr.color_ramp.elements[0].color = lin('#c08a5a'); cr.color_ramp.elements[1].position = .62; cr.color_ramp.elements[1].color = lin('#ecc79c')
bp = N.new('ShaderNodeBump'); bp.inputs['Strength'].default_value = .25; bp.inputs['Distance'].default_value = .02
nt.links.new(tc.outputs['Object'], mp.inputs[0]); nt.links.new(mp.outputs[0], ns.inputs[0]); nt.links.new(ns.outputs[0], cr.inputs[0]); nt.links.new(cr.outputs[0], wb.inputs['Base Color']); nt.links.new(ns.outputs[0], bp.inputs['Height']); nt.links.new(bp.outputs[0], wb.inputs['Normal'])
# a used pencil: the lacquer is not perfectly even
for name in ('blue', 'black'):
	m = bpy.data.materials[name].node_tree; b = m.nodes['Principled BSDF']
	c = m.nodes.new('ShaderNodeTexCoord'); g = m.nodes.new('ShaderNodeMapping'); g.inputs['Scale'].default_value = (.9, 9, 9)
	q = m.nodes.new('ShaderNodeTexNoise'); q.inputs['Scale'].default_value = 3; q.inputs['Detail'].default_value = 6
	u = m.nodes.new('ShaderNodeBump'); u.inputs['Strength'].default_value = .16; u.inputs['Distance'].default_value = .03
	m.links.new(c.outputs['Object'], g.inputs[0]); m.links.new(g.outputs[0], q.inputs[0]); m.links.new(q.outputs[0], u.inputs['Height']); m.links.new(u.outputs[0], b.inputs['Normal'])
main, other = (0, 1) if kind != 'black' else (1, 0)
for p in me.polygons:
	k = max(kinds[v] for v in p.vertices) if kind != 'wood' else max(1, max(kinds[v] for v in p.vertices))
	x = p.center.x; right = x > L - END
	if k == 0: p.material_index = 5 if L - END - .07 < x < L - END else (other if right else main)
	elif k == 1: p.material_index = 2
	else: p.material_index = (3 if (main == 0) != right else 4)
def area(loc, size, e, rot):
	d = bpy.data.lights.new('a', 'AREA'); d.shape = 'RECTANGLE'; d.size, d.size_y = size; d.energy = e
	o = bpy.data.objects.new('a', d); o.location = loc; o.rotation_euler = rot; sc.collection.objects.link(o)
area((L / 2, -2.2, 5), (24, .9), 560, (math.radians(24), 0, 0))
area((L / 2, -4.6, 4.6), (24, 1.2), 300, (math.radians(45), 0, 0))
area((L / 2, -5, -3.5), (24, 1), 45, (math.radians(125), 0, 0))
wd = bpy.data.worlds.new('w'); sc.world = wd; wd.use_nodes = True; wd.node_tree.nodes['Background'].inputs[0].default_value = (.75, .8, 1, 1); wd.node_tree.nodes['Background'].inputs[1].default_value = .13
cam = bpy.data.cameras.new('c'); cam.type = 'ORTHO'; cam.ortho_scale = L; co = bpy.data.objects.new('c', cam); co.location = (L / 2, -8, 0); co.rotation_euler = (math.radians(90), 0, 0); sc.collection.objects.link(co); sc.camera = co
sc.render.engine = 'CYCLES'; sc.cycles.samples = 96; sc.cycles.use_denoising = True
try:
	pr = bpy.context.preferences.addons['cycles'].preferences; pr.compute_device_type = 'METAL'; pr.get_devices()
	for d in pr.devices: d.use = True
	sc.cycles.device = 'GPU'
except Exception as e: print(e)
sc.render.film_transparent = True; sc.view_settings.view_transform = 'Standard'
sc.render.resolution_x = 2752; sc.render.resolution_y = 120; sc.render.filepath = out
bpy.ops.render.render(write_still=True)
