# Kit 3D de Fito: arma el set con modelos de Poly Haven (CC0), mueve la cámara según plan.json y renderiza un rango de cuadros.
# Uso: blender -b -P escena.py -- plan.json carpeta_salida desde hasta
import bpy, json, math, os, sys, urllib.request
from mathutils import Vector
a = sys.argv[sys.argv.index('--') + 1:]; plan = json.load(open(a[0])); OUT = a[1]; DESDE, HASTA = int(a[2]), int(a[3])
CACHE = os.environ.get('CACHE', '/tmp/ph'); os.makedirs(CACHE, exist_ok=True)
UA = {'User-Agent': 'fito-render'}
def get(u): return json.load(urllib.request.urlopen(urllib.request.Request(u, headers=UA)))
def bajar(u, p):
    if os.path.exists(p): return
    os.makedirs(os.path.dirname(p), exist_ok=True)
    with urllib.request.urlopen(urllib.request.Request(u, headers=UA)) as r, open(p, 'wb') as f: f.write(r.read())
CAT = {}
def buscar(palabras, tipo='models', no=()):
    if tipo not in CAT: CAT[tipo] = get(f'https://api.polyhaven.com/assets?t={tipo}')
    for w in palabras:
        for k, v in CAT[tipo].items():
            txt = (k + ' ' + v.get('name', '') + ' ' + ' '.join(v.get('tags', []))).lower()
            if w in txt and k not in no: return k
def modelo(asset, res='2k'):
    fs_ = get(f'https://api.polyhaven.com/files/{asset}')['gltf']
    g = (fs_.get(res) or fs_.get('1k'))['gltf']; d = f'{CACHE}/{asset}'; bajar(g['url'], f'{d}/m.gltf')
    for rel, inc in g.get('include', {}).items(): bajar(inc['url'], f'{d}/{rel}')
    antes = set(bpy.data.objects); bpy.ops.import_scene.gltf(filepath=f'{d}/m.gltf')
    nuevos = [o for o in bpy.data.objects if o not in antes]
    raiz = bpy.data.objects.new(asset, None); bpy.context.scene.collection.objects.link(raiz)
    for o in nuevos:
        if o.parent is None: o.parent = raiz
    return raiz, nuevos
def caja(objs):
    bpy.context.view_layer.update()
    ps = [o.matrix_world @ Vector(c) for o in objs if o.type == 'MESH' for c in o.bound_box]
    return Vector((min(p.x for p in ps), min(p.y for p in ps), min(p.z for p in ps))), Vector((max(p.x for p in ps), max(p.y for p in ps), max(p.z for p in ps)))
def poner(asset, x, y, z=0.0, rot=0.0, esc=1.0, res='2k'):
    if not asset: return None
    r, objs = modelo(asset, res); r.scale = (esc,) * 3; r.rotation_euler.z = math.radians(rot)
    lo, hi = caja(objs); r.location = (x - (lo.x + hi.x) / 2 * 1, y - (lo.y + hi.y) / 2, z - lo.z)
    return r, objs

bpy.ops.wm.read_factory_settings(use_empty=True)
sc = bpy.context.scene; FPS = 30; sc.render.fps = FPS
ac = plan.get('acento', [1, .55, .2])
# --- Mundo: HDRI de interior, tenue
h = buscar(['cafe', 'restaurant', 'interior', 'studio'], 'hdris')
w = bpy.data.worlds.new('w'); sc.world = w; w.use_nodes = True; nt = w.node_tree
if h:
    bajar(get(f'https://api.polyhaven.com/files/{h}')['hdri']['2k']['hdr']['url'], f'{CACHE}/{h}.hdr')
    env = nt.nodes.new('ShaderNodeTexEnvironment'); env.image = bpy.data.images.load(f'{CACHE}/{h}.hdr')
    nt.links.new(env.outputs[0], nt.nodes['Background'].inputs[0])
nt.nodes['Background'].inputs[1].default_value = 0.25
# --- Piso
bpy.ops.mesh.primitive_plane_add(size=30); piso = bpy.context.object
m = bpy.data.materials.new('piso'); m.use_nodes = True; b = m.node_tree.nodes['Principled BSDF']
b.inputs['Base Color'].default_value = (0.03, 0.025, 0.02, 1); b.inputs['Roughness'].default_value = 0.35; piso.data.materials.append(m)
# --- Set café
mesa_a = buscar(['round_table', 'wooden_table', 'coffee_table', 'table'])
silla_a = buscar(['wooden_chair', 'chair'])
taza_a = buscar(['coffee_cup', 'mug', 'cup', 'tea'])
plato_a = buscar(['plate', 'bowl'])
comida_a = buscar(['croissant', 'food_', 'bread', 'apple'])
print('ASSETS', h, mesa_a, silla_a, taza_a, plato_a, comida_a, flush=True)
top = 0.75; P = {}
r = poner(mesa_a, 0, 0)
if r: top = caja(r[1])[1].z
poner(silla_a, 0, -0.75, rot=0); poner(silla_a, 0.75, 0.1, rot=90)
P['taza'] = Vector((0.12, -0.05, top)); poner(taza_a, 0.12, -0.05, top)
P['plato'] = Vector((-0.15, 0.08, top)); poner(plato_a, -0.15, 0.08, top); poner(comida_a, -0.15, 0.08, top + 0.02)
# mesa del fondo (vacía, con una taza abandonada)
poner(mesa_a, -1.6, 2.6, res='1k'); poner(silla_a, -1.6, 1.9, res='1k'); poner(taza_a, -1.5, 2.55, top, res='1k')
P['fondo'] = Vector((-1.5, 2.55, top)); P['mesa'] = Vector((0, 0, top)); P['silla'] = Vector((0, -0.75, 0.5))
# --- Luces de cine: principal cálida + contraluz de acento + relleno
def luz(n, loc, col, e, tam=1.0):
    d = bpy.data.lights.new(n, 'AREA'); d.energy = e; d.color = col; d.size = tam
    o = bpy.data.objects.new(n, d); sc.collection.objects.link(o); o.location = loc
    t = o.constraints.new('TRACK_TO'); t.target = foco; t.track_axis = 'TRACK_NEGATIVE_Z'; t.up_axis = 'UP_Y'
bpy.ops.object.empty_add(location=(0, 0, top)); foco = bpy.context.object
luz('key', (1.2, -1.0, 2.2), (1, .82, .62), 220, 1.2)
luz('rim', (-1.0, 1.4, 1.6), tuple(ac), 260, 0.6)
luz('fill', (-1.5, -1.5, 1.2), (.55, .65, 1), 25, 2)
bpy.ops.object.light_add(type='POINT', location=(-1.6, 2.6, top + 0.9)); lf = bpy.context.object; lf.data.energy = 40; lf.data.color = tuple(ac)
# --- Cámara y planos
bpy.ops.object.empty_add(location=P['mesa']); mira = bpy.context.object
bpy.ops.object.camera_add(); cam = bpy.context.object; sc.camera = cam
t = cam.constraints.new('TRACK_TO'); t.target = mira; t.track_axis = 'TRACK_NEGATIVE_Z'; t.up_axis = 'UP_Y'
cam.data.dof.use_dof = True; cam.data.dof.focus_object = mira; cam.data.dof.aperture_fstop = 2.0
def V(*x): return Vector(x)
def orb(c, rad, z, a0, a1): return (c + V(rad * math.sin(a0), -rad * math.cos(a0), z), c + V(rad * math.sin(a1), -rad * math.cos(a1), z))
T = top
PLANOS = {
 'mesa_baja': lambda: (V(-0.5, -0.7, T + .06), V(0.3, -0.65, T + .1), P['taza'], P['mesa'], 35),
 'mano':      lambda: (V(0.35, -0.35, T + .15), V(0.28, -0.28, T + .12), P['taza'], P['taza'], 70),
 'general':   lambda: (V(1.8, -2.4, 1.7), V(1.4, -2.0, 1.5), P['mesa'], P['mesa'] + V(-.4, .6, 0), 30),
 'orbita':    lambda: (*orb(P['mesa'], 1.1, .55, -0.6, 0.5), P['mesa'], P['mesa'], 32),
 'taza':      lambda: (V(0.3, -0.25, T + .09), V(0.22, -0.2, T + .07), P['taza'], P['taza'], 85),
 'silla':     lambda: (V(0.6, -1.6, 0.9), V(0.3, -1.4, 0.8), P['silla'], P['mesa'], 40),
 'fondo':     lambda: (V(-0.6, 0.6, T + .25), V(-1.0, 1.4, T + .2), P['fondo'], P['fondo'], 45),
 'empuje':    lambda: (V(0, -1.6, T + .35), V(0, -0.7, T + .2), P['mesa'], P['plato'], 40),
 'arriba':    lambda: (V(0.05, -0.05, T + 1.6), V(-0.05, 0.05, T + 1.0), P['mesa'], P['mesa'], 35),
}
cortes = []
for p in plan['partes']:
    n = len(p['planos']); d = (p['a'] - p['de']) / n
    for i, k in enumerate(p['planos']): cortes.append((p['de'] + i * d, p['de'] + (i + 1) * d, k))
cortes[0] = (0, cortes[0][1], cortes[0][2]); cortes[-1] = (cortes[-1][0], plan['dur'], cortes[-1][2])
for s, e, k in cortes:
    A, B, m0, m1, lens = PLANOS.get(k, PLANOS['orbita'])()
    f0, f1 = round(s * FPS) + 1, max(round(e * FPS), round(s * FPS) + 2)
    for f, loc, mi in ((f0, A, m0), (f1, B, m1)):
        cam.location = loc; cam.keyframe_insert('location', frame=f); mira.location = mi; mira.keyframe_insert('location', frame=f)
        cam.data.lens = lens; cam.data.keyframe_insert('lens', frame=f)
for o in (cam, mira, cam.data):
    if o.animation_data:
        for fc in o.animation_data.action.fcurves:
            for kp in fc.keyframe_points: kp.interpolation = 'SINE'; kp.easing = 'EASE_IN_OUT'
# --- Render
sc.render.engine = 'CYCLES'; sc.cycles.device = 'CPU'; sc.cycles.samples = int(os.environ.get('MUESTRAS', '128'))
sc.cycles.use_denoising = True; sc.cycles.denoiser = 'OPENIMAGEDENOISE'
sc.render.resolution_x, sc.render.resolution_y = 1080, 1920; sc.render.use_motion_blur = False
# Optimización sin perder calidad: muestreo adaptativo, rebotes justos, datos persistentes, desenfoque de movimiento en composición
c = sc.cycles; c.use_adaptive_sampling = True; c.adaptive_threshold = 0.015; c.adaptive_min_samples = 16
c.max_bounces = 6; c.diffuse_bounces = 3; c.glossy_bounces = 3; c.transmission_bounces = 6; c.transparent_max_bounces = 8
c.caustics_reflective = False; c.caustics_refractive = False; c.blur_glossy = 1.0
sc.render.use_persistent_data = True
sc.view_layers[0].use_pass_vector = True; sc.view_layers[0].use_pass_z = True
sc.use_nodes = True; ct = sc.node_tree; ct.nodes.clear()
rl = ct.nodes.new('CompositorNodeRLayers'); vb = ct.nodes.new('CompositorNodeVecBlur'); co = ct.nodes.new('CompositorNodeComposite')
vb.samples = 16; vb.factor = 0.6
ct.links.new(rl.outputs['Image'], vb.inputs[0]); ct.links.new(rl.outputs['Depth'], vb.inputs[1]); ct.links.new(rl.outputs['Vector'], vb.inputs[2]); ct.links.new(vb.outputs[0], co.inputs[0])
sc.view_settings.view_transform = 'AgX'; sc.view_settings.look = 'AgX - Medium High Contrast'
sc.render.image_settings.file_format = 'PNG'; sc.render.filepath = f'{OUT}/'
sc.frame_start, sc.frame_end = DESDE, HASTA
bpy.ops.render.render(animation=True)
