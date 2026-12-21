"""
Genera la cabeza de la mascota (plastilina, pelo con vetas) y la exporta a .glb.

Uso:
  /Applications/Blender.app/Contents/MacOS/Blender -b -P scripts/mascot/build_head.py -- \
      --glb src/assets/models/mascot.glb --render scripts/mascot/previews

La cara mira hacia -Y en Blender (+Z en glTF). Los rasgos y los rizos visibles de frente están
trazados sobre la imagen de referencia (1254 × 1254 px): las listas de puntos de abajo son píxeles
de esa imagen. La nuca, que la imagen no muestra, se genera con rizos del mismo estilo.
"""
import bmesh, bpy, math, os, random, sys, time
import numpy as np
from mathutils import Matrix, Vector
from mathutils.bvhtree import BVHTree

argv = sys.argv[sys.argv.index('--') + 1:] if '--' in sys.argv else []
def arg(name, default=None):
    return argv[argv.index(name) + 1] if name in argv else default

random.seed(int(arg('--seed', 7)))

# ---- de píxeles de la referencia a unidades del modelo
PX = 450.0                 # px por unidad (ancho de la cara = 1)
PIVOT = (625.0, 665.0)     # centro de la cara en la imagen
ROLL = math.radians(5)     # la referencia está ladeada; el modelo queda derecho
def px(x, y):
    dx, dy = x - PIVOT[0], y - PIVOT[1]
    c, s = math.cos(ROLL), math.sin(ROLL)
    return ((dx * c + dy * s) / PX, -(-dx * s + dy * c) / PX)

# ---- escena y materiales
bpy.ops.wm.read_factory_settings(use_empty=True)
scene = bpy.context.scene

def srgb(h):
    v = [int(h[i:i + 2], 16) / 255 for i in (1, 3, 5)]
    return tuple(c / 12.92 if c <= 0.04045 else ((c + 0.055) / 1.055) ** 2.4 for c in v) + (1,)
def mat(name, color, rough):
    m = bpy.data.materials.new(name)
    m.use_nodes = True
    b = m.node_tree.nodes['Principled BSDF']
    # el color va en los vértices (color × sombra horneada, ver bake_ao)
    m['rgb'] = srgb(color)[:3]
    a = m.node_tree.nodes.new('ShaderNodeVertexColor'); a.layer_name = 'Color'
    m.node_tree.links.new(a.outputs['Color'], b.inputs['Base Color'])
    b.inputs['Roughness'].default_value = rough
    return m
def fibre_normal_map(n=256, strength=5.0):
    """Vetas finas a lo largo del rizo, repetibles en los dos ejes (ruido filtrado con FFT)."""
    rng = np.random.default_rng(3)
    fx, fy = np.meshgrid(np.fft.fftfreq(n) * n, np.fft.fftfreq(n) * n)
    def streaks(across, along):
        noise = np.fft.fft2(rng.standard_normal((n, n)))
        band = np.exp(-(fy / along) ** 2) * (np.abs(fx) / across) * np.exp(-(fx / across) ** 2)
        h = np.real(np.fft.ifft2(noise * band))
        return h / h.std()
    h = 0.6 * -np.abs(streaks(9, 2.2)) + 0.3 * -np.abs(streaks(20, 4)) + 0.12 * streaks(40, 7)
    dx = (np.roll(h, -1, 1) - np.roll(h, 1, 1)) * strength / 6
    dy = (np.roll(h, -1, 0) - np.roll(h, 1, 0)) * strength / 6
    l = np.sqrt(dx * dx + dy * dy + 1)
    px4 = np.stack([-dx / l * 0.5 + 0.5, -dy / l * 0.5 + 0.5, 0.5 / l + 0.5, np.ones_like(l)], -1)
    img = bpy.data.images.new('HairFibre', n, n, is_data=True)
    img.pixels.foreach_set(px4.astype(np.float32).ravel())
    img.pack()
    return img

M_SKIN = mat('Skin', '#F4B688', 0.75)
M_HAIR = mat('Hair', '#38231B', 0.90)
M_DARK = mat('Dark', '#2A201E', 0.60)

def add_fibre(m):
    nt = m.node_tree
    tex, nm = nt.nodes.new('ShaderNodeTexImage'), nt.nodes.new('ShaderNodeNormalMap')
    tex.image = fibre_normal_map()
    nt.links.new(tex.outputs['Color'], nm.inputs['Color'])
    nt.links.new(nm.outputs['Normal'], nt.nodes['Principled BSDF'].inputs['Normal'])
add_fibre(M_HAIR)

def add_mesh(name, verts, faces, material):
    me = bpy.data.meshes.new(name)
    me.from_pydata(verts, [], faces)
    me.polygons.foreach_set('use_smooth', [True] * len(faces))
    me.materials.append(material)
    o = bpy.data.objects.new(name, me)
    scene.collection.objects.link(o)
    return o

def blob(name, material, fn, seg=32):
    """Esfera unitaria deformada: fn(Vector unitario) -> posición final."""
    rings = seg // 2
    vs, fs = [fn(Vector((0, 0, 1)))], []
    for i in range(1, rings):
        a = math.pi * i / rings
        for j in range(seg):
            b = 2 * math.pi * j / seg
            vs.append(fn(Vector((math.sin(a) * math.cos(b), math.sin(a) * math.sin(b), math.cos(a)))))
    vs.append(fn(Vector((0, 0, -1))))
    last = len(vs) - 1
    for j in range(seg):
        k = (j + 1) % seg
        fs.append((0, 1 + j, 1 + k))
        fs.append((last, last - seg + k, last - seg + j))
        for i in range(rings - 2):
            a, b = 1 + i * seg, 1 + (i + 1) * seg
            fs.append((a + j, b + j, b + k, a + k))
    return add_mesh(name, vs, fs, material)

def ellipsoid(name, loc, scale, material, rot=None, seg=32):
    loc, rot = Vector(loc), rot or Matrix.Identity(3)
    return blob(name, material, lambda v: loc + rot @ Vector((v.x * scale[0], v.y * scale[1], v.z * scale[2])), seg)

def catmull(ctrl, n):
    """Curva suave por los puntos de control (tuplas de cualquier dimensión), remuestreada a n+1."""
    P = [ctrl[0]] + list(ctrl) + [ctrl[-1]]
    dense = []
    for i in range(1, len(P) - 2):
        for k in range(12):
            t = k / 12
            dense.append(tuple(0.5 * (2 * b + (c - a) * t + (2 * a - 5 * b + 4 * c - d) * t * t + (3 * b - a - 3 * c + d) * t ** 3)
                               for a, b, c, d in zip(P[i - 1], P[i], P[i + 1], P[i + 2])))
    dense.append(tuple(ctrl[-1]))
    L = [0.0]
    for a, b in zip(dense, dense[1:]):
        L.append(L[-1] + math.dist(a[:3], b[:3]))
    out, j = [], 0
    for i in range(n + 1):
        s = L[-1] * i / n
        while j < len(L) - 2 and L[j + 1] < s: j += 1
        f = (s - L[j]) / max(1e-9, L[j + 1] - L[j])
        out.append(tuple(a + (b - a) * f for a, b in zip(dense[j], dense[j + 1])))
    return out

def tube(name, ctrl, material, sides=10, step=0.03):
    """Tubo con puntas redondas. ctrl: [(x, y, z, radio)]."""
    length = sum(math.dist(a[:3], b[:3]) for a, b in zip(ctrl, ctrl[1:]))
    pts = catmull(ctrl, max(6, round(length / step)))
    C = [Vector(p[:3]) for p in pts]; R = [p[3] for p in pts]
    T = [(C[min(i + 1, len(C) - 1)] - C[max(i - 1, 0)]).normalized() for i in range(len(C))]
    rings = [(C[0] - T[0] * R[0] * math.cos(a), T[0], R[0] * math.sin(a)) for a in (math.radians(30), math.radians(62))]
    rings += list(zip(C, T, R))
    rings += [(C[-1] + T[-1] * R[-1] * math.cos(a), T[-1], R[-1] * math.sin(a)) for a in (math.radians(62), math.radians(30))]
    u = T[0].orthogonal().normalized()
    vs, fs = [C[0] - T[0] * R[0]], []
    for c, t, r in rings:
        u = (u - t * u.dot(t)).normalized()          # transporte paralelo: sin torsión
        w = t.cross(u)
        for j in range(sides):
            a = 2 * math.pi * j / sides
            vs.append(c + (u * math.cos(a) + w * math.sin(a)) * r)
    vs.append(C[-1] + T[-1] * R[-1])
    last = len(vs) - 1
    for j in range(sides):
        k = (j + 1) % sides
        fs.append((0, 1 + k, 1 + j))
        fs.append((last, last - sides + j, last - sides + k))
        for i in range(len(rings) - 1):
            a, b = 1 + i * sides, 1 + (i + 1) * sides
            fs.append((a + j, a + k, b + k, b + j))
    o = add_mesh(name, vs, fs, material)
    if material == M_HAIR:                                   # UV: u rodea el tubo (con giro), v lo recorre
        uv, along = o.data.uv_layers.new(name='UV'), length / len(rings) / 0.55
        phase = random.random()
        for f in o.data.polygons:
            q = [((i - 1) % sides, (i - 1) // sides) if 0 < i < last else (None, 0 if i == 0 else len(rings)) for i in f.vertices]
            js = [a for a, _ in q if a is not None]
            wrap = max(js) - min(js) > sides / 2
            for l, (a, b) in zip(f.loop_indices, q):
                a = js[0] if a is None else a
                if wrap and a < sides / 2: a += sides
                uv.data[l].uv = (a / sides + 0.45 * b * along + phase, b * along + phase)
    return o

# ---- cara
FA, FB, FY = 0.50, 0.50, -0.02
def fc(z): return 0.75 if z > 0 else 0.60
def face_y(x, z):
    return FY - FB * math.sqrt(max(0.0, 1 - (x / FA) ** 2 - (z / fc(z)) ** 2))
def face_n(x, z):
    return Vector((x / FA ** 2, (face_y(x, z) - FY) / FB ** 2, z / fc(z) ** 2)).normalized()
face = blob('Face', M_SKIN, lambda v: Vector((v.x * FA, FY + v.y * FB, v.z * fc(v.z))), seg=96)

CX = 0.015   # la cara de la referencia está girada apenas; se recentra
def on_face(x, y, lift=0.0):
    X, Z = px(x, y); X -= CX
    return Vector((X, face_y(X, Z), Z)) + face_n(X, Z) * lift

def face_tube(name, pts, lift=0.0):
    tube(name, [(*on_face(x, y, lift), r / PX) for x, y, r in pts], M_DARK, sides=10, step=0.02)

p = on_face(630, 686, 0.035)
ellipsoid('Nose', p, (0.115, 0.105, 0.098), M_SKIN)

face_tube('BrowL', [(470, 547, 9), (490, 532, 16), (528, 526, 20), (565, 533, 20), (592, 541, 19)], 0.004)
face_tube('BrowR', [(704, 549, 18), (732, 550, 20), (770, 559, 20), (800, 574, 16), (815, 586, 9)], 0.004)
face_tube('LidL', [(463, 604, 7), (500, 598, 9.5), (545, 601, 9.5), (579, 608, 8)], 0.012)
face_tube('LidR', [(697, 621, 8), (725, 618, 9.5), (765, 627, 9.5), (805, 641, 7)], 0.012)
face_tube('Mouth', [(586, 790, 7), (622, 790, 7.5), (665, 782, 7.5), (700, 769, 7.5), (722, 758, 7)], 0.002)
EYES = {}
for n, x, y in (('EyeL', 531, 627), ('EyeR', 740, 649)):
    c = on_face(x, y)
    X, Z = px(x, y)
    EYES[n] = ellipsoid(n, c, (0.069, 0.018, 0.069), M_DARK, (-face_n(X - CX, Z)).to_track_quat('Y', 'Z').to_matrix(), seg=24)

# ---- orejas: borde enrollado y concha abierta hacia la mejilla, fundidas con la cabeza
HOOPS = (1,)      # aros: 1 = su oreja izquierda (a la derecha de quien mira), -1 = la otra
ears = []
def smooth(e0, e1, x):
    t = min(1, max(0, (x - e0) / (e1 - e0)))
    return t * t * (3 - 2 * t)
for s in (-1, 1):
    c = Vector((s * 0.575, 0.02, -0.115))
    rot = Matrix.Rotation(s * math.radians(22), 3, 'Z') @ Matrix.Rotation(s * math.radians(8), 3, 'Y')
    def ear(v, s=s, c=c, rot=rot):
        o, h = v.x * s, v.z                                  # o: hacia afuera, h: altura
        rr = math.sqrt(o * o + h * h)
        if v.y < 0:
            plate = 0.040 * math.sqrt(max(0, 1 - rr ** 4))
            rim = 0.030 * math.exp(-((rr - 0.76) / 0.17) ** 2) * smooth(-0.75, 0.0, o + 0.35 * h)
            bowl = 0.052 * math.exp(-(((o + 0.12) / 0.50) ** 2 + ((h - 0.10) / 0.50) ** 2))
            y = -(plate + rim - bowl)
        else:
            y = v.y * 0.060
        width = 0.150 * (1 + 0.10 * h)                       # más ancha arriba, lóbulo más angosto
        return c + rot @ Vector((v.x * width, y, h * 0.180))
    ears.append(blob(f'Ear{s}', M_SKIN, ear, seg=64))

def fuse_ears():
    """Une cara y orejas en una sola piel y suaviza la unión, sin costura."""
    bpy.ops.object.select_all(action='DESELECT')
    for o in ears + [face]: o.select_set(True)
    bpy.context.view_layer.objects.active = face
    bpy.ops.object.join()
    face.data.remesh_voxel_size = 0.011
    bpy.ops.object.voxel_remesh()
    bm = bmesh.new(); bm.from_mesh(face.data)
    near = []
    for v in bm.verts:
        x, y, z = v.co
        if abs(x) < 0.36 or not -0.36 < z < 0.12: continue
        d = (math.sqrt((x / FA) ** 2 + ((y - FY) / FB) ** 2 + (z / fc(z)) ** 2) - 1) * 0.5
        k = math.exp(-(d / 0.030) ** 2) * smooth(0.36, 0.44, abs(x))
        if k > 0.02: near.append((v, k))
    for _ in range(30):
        new = [(v, v.co.lerp(sum((e.other_vert(v).co for e in v.link_edges), Vector()) / len(v.link_edges), 0.6 * k)) for v, k in near]
        for v, co in new: v.co = co
    # la remalla deja escalones finos: una pasada leve en todo
    for _ in range(3):
        bmesh.ops.smooth_vert(bm, verts=bm.verts, factor=0.5, use_axis_x=True, use_axis_y=True, use_axis_z=True)
    bm.to_mesh(face.data); bm.free()
    m = face.modifiers.new('Dec', 'DECIMATE'); m.ratio = min(1, 10000 / len(face.data.polygons) / 2)
    bpy.ops.object.modifier_apply(modifier='Dec')
    bpy.ops.object.shade_smooth()
    face.data.materials.clear(); face.data.materials.append(M_SKIN)
fuse_ears()

for s in HOOPS:
    h, q = Vector((s * 0.555, -0.035, -0.315)), Matrix.Rotation(s * math.radians(-60), 3, 'Z')
    ring = [h + q @ Vector((0.083 * math.cos(a), 0, 0.083 * math.sin(a))) for a in (2 * math.pi * i / 32 for i in range(32))]
    vs, fs = [], []
    for i, pc in enumerate(ring):
        o, side = (pc - h).normalized(), q @ Vector((0, 1, 0))
        vs += [pc + (o * math.cos(b) + side * math.sin(b)) * 0.028 for b in (2 * math.pi * j / 12 for j in range(12))]
        for j in range(12):
            i2, j2 = (i + 1) % 32, (j + 1) % 12
            fs.append((i * 12 + j, i * 12 + j2, i2 * 12 + j2, i2 * 12 + j))
    add_mesh(f'Hoop{s}', vs, fs, M_DARK)

# ---- pelo visible de frente: (capa, [(x, y, radio)...][, profundidad fija]) en px. Capa mayor = más adelante.
CURLS = [
    # corona
    (0.5, [(570, 128, 9), (595, 118, 17), (630, 122, 25), (655, 148, 33), (660, 185, 36), (645, 215, 32)]),
    (-2, [(565, 190, 14), (588, 167, 14), (615, 163, 14), (645, 180, 14)]),
    (-2.5, [(700, 165, 13), (720, 152, 13), (747, 150, 12), (770, 166, 12), (781, 192, 11), (774, 225, 10)]),
    (-1, [(695, 195, 22), (728, 193, 22), (755, 210, 24), (768, 245, 24)]),
    (0, [(441, 240, 20), (448, 203, 26), (474, 175, 28), (512, 171, 28), (548, 188, 30), (580, 220, 30)]),
    (1, [(562, 335, 26), (537, 303, 29), (531, 264, 31), (552, 231, 32), (590, 223, 32), (628, 236, 28), (655, 258, 24)]),
    (1, [(525, 252, 20), (492, 239, 23), (459, 249, 25), (452, 281, 25), (468, 309, 26), (503, 319, 27), (540, 318, 25)]),
    (0.3, [(640, 228, 20), (676, 213, 24), (712, 222, 26), (730, 252, 26), (724, 290, 24)]),
    (1.8, [(660, 250, 22), (665, 275, 25), (690, 297, 26), (720, 299, 20), (736, 283, 9)]),
    (1.2, [(645, 280, 20), (615, 274, 25), (604, 293, 26), (630, 311, 26), (652, 336, 26), (666, 368, 26), (700, 388, 24)]),
    (0.8, [(603, 338, 23), (614, 360, 26), (640, 376, 26)]),
    # izquierda
    (-1.5, [(398, 290, 27), (391, 250, 26), (407, 223, 24), (440, 220, 24)]),
    (0.4, [(346, 306, 13), (355, 332, 21), (388, 347, 27), (427, 332, 32), (462, 298, 32)]),
    (-2, [(299, 305, 11), (304, 275, 13), (327, 257, 13), (352, 262, 12), (372, 288, 14)]),
    (-0.5, [(330, 335, 18), (302, 322, 21), (274, 335, 25), (268, 367, 27), (290, 390, 28), (328, 388, 30), (365, 370, 30)]),
    (-0.8, [(355, 425, 22), (357, 393, 24), (388, 380, 26), (405, 410, 26)]),
    (-1, [(244, 420, 9), (230, 441, 18), (234, 472, 27), (265, 485, 28), (298, 468, 29), (325, 435, 28), (350, 420, 26)]),
    (1.4, [(505, 382, 23), (470, 368, 26), (433, 380, 28), (415, 415, 29), (429, 451, 30), (466, 467, 30), (504, 455, 29), (530, 425, 26)]),
    (2, [(568, 455, 14), (540, 446, 22), (509, 424, 26), (504, 388, 27), (524, 361, 28), (556, 357, 28), (584, 382, 29), (622, 402, 29), (665, 405, 28), (705, 395, 26)]),
    (0.8, [(400, 455, 22), (362, 452, 25), (328, 463, 27), (319, 495, 27), (336, 526, 28), (368, 530, 28), (398, 510, 25)]),
    (1.4, [(425, 452, 17), (394, 463, 18), (391, 490, 19), (416, 507, 20)]),
    (1.6, [(396, 517, 9), (408, 531, 15), (433, 526, 21), (452, 498, 24)]),
    (-1.2, [(241, 519, 8), (227, 535, 15), (232, 562, 20), (258, 572, 21), (292, 560, 22)]),
    (-0.6, [(275, 570, 20), (283, 538, 24), (310, 530, 26), (333, 556, 27), (318, 592, 28)]),
    (-1.4, [(300, 610, 15), (269, 612, 19), (264, 640, 19), (283, 658, 18), (310, 658, 16)]),
    (0.4, [(385, 560, 24), (374, 590, 27), (380, 625, 25), (393, 658, 18)], -0.10),
    # flequillo
    (2.6, [(712, 402, 20), (705, 368, 26), (728, 344, 27), (754, 355, 28), (757, 392, 29), (737, 425, 29), (698, 441, 28), (658, 458, 29), (625, 487, 30), (585, 498, 30), (553, 487, 23), (543, 466, 19)]),
    (1.5, [(690, 458, 12), (676, 480, 11), (664, 501, 9)]),
    # nuca que asoma bajo las orejas
    (-4, [(408, 815, 20), (420, 845, 24), (450, 858, 24), (480, 850, 22)], 0.20),
    (-5, [(462, 870, 18), (482, 892, 19), (512, 893, 18), (540, 880, 16)], 0.24),
    (-4, [(845, 838, 20), (818, 842, 22), (795, 835, 22)], 0.20),
    (-5, [(790, 868, 24), (772, 888, 25), (742, 890, 24), (715, 880, 20)], 0.24),
    # derecha
    (1.4, [(795, 308, 22), (771, 288, 25), (782, 257, 26), (814, 242, 27), (846, 257, 27), (862, 290, 28), (850, 324, 29), (815, 338, 28), (772, 330, 22)]),
    (-1, [(785, 222, 20), (828, 218, 21), (862, 237, 22), (876, 275, 20)]),
    (-2, [(900, 285, 12), (922, 278, 12), (944, 293, 12), (950, 322, 11), (936, 355, 11)]),
    (-0.8, [(880, 305, 22), (908, 303, 24), (928, 333, 24), (935, 368, 24)]),
    (-0.8, [(983, 303, 9), (1003, 317, 18), (1006, 352, 23), (982, 377, 25), (946, 368, 26), (915, 352, 24)]),
    (0.8, [(860, 385, 23), (880, 367, 25), (906, 370, 27), (918, 402, 28), (912, 440, 27)]),
    (0.8, [(765, 405, 16), (790, 388, 17), (822, 378, 17)]),
    (1.8, [(778, 416, 15), (806, 404, 21), (842, 405, 23), (866, 430, 24), (858, 463, 20)]),
    (3, [(825, 440, 14), (806, 462, 24), (815, 494, 29), (848, 507, 30), (881, 489, 31), (890, 454, 29), (872, 428, 20)]),
    (0.4, [(920, 405, 24), (955, 418, 27), (975, 452, 28), (983, 495, 28)]),
    (-0.8, [(905, 465, 27), (935, 470, 27), (955, 505, 27)]),
    (-1, [(1052, 469, 9), (1067, 488, 16), (1059, 517, 24), (1025, 524, 26), (993, 505, 28), (978, 475, 26)]),
    (-1.8, [(985, 400, 20), (1010, 420, 21), (1012, 455, 20)]),
    (1, [(900, 508, 22), (930, 498, 24), (960, 517, 26), (966, 555, 27), (955, 590, 27), (925, 605, 27), (895, 590, 20)]),
    (1.8, [(925, 545, 10), (917, 566, 17), (890, 575, 20), (863, 562, 21), (858, 532, 20)]),
    (-1.2, [(1038, 566, 8), (1052, 583, 15), (1045, 614, 21), (1015, 624, 24), (985, 612, 25), (985, 575, 22)]),
    (0.6, [(872, 590, 25), (884, 625, 28), (882, 660, 27), (866, 690, 22), (852, 706, 17)], -0.10),
    (-0.6, [(925, 630, 26), (955, 645, 27), (960, 680, 25), (940, 700, 20)]),
    (-1.6, [(975, 660, 20), (994, 682, 19), (984, 710, 20), (955, 721, 18)]),
]

SX, SY, SZ = 0.82, 0.52, 0.60          # semiejes del volumen de pelo
SC = Vector((0.0, 0.06, 0.59))
def hair_y(X, Z, r):
    q = 1 - ((X - SC.x) / SX) ** 2 - ((Z - SC.z) / SZ) ** 2
    y = SC.y - SY * math.sqrt(max(0.0, q))
    if (X / FA) ** 2 + (Z / fc(Z)) ** 2 < 1:       # nunca por dentro de la frente
        y = min(y, face_y(X, Z) - 0.55 * r)
    return y

for i, (layer, pts, *fixed) in enumerate(CURLS):
    out, n = [], len(pts)
    raw = [(*px(x, y), r / PX) for x, y, r in pts]
    ys = [hair_y(X - CX, Z, r) for X, Z, r in raw]
    mean = sum(ys) / n
    cx, cz = sum(q[0] for q in raw) / n, sum(q[1] for q in raw) / n
    # los rizos del borde de la silueta avanzan en espiral: de perfil tienen cuerpo, no son un disco
    edge = smooth(0.45, 0.95, math.hypot((cx - SC.x) / SX, (cz - SC.z) / SZ))
    swing = 0.10 + 0.20 * edge * (0 if fixed else 1) * (1 if i % 2 else -1)
    for k, ((X, Z, r), y) in enumerate(zip(raw, ys)):
        y = 0.8 * y + 0.2 * mean                    # el rizo no se dobla del todo con el cráneo
        if fixed: y, layer = fixed[0], 0
        y -= layer * 0.055 + swing * (k / (n - 1) - 0.5)   # y sube a lo largo: se enrosca sobre sí
        out.append((X - CX, y, Z, r))
    tube(f'Hair{i}', out, M_HAIR, step=0.030)

# ---- relleno: que no se vea la piel ni huecos entre rizos
# El casquete se hunde bajo la piel antes de llegar a la frente: el borde visible son siempre rizos.
def cap(v):
    y = v.y * (0.50 if v.y < 0 else 0.40)
    if v.y < 0: y *= 0.62 + 0.38 * smooth(-0.16, 0.14, v.z)
    return Vector((v.x * 0.62, 0.09 + y, 0.56 + v.z * (0.36 if v.z > 0 else 0.48)))
blob('HairCap', M_HAIR, cap, seg=40)
CROWN = (Vector((0, 0.25, 0.35)), (0.64, 0.67, 0.61))      # parte de atrás, redonda
NAPE = (Vector((0, 0.24, 0.08)), (0.56, 0.52, 0.56))       # baja hacia el cuello
def inner(vol, k=0.07):
    c, r = vol
    return lambda v: c + Vector((v.x * (r[0] - k), v.y * (r[1] - k) * (0.5 if v.y < 0 else 1), v.z * (r[2] - k)))
blob('HairCrown', M_HAIR, inner(CROWN), seg=40)
blob('HairNape', M_HAIR, inner(NAPE, 0.03), seg=32)

# ---- nuca y costados: rizos procedurales, acostados sobre el volumen
def back_surface(d):
    """Punto y normal del volumen de pelo en la dirección d (desde el centro de la cabeza)."""
    o = Vector((0, 0.24, 0.30))
    best = None
    for c, a in (CROWN, NAPE):
        A = sum((d[i] / a[i]) ** 2 for i in range(3))
        B = sum(d[i] * (o[i] - c[i]) / a[i] ** 2 for i in range(3))
        D = B * B - A * (sum(((o[i] - c[i]) / a[i]) ** 2 for i in range(3)) - 1)
        t = (-B + math.sqrt(D)) / A
        if best is None or t > best[0]:
            q = o + d * t
            best = (t, q, Vector([(q[i] - c[i]) / a[i] ** 2 for i in range(3)]).normalized())
    return best[1], best[2]

N, ga, made = 66, math.pi * (3 - math.sqrt(5)), 0
for i in range(N):
    z = 1 - 2 * (i + 0.5) / N
    q = math.sqrt(1 - z * z)
    d = Vector((math.cos(ga * i) * q, math.sin(ga * i) * q, z))
    p, nrm = back_surface(d)
    crown = p.z > 0.40
    if p.y < (0.0 if crown else 0.16) or p.z < (-0.40 if abs(p.x) < 0.30 else -0.28): continue
    if p.y < 0.34 and p.z < 0.14: continue                # deja libres las orejas
    u = nrm.orthogonal().normalized()
    u = Matrix.Rotation(random.uniform(0, 2 * math.pi), 3, nrm) @ u
    w = nrm.cross(u) * random.choice((-1, 1))
    R, r = random.uniform(0.185, 0.225), random.uniform(0.088, 0.102)
    turn, K = random.uniform(1.45, 2.05) * math.pi, 11
    hook = p.y > 0.45 and random.random() < 0.35                          # algunos levantan la punta
    ctrl = []
    for k in range(K):
        t = k / (K - 1)
        a, rr = t * turn, R * (1.12 - 0.35 * t)
        lift = (0.01 if p.y > 0.2 else -0.05) + 0.09 * t + (0.04 * max(0, t - 0.6) / 0.4 if hook else 0)
        c = p + (u * math.cos(a) + w * math.sin(a)) * rr + nrm * lift
        ctrl.append((*c, r * (0.85 + 0.15 * min(1, t * 4)) * (1 - 0.65 * max(0, t - 0.65) / 0.35)))
    tube(f'Back{i}', ctrl, M_HAIR, sides=8, step=0.05)
    made += 1

def small_curl(name, p, nrm, along, R, r, turn, lift0=0.0):
    u = (along - nrm * along.dot(nrm)).normalized()
    w = nrm.cross(u)
    ctrl = []
    for k in range(8):
        t = k / 7
        a, rr = t * turn, R * (1.1 - 0.35 * t)
        c = p + (u * math.cos(a) + w * math.sin(a)) * rr + nrm * (lift0 + 0.04 * t)
        ctrl.append((*c, r * (0.85 + 0.15 * min(1, t * 4)) * (1 - 0.55 * max(0, t - 0.65) / 0.35)))
    tube(name, ctrl, M_HAIR, sides=8, step=0.035)

# nacimiento del pelo: rizos chicos que salen directo de la piel, de patilla a patilla
rows = 0
for row, (shift, count) in enumerate(((0.0, 17), (0.10, 15), (0.20, 13))):
    for i in range(count):
        t = -1 + 2 * (i + 0.5 * (row % 2) + 0.25) / count
        X = 0.475 * math.sin(t * math.pi / 2) * (1 - 0.35 * shift)
        Z = 0.17 + shift + 0.33 * math.cos(t * math.pi / 2) ** 0.8 + random.uniform(-0.02, 0.02)
        if (X / FA) ** 2 + (Z / fc(Z)) ** 2 > 0.97: continue
        nrm = face_n(X, Z)
        p = Vector((X, face_y(X, Z), Z))
        small_curl(f'Line{row}_{i}', p, nrm, Vector((random.uniform(-1, 1), 0, random.uniform(-1, 1))),
                   random.uniform(0.060, 0.078), random.uniform(0.038, 0.046), random.choice((-1, 1)) * random.uniform(1.3, 1.8) * math.pi, 0.012)
        rows += 1

# claros que quedaban en el centro, entre el flequillo y la corona
for i, (X, Z) in enumerate(((-0.13, 0.51), (-0.04, 0.50), (0.05, 0.52), (0.14, 0.50), (0.0, 0.58), (0.10, 0.59), (0.20, 0.55), (0.22, 0.48))):
    small_curl(f'Fill{i}', Vector((X, face_y(X, Z), Z)), face_n(X, Z), Vector((1, 0, 0.3 * (-1) ** i)), 0.062, 0.046, (-1) ** i * 1.6 * math.pi, 0.012)

# ---- unir por material: tres mallas, tres draw calls
for m in (M_SKIN, M_HAIR, M_DARK):
    objs = [o for o in scene.objects if o.type == 'MESH' and o.data.materials[0] == m and o not in EYES.values()]
    bpy.ops.object.select_all(action='DESELECT')
    for o in objs: o.select_set(True)
    bpy.context.view_layer.objects.active = objs[0]
    bpy.ops.object.join()
    objs[0].name = objs[0].data.name = m.name
print('STATS', {o.name: len(o.data.vertices) for o in scene.objects}, 'nuca', made)

# ---- sombra de contacto horneada en los vértices: separa los rizos sin texturas ni luces extra
def bake_ao(rays=96, reach=0.38, floor=0.05):
    meshes = [o for o in scene.objects if o.type == 'MESH']
    def build(objs):
        vs, fs = [], []
        for o in objs:
            n = len(vs)
            vs += [v.co.copy() for v in o.data.vertices]
            fs += [tuple(i + n for i in f.vertices) for f in o.data.polygons]
        return BVHTree.FromPolygons(vs, fs)
    full = build(meshes)
    # ojos, cejas y boca no manchan la piel: su malla es muy gruesa para sombras tan finas
    no_dark = build([o for o in meshes if o.data.materials[0] != M_DARK])
    ga = math.pi * (3 - math.sqrt(5))
    dirs = []
    for i in range(rays):                                    # hemisferio ponderado por coseno
        q = math.sqrt((i + 0.5) / rays)
        dirs.append(Vector((q * math.cos(ga * i), q * math.sin(ga * i), math.sqrt(1 - q * q))))
    for o in meshes:
        rgb = o.data.materials[0]['rgb']
        skin = o.data.materials[0] == M_SKIN
        tree = no_dark if skin else full
        col = o.data.color_attributes.new('Color', 'FLOAT_COLOR', 'POINT')
        # leer normales y posiciones antes de escribir: si no, Blender las recalcula en cada vértice
        data, colors = [(v.co.copy(), v.normal.copy()) for v in o.data.vertices], []
        for co, normal in data:
            m = normal.to_track_quat('Z', 'Y').to_matrix()
            occ = 0.0
            for d in dirs:
                hit = tree.ray_cast(co + normal * 0.004, m @ d, reach)
                if hit[0] is not None: occ += 1 - (hit[3] / reach) ** 2
            k = max(floor, 1 - occ / rays)
            # en la piel la sombra tira a cálido en vez de a gris
            colors += [*(c * k ** e for c, e in zip(rgb, (0.38, 0.55, 0.62) if skin else (1.45, 1.55, 1.6))), 1]
        if skin:                                             # sin grano ni borde marcado en la frente
            adj = [[] for _ in data]
            for e in o.data.edges:
                a, b = e.vertices; adj[a].append(b); adj[b].append(a)
            rgbs = [Vector(colors[i:i + 3]) for i in range(0, len(colors), 4)]
            for _ in range(8):
                rgbs = [(c + sum((rgbs[j] for j in n), Vector((0, 0, 0)))) / (len(n) + 1) for c, n in zip(rgbs, adj)]
            colors = [x for c in rgbs for x in (*c, 1)]
        col.data.foreach_set('color', colors)
t0 = time.time(); bake_ao(int(arg('--ao', 96))); print('STATS ao', round(time.time() - t0, 1), 's')

# ---- ojos animables: 'Gaze' gira desde el centro de la cara (los ojos se deslizan sobre ella) y cada
# ojo tiene su origen en el párpado (al aplastarlo en vertical, parpadea)
gaze = bpy.data.objects.new('Gaze', None); scene.collection.objects.link(gaze)
gaze.location = (0, FY, 0)
for (n, o), lid in zip(EYES.items(), ((531, 601), (740, 622))):
    pivot = on_face(*lid)
    o.data.transform(Matrix.Translation(-pivot))
    o.parent = gaze
    o.location = pivot - Vector(gaze.location)

# ---- exportar
if arg('--glb'):
    os.makedirs(os.path.dirname(os.path.abspath(arg('--glb'))), exist_ok=True)
    bpy.ops.export_scene.gltf(filepath=os.path.abspath(arg('--glb')), export_format='GLB', export_texcoords=True, export_image_format='WEBP', export_image_quality=80, export_vertex_color='ACTIVE',
                              export_draco_mesh_compression_enable=True, export_draco_mesh_compression_level=6)

# ---- vistas de revisión
if arg('--render'):
    out = os.path.abspath(arg('--render'))
    os.makedirs(out, exist_ok=True)
    scene.render.engine = 'BLENDER_EEVEE'
    scene.view_settings.view_transform = 'Standard'
    scene.render.resolution_x = scene.render.resolution_y = int(arg('--res', 750))
    scene.eevee.taa_render_samples = 16
    w = bpy.data.worlds.new('W'); scene.world = w; w.use_nodes = True
    w.node_tree.nodes['Background'].inputs[0].default_value = srgb('#D9CBC1')
    w.node_tree.nodes['Background'].inputs[1].default_value = 0.85
    cam = bpy.data.objects.new('Cam', bpy.data.cameras.new('Cam')); scene.collection.objects.link(cam); scene.camera = cam
    cam.data.type, cam.data.ortho_scale = 'ORTHO', 1254 / PX
    lamps = []
    for loc, e, size in (((-2.2, -2.6, 3.2), 210, 1.4), ((3, -2, 0.5), 18, 3), ((0, 3, 2.5), 40, 2)):
        l = bpy.data.objects.new('L', bpy.data.lights.new('L', 'AREA')); scene.collection.objects.link(l)
        l.data.energy, l.data.size = e, size
        lamps.append((l, Vector(loc)))
    target = Vector((0, 0, (PIVOT[1] - 627) / PX))
    # 'reference' repite el encuadre y la inclinación de la imagen original
    for name, az, el, roll in (('reference', 0, 0, ROLL), ('front', 0, 6, 0), ('three_quarter', 35, 10, 0), ('three_quarter_l', -35, 10, 0), ('side', 90, 5, 0), ('back', 180, 8, 0)):
        a, e = math.radians(az), math.radians(el)
        d = Vector((math.sin(a) * math.cos(e), -math.cos(a) * math.cos(e), math.sin(e)))
        cam.location = target + d * 6
        cam.rotation_euler = ((-d).to_track_quat('-Z', 'Y').to_matrix() @ Matrix.Rotation(roll, 3, 'Z')).to_euler()
        for l, loc in lamps:                                 # la luz acompaña a la cámara
            l.location = Matrix.Rotation(a, 3, 'Z') @ loc
            l.rotation_euler = (target - l.location).to_track_quat('-Z', 'Y').to_euler()
        scene.render.filepath = f'{out}/{name}.png'
        t0 = time.time(); bpy.ops.render.render(write_still=True); print('STATS', name, round(time.time() - t0, 1), 's')
