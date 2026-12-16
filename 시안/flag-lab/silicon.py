import bpy as b, math, os, sys
from math import sin,cos,pi,radians,sqrt
from mathutils import Vector
os.chdir(os.path.dirname(os.path.abspath(__file__)))
b.ops.wm.read_factory_settings(use_empty=True)
S=b.context.scene
def rgb(h):return tuple(((int(h[i:i+2],16)/255+.055)/1.055)**2.4 for i in (0,2,4))+(1,)
def mat(h,m=0,r=.42,e=0):
 a=b.data.materials.new(h);a.use_nodes=True;p=a.node_tree.nodes['Principled BSDF'].inputs
 p['Base Color'].default_value=rgb(h);p['Metallic'].default_value=m;p['Roughness'].default_value=r
 if e:p['Emission Color'].default_value=rgb(h);p['Emission Strength'].default_value=e
 return a
def obj(o,c,p,a=None):
 o.parent=a;o.location=p
 if c:o.data.materials.append(c)
 return o
def root(n,p,a=None):
 o=b.data.objects.new(n,None);S.collection.objects.link(o);return obj(o,None,p,a)
def smooth(o):
 for f in o.data.polygons:f.use_smooth=True
 return o
def ball(p,s,c,a=None):
 b.ops.mesh.primitive_uv_sphere_add(segments=24,ring_count=16);o=obj(b.context.object,c,p,a);o.scale=s;return smooth(o)
def bevel(o,w):
 if w:
  m=o.modifiers.new('Round','BEVEL');m.width=w;m.segments=3;m.harden_normals=True
  o.modifiers.new('Normals','WEIGHTED_NORMAL')
 return o
def box(p,s,c,w=.01,a=None):
 b.ops.mesh.primitive_cube_add(size=1);o=obj(b.context.object,c,p,a)
 for v in o.data.vertices:v.co=[x*y for x,y in zip(v.co,s)]
 return bevel(o,w)
def cyl(p,r,h,c,a=None,w=.008):
 b.ops.mesh.primitive_cylinder_add(vertices=32,radius=r,depth=h);return bevel(obj(b.context.object,c,p,a),w)


# 1 Blender unit = 20 mm
S.unit_settings.system='METRIC'
S.unit_settings.scale_length=.02
S.unit_settings.length_unit='MILLIMETERS'
chalk=mat('e2ded1',.04,.38); frame=mat('c5c3b9',.27,.33);charcoal=mat('282c2e',.12,.38)
edge=mat('111619',.08,.42);gasket=mat('0f1110',0,.68);wht=mat('faf8ec',0,.33);grey=mat('5d6468',.05,.36)
lite=mat('a9aca6',0,.38);silver=mat('c6c4b8',.78,.31);rouge=mat('de491f',.01,.34)
screen=mat('a3ac93',.075,.22);cell=mat('422a28',.36,.17);solarRim=mat('866458',.65,.24)
digit=mat('18211c',0,.42);dim=mat('9fa890',.075,.22)
gold=mat('dcb36c',.67,.32);pcb=mat('11483e',.22,.41);trace=mat('28705a',.31,.34)
silk=mat('cad1b0',.05,.44);tin=mat('aaa79e',.85,.31);rubber=mat('a2a69c',0,.69)
fonts={k:b.data.fonts.load('C:/Windows/Fonts/'+v+'.ttf') for k,v in [('n','arial'),('b','arialbd'),('k','malgunbd'),('s','segoeui')]}
def mark(s,p,size,c,a,f='n'):
 d=b.data.curves.new('Type','FONT');d.font=fonts[f];d.body=s;d.align_x='CENTER';d.align_y='CENTER';d.size=size;d.resolution_u=6
 o=b.data.objects.new('Print',d);S.collection.objects.link(o);obj(o,c,p,a)
 b.context.view_layer.objects.active=o;o.select_set(True);b.ops.object.convert(target='MESH');o.select_set(False)
 return o
def shape(v,f,c,a,p=(0,0,0),name='Contour'):
 d=b.data.meshes.new(name);d.from_pydata(v,[],f);o=b.data.objects.new(name,d);S.collection.objects.link(o);return obj(o,c,p,a)
def outline(w,h,r,N=8):
 return [(sx*(w/2-r)+r*cos((i+j/N)*pi/2),sy*(h/2-r)+r*sin((i+j/N)*pi/2)) for i,(sx,sy) in enumerate([(1,1),(-1,1),(-1,-1),(1,-1)]) for j in range(N+1)]
def loft(p,profiles,c,a,N=8,shading=True):
 v=[];f=[];n=4*(N+1)
 for i,(z,w,h,r,*more) in enumerate(profiles):
  for j,(x,y) in enumerate(outline(w,h,r,N)):
   v.append((x,y+(more[0] if more else 0),z))
   if i:
    k=i*n+j;l=i*n+(j+1)%n;f.append((k-n,l-n,l,k))
 f.extend([tuple(reversed(range(n))),tuple(range(len(v)-n,len(v)))])
 o=shape(v,f,c,a,p)
 if shading:
  for face in o.data.polygons[:-2]:face.use_smooth=True
 return o
def plate(x,y,z,w,h,r,t,c,a,n=7):
 return loft((x,y,z),[(0,w,h,r),(t,w,h,r)],c,a,n,False)
def taper(x,y,z,w,h,r,t,e,c,a):
 return loft((x,y,z),[(0,w,h,r),(t-e,w,h,r),(t-e*.3,w-e*.52,h-e*.52,r-e*.26),(t,w-2*e,h-2*e,r-e),(t,w-2.1*e,h-2.1*e,r-e)],c,a)
def path(ps,r,c,a):
 d=b.data.curves.new('Route','CURVE');d.dimensions='3D';d.bevel_depth=r;d.bevel_resolution=1
 l=d.splines.new('POLY');l.points.add(len(ps)-1)
 for u,p in zip(l.points,ps):u.co=(*p,1)
 o=b.data.objects.new('Route',d);S.collection.objects.link(o);return obj(o,c,(0,0,0),a)
def subtract(target,tool):
 m=target.modifiers.new('Seat','BOOLEAN');m.operation='DIFFERENCE';m.object=tool;m.solver='MANIFOLD'
 b.context.view_layer.objects.active=target;b.ops.object.modifier_apply(modifier=m.name)
 b.data.objects.remove(tool,do_unlink=True)


def export(name):
 b.context.preferences.filepaths.save_version=0
 b.ops.object.select_all(action='DESELECT')
 for ob in S.objects:
  if ob.type in ('CURVE','MESH'):ob.select_set(True)
 b.context.view_layer.objects.active=b.context.selected_objects[0];b.ops.object.convert(target='MESH')
 b.ops.object.join()
 b.ops.export_scene.gltf(filepath=os.path.abspath(name+'.glb'),export_apply=True,export_animations=False)
 b.ops.wm.save_as_mainfile(filepath=os.path.abspath(name+'.blend'))
 b.ops.object.select_all(action='SELECT');b.ops.object.delete()
brass=mat('d2953d',.71,.3);cu=mat('cf7843',.79,.27);oxide=mat('eee5ce',.19,.25);steel=mat('b5bbc2',.76,.24);teal=mat('176863',.34);pink=mat('a85c46',.34)
# A teaching section through the package, not a layout of a specific chip
box((0,0,.12),(5.57,5.57,.48),edge,.143)
taper(0,0,.31,4.81,4.81,.215,.119,.048,charcoal,None)
box((0,0,.486),(3.75,3.75,.157),silver,.039)
box((0,0,.596),(3.44,3.44,.141),mat('2b3740',.64,.29),.033)
diecolors=[mat(s,.56,.35) for s in ('6c7663','624f5d','49605a','466173','5a535d','58473d')]
for i in range(4):
 for j in range(4):
  x=(i-1.5)*.725;y=(j-1.5)*.725
  box((x,y,.675),(.681,.68,.017),diecolors[(i*i+3*j)%6],.004)
  for k in range(8):
   yy=y+(k-3.5)*.08
   box((x,yy,.686),(.632,.012,.004),brass if (i+j)%2 else tin,0)
   for xx in [x-.21,x+.121]:box((xx,yy+.033,.686),(.173,.035,.004),edge,0)
for j in range(4):
 a=root('PinBank',(0,0,0));a.rotation_euler.z=j*pi/2
 for k in range(12):
  x=(k-5.5)*.41
  path([(x,2.727,.12),(x,2.996,.12),(x,3.081,-.122),(x,3.294,-.122)],.074,tin,a)
  box((x*.951,2.204,.466),(.224,.41,.052),gold,.015,a)
  xx=x*.629
  box((xx,1.576,.681),(.138,.16,.026),gold,.011,a)
  path([(xx+(x*.951-xx)*t/16,1.576+.61*t/16,.701-.21*t/16+.17*sin(t*pi/16)) for t in range(17)],.012,gold,a)
export('die')
for isP in [False,True]:
 sub,dop=(teal,pink) if isP else (pink,teal)
 box((0,0,.426),(6,2.36,.852),sub,.008)
 # continuous substrate with recessed doped regions
 for x,w,c in [(-2.84,.32,sub),(-2.04,1.28,dop),(0,2.8,sub),(2.04,1.28,dop),(2.84,.32,sub)]:box((x,0,1.151),(w,2.36,.6),c,.004)
 box((0,0,1.519),(2.862,2.36,.136),oxide,.009)
 box((0,0,1.79),(2.778,2.342,.406),grey,.023)
 for d in [-1,1]:
  box((d*1.443,0,1.708),(.091,2.311,.506),oxide,.038)
 for x,t in [(-2.047,'소스'),(0,'게이트'),(2.047,'드레인')]:
  h=1.993 if not x else 1.45
  box((x,0,h+.023),(.79 if x else 2.71,2.269,.046),silver,.01)
  for y in [-.85,-.284,.284,.85]:
   for dx in ([-.591,0,.591] if not x else [0]):
    cyl((x+dx,y,h+.204),.176,.331,tin,None,.009)
    for z in [.073,.339]:cyl((x+dx,y,h+z),.195,.048,steel,None,.008)
  w=1.006 if x else 2.22
  box((x,0,h+.401),(w,2.321,.074),charcoal,.021)
  box((x,0,h+.58),(w,2.321,.302),cu,.036)
  for y in [-.824,-.413,0,.413,.824]:
   box((x,y,h+.738),(w-.058,.022,.014),brass,.005)
  mark(t,(x,-1.168,h+.58),.251,wht,None,'k').rotation_euler.x=pi/2
  if x:mark('p+' if isP else 'n+',(x,-1.19,1.053),.278,wht,None,'b').rotation_euler.x=pi/2
 mark(('n' if isP else 'p')+'형 실리콘',(0,-1.19,.428),.327,wht,None,'k').rotation_euler.x=pi/2
 mark('절연막',(0,-1.19,1.519),.151,edge,None,'k').rotation_euler.x=pi/2
 export('mosP' if isP else 'mosN')

