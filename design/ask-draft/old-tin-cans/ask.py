# Ask Me as a tin-can telephone: the question is written on the blue string, the answer comes out of the other can.
#   Blender -b -P ask.py -- cans wide|tall out.png [percent]
import os, sys
HERE = os.path.dirname(os.path.abspath(__file__))
src = open(os.path.join(HERE, '../about-draft/about.py')).read().split("\nif scene == 'bed':")[0].replace('os.path.dirname(os.path.abspath(__file__))', repr(os.path.join(HERE, '../about-draft')))
exec(src)
table('#f7f5f1'); sun((34, -30, 0), 3.3, 5, fill=.8)
TIN = mat('#b9b6ae', .22, 1, grain=.12, size=5); IN = mat('#8d877c', .5, .85); LABEL = mat('#efe2c6', .85, grain=.05, size=50); STRING = mat('#1230c4', .7)
def can(x, y, phi, k=1.0):                                   # lies on the table, its mouth pointing phi degrees round from +x; gives back the middle of its bottom
    r, l = .86, 2.15; g = group((x, y, r*k*1.03), (0, 90, phi)); g.scale = (k,)*3
    wall = [(0, .05), (r*.90, .05), (r*.93, .0), (r*1.03, .0), (r*1.03, .06), (r, .09)]
    for i in range(81):                                      # ribs round the middle
        z = .12 + (l - .24)*i/80; q = abs(z - l/2); wall.append((r + (.022*math.sin(z*26) if q < .52 else 0), z))
    wall += [(r, l - .09), (r*1.03, l - .06), (r*1.03, l), (r*.97, l)]
    lathe([(max(a, .0005), b) for a, b in wall], TIN, g, 128)
    lathe([(r*.97, l), (r*.955, l - .05), (r*.955, .12), (.0005, .12)], IN, g, 128)
    a = math.radians(phi); return Vector((x, y, r*k*1.03)), a
def line(pts, r):                                            # a round cord through the points
    c = bpy.data.curves.new('s', 'CURVE'); c.dimensions = '3D'; c.bevel_depth = r; c.bevel_resolution = 6; sp = c.splines.new('POLY'); sp.points.add(len(pts) - 1)
    for p_, q in zip(sp.points, pts): p_.co = (*q, 1)
    o = bpy.data.objects.new('s', c); o.data.materials.append(STRING); sc.collection.objects.link(o)
def knot(p_, r): ball(r, p_, STRING)
if not TALL:
    W_ = 21.0; res = (3024, 1440); Y = -.22; k = 1.14
    A, _ = can(-4.6, Y, 222, k); B, _ = can(4.6, Y, -42, k); line([A, B], .05); knot(A + Vector((.06, .0, 0)), .1); knot(B - Vector((.06, 0, 0)), .1); marks = {'string': A, 'end': B}
else:
    W_ = 6.6; res = (1170, 2532); k = .66; Y1, Y2 = 2.77, -.3
    A, _ = can(-1.95, Y1, 222, k); B, _ = can(1.95, Y2, -42, k); far = 6
    line([A, (far, Y1, A.z)], .03); line([(-far, Y2, B.z), B], .03); knot(A + Vector((.04, 0, 0)), .07); knot(B - Vector((.04, 0, 0)), .07); marks = {'string': A, 'end': B}
D = 34; t = math.radians(42)
p = camera((0, -D*math.sin(t), D*math.cos(t)), (0, 0, 0), D*36/W_)
exec(open(os.path.join(HERE, '../writing-draft/writing.py')).read().split("\nsc.render.engine")[1].join(['sc.render.engine', '']).split("\nif 'layers'")[0])
bpy.context.view_layer.update()
for n_, v in marks.items():
    q = world_to_camera_view(sc, sc.camera, v); print('AT', n_, round(q.x*100, 2), round(100 - q.y*100, 2))
bpy.ops.render.render(write_still=True)
