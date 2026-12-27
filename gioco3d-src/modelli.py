# Modella con Blender (bpy) tutti gli oggetti del gioco 3D e li salva in un file binario compatto.
# Uso: python3 modelli.py <cartella di uscita>.  Coordinate come in three.js: x destra, y alto, z verso chi guarda.
import bpy, bmesh, sys, json, math, random
import numpy as np
from mathutils import Vector, Matrix
from mathutils.bvhtree import BVHTree
OUT = sys.argv[1] if len(sys.argv) > 1 else '.'
random.seed(7); np.random.seed(7)

def hexc(h):  # colore sRGB -> lineare
    h = h.lstrip('#'); c = [int(h[i:i+2], 16)/255 for i in (0, 2, 4)]
    return tuple(x/12.92 if x <= .04045 else ((x+.055)/1.055)**2.4 for x in c)
def mul(c, k): return tuple(min(1, x*k) for x in c)

GROUPS = {}
class G:
    def __init__(s, name, ao=1.2, rays=40, skin=False, floor=False):
        s.name, s.ao, s.rays, s.skin, s.floor = name, ao, rays, skin, floor
        s.P, s.F, s.C, s.S = [], [], [], []   # vertici, facce, colore per faccia, pelle per vertice
        GROUPS[name] = s
    def add(s, bm, col, bone=0, M=None, colfn=None, skinfn=None):
        if M is not None: bm.transform(M)
        bm.verts.ensure_lookup_table(); base = len(s.P); bm.normal_update()
        for v in bm.verts:
            s.P.append(tuple(v.co))
            if s.skin: s.S.append(skinfn(v.co) if skinfn else (bone, bone, 255))
        for f in bm.faces:
            s.F.append([base+v.index for v in f.verts])
            s.C.append(colfn(f.calc_center_median(), f.normal) if colfn else col)
        bm.free()
    # --- forme
    def box(s, c, d, col, bev=.03, rot=None, seg=2, **k):
        bm = bmesh.new(); bmesh.ops.create_cube(bm, size=1)
        bmesh.ops.scale(bm, vec=d, verts=bm.verts)
        if bev: bmesh.ops.bevel(bm, geom=bm.edges[:], offset=min(bev, min(d)*.45), segments=seg, profile=.5, affect='EDGES')
        bm.verts.index_update()
        M = Matrix.Translation(c)
        if rot: M = M @ Matrix.Rotation(rot[1], 4, 'Y') @ Matrix.Rotation(rot[0], 4, 'X') @ Matrix.Rotation(rot[2], 4, 'Z')
        s.add(bm, hexc(col) if isinstance(col, str) else col, M=M, **k)
    def lathe(s, c, prof, col, seg=16, rot=None, sc=(1, 1, 1), cols=None, **k):
        # prof: [(raggio, altezza)...]; cols: colore per anello
        bm = bmesh.new(); rings = []
        for r, y in prof:
            if r < 1e-4: rings.append([bm.verts.new((0, y, 0))])
            else: rings.append([bm.verts.new((r*math.cos(a), y, -r*math.sin(a))) for a in [2*math.pi*i/seg for i in range(seg)]])
        fc = []
        for j in range(len(rings)-1):
            A, B = rings[j], rings[j+1]
            for i in range(seg):
                q = [A[i % len(A)], A[(i+1) % len(A)], B[(i+1) % len(B)], B[i % len(B)]]
                u = []; [u.append(v) for v in q if v not in u]
                if len(u) > 2: bm.faces.new(u); fc.append(j)
        bm.verts.index_update()
        M = Matrix.Translation(c)
        if rot: M = M @ Matrix.Rotation(rot[1], 4, 'Y') @ Matrix.Rotation(rot[0], 4, 'X') @ Matrix.Rotation(rot[2], 4, 'Z')
        M = M @ Matrix.Diagonal((*sc, 1))
        base = len(s.C); s.add(bm, hexc(col) if isinstance(col, str) else col, M=M, **k)
        if cols:
            for n, j in enumerate(fc): s.C[base+n] = hexc(cols[j]) if isinstance(cols[j], str) else cols[j]
    def ball(s, c, r, col, seg=14, rows=9, **k):
        r = (r, r, r) if not isinstance(r, tuple) else r
        s.lathe(c, [(math.sin(math.pi*i/rows), -math.cos(math.pi*i/rows)) for i in range(rows+1)], col, seg, sc=r, **k)
    def cyl(s, c, r, h, col, seg=16, bev=.02, r2=None, **k):
        r2 = r if r2 is None else r2; b = min(bev, h*.45, r*.45, r2*.45) if bev else 0
        p = [(0, -h/2), (r-b, -h/2), (r, -h/2+b), (r2, h/2-b), (r2-b, h/2), (0, h/2)] if b else [(0, -h/2), (r, -h/2), (r2, h/2), (0, h/2)]
        s.lathe(c, p, col, seg, **k)
    def tube(s, pts, radii, col, seg=10, colfn=None, bones=None, joint=None, soft=.09):
        # arto: tubo che passa per i punti, con estremita' arrotondate
        pts = [Vector(p) for p in pts]; n = len(pts); bm = bmesh.new(); rings = []
        def frame(i):
            t = (pts[min(i+1, n-1)]-pts[max(i-1, 0)]).normalized(); a = Vector((0, 0, 1)) if abs(t.z) < .9 else Vector((1, 0, 0))
            u = t.cross(a).normalized(); return t, u, t.cross(u)
        def ring(c, r, u, w): return [bm.verts.new(c+u*r*math.cos(2*math.pi*k/seg)+w*r*math.sin(2*math.pi*k/seg)) for k in range(seg)]
        t, u, w = frame(0); rings.append([bm.verts.new(pts[0]-t*radii[0])]); rings.append(ring(pts[0]-t*radii[0]*.7, radii[0]*.71, u, w))
        for i in range(n): t, u, w = frame(i); rings.append(ring(pts[i], radii[i], u, w))
        rings.append(ring(pts[-1]+t*radii[-1]*.7, radii[-1]*.71, u, w)); rings.append([bm.verts.new(pts[-1]+t*radii[-1])])
        for j in range(len(rings)-1):
            A, B = rings[j], rings[j+1]
            for i in range(seg):
                q = [A[i % len(A)], A[(i+1) % len(A)], B[(i+1) % len(B)], B[i % len(B)]]; uq = []; [uq.append(v) for v in q if v not in uq]
                if len(uq) > 2: bm.faces.new(uq)
        bm.verts.index_update(); bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
        sk = None
        if bones:
            J = Vector(joint); d = (pts[-1]-pts[0]).normalized()
            def sk(p):
                x = (Vector(p)-J).dot(d); a = max(0, min(1, (soft-x)/(2*soft))); return (bones[0], bones[1], int(a*255))
        s.add(bm, hexc(col) if isinstance(col, str) else col, colfn=colfn, skinfn=sk)
    def grid(s, f, nu, nv, col, colfn=None, flip=False):
        bm = bmesh.new(); V = [[bm.verts.new(f(i/nu, j/nv)) for i in range(nu+1)] for j in range(nv+1)]
        for j in range(nv):
            for i in range(nu):
                q = [V[j][i], V[j][i+1], V[j+1][i+1], V[j+1][i]]; bm.faces.new(q[::-1] if flip else q)
        bm.verts.index_update(); s.add(bm, hexc(col) if isinstance(col, str) else col, colfn=colfn)
    def prism(s, pts, z0, z1, col, colfn=None):
        bm = bmesh.new(); A = [bm.verts.new((x, y, z1)) for x, y in pts]; B = [bm.verts.new((x, y, z0)) for x, y in pts]
        bm.faces.new(A); bm.faces.new(B[::-1]); n = len(pts)
        for i in range(n): bm.faces.new([A[i], B[i], B[(i+1) % n], A[(i+1) % n]])
        bm.verts.index_update(); bmesh.ops.recalc_face_normals(bm, faces=bm.faces); s.add(bm, hexc(col), colfn=colfn)

def jit(c, k=.08):
    c = hexc(c) if isinstance(c, str) else c; f = 1+random.uniform(-k, k); return mul(c, f)

# =============== CASA E GIARDINO ===============
S = G('scena', ao=2.2, rays=48)
PL, PL2, STONE, TERRA = '#e9c48c', '#d9a768', '#a79d90', '#c4633a'
WX, WY, WW, WH = 2.35, (1.72, 4.42), 1.5, 1.66
holes = [(x-WW/2, x+WW/2, y-WH/2, y+WH/2) for x in (-WX, WX) for y in WY] + [(-.7, .7, .28, 2.68)]
xs = sorted({round(v, 3) for h in holes for v in h[:2]} | {-3.8, 3.8}); ys = sorted({round(v, 3) for h in holes for v in h[2:]} | {0, 3.05, 5.8})
def sub(a, st):
    o = []
    for p, q in zip(a, a[1:]): n = max(1, round((q-p)/st)); o += [p+(q-p)*i/n for i in range(n)]
    return o+[a[-1]]
xs, ys = sub(xs, .3), sub(ys, .3)
bm = bmesh.new(); vc = {}
def V(x, y, z):
    k = (round(x, 3), round(y, 3), round(z, 3))
    if k not in vc: vc[k] = bm.verts.new((x, y, z))
    return vc[k]
for x0, x1 in zip(xs, xs[1:]):
    for y0, y1 in zip(ys, ys[1:]):
        cx, cy = (x0+x1)/2, (y0+y1)/2
        if any(a < cx < b and c < cy < d for a, b, c, d in holes): continue
        bm.faces.new([V(x0, y0, 0), V(x1, y0, 0), V(x1, y1, 0), V(x0, y1, 0)])
bm.verts.index_update()
def plaster(c, n):
    k = 1+.05*math.sin(c.x*2.1+c.y*1.7)+.04*math.sin(c.x*5.3-c.y*3.1); k *= .80+.20*min(1, c.y/1.6)
    return mul(hexc(PL), k)
S.add(bm, None, colfn=plaster)
for a, b, c, d in holes:   # spallette
    for f in (lambda u, v: (a, c+(d-c)*u, -.42*v), lambda u, v: (b, c+(d-c)*(1-u), -.42*v), lambda u, v: (a+(b-a)*(1-u), c, -.42*v), lambda u, v: (a+(b-a)*u, d, -.42*v)):
        S.grid(f, 3, 2, PL2, flip=True)
for sx in (-1, 1):   # fianchi e retro
    S.grid(lambda u, v: (sx*3.8, 5.8*v, -5.5*(u if sx > 0 else 1-u)), 10, 10, PL, colfn=plaster)
    S.prism([(-5.5, 5.8), (0, 5.8), (-2.75, 8.2)], 0, .01, PL)
    n = len(S.P); 
    for i in range(n-6, n): p = S.P[i]; S.P[i] = (sx*3.8, p[1], p[0])
S.grid(lambda u, v: (3.8-7.6*u, 5.8*v, -5.5), 2, 2, PL)
S.box((0, .16, .0), (7.9, .55, .22), STONE, .05)                       # zoccolo
for x in (-3.9, 3.9): S.box((x, .16, -2.75), (.2, .55, 5.6), STONE, .05)
S.box((0, 3.08, .05), (7.75, .14, .14), '#f3e4c8', .03)                # marcapiano
for y0 in np.arange(.55, 5.6, .52):                                     # cantonali in pietra
    for sx in (-1, 1): S.box((sx*3.72, y0, .02), (.42 if int(y0*2) % 2 else .3, .42, .14), jit('#cfc3b0'), .04)
for x in (-WX, WX):
    for y in WY:
        S.box((x, y-WH/2-.06, .1), (WW+.34, .12, .34), '#f1e6d2', .035)  # davanzale
        for sx in (-1, 1): S.box((x+sx*(WW/2+.09), y, .03), (.18, WH+.1, .1), '#f1e6d2', .03)
        S.box((x, y+WH/2+.12, .04), (WW+.4, .22, .14), '#f1e6d2', .04)
# tetto in coppi
sl = Vector((0, 8.42-5.62, -2.75-.72)); L = sl.length; sd = sl.normalized(); sn = Vector((0, -sd.z, sd.y))
S.grid(lambda u, v: tuple(Vector((-4.45+8.9*u, 5.55, .72))+sd*L*v), 8, 5, '#6e3622')
S.grid(lambda u, v: tuple(Vector((4.45-8.9*u, 5.55, .72))+sd*L*v-sn*.12), 8, 5, '#8a6a4a')
S.grid(lambda u, v: (4.45-8.9*u, 8.4-(8.4-5.5)*v, -2.75-3.4*v), 8, 5, '#7a3d27')
NC, NR = 22, 9
for i in range(NC):
    for j in range(NR):
        c = Vector((-4.4+8.8*(i+.5)/NC, 5.6, .74))+sd*(L*(j+.5)/NR)+sn*.03
        bm = bmesh.new(); vs = []; ln = L/NR*1.22
        for e, (r, off) in enumerate(((.205, -.5), (.165, .5))):
            vs.append([bm.verts.new(c+Vector((r*math.cos(a), 0, 0))+sn*(r*math.sin(a)+(.05 if e == 0 else 0))+sd*ln*off) for a in [math.pi*k/6 for k in range(7)]])
        for k in range(6): bm.faces.new([vs[0][k], vs[1][k], vs[1][k+1], vs[0][k+1]][::-1])
        lo = [bm.verts.new(v.co-sn*.035+Vector(((c.x-v.co.x)*.18, 0, 0))) for v in vs[0]]
        for k in range(6): bm.faces.new([vs[0][k], vs[0][k+1], lo[k+1], lo[k]])
        bm.verts.index_update(); bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
        for f in bm.faces:
            f.normal_update()
        cc = Vector((c.x, c.y, c.z))-sn*.2
        for f in bm.faces:
            if (f.calc_center_median()-cc).dot(f.normal) < 0: f.normal_flip()
        S.add(bm, jit(TERRA, .22))
for i in range(23): S.lathe((-4.4+i*.4, 8.44, -2.76), [(.17, -.23), (.2, .23)], jit(TERRA, .15), 10, rot=(0, 0, math.pi/2))
S.box((0, 5.62, .74), (9.0, .16, .1), '#7d8a92', .04)                   # grondaia
for sx in (-1, 1): S.cyl((sx*3.98, 2.9, .2), .07, 5.4, '#7d8a92', 10)   # pluviali
S.box((3.35, 8.5, -2.0), (.75, 1.7, .75), PL2, .05); S.box((3.35, 9.4, -2.0), (.95, .16, .95), TERRA, .05)
S.box((3.35, 9.62, -2.0), (.6, .3, .6), '#5a3a2a', .05); S.box((3.35, 9.84, -2.0), (.85, .12, .85), TERRA, .04)
# occhio centrale
S.lathe((0, 4.5, .02), [(.62, 0), (.6, .1), (.45, .12), (.43, .05), (.43, 0)], '#f1e6d2', 28, rot=(math.pi/2, 0, 0))
S.box((0, 4.5, .09), (.84, .05, .05), '#4a3626', .01); S.box((0, 4.5, .09), (.05, .84, .05), '#4a3626', .01)
# portico e gradini
for sx in (-1, 1):
    S.box((sx*.83, 1.48, .06), (.22, 2.5, .16), '#f1e6d2', .04)
    S.tube([(sx*.88, 2.62, .05), (sx*.88, 2.74, .45), (sx*.88, 2.98, .72)], [.05, .05, .05], '#33383c', 8)
S.box((0, 2.82, .06), (1.95, .22, .18), '#f1e6d2', .04)
for i in range(6):
    for j in range(3):
        S.lathe((-.95+i*.38, 3.27-j*.13, .2+j*.27), [(.17, -.19), (.2, .19)], jit(TERRA, .2), 10, rot=(math.radians(64), 0, 0))
S.box((0, 3.08, .42), (2.3, .07, .95), '#6b4a30', .02, rot=(.45, 0, 0))
S.box((0, .12, .55), (2.3, .24, 1.1), '#b9ae9f', .05); S.box((0, .04, 1.05), (2.8, .16, .7), '#a99e8f', .05)
# terreno
def terr(u, v):
    x = -24+48*u; z = 17-40*v; d = max(0, abs(x)-8)
    y = .06*math.sin(x*.9+z*.4)*min(1, d)+.02*math.sin(x*2.3)*math.sin(z*1.9); y += max(0, -z-7)*.05
    return (x, y-.02, z)
def lawn(p):
    k = 1+.14*math.sin(p[0]*1.7+p[2]*.6)+.11*math.sin(p[0]*.7-p[2]*2.2)+.09*math.sin(p[0]*5.1+p[2]*3.7)*math.sin(p[2]*6.1-p[0]*2)
    return mul(hexc('#4f7f35'), k)
S.grid(terr, 110, 92, '#4f7f35', colfn=lambda c, n: lawn)
for i in range(60):  # vialetto in pietra
    z = 1.7+i*.265; w = .95+.12*math.sin(z)
    for k in range(3):
        if random.random() < .06: continue
        x = (k-1)*w*.66+random.uniform(-.07, .07)
        S.lathe((x+.18*math.sin(z*.7), .015, z+random.uniform(-.05, .05)), [(0, -.05), (.36, -.05), (.34, .035), (.28, .055), (0, .06)], jit('#b7aa97', .16), 7, rot=(0, random.random()*6, 0), sc=(random.uniform(.75, 1), 1, random.uniform(.42, .5)))
# muretti con siepi ai lati, varco tra z=2 e z=5
def hedge(x0, x1, z0, z1, y0, h, n, col='#2f6b34'):
    for i in range(n):
        t = random.random(), random.random(); r = random.uniform(.32, .5)
        S.ball((x0+(x1-x0)*t[0], y0+h*random.uniform(.55, 1)-r*.4, z0+(z1-z0)*t[1]), (r, r*.85, r), jit(col, .2), 8, 6)
    S.box(((x0+x1)/2, y0+h*.42, (z0+z1)/2), (abs(x1-x0)+.35, h*.8, abs(z1-z0)+.35), col, .15)
for sx in (-1, 1):
    for z0, z1 in ((-5, 1.9), (5.1, 9.2)):
        S.box((sx*7.4, .3, (z0+z1)/2), (.46, .62, z1-z0), STONE, .06); S.box((sx*7.4, .64, (z0+z1)/2), (.6, .1, z1-z0+.1), '#cbbfae', .03)
        hedge(sx*7.4-.1, sx*7.4+.1, z0+.3, z1-.3, .62, .75, int((z1-z0)*5))
    for z in (1.75, 5.25):   # pilastri
        S.box((sx*7.4, .85, z), (.62, 1.7, .62), '#c9b99f', .06); S.box((sx*7.4, 1.76, z), (.82, .14, .82), '#e6dac4', .05); S.ball((sx*7.4, 2.02, z), .2, '#e6dac4', 14, 9)
    for i in range(16):      # vialetto laterale
        S.lathe((sx*(5.2+i*.27), .012, 3.5+random.uniform(-.8, .8)), [(0, -.05), (.34, -.05), (.32, .03), (0, .05)], jit('#a99c88', .15), 7, rot=(0, random.random()*6, 0), sc=(1, 1, .7))
# cespugli e fiori sotto le finestre
for sx in (-1, 1):
    for i in range(9):
        x = sx*(1.35+i*.27); r = random.uniform(.2, .32); S.ball((x, .22, .55+random.uniform(-.08, .1)), (r, r*.9, r), jit('#3c7a3a', .2), 8, 6)
        for k in range(3): S.ball((x+random.uniform(-.2, .2), .38+random.uniform(-.05, .1), .75+random.uniform(-.1, .1)), .055, random.choice(['#ff6f91', '#ffd166', '#ffffff', '#e84d6a']), 6, 5)
# vasi di limoni
for sx in (-1, 1):
    x, z = sx*1.42, 1.35
    S.lathe((x, 0, z), [(0, 0), (.2, 0), (.29, .42), (.34, .42), (.34, .52), (.27, .52), (.25, .46), (0, .46)], '#c96a40', 16)
    S.cyl((x, .75, z), .035, .6, '#6b4a30', 7, 0)
    for i in range(8): a = i*.785; S.ball((x+.17*math.cos(a), 1.15+.1*math.sin(i*2.3), z+.17*math.sin(a)), .19, jit('#2f7a3a', .15), 8, 6)
    S.ball((x, 1.3, z), .22, '#358442', 8, 6)
    for i in range(7): a = i*.9; S.ball((x+.33*math.cos(a), 1.08+.13*math.sin(i*1.7), z+.33*math.sin(a)), .062, '#ffd23f', 7, 6)
# nano da giardino
gx, gz = -4.7, 3.0
S.lathe((gx, 0, gz), [(0, 0), (.2, 0), (.22, .1), (.17, .34), (.1, .42), (0, .42)], '#3b6fb5', 12); S.ball((gx, .48, gz), .13, '#f2b48c', 12, 8)
S.lathe((gx, .4, gz+.06), [(0, -.16), (.1, -.02), (.13, .08), (0, .1)], '#ffffff', 10, sc=(1, 1, .7)); S.lathe((gx, .53, gz), [(.16, 0), (.13, .08), (.05, .3), (0, .4)], '#d63b3b', 12); S.ball((gx, .49, gz+.14), .035, '#e8906a', 7, 5)
# panchina
for z in (1.05, 1.25, 1.45): S.box((5.35, .5, z), (1.5, .06, .15), '#8a5a35', .02)
for y in (.72, .92): S.box((5.35, y, .97), (1.5, .15, .05), '#8a5a35', .02)
for x in (4.75, 5.95): S.box((x, .25, 1.25), (.07, .5, .5), '#2c3236', .02); S.box((x, .74, .94), (.07, .55, .05), '#2c3236', .02)
# lampioni e lanterne
for x, z in ((-6.35, 1.2), (6.35, 1.2)):
    S.cyl((x, .15, z), .17, .3, '#23282c', 12); S.cyl((x, 1.6, z), .05, 2.9, '#23282c', 10); S.cyl((x, 3.08, z), .19, .06, '#23282c', 6); S.lathe((x, 3.5, z), [(.25, 0), (.06, .16), (0, .24)], '#23282c', 6)
    for k in range(6): a = k*math.pi/3; S.tube([(x+.13*math.cos(a), 3.1, z+.13*math.sin(a)), (x+.2*math.cos(a), 3.5, z+.2*math.sin(a))], [.014, .014], '#23282c', 4)
for sx in (-1, 1):
    S.tube([(sx*1.18, 2.35, .02), (sx*1.18, 2.45, .2)], [.025, .025], '#23282c', 6); S.lathe((sx*1.18, 2.4, .22), [(.13, 0), (.03, .1), (0, .13)], '#23282c', 6); S.cyl((sx*1.18, 2.12, .22), .09, .03, '#23282c', 6)
# alberi
def cypress(x, z, h):
    S.cyl((x, .3, z), .12, .8, '#5b4029', 8, 0)
    S.lathe((x, .4, z), [(0, 0), (.42, .15), (.62, h*.22), (.55, h*.5), (.3, h*.8), (.08, h*.97), (0, h)], '#234f33', 12)
    for i in range(46): t = random.random(); r = (.6*(1-t)**.6)*(.55+.45*min(1, t*5)); a = random.random()*6.28; q = random.uniform(.16, .3)*(1.1-t*.5); S.ball((x+r*math.cos(a), .5+t*h*.95, z+r*math.sin(a)), (q, q*1.7, q), jit('#275a39', .2), 7, 5)
def pine(x, z, h, s):   # pino marittimo
    S.tube([(x, 0, z), (x+.2*s, h*.4, z), (x+.05, h*.75, z), (x+.25*s, h, z)], [.26*s, .2*s, .17*s, .1*s], '#7a5234', 9)
    for a in range(6): S.tube([(x+.05, h*.78, z), (x+1.4*s*math.cos(a*1.05), h*1.02, z+1.1*s*math.sin(a*1.05))], [.08*s, .04*s], '#7a5234', 6)
    for i in range(46): a = random.random()*6.28; r = 2.5*s*math.sqrt(random.random()); q = random.uniform(.5, .8)*s; S.ball((x+r*math.cos(a), h*1.05+(.6-.09*r*r/s/s)*s+random.uniform(-.12, .12), z+r*.8*math.sin(a)), (q, q*.5, q), jit('#2c6440', .2), 8, 6)
SC = S; S = G('alberi', ao=1.3, rays=24)   # a parte, perche' si piegano al vento
for x, z, h in ((-5.3, -3.4, 5.4), (5.7, -4.2, 6.0), (7.1, -6.2, 5.0), (-8.6, -2.6, 4.4), (9.4, -2.2, 4.8)): cypress(x, z, h)
pine(-10.2, -8, 7.4, 1.25); pine(12.2, -10, 8.4, 1.45); pine(-14, -13, 8, 1.5)
for i in range(16): x = random.choice([-1, 1])*random.uniform(9, 17); z = random.uniform(-9, 5); r = random.uniform(.5, 1); S.ball((x, r*.45, z), (r, r*.75, r), jit('#2c5e33', .2), 9, 7)

S = SC
H = G('colline', ao=0)   # sfondo: colline e paese
for z, y0, a, c, sd_ in ((-34, 1.5, 3.2, '#1d3b47', 1), (-48, 4, 4.4, '#23455a', 5), (-64, 6.5, 6, '#2d5470', 9)):
    f = lambda x: y0+a*(.5+.32*math.sin(x*.07+sd_)+.18*math.sin(x*.19+sd_*2))
    H.prism([(-85, -4)]+[(x, f(x)) for x in np.linspace(-85, 85, 70)][::1]+[(85, -4)], z-.5, z, c) if False else H.grid(lambda u, v: (-85+170*u, -4+(f(-85+170*u)+4)*v, z-v*3), 80, 3, c)
f2 = lambda x: 4+4.4*(.5+.32*math.sin(x*.07+5)+.18*math.sin(x*.19+10))
VILL = []
for i in range(30):
    x = 13+random.gauss(0, 5.2); w, h = random.uniform(1.1, 2.2), random.uniform(1.4, 2.9); y = f2(x)-.6
    H.box((x, y+h/2, -46.8-random.random()), (w, h, 1.4), jit('#31506a', .2), 0); H.prism([(x-w/2-.1, y+h), (x+w/2+.1, y+h), (x, y+h+w*.32)], -47.6, -45.9, '#3a3f55')
    for k in range(random.randint(1, 3)): VILL.append([round(x+random.uniform(-w*.33, w*.33), 2), round(y+h*random.uniform(.3, .85), 2), -45.6])
x = 13; y = f2(x)+1; H.box((x, y+2.6, -47), (1.3, 6, 1.3), '#38597a', 0); H.lathe((x, y+5.6, -47), [(1, 0), (0, 1.9)], '#3a3f55', 4, rot=(0, math.pi/4, 0)); VILL.append([13, round(y+4.6, 2), -46.2])

# =============== PEZZI DELLA CASA (origine al centro dell'apertura) ===============
def window(name, frame, w, mid, rough=False):
    g = G(name, ao=.5, rays=24); o = w/2
    for sx in (-1, 1): g.box((sx*(WW/2-o), 0, 0), (w, WH, .12), frame, .02)
    for sy in (-1, 1): g.box((0, sy*(WH/2-o), 0), (WW, w, .12), frame, .02)
    g.box((0, 0, .02), (mid, WH, .12), frame, .02)
    return g
g = window('fin_base', '#9b6b43', .13, .16)
for sx in (-1, 1): g.box((sx*.37, .1, .02), (.62, .05, .08), '#9b6b43', .01); g.box((sx*.2, -.55, .07), (.2, .05, .02), '#7a5030', .005, rot=(0, 0, .3))
g.ball((.09, -.05, .1), .035, '#c9a24a', 8, 6)
g = window('fin_top', '#3b444b', .085, .09)
for sx in (-1, 1):
    g.box((sx*.375, 0, .055), (.6, WH-.2, .012), '#59656d', 0) if False else None
    g.box((sx*(WW/2+.03), 0, .06), (.07, WH+.12, .1), '#2b3237', .015)
for sy in (-1, 1): g.box((0, sy*(WH/2+.03), .06), (WW+.13, .07, .1), '#2b3237', .015)
g.box((.0, -.05, .11), (.03, .24, .04), '#d6dde1', .01); g.box((.0, .02, .125), (.035, .05, .05), '#d6dde1', .01)
g = G('tapparella', ao=.2, rays=16)   # telo, origine in alto
for i in range(16): g.box((0, -(i+.5)*WH/16, 0), (WW-.04, WH/16*1.02, .07), jit('#8fa3ad', .03), .02)
g.box((0, -WH-.01, .0), (WW-.02, .06, .1), '#5d6d76', .015)
g = G('cassonetto', ao=.4, rays=16); g.box((0, 0, 0), (WW+.1, .3, .26), '#e9ded0', .05); g.box((0, -.13, .06), (WW-.06, .05, .1), '#3a3f44', .01)
g = G('cassonetto_top', ao=.4, rays=16); g.box((0, 0, 0), (WW+.12, .3, .28), '#2f373c', .06); g.box((0, 0, .145), (WW-.2, .035, .012), '#7ab51d', .005)
g = G('inferriata', ao=.3, rays=16)
for x in np.linspace(-WW/2+.05, WW/2-.05, 6): g.cyl((x, 0, .2), .024, WH+.1, '#1f2427', 7, 0)
for y in (-WH/2+.12, 0, WH/2-.12): g.box((0, y, .2), (WW+.12, .05, .035), '#1f2427', .01)
for x in np.linspace(-WW/2+.05, WW/2-.05, 6)[:-1]:
    g.lathe((x+.14, 0, .2), [(.085, -.012), (.115, -.012), (.115, .012), (.085, .012), (.085, -.012)], '#2a3034', 12, rot=(math.pi/2, 0, 0))
for sx in (-1, 1):
    for y in (-WH/2+.12, WH/2-.12): g.box((sx*(WW/2+.04), y, .11), (.05, .05, .2), '#1f2427', .01)
def door(name, base, panel, blind):
    g = G(name, ao=.4, rays=24); g.box((.68, 1.18, 0), (1.36, 2.36, .1), base, .02)   # cerniera a x=0
    if not blind:
        for y, h in ((.62, .75), (1.72, 1.0)):
            for x in (.38, .98): g.box((x, y, .05), (.44, h, .05), panel, .03)
        g.ball((1.2, 1.1, .1), .05, '#c9a24a', 10, 7); g.lathe((.68, 1.62, .1), [(.05, -.01), (.09, -.01), (.09, .02), (.05, .02)], '#c9a24a', 12, rot=(math.pi/2, 0, 0))
    else:
        for y in (.32, .72, 1.12, 1.52, 1.92): g.box((.6, y, .055), (.98, .025, .02), panel, .005)
        g.cyl((1.2, 1.18, .14), .028, 1.5, '#dfe6ea', 10); 
        for y in (.6, 1.76): g.box((1.2, y, .09), (.05, .05, .1), '#dfe6ea', .01)
        for y in (.3, 1.18, 2.06): g.box((1.36, y, 0), (.05, .12, .06), '#dfe6ea', .01)
        g.box((.68, 2.3, .06), (1.2, .03, .012), '#7ab51d', .004)
    return g
door('porta_base', '#7b4a2b', '#8f5a36', False); door('porta_top', '#30383d', '#4a555c', True)
g = G('pannelli', ao=.5, rays=16)   # sul tetto: x laterale, y alto lungo la falda, z fuori
for i in range(4):
    for j in range(2):
        x, y = -2.55+i*1.7, -.92+j*1.84
        g.box((x, y, 0), (1.62, 1.76, .08), '#c3ccd2', .015); g.box((x, y, .045), (1.52, 1.66, .012), '#0d2350', 0)
        for k in range(1, 4): g.box((x-.76+k*.38, y, .053), (.012, 1.66, .004), '#5f86c4', 0)
        for k in range(1, 5): g.box((x, y-.83+k*.332, .053), (1.52, .01, .004), '#4669a6', 0)
g = G('batteria', ao=.5, rays=24); g.box((0, 0, .12), (.56, .95, .24), '#eef2f4', .06, seg=3); g.box((0, -.32, .245), (.4, .03, .01), '#c5ced3', .004); g.tube([(0, .47, .1), (0, .95, .06), (0, 1.6, .05)], [.022, .022, .022], '#d7dde0', 6)
g = G('cancello', ao=.4, rays=16)   # lungo z, origine a terra al centro del varco (3,5 m -> 2,9 utili)
for z in np.linspace(-1.36, 1.36, 17):
    h = 1.75+.32*math.cos(z/1.45*math.pi/2); g.cyl((0, h/2+.08, z), .026, h, '#22282c', 7, 0); g.lathe((0, h+.08, z), [(.045, 0), (.05, .05), (0, .17)], '#2d353a', 7)
for y in (.2, .95, 1.55): g.box((0, y, 0), (.05, .07, 2.86), '#22282c', .012)
for sz in (-1, 1): g.box((0, 1.0, sz*1.41), (.08, 2.0, .08), '#22282c', .015); g.box((0, 1.0, sz*.05), (.07, 2.1, .07), '#22282c', .015)
for z in np.linspace(-1.19, 1.19, 8): g.lathe((0, 1.25, z), [(.1, -.014), (.135, -.014), (.135, .014), (.1, .014), (.1, -.014)], '#2d353a', 14, rot=(0, 0, math.pi/2))
g.box((.04, 1.0, 0), (.06, .3, .22), '#3a444a', .02)

# =============== FARO IN PRIMO PIANO (guarda verso -z) ===============
g = G('faro_testa', ao=.5, rays=32)
g.lathe((0, 0, 0), [(0, -.52), (.2, -.5), (.34, -.38), (.4, -.2), (.42, .3), (.5, .36), (.52, .4), (.52, .54), (.48, .57), (.44, .56), (.42, .44)], '#7ab51d', 28, rot=(-math.pi/2, 0, 0), cols=['#2b3237', '#2b3237', '#7ab51d', '#7ab51d', '#6ba318', '#2b3237', '#2b3237', '#2b3237', '#2b3237', '#c9d2d6'])
for k in range(5): g.lathe((0, 0, .06+k*.085), [(.38, -.014), (.47, -.014), (.47, .014), (.38, .014)], '#39424a', 28, rot=(-math.pi/2, 0, 0))
for sx in (-1, 1):
    g.cyl((sx*.47, 0, .05), .11, .1, '#20262a', 16, rot=(0, 0, math.pi/2)); g.tube([(sx*.3, .1, .42), (sx*.36, .14, .68), (sx*.36, -.02, .82)], [.035, .035, .035], '#20262a', 8); g.tube([(sx*.36, .1, .74), (sx*.36, -.06, .85)], [.055, .055], '#e0533a', 10)
g.box((0, .47, .1), (.16, .1, .34), '#20262a', .03)
g = G('faro_vetro', ao=0); g.lathe((0, 0, 0), [(0, .47), (.2, .465), (.43, .43)], '#ffffff', 28, rot=(-math.pi/2, 0, 0))
g = G('faro_base', ao=.5, rays=24)
for sx in (-1, 1): g.box((sx*.6, -.12, .05), (.08, .5, .2), '#2b3237', .03)
g.box((0, -.42, .05), (1.28, .12, .24), '#2b3237', .04); g.cyl((0, -.62, .05), .16, .4, '#39424a', 18); g.cyl((0, -1.1, .05), .3, .7, '#2b3237', 18, r2=.17)

# =============== LADRI ===============
B = dict(root=0, hips=1, chest=2, head=3, armL=4, foreL=5, armR=6, foreR=7, legL=8, shinL=9, legR=10, shinR=11, eyes=12, mouth=13, sack=14, brow=15)
def thief(name, shA='#f4f1ea', shB='#23272e', tr='#39424f', hat='#23272e', skin='#f3b98d', mask='#15181c', gl='#23272e', fat=1., sack=True, style='beanie', stub=True, shoe='#5a3b28'):
    g = G(name, ao=.35, rays=28, skin=True); f = fat
    def stripes(c, n): return hexc(shA) if int((c.y+5)/.085) % 2 else hexc(shB)
    prof = [(.0, .34), (.17, .35), (.25, .425), (.285, .51), (.29, .595), (.275, .68), (.25, .765), (.215, .85), (.17, .93), (.1, .985), (0, 1.0)]
    prof = [(r*f if i not in (9, 10) else r, y) for i, (r, y) in enumerate(prof)]
    sk = lambda p: (B['chest'], B['hips'], int(255*max(0, min(1, (p.y-.45)/.3))))
    g.lathe((0, 0, 0), prof, shA, 18, sc=(1, 1, .86), cols=[tr, tr]+[shB if i % 2 else shA for i in range(8)], skinfn=sk)
    g.lathe((0, .44, 0), [(.262*f, -.03), (.295*f, -.028), (.297*f, .028), (.27*f, .03)], '#6b4326', 18, sc=(1, 1, .87), bone=B['hips']); g.box((0, .44, .255*f), (.1, .075, .03), '#e0b13c', .01, bone=B['hips'])
    ax = .235*f+.055
    for sx, a, b_ in ((1, 'armL', 'foreL'), (-1, 'armR', 'foreR')):
        g.tube([(sx*(ax-.05), .87, 0), (sx*ax, .8, 0), (sx*(ax+.03), .72, 0), (sx*(ax+.045), .64, 0), (sx*(ax+.05), .56, 0), (sx*(ax+.05), .49, 0)], [.085, .088, .08, .075, .07, .066], shA, 10, colfn=stripes, bones=(B[a], B[b_]), joint=(sx*(ax+.045), .65, 0))
        g.ball((sx*(ax+.05), .425, .01), (.085, .09, .08), gl, 11, 8, bone=B[b_]); g.ball((sx*(ax-.02), .43, .06), .036, gl, 7, 6, bone=B[b_])
    for sx, a, b_ in ((1, 'legL', 'shinL'), (-1, 'legR', 'shinR')):
        x = sx*.125*f; g.tube([(x, .42, 0), (x, .34, 0), (x, .25, 0), (x, .17, 0), (x, .1, 0)], [.115*min(f, 1.2), .105, .095, .088, .084], tr, 10, bones=(B[a], B[b_]), joint=(x, .24, 0))
        g.ball((x, .065, .055), (.1, .075, .165), shoe, 12, 8, bone=B[b_]); g.box((x, .015, .055), (.19, .03, .31), '#ddd2c0', .012, bone=B[b_])
    h = B['head']; hy = 1.3
    g.ball((0, hy, 0), (.35, .335, .325), skin, 22, 15, bone=h)
    for sx in (-1, 1): g.ball((sx*.345, hy-.02, -.01), (.06, .085, .05), skin, 9, 7, bone=h)
    g.ball((0, hy-.045, .345), (.075, .068, .075), mul(hexc(skin), .9) if False else '#e8946c', 11, 8, bone=h)
    if mask:   # mascherina
        g.lathe((0, hy+.055, 0), [(.342, -.085), (.363, -.07), (.366, 0), (.360, .07), (.338, .085)], mask, 24, sc=(1, 1, .935), bone=h)
        for sx in (-1, 1): g.tube([(sx*.05, hy+.06, -.34), (sx*.13, hy-.02, -.42), (sx*.16, hy-.12, -.43)], [.03, .035, .02], mask, 6, bones=(h, h), joint=(0, 0, 0))
    for sx in (-1, 1):
        g.ball((sx*.125, hy+.065, .30), (.092, .108, .06), '#ffffff', 14, 10, bone=B['eyes']); g.ball((sx*.112, hy+.06, .352), (.036, .044, .018), '#0d1014', 10, 7, bone=B['eyes']); g.ball((sx*.112+.014, hy+.078, .367), .011, '#ffffff', 6, 5, bone=B['eyes'])
        g.box((sx*.125, hy+.195, .315), (.15, .042, .05), '#3a2717', .018, rot=(0, 0, -sx*.28), bone=B['brow'])
    if stub: g.lathe((0, hy-.17, 0), [(.225, -.12), (.285, -.06), (.315, 0), (.322, .045)], tuple(a*.55+b*.45 for a, b in zip(hexc(skin), hexc('#6d5a50'))), 22, sc=(1.035, 1, .985), bone=h)
    g.ball((0, hy-.185, .292), (.075, .032, .03), '#4a1515', 12, 7, bone=B['mouth'])
    if style in ('beanie', 'climb'):
        g.lathe((0, hy+.1, -.01), [(.352, .02), (.355, .1), (.31, .19), (.2, .27), (.08, .305), (0, .31)], hat, 22, sc=(1, 1, .96), bone=h)
        g.lathe((0, hy+.115, -.01), [(.33, -.02), (.378, -.01), (.39, .035), (.378, .08), (.33, .09)], mul(hexc(hat), 1.5) if hat != '#23272e' else '#30363f', 22, sc=(1, 1, .955), bone=h)
        if style == 'climb': g.ball((0, hy+.44, -.01), .07, '#ffffff', 9, 7, bone=h)
    if style == 'capo': g.lathe((0, hy+.09, -.01), [(.353, .0), (.352, .1), (.3, .19), (.18, .26), (0, .28)], hat, 22, sc=(1, 1, .96), bone=h)
    if style == 'cap':
        g.lathe((0, hy+.1, -.01), [(.36, .0), (.365, .08), (.33, .18), (.2, .25), (0, .265)], hat, 22, sc=(1, 1, .97), bone=h); g.lathe((0, hy+.11, .23), [(0, -.02), (.25, -.03), (.26, -.005), (0, .03)], hat, 18, sc=(1.05, 1, 1), bone=h)
    if style == 'hood':
        g.lathe((0, hy, -.05), [(0, -.38), (.22, -.33), (.36, -.14), (.39, .05), (.36, .22), (.24, .35), (.1, .43), (0, .45)], hat, 20, sc=(1, 1, .9), bone=h) if False else None
        g.lathe((0, hy+.09, -.02), [(.36, -.0), (.375, .1), (.33, .22), (.2, .31), (.06, .4), (0, .42)], hat, 20, sc=(1, 1, 1), bone=h)
    if sack:
        s_ = B['sack']; g.lathe((0, .5, -.36*max(1, f*.9)), [(0, 0), (.16, .01), (.25, .12), (.27, .25), (.2, .4), (.08, .48), (.06, .52), (.13, .6), (0, .57)], '#b98c55', 14, sc=(1, 1, .82), bone=s_); g.lathe((0, 1.0, -.36*max(1, f*.9)), [(.05, -.02), (.085, 0), (.05, .02)], '#6b4326', 10, bone=s_)
        g.box((0, .73, -.36*max(1, f*.9)-.222), (.05, .2, .012), '#6b4a28', .003, bone=s_)
        for y in (.67, .79): g.box((0, y, -.36*max(1, f*.9)-.222), (.15, .035, .012), '#6b4a28', .003, bone=s_)
    if style == 'king':
        for sx in (-1, 1): g.tube([(sx*.02, hy-.115, .37), (sx*.12, hy-.135, .365), (sx*.23, hy-.08, .32), (sx*.3, hy+.01, .27)], [.045, .058, .04, .015], '#2a1b12', 14, bones=(h, h), joint=(0, 0, 0))
        g.lathe((0, hy+.09, -.01), [(.353, .0), (.352, .1), (.3, .19), (.18, .26), (0, .28)], '#23272e', 22, sc=(1, 1, .96), bone=h)
        for i in range(13): a = math.radians(200+i*140/12-0); g.ball((.27*f*math.cos(a)*.8, .78+.13*math.sin(a), .19*f+.06), .034, '#ffc93c', 7, 5, bone=B['chest'])
        g.ball((0, .62, .27*f), (.075, .075, .03), '#ffc93c', 14, 8, bone=B['chest'])
        bm = bmesh.new(); N = 14; R = 9; VV = []
        for j in range(R+1):
            t = j/R; row = []
            for i in range(N+1):
                a = math.radians(180+ (i/N-.5)*(150+20*t)); r = (.2+.32*t)*f+.03*math.sin(i*1.9)*t; row.append(bm.verts.new((r*math.sin(a), .97-.86*t, r*.95*math.cos(a)-.02)))
            VV.append(row)
        for j in range(R):
            for i in range(N): bm.faces.new([VV[j][i], VV[j+1][i], VV[j+1][i+1], VV[j][i+1]])
        r_ = bmesh.ops.solidify(bm, geom=bm.faces[:], thickness=.025); bm.verts.index_update(); bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
        g.add(bm, hexc('#b3202c'), skinfn=lambda p: (B['chest'], B['hips'], int(255*max(0, min(1, (p.y-.2)/.6)))), colfn=lambda c, n: hexc('#f5f0e6') if c.y < .17 else hexc('#b3202c'))
        g.lathe((0, .95, -.0), [(.17, -.05), (.26, -.03), (.27, .03), (.17, .05)], '#f5f0e6', 18, sc=(1.1, 1, 1), bone=B['chest'])
thief('ladro')
thief('corridore', '#ffb238', '#e2621b', '#2d3b57', '#e2621b', '#e9a877', fat=.82, style='hood', sack=False, stub=False, shoe='#e8e8e8')
thief('lanciatore', '#d9534f', '#7d2626', '#4b4034', '#394b2f', '#f0b48a', fat=1.2, style='cap', sack=False)
thief('scalatore', '#66c2c9', '#1d5a66', '#2c2f45', '#7a2f8a', '#c98a5e', fat=.92, style='climb', stub=False)
thief('re', '#5b2a86', '#3b1761', '#1f1a2b', '#23272e', '#f0b088', gl='#f5f0e6', fat=1.42, sack=False, style='king', shoe='#1b1b1f')
g = G('corona', ao=.2, rays=16)
g.lathe((0, 0, 0), [(.25, 0), (.29, 0), (.3, .1), (.265, .1), (.25, 0)], '#ffc93c', 20)
for i in range(7): a = i*2*math.pi/7; g.lathe((.283*math.sin(a), .09, .283*math.cos(a)), [(.075, 0), (.04, .11), (0, .2)], '#ffc93c', 8, sc=(1, 1, 1)); g.ball((.29*math.sin(a), .3, .29*math.cos(a)), .035, '#fff0b0', 7, 5); g.ball((.3*math.sin(a+.45), .055, .3*math.cos(a+.45)), .032, random.choice(['#e33b4e', '#2f9be0', '#36b36a']), 7, 5)
g = G('occhiali', ao=0)   # posizione come il viso (testa a y=1.3)
for sx in (-1, 1): g.box((sx*.14, 1.355, .375), (.25, .17, .05), '#0a0c10', .05, seg=3); g.box((sx*.345, 1.375, .2), (.035, .045, .34), '#15181d', .01); g.box((sx*.18, 1.39, .402), (.07, .02, .004), '#7e8aa0', .002, rot=(0, 0, .7))
g.box((0, 1.385, .39), (.08, .04, .04), '#15181d', .01)
# il Demolitore: tuta da cantiere, maschera da saldatore, mazza
thief('demolitore', '#d8722c', '#d8722c', '#3b4654', '#8a939b', '#e3a07a', mask=None, gl='#e8d9b0', fat=1.5, sack=False, style='capo', shoe='#2b2320')
g = GROUPS['demolitore']
for sx in (-1, 1): g.box((sx*.2, .72, .3), (.09, .5, .05), '#3b4654', .02, rot=(-.12, 0, 0), bone=B['chest']); g.box((sx*.2, .74, -.27), (.09, .5, .05), '#3b4654', .02, bone=B['chest'])
g.box((0, .62, .355), (.42, .26, .06), '#3b4654', .04, bone=B['chest']); g.box((0, .63, .39), (.2, .12, .02), '#4d5b6b', .015, bone=B['chest'])
g = G('maschera', ao=.25, rays=16)   # origine sul perno, alle tempie
g.lathe((0, -.02, 0), [(.40, -.40), (.425, -.2), (.42, 0), (.39, .2), (.3, .3)], '#4a545d', 26, sc=(1, 1, 1.02))
g.box((0, .03, .405), (.4, .15, .07), '#1b2126', .02); g.box((0, .03, .445), (.33, .085, .02), '#2f7d4a', .01)
for sx in (-1, 1): g.cyl((sx*.42, 0, 0), .075, .06, '#c9502c', 14, rot=(0, 0, math.pi/2))
g.box((0, -.25, .4), (.26, .03, .03), '#39424a', .01); g.box((0, -.31, .385), (.22, .03, .03), '#39424a', .01)
g = G('mazza', ao=.25, rays=16); g.cyl((0, .25, 0), .032, 1.25, '#9b6b43', 10); g.box((0, .87, 0), (.24, .24, .46), '#59646c', .05); g.box((0, .87, .235), (.2, .2, .03), '#8b969e', .01); g.cyl((0, -.3, 0), .04, .16, '#23272e', 10)
# =============== RETE ELETTRICA ===============
g = G('palo', ao=.6, rays=24)
g.cyl((0, 4.3, 0), .19, 8.7, '#8b7a68', 14, r2=.13, bev=.03); g.box((0, 8.1, .1), (2.5, .16, .16), '#6f5f4e', .03); g.box((0, 7.3, .1), (1.7, .13, .13), '#6f5f4e', .03)
for sx in (-1, 1): g.tube([(sx*.12, 7.35, .1), (sx*.8, 8.05, .1)], [.035, .035], '#4b545b', 6)
for x in (-1.1, 0, 1.1): g.lathe((x, 8.18, .1), [(.04, 0), (.1, .03), (.05, .08), (.1, .12), (.05, .17), (.09, .2), (.03, .27), (0, .28)], '#d9e6ea', 12)
for y in np.arange(1.6, 6.6, .55):
    for sx in (-1, 1): g.box((sx*.24, y+(sx > 0)*.27, 0), (.2, .035, .035), '#4b545b', .008)
g.box((0, 2.3, .2), (.4, .4, .03), '#f2c230', .01, rot=(0, 0, math.pi/4)); g.box((.01, 2.36, .222), (.05, .16, .01), '#1b1b1b', 0, rot=(0, 0, -.35)); g.box((-.01, 2.23, .222), (.05, .16, .01), '#1b1b1b', 0, rot=(0, 0, -.35))
g = G('trafo', ao=.4, rays=24)   # trasformatore, origine al centro
g.cyl((0, 0, 0), .48, 1.15, '#7c8a92', 22, bev=.08); g.cyl((0, .62, 0), .5, .08, '#5c6970', 22)
for k in range(14):
    a = k*2*math.pi/14; g.box((.55*math.cos(a), -.04, .55*math.sin(a)), (.16, .8, .035), '#6b7880', .01, rot=(0, -a, 0))
for x in (-.22, 0, .22): g.lathe((x, .66, 0), [(.05, 0), (.09, .04), (.05, .09), (.09, .14), (.05, .19), (.08, .24), (.02, .34), (0, .35)], '#8c4a2f', 10)
g.box((0, .1, -.6), (.3, .14, .5), '#4b545b', .02); g.box((0, .05, .5), (.26, .2, .03), '#f2c230', .01)
# =============== OGGETTI ===============
g = G('sasso', ao=.2, rays=12)
bm = bmesh.new(); bmesh.ops.create_icosphere(bm, subdivisions=2, radius=.2)
for v in bm.verts: v.co *= 1+.22*math.sin(v.co.x*17+1)*math.sin(v.co.y*15+2)+random.uniform(-.05, .05)
g.add(bm, hexc('#9a9ea3'))
g = G('refurtiva', ao=.3, rays=16)   # televisore, quadro... : sacco pieno
g.lathe((0, 0, 0), [(0, 0), (.2, .01), (.3, .14), (.31, .28), (.22, .44), (.09, .52), (.07, .56), (.15, .65), (0, .62)], '#d9a65a', 14); g.lathe((0, .54, 0), [(.06, -.025), (.1, 0), (.06, .025)], '#7ab51d', 10)
g = G('moneta', ao=0); g.lathe((0, 0, 0), [(0, -.03), (.11, -.03), (.14, -.02), (.14, .02), (.11, .03), (0, .03)], '#ffcf3f', 16, rot=(math.pi/2, 0, 0))
g = G('piedeporco', ao=0); g.tube([(0, -.05, 0), (0, .3, 0), (0, .36, .03), (.0, .38, .1)], [.022, .022, .022, .012], '#c8402f', 7)

# =============== NORMALI, OCCLUSIONE, ESPORTAZIONE ===============
def finish(g):
    P = np.array(g.P, dtype=np.float64); tri, tc, tf = [], [], []; FN, FA = [], []
    for fi, (f, c) in enumerate(zip(g.F, g.C)):
        a = P[f]; n = np.zeros(3)
        for k in range(len(f)): n += np.cross(a[k]-a[0], a[(k+1) % len(f)]-a[0])
        l = np.linalg.norm(n); FN.append(n/l if l > 1e-12 else np.array([0, 1, 0])); FA.append(l/2)
        for k in range(1, len(f)-1): tri.append((f[0], f[k], f[k+1])); tf.append(fi)
    FN = np.array(FN); FA = np.array(FA); vf = [[] for _ in P]
    for fi, f in enumerate(g.F):
        for v in f: vf[v].append(fi)
    cosA = math.cos(math.radians(42)); cache = {}; verts = []; idx = []
    for t, fi in zip(tri, tf):
        for v in t:
            nb = vf[v]
            if len(nb) == 1: n = FN[fi]
            else: k = np.array(nb); m = FN[k]@FN[fi] > cosA; n = (FN[k][m]*FA[k][m][:, None]).sum(0); l = np.linalg.norm(n); n = n/l if l > 1e-12 else FN[fi]
            c = g.C[fi]; c = c(P[v]) if callable(c) else c; key = (v, round(n[0], 2), round(n[1], 2), round(n[2], 2), round(c[0], 3), round(c[1], 3), round(c[2], 3))
            if key not in cache: cache[key] = len(verts); verts.append((v, n, c))
            idx.append(cache[key])
    vi = np.array([v[0] for v in verts]); N = np.array([v[1] for v in verts]); C = np.array([v[2] for v in verts]); X = P[vi]
    if g.ao:
        bvh = BVHTree.FromPolygons([tuple(p) for p in P], [tuple(t) for t in tri]); ao = np.ones(len(X)); K = g.rays
        u1 = (np.arange(K)+.5)/K; u2 = (np.arange(K)*.61803398875) % 1; r = np.sqrt(u1); loc = np.stack([r*np.cos(2*np.pi*u2), r*np.sin(2*np.pi*u2), np.sqrt(1-u1)], 1); memo = {}
        for i in range(len(X)):
            if g.name == 'scena' and (abs(X[i][0]) > 13 or X[i][2] < -9): continue
            key = (vi[i], round(N[i][0], 1), round(N[i][1], 1), round(N[i][2], 1))
            if key in memo: ao[i] = memo[key]; continue
            n = N[i]; t = np.cross(n, [1, 0, 0] if abs(n[0]) < .8 else [0, 1, 0]); t /= np.linalg.norm(t); b = np.cross(n, t); D = loc[:, :1]*t+loc[:, 1:2]*b+loc[:, 2:]*n; o = Vector(X[i]+n*.012); s = 0
            for d in D:
                h = bvh.ray_cast(o, Vector(d), g.ao)
                if h[0] is not None: s += 1-(h[3]/g.ao)**.8
            ao[i] = memo[key] = 1-s/K
        ao = np.clip(ao, 0, 1)**1.35; C = C*(.16+.84*ao)[:, None]
    C = np.clip(C, 0, 1)**(1/2.2)
    return X.astype(np.float32), N, C, np.array(idx, dtype=np.uint32), (np.array(g.S, dtype=np.uint8)[vi] if g.skin else None)
blob = bytearray(); head = {}
for n, g in GROUPS.items():
    X, N, C, I, Sk = finish(g); lo, hi = X.min(0), X.max(0); rng = np.maximum(hi-lo, 1e-6)
    e = dict(v=len(X), i=len(I), lo=[round(float(a), 5) for a in lo], hi=[round(float(a), 5) for a in hi], o=len(blob))
    def put(a):
        blob.extend(a.tobytes())
        while len(blob) % 4: blob.append(0)
    put(np.round((X-lo)/rng*65535).astype(np.uint16)); put(np.round(N*127).astype(np.int8)); put(np.round(C*255).astype(np.uint8))
    if Sk is not None: put(Sk); e['s'] = 1
    put(I.astype(np.uint16) if len(X) < 65536 else I); head[n] = e; print(f"{n:16s} vertici {len(X):6d} triangoli {len(I)//3:6d}")
hj = json.dumps(dict(g=head, luci=VILL), separators=(',', ':')).encode()
while len(hj) % 4: hj += b' '
open(OUT+'/modelli.bin', 'wb').write(len(hj).to_bytes(4, 'little')+hj+bytes(blob)); print('totale KB', len(blob)//1024)
