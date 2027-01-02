# Skills as eight pencils (the longer the pencil, the longer the list) and Contact as a sheet of paper, both seen from straight above.
#   Blender -b -P last.py -- pencils|letter wide|tall out.png [percent] [pencil in blue], or -- parts wide|tall out.png 100 for the site
import os, sys, random
HERE = os.path.dirname(os.path.abspath(__file__))
src = open(os.path.join(HERE, '../about-draft/about.py')).read().split("\nif scene == 'bed':")[0].replace('os.path.dirname(os.path.abspath(__file__))', repr(os.path.join(HERE, '../about-draft')))
exec(src)
CEDAR = mat('#d8a777', .75, grain=.2, size=14); LEAD = mat('#1c1a19', .45); BRASS = mat('#c9a24a', .28, .95)
def pencil(at_, rot, l, r, tone, lead=None, rub='#d98a86'):     # lies along x, its tip at +x
    g = group(at_, rot); m = mat(tone, .32, coat=.5); n = 6; cone = r*3.6; a0 = math.pi/6
    rr = r/math.cos(math.pi/6); N = 96; c0 = l/2 - cone      # wood and paint meet where the cone crosses the six flat sides, in scallops
    hexr = lambda t: r/math.cos((t % (math.pi/3)) - math.pi/6); th = [2*math.pi*i/N for i in range(N)]
    end = [c0 + cone*(1 - hexr(t)/rr) for t in th]
    smooth(mesh([(-l/2, hexr(t)*math.cos(t), hexr(t)*math.sin(t)) for t in th] + [(e, hexr(t)*math.cos(t), hexr(t)*math.sin(t)) for t, e in zip(th, end)], [(i, (i + 1) % N, N + (i + 1) % N, N + i) for i in range(N)], m, g)).data.polygons.foreach_set('use_smooth', [False]*N)
    v = []
    for k in range(25):
        v += [(e + (l/2 - e)*k/24, hexr(t)*(1 - k/24*.985)*math.cos(t), hexr(t)*(1 - k/24*.985)*math.sin(t)) for t, e in zip(th, end)]
    fs = [(k*N + i, k*N + (i + 1) % N, (k + 1)*N + (i + 1) % N, (k + 1)*N + i) for k in range(24) for i in range(N)]
    w = smooth(mesh(v, fs, CEDAR, g)); w.data.materials.append(lead or LEAD)
    for i, p in enumerate(w.data.polygons): p.material_index = 1 if i//N >= 18 else 0
    rod((-l/2 - r*1.1, 0, 0), (-l/2 + .02, 0, 0), r*1.04, BRASS, g)
    for q in (.25, .45, .75): rod((-l/2 - r*1.1*q - .012, 0, 0), (-l/2 - r*1.1*q + .012, 0, 0), r*1.09, BRASS, g)
    rod((-l/2 - r*2.2, 0, 0), (-l/2 - r*1.0, 0, 0), r*.94, mat(rub, .9), g); return g
BLUEP = '#1230c4'
if scene != 'parts': table('#f7f5f1')
COUNT = [8, 9, 9, 6, 10, 10, 11, 11]
if scene == 'pencils':
    sun((34, -30, 0), 3.3, 5, fill=.8); PICK = nums[1] if len(nums) > 1 else 2
    TONES = ['#d6c49d', '#24211f', '#b9ac92', '#e8dec8', '#24211f', '#cdb98f', '#8f8878', '#e8dec8']
    r, gap, x0, per, l0, y0 = (.27, .74, -2.35, .28, 2.2, 3.85) if TALL else (.285, .90, -.75, .40, 3.1, 3.0)
    for i, c in enumerate(COUNT):
        l = l0 + per*c; out_ = (.18 if TALL else .55) if i == PICK else random.uniform(-.1, .1)
        pencil((x0 + l/2 + out_, y0 - gap*i, r), (0, 0, 0), l, r, BLUEP if i == PICK else TONES[i], mat(BLUEP, .5) if i == PICK else None)
        print('PENCIL', i, round(x0 + out_, 3), round(y0 - gap*i, 3), l)
if scene == 'letter':
    sun((40, -34, 0), 3.3, 5, fill=.8); PAPER = mat('#efe2c6', .92, grain=.05, size=60)
    w, h, cx, cy = (6.0, 7.0, 0, -1.0) if TALL else (6.3, 7.5, 2.3, -.45)
    n = 40; v = []                                              # one sheet, folded once and opened again, a corner lifting
    for j in range(n + 1):
        for i in range(n + 1):
            a, b = i/n, j/n; x, y = (a - .5)*w, (b - .5)*h; z = .012 + .045*math.exp(-((b - .5)/.02)**2)*0 + .05*abs(b - .5)**2 + .42*max(0, a + b - 1.62)**2*6
            v.append((x + cx, y + cy, z))
    smooth(mesh(v, [(j*(n + 1) + i, j*(n + 1) + i + 1, (j + 1)*(n + 1) + i + 1, (j + 1)*(n + 1) + i) for j in range(n) for i in range(n)], PAPER, None, .008))
    if not TALL: pencil((6.45, -1.2, .2), (0, 0, 68), 5.4, .2, BLUEP, mat(BLUEP, .5))
    g = group((2.15, 4.55, .0) if TALL else (-5.3, -3.2, .0), (0, 0, 32 if TALL else 28)); g.scale = (.5,)*3 if TALL else (.9,)*3   # the plane from the opening has landed
    t, wg, ke = 1.7, .78, .34
    mesh([(t, 0, ke), (-t, .10, ke), (-t, wg + .1, ke + .22), (-t, -.10, ke), (-t, -wg - .1, ke + .22), (-t, 0, 0.02)], [(0, 1, 2), (0, 4, 3), (0, 5, 1), (0, 3, 5)], PAPER, g, .012)
if scene == 'parts':                                        # every thing alone with its own shadow, on nothing: out-<name>.png (see install.js)
    sun((34, -30, 0), 3.3, 5, fill=.8); PAPER = mat('#efe2c6', .92, grain=.05, size=60); table('#f7f5f1'); FLOOR = [o for o in sc.objects if o.type == 'MESH'][0]; FLOOR.is_shadow_catcher = True; FLOOR.visible_glossy = False
    TONES = ['#d6c49d', '#24211f', '#b9ac92', '#e8dec8', '#24211f', '#cdb98f', '#8f8878', '#e8dec8']; JOBS = []
    def job(name, frame, make):                              # frame: left, right, bottom, top
        was_ = set(sc.objects); make(); JOBS.append((name, frame, set(sc.objects) - was_))
    r, per, l0, far = (.27, .28, 2.2, 6.3) if TALL else (.285, .40, 3.1, 8.6)
    for i, c in enumerate(COUNT):
        for blue in (0, 1):
            l = l0 + per*c; job('%d%s' % (i, '-blue' if blue else ''), (-.9, far, -.8, .8), lambda: pencil((l/2, 0, r), (0, 0, 0), l, r, BLUEP if blue else TONES[i], mat(BLUEP, .5) if blue else None))
    if not TALL:
        def sheet():
            n = 40; w, h = 6.3, 7.5; f = lambda a, b: .012 + .05*abs(b - .5)**2 + 2.5*max(0, a + b - 1.62)**2
            smooth(mesh([((i/n - .5)*w, (j/n - .5)*h, f(i/n, j/n)) for j in range(n + 1) for i in range(n + 1)], [(j*(n + 1) + i, j*(n + 1) + i + 1, (j + 1)*(n + 1) + i + 1, (j + 1)*(n + 1) + i) for j in range(n) for i in range(n)], PAPER, None, .008))
        def plane():
            g = group((0, 0, 0), (0, 0, 28)); g.scale = (.9,)*3; t, wg, ke = 1.7, .78, .34
            mesh([(t, 0, ke), (-t, .10, ke), (-t, wg + .1, ke + .22), (-t, -.10, ke), (-t, -wg - .1, ke + .22), (-t, 0, 0.02)], [(0, 1, 2), (0, 4, 3), (0, 5, 1), (0, 3, 5)], PAPER, g, .012)
        job('sheet', (-3.35, 3.65, -3.95, 4.25), sheet); job('plane', (-2.1, 2.1, -1.7, 1.6), plane); job('pen', (-1.5, 1.7, -3.2, 3.2), lambda: pencil((0, 0, .2), (0, 0, 68), 5.4, .2, BLUEP, mat(BLUEP, .5)))
    for nd in sc.world.node_tree.nodes:                          # alone, a pencil would reflect the bright empty room where its neighbours should be
        if nd.type == 'BACKGROUND' and nd.inputs['Color'].is_linked: nd.inputs['Strength'].default_value = .4
    MINE = set().union(*(j[2] for j in JOBS))
    if os.environ.get('ONLY'): JOBS = [j for j in JOBS if j[0] in os.environ['ONLY'].split(',')]
    HI = 30; res = (100, 100); camera((0, 0, HI), (0, 0, 0), 50)
    exec(open(os.path.join(HERE, '../writing-draft/writing.py')).read().split("\nsc.render.engine")[1].join(['sc.render.engine', '']).split("\nif 'layers'")[0])
    sc.cycles.samples = 48; sc.render.film_transparent = True; sc.render.image_settings.color_mode = 'RGBA'; sc.render.use_persistent_data = True; cam = sc.camera; PX = 190
    for name, (x0, x1, y0, y1), mine in JOBS:
        for o in MINE: o.hide_render = o not in mine
        cam.location = ((x0 + x1)/2, (y0 + y1)/2, HI); cam.rotation_euler = (0, 0, 0); cam.data.lens = HI*36/(x1 - x0); k = .8 if name == 'sheet' else 1
        sc.render.resolution_x, sc.render.resolution_y = round((x1 - x0)*PX*k), round((y1 - y0)*PX*k); sc.render.filepath = out.replace('.png', '-%s.png' % name); bpy.ops.render.render(write_still=True)
    sys.exit()
HI = 30
if TALL: res = (1170, 2532); W_ = 6.6
else: res = (3024, 1440); W_ = 21.0
p = camera((0, -.35, HI), (0, 0, 0), HI*36/W_)
exec(open(os.path.join(HERE, '../writing-draft/writing.py')).read().split("\nsc.render.engine")[1].join(['sc.render.engine', '']).split("\nif 'layers'")[0])
bpy.ops.render.render(write_still=True)
