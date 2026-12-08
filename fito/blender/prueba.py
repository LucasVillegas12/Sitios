# Prueba Blender + Poly Haven: manzana sobre mesa de madera, luz HDRI de estudio, cámara que orbita. 5 s, 1080x1920.
import bpy, json, math, os, urllib.request
OUT = os.environ.get('OUT', '/tmp/blender'); os.makedirs(OUT, exist_ok=True)
UA = {'User-Agent': 'fito-render'}
def get(u): return json.load(urllib.request.urlopen(urllib.request.Request(u, headers=UA)))
def bajar(u, p):
    os.makedirs(os.path.dirname(p), exist_ok=True)
    with urllib.request.urlopen(urllib.request.Request(u, headers=UA)) as r, open(p, 'wb') as f: f.write(r.read())
def modelo(asset, res='1k'):
    g = get(f'https://api.polyhaven.com/files/{asset}')['gltf'][res]['gltf']
    d = f'{OUT}/{asset}'; bajar(g['url'], f'{d}/m.gltf')
    for rel, inc in g.get('include', {}).items(): bajar(inc['url'], f'{d}/{rel}')
    antes = set(bpy.data.objects); bpy.ops.import_scene.gltf(filepath=f'{d}/m.gltf')
    return [o for o in bpy.data.objects if o not in antes]
def buscar(palabras, tipo='models'):
    d = get(f'https://api.polyhaven.com/assets?t={tipo}')
    for w in palabras:
        for k in d:
            if w in k: return k
bpy.ops.wm.read_factory_settings(use_empty=True)
sc = bpy.context.scene
# Luz: HDRI de estudio
hdri = buscar(['studio_small', 'studio'], 'hdris') or 'studio_small_09'
u = get(f'https://api.polyhaven.com/files/{hdri}')['hdri']['1k']['hdr']['url']; bajar(u, f'{OUT}/h.hdr')
w = bpy.data.worlds.new('w'); sc.world = w; w.use_nodes = True
nt = w.node_tree; env = nt.nodes.new('ShaderNodeTexEnvironment'); env.image = bpy.data.images.load(f'{OUT}/h.hdr')
nt.links.new(env.outputs[0], nt.nodes['Background'].inputs[0]); nt.nodes['Background'].inputs[1].default_value = 0.8
# Objetos
mesa = buscar(['wooden_table', 'table']); fruta = buscar(['food_apple', 'apple', 'food_'])
print('assets:', hdri, mesa, fruta)
top = 0.0
if mesa:
    objs = modelo(mesa); bpy.context.view_layer.update()
    top = max((o.matrix_world @ __import__('mathutils').Vector(c))[2] for o in objs if o.type == 'MESH' for c in o.bound_box)
if fruta:
    objs = modelo(fruta)
    for o in objs:
        if o.parent is None: o.location.z += top; o.scale *= 2.5
# Cámara que orbita
bpy.ops.object.empty_add(location=(0, 0, top + 0.08)); piv = bpy.context.object
bpy.ops.object.camera_add(location=(0, -0.55, top + 0.22)); cam = bpy.context.object; sc.camera = cam
cam.data.lens = 50; cam.parent = piv
c = cam.constraints.new('TRACK_TO'); c.target = piv; c.track_axis = 'TRACK_NEGATIVE_Z'; c.up_axis = 'UP_Y'
cam.data.dof.use_dof = True; cam.data.dof.focus_object = piv; cam.data.dof.aperture_fstop = 2.8
sc.frame_start, sc.frame_end = 1, 150; sc.render.fps = 30
piv.rotation_euler = (0, 0, 0); piv.keyframe_insert('rotation_euler', frame=1)
piv.rotation_euler = (0, 0, math.radians(70)); piv.keyframe_insert('rotation_euler', frame=150)
# Render
sc.render.engine = 'CYCLES'; sc.cycles.device = 'CPU'; sc.cycles.samples = int(os.environ.get('MUESTRAS', '24'))
sc.cycles.use_denoising = True; sc.render.resolution_x, sc.render.resolution_y = 1080, 1920
sc.render.image_settings.file_format = 'PNG'; sc.render.filepath = f'{OUT}/f/'
sc.view_settings.view_transform = 'AgX'
bpy.ops.render.render(animation=True)
