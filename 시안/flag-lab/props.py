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
 b.ops.mesh.primitive_cylinder_add(vertices=96,radius=r,depth=h);return bevel(obj(b.context.object,c,p,a),w)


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

def studio(x,y,w):
 S.world=b.data.worlds.new('Studio');S.world.color=(.22,.23,.26)
 S.render.film_transparent=True
 S.render.engine='CYCLES';S.cycles.samples=16;S.cycles.use_denoising=True
 prefs=b.context.preferences.addons['cycles'].preferences;prefs.compute_device_type='OPTIX';prefs.get_devices()
 for d in prefs.devices:d.use=d.type=='OPTIX'
 S.cycles.device='GPU';S.render.resolution_x=x;S.render.resolution_y=y;S.render.resolution_percentage=100
 S.view_settings.view_transform='AgX';S.view_settings.look='AgX - Medium High Contrast'
 b.ops.object.camera_add(location=(0,0,11));cam=b.context.object;S.camera=cam;cam.data.type='ORTHO';cam.data.ortho_scale=w
 return cam
def aim(o,t):o.rotation_euler=(Vector(t)-o.location).to_track_quat('-Z','Y').to_euler()
def lamp(p,power,size,h,color=(1,.98,.94)):
 b.ops.object.light_add(type='AREA',location=p);o=b.context.object;o.data.energy=power;o.data.shape='RECTANGLE';o.data.size=size;o.data.size_y=h;o.data.color=color;aim(o,(0,0,1))
def save(name):
 b.context.preferences.filepaths.save_version=0
 b.ops.wm.save_as_mainfile(filepath=os.path.abspath(name+'.blend'))
def render(name):
 S.render.filepath=os.path.abspath(name+'.png');b.ops.render.render(write_still=True)
def clean():
 b.ops.object.select_all(action='SELECT');b.ops.object.delete()
def ring(p,r,bore,c,a=None):
 b.ops.mesh.primitive_torus_add(major_radius=r,minor_radius=bore,major_segments=128,minor_segments=16);return smooth(obj(b.context.object,c,p,a))
chrome=mat('cdd3de',.95,.157);brass=mat('da962e',.84,.29);dark=mat('242426',.63,.29)
# solid brass padlock
cam=studio(288,432,5.46);cam.location=(1.64,-14,2.54);aim(cam,(0,0,2.242))
S.world.color=(.082,.08,.072)
brass=mat('e4aa43',.92,.255)
lamp((-5,-3,5),545,1.8,6);lamp((4,0,4),475,1.3,6);lamp((-4,3,4),630,2,3)
lamp((0,-5,2.28),490,.76,5);lamp((0,0,7),280,2,4)
case=root('Brass',(0,0,0));hoop=root('Shackle',(0,0,0))
# Shallow convex front and back of the brushed brass block
v=[];f=[]
for j in range(2):
 for i in range(49):
  t=(i/24-1)*(-1 if j else 1)
  y=(.346+.218*(1-t*t))*(1 if j else -1)
  v.extend([(1.22*t,y,.042),(1.22*t,y,2.322)])
for i in range(98):
 k=i*2;l=(k+2)%196;f.append((k,l,l+1,k+1))
f.extend([tuple(range(194,-1,-2)),tuple(range(1,196,2))])
o=shape(v,f,brass,case);bevel(o,.037)
for face in o.data.polygons[:-2]:face.use_smooth=True
for x in [-.827,.827]:cyl((x,0,2.315),.196,.019,dark,case)
pts=[(-.827,0,1.29)]+[(-.827*cos(i*pi/64),0,3.128+.827*sin(i*pi/64)) for i in range(65)]+[(.827,0,2.19)]
u=path(pts,.165,chrome,hoop);u.data.bevel_resolution=8;u.data.use_fill_caps=True
for m in [brass,chrome]:
 nt=m.node_tree;n=nt.nodes
 tex=n.new('ShaderNodeTexNoise');tex.inputs['Scale'].default_value=102
 vec=n.new('ShaderNodeVectorMath');vec.operation='MULTIPLY';vec.inputs[1].default_value=(.045,.1,2)
 bump=n.new('ShaderNodeBump');bump.inputs['Distance'].default_value=.002;bump.inputs['Strength'].default_value=.26
 nt.links.new(n.new('ShaderNodeTexCoord').outputs['Object'],vec.inputs[0]);nt.links.new(vec.outputs[0],tex.inputs['Vector']);nt.links.new(tex.outputs['Fac'],bump.inputs['Height']);nt.links.new(bump.outputs['Normal'],n['Principled BSDF'].inputs['Normal'])
save('padlock')
for i in range(9):
 hoop.location.z=.689*i/8;render('lock'+str(i))
clean()
cam=studio(540,540,4.50)
S.world.color=(.054,.055,.06)
lamp((-4,-3,3.5),410,2.1,6);lamp((3.4,2.4,4.4),740,2.5,5);lamp((-2.1,4,2),171,2,2)
lamp((1,-5,2),390,3.6,1)
sil=mat('a7a7a7',.69,.378);leather=mat('161619',.06,.52)
for m,scale,amp in [(leather,39,.15),(sil,265,.014)]:
 nt=m.node_tree;n=nt.nodes;tex=n.new('ShaderNodeTexNoise');tex.inputs['Scale'].default_value=scale
 bump=n.new('ShaderNodeBump');bump.inputs['Distance'].default_value=amp;bump.inputs['Strength'].default_value=.48
 nt.links.new(n.new('ShaderNodeTexCoord').outputs['Object'],tex.inputs['Vector']);nt.links.new(tex.outputs['Fac'],bump.inputs['Height']);nt.links.new(bump.outputs['Normal'],n['Principled BSDF'].inputs['Normal'])
nt=sil.node_tree;n=nt.nodes;sep=n.new('ShaderNodeSeparateXYZ');ramp=n.new('ShaderNodeValToRGB')
ramp.color_ramp.elements[0].color=rgb('47474a');ramp.color_ramp.elements[1].color=rgb('c1bebb')
nt.links.new(n.new('ShaderNodeTexCoord').outputs['Generated'],sep.inputs[0]);nt.links.new(sep.outputs[0],ramp.inputs[0]);nt.links.new(ramp.outputs[0],nt.nodes['Principled BSDF'].inputs['Base Color'])
# Single full-grain leather surround and one narrow polished steel bezel.
cyl((0,0,-.286),2.19,.88,leather,None,.248)
cyl((0,0,.202),1.753,.203,gasket,None,.047)
cyl((0,0,.251),1.727,.163,chrome,None,.06)
cyl((0,0,.296),1.556,.109,gasket,None,.024)
cyl((0,0,.325),1.475,.157,sil,None,.075)
plate(0,.785,.406,.403,.124,.03,.007,mat('ad1515',.12,.35,.15),None)
for s,y,size,f in [('START',.104,.587,'n'),('시작',-.494,.552,'k')]:mark(s,(0,y,.407),size,gasket,None,f)
save('ignition');render('start')
clean()
# 330 x 426 px original calculator, 50 px per scene unit
cam=studio(990,1278,8.52)
lamp((-4,5,8),1050,7,2.5);lamp((5,2,5),430,1.4,6);lamp((-2,-5,4),180,5,1)
graphite=mat('3b3d40',.39,.38);keyblack=mat('333639',.18,.32);mustard=mat('e4b45c',.22,.32)
taper(0,0,-.248,6.59,8.5,.609,.29,.12,dark,None)
taper(0,.033,.014,6.55,8.392,.58,.256,.115,silver,None)
taper(0,.05,.156,6.475,8.29,.563,.21,.136,graphite,None)
taper(0,2.39,.359,6.021,3.119,.332,.082,.058,charcoal,None)
taper(0,2.092,.444,5.818,2.297,.154,.059,.045,gasket,None)
taper(0,2.092,.503,5.612,2.084,.084,.015,.011,screen,None)
plate(2.05,3.54,.445,1.551,.434,.06,.024,gasket,None)
for i in range(5):
 x=1.466+i*.292
 box((x,3.54,.471),(.279,.335,.01),cell,.004)
 for j in range(4):box((x,3.43+j*.074,.479),(.269,.005,.002),solarRim,0)
for j in range(10):
 x=(-165+22+31.25+(j%4)*74.5)/50;y=(213-184-28-(j//4)*68)/50
 w=1.25
 if j==9:x=.745;w=4.23
 taper(x,y,.365,w+.096,1.208,.257,.044,.031,gasket,None)
 taper(x,y-.021,.398,w+.017,1.134,.229,.124,.075,keyblack,None)
 loft((x,y+.025,.46),[(0,w,1.09,.216),(.084,w-.022,1.073,.221),(.173,w-.12,.977,.173),(.195,w-.179,.907,.143),(.202,w-.23,.861,.122),(.202,w-.25,.84,.11)],wht if j<4 else rouge if j==8 else mustard if j==9 else keyblack,None,9)
save('ten-key');render('shell')



