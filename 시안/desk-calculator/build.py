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
 b.ops.mesh.primitive_cylinder_add(vertices=24,radius=r,depth=h);return bevel(obj(b.context.object,c,p,a),w)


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
body=root('Base',(0,0,0));board=root('Board',(0,0,0));matpad=root('Pad',(0,0,0));face=root('Face',(0,0,0));keys=root('Keys',(0,0,0))
# Rounded back, stiffening ribs, seam and non-slip pads
base=loft((0,0,0),[(.045,4.94,7.17,.352),(.045,4.98,7.21,.372),(.061,5.052,7.28,.39),(.118,5.167,7.396,.433),(.206,5.238,7.463,.462),(.23,5.24,7.465,.462),(.237,5.22,7.45,.46)],frame,body,14)
subtract(base,plate(0,0,.12,4.95,7.164,.38,.35,None,None,12))
seal=plate(0,0,.237,5.208,7.43,.454,.023,edge,body)
subtract(seal,plate(0,0,.2,4.96,7.174,.38,.17,None,None))
for side in [-1,1]:
 for y in [-3.236,3.236]:
  x=side*2.03
  plate(x,y,.0,.512,.241,.106,.047,gasket,body)
  cyl((side*2.305,y,.201),.101,.16,frame,body)
  cyl((side*2.305,y,.043),.092,.005,edge,body,w=0)
  cyl((side*2.305,y,.039),.067,.007,tin,body,w=0)
  for i in range(2):box((side*2.305,y,.035),(.087,.018,.004),edge,0,body).rotation_euler.z=i*pi/2+.3
 for y in [-2,-.5,.97,2.3]:box((side*2.413,y,.198),(.119,.235,.152),frame,.008,body)
 for i in range(5):box((side*1.646,2.07+i*.105,.043),(.744,.037,.005),charcoal,.002,body)
for x in [-1.45,-.48,.48,1.45]:box((x,-.04,.195),(.043,6.89,.146),frame,.009,body)
plate(0,2.007,.038,2.14,1.681,.114,.012,grey,body)
plate(0,2.007,.036,2.097,1.631,.096,.009,frame,body)
for j in range(5):box((0,1.336+.055*j,.028),(.694,.024,.02),frame,.009,body)
# Two joined surfaces form the front shell and a sloping display housing.
lid=loft((0,0,0),[(.26,5.22,7.446,.459),(.274,5.25,7.475,.47),(.328,5.25,7.475,.47),(.495,5.218,7.443,.454),(.562,5.154,7.379,.425),(.603,5.042,7.267,.38),(.613,4.962,7.187,.344),(.613,4.938,7.163,.336)],chalk,face,14)
subtract(lid,plate(0,0,.15,4.962,7.17,.361,.363,None,None,12))
layout=[['MC','MR','M−','M+','√'],['±','%','π','x²','÷'],['←','7','8','9','×'],['C','4','5','6','−'],['AC','1','2','3','+'],['0','00','.','=']]
# PCB, molded elastomer and aligned carbon contacts
plate(0,0,.276,4.834,7.026,.302,.053,pcb,board)
pad=plate(0,-1.265,.352,4.793,4.435,.195,.025,rubber,matpad)
for i in range(6):
 y=[.668,.039,-.723,-1.485,-2.247,-3.009][i]
 for j,s in enumerate(layout[i]):
  x=(j-2)*.958
  high=s=='+'
  if high:y-=.381
  h=.464 if i==0 else 1.372 if high else .609
  w=.807
  subtract(lid,loft((x,y,0),[(.414,w+.04,h+.04,.164),(.572,w+.04,h+.04,.164),(.62,w+.098,h+.098,.185),(.745,w+.098,h+.098,.185)],None,None,6))
  # Milled recess, shadow gap, flared skirt and stepped key shoulder
  lip=plate(x,y,.515,w+.044,h+.044,.164,.045,gasket,face,6)
  subtract(lip,plate(x,y,.488,w-.103,h-.105,.121,.11,None,None,6))
  k=root('Key%02d'%(i*5+j),(x,y,0),keys)
  col=rouge if s=='AC' else grey if i==0 or (j==0 and i<5) else charcoal if j==4 or s=='=' else lite if i==1 else wht
  dye=wht if col in (grey,charcoal,rouge) else edge
  z=.735 if i==0 else .797
  loft((0,0,0),[(.565,w-.03,h-.03,.135),(.615,w-.026,h-.026,.14),(z-.076,w-.08,h-.078,.13,-.003),(z-.036,w-.119,h-.117,.124,-.004),(z-.011,w-.163,h-.16,.107,-.006),(z,w-.218,h-.212,.088,-.007),(z,w-.234,h-.228,.08,-.007)],col,k,7)
  box((0,0,.531),(.29,.194,.09),gasket,.024,k)
  if s in ('−','÷','+','×','='):
   o=root('Glyph',(0,-.007,z+.002),k)
   if s=='×':o.rotation_euler.z=pi/4
   for yy in ([-.058,.058] if s=='=' else [0]):box((0,yy,0),(.254,.038,.004),dye,0,o)
   if s in ('+','×'):box((0,0,0),(.038,.254,.004),dye,0,o)
   if s=='÷':
    for yy in [-.094,.094]:cyl((0,yy,0),.027,.004,dye,o,0)
  elif s=='.':cyl((0,-.084,z+.003),.032,.005,dye,k,0)
  elif s=='←':
   path([(-.005,.062,z+.004),(-.124,0,z+.004),(-.005,-.062,z+.004)],.013,dye,k)
   box((0,0,z+.004),(.247,.023,.005),dye,0,k)
  else:
   fs=.254 if i==0 else .32 if s in ('AC','00') else .361 if i==1 else .444
   mark(s,(0,-.008,z+.003),fs,dye,k,'s' if s in ['M−','√','π','±','x²'] else 'b' if i==0 or s in ('AC','C') else 'n')
  if s=='5':box((0,-.177,z+.007),(.127,.024,.018),chalk,.008,k)
  # Silicone snap domes
  loft((x,y,0),[(.36,.514,.404,.191),(.379,.481,.384,.178),(.439,.376,.301,.145),(.478,.337,.27,.127),(.487,.316,.254,.111)],rubber,matpad,5)
  cyl((x,y,.348),.141,.014,charcoal,matpad,.003)
  for q in range(7):
   l=.244 if q not in (0,6) else .226
   box((x+(-1)**q*.033,y+(q-3)*.038,.333),(l,.019,.005),gold,0,board)
  for d in [-1,1]:
   box((x+d*.149,y,.333),(.021,.274,.006),gold,0,board)
   xx=x+d*(.291+.009*i)
   path([(x+d*.149,y,.332),(xx-d*.038,y,.332),(xx,y+.038,.332),(xx,y+.211,.332)],.008,trace,board)
   cyl((xx,y+.211,.332),.025,.006,gold,board,0);cyl((xx,y+.211,.336),.013,.003,edge,board,0)
# Processor and LCD connector 
for s in [-1,1]:
 for y in [-3.236,3.236]:
  cyl((s*2.305,y,.336),.075,.018,tin,board)
  for j in range(2):box((s*2.305,y,.348),(.088,.016,.009),gasket,.001,board).rotation_euler.z=j*pi/2+.45
 for i in range(8):
  x=s*(.733+i*.19)
  box((x,1.756,.378),(.097,.178,.085),charcoal,.014,board)
  for j in [-1,1]:box((x,1.756+j*.088,.381),(.101,.049,.09),tin,.009,board)
 for i in range(22):
  x=s*(i+.5)*.094
  box((x,2.999,.336),(.062,.387,.009),gold,0,board)
  path([(x,2.82,.334),(x,2.765-i*.024,.334),(x*.58,2.155-i*.024,.334)],.008,trace,board)
 for j in range(12):
  x=.073*(j-5.5)
  box((x,1.67+s*.459,.371),(.035,.16,.077),tin,.01,board)
  box((s*.49,1.67+x,.371),(.17,.036,.077),tin,.01,board)
 for j in range(5):
  x=s*(1.55+j*.092)
  path([(s*.59,1.39+j*.054,.333),(x-.24*s,1.39+j*.054,.333),(x,1.15+j*.054,.333),(x,.98,.333)],.008,trace,board)
taper(0,1.67,.349,.941,.88,.059,.14,.033,edge,board)
cyl((-.357,1.998,.49),.037,.005,lite,board,0)
mark('U1',(-.772,1.286,.338),.116,silk,board)
mark('LCD',(0,3.344,.338),.113,silk,board)
mark('C1',(1.24,1.939,.338),.098,silk,board)
# Curved ramp at the foot of a tilted face, folded rear edge
slope=.243
hood=loft((0,2.338,0),[(.433,5.137,2.676,.371),(.472,5.151,2.683,.368),(.536,5.139,2.67,.356),(.601,5.101,2.616,.326),(.645,5.005,2.527,.286),(.656,4.947,2.467,.266),(.656,4.921,2.441,.253)],chalk,face,12)
for vert in hood.data.vertices:
 x,y,z=vert.co
 vert.co.z+=max(0,min(1,(z-.433)/.103))*slope*(y+1.16)
visor=root('Display',(0,2.338,.656+1.16*slope),face)
visor.rotation_euler.x=math.atan(slope)
taper(0,0,-.018,4.842,2.417,.222,.049,.025,charcoal,visor)
taper(0,-.253,.031,4.536,1.567,.12,.02,.013,edge,visor)
taper(0,-.253,.052,4.38,1.411,.062,.012,.008,screen,visor)
plate(1.283,.831,.033,1.906,.438,.062,.012,gasket,visor)
for j in range(5):
 x=.56+j*.362
 box((x,.831,.049),(.352,.354,.012),cell,.004,visor)
 for y in [-.126,-.063,0,.063,.126]:box((x,.831+y,.056),(.345,.003,.002),solarRim,0,visor)
 if j<4:box((x+.18,.831,.057),(.006,.36,.003),solarRim,0,visor)
mark('12',(-1.997,.826,.037),.352,wht,visor,'b')
mark('자리',(-1.653,.805,.037),.187,frame,visor,'k')
for j in range(3):
 box((-1.357+.057*j,.808,.038),(.022,.132,.004),frame,0,visor).rotation_euler.z=-.27
# Physical segments for the display. The last digit initially reads zero.
for i in range(12):
 loc=root('Digit%02d'%i,(-1.856+i*.347,-.309,.065),visor)
 for j in range(7):
  a,b0,ang=[(0,.398,0),(.102,.2,1),(.102,-.2,1),(0,-.398,0),(-.102,-.2,1),(-.102,.2,1),(0,0,0)][j]
  l=.124 if not ang else .192
  t=.031
  v=[]
  for u,q in [(-l,0),(-l+t,-t),(l-t,-t),(l,0),(l-t,t),(-l+t,t)]:
   x=a+(-q if ang else u);y=b0+(u if ang else q)
   v.append((x+y*.079,y,0))
  shape(v,[tuple(range(6))],digit if i==11 and j!=6 else dim,loc,name='Seg%02d%d'%(i,j))
 cyl((.146,-.397,.002),.024,.002,dim,loc,0).name='Point%02d'%i
 if i in (2,5,8):mark('′',(.154,.435,.005),.111,dim,loc)
mark('M',(-2.011,.298,.066),.132,dim,visor,'b').name='Memory'
for j,s in enumerate(['+','−','×','÷']):mark(s,(1.46+j*.164,.295,.066),.14,dim,visor,'s').name='Op%d'%j
# Bake modifiers, join static parts per subassembly to keep browser draw calls down
b.ops.object.select_all(action='DESELECT')
for ob in list(S.objects):
 if ob.type in ('MESH','CURVE'):ob.select_set(True)
b.context.view_layer.objects.active=next(iter(b.context.selected_objects))
b.ops.object.convert(target='MESH')
for a in [body,board,face,matpad,visor]+list(keys.children):
 group=[o for o in a.children if o.type=='MESH' and not o.name.startswith(('Op','Memory'))]
 if len(group)<2:continue
 b.ops.object.select_all(action='DESELECT')
 for o in group:o.select_set(True)
 b.context.view_layer.objects.active=group[0];b.ops.object.join()
b.ops.object.select_all(action='DESELECT')
b.context.preferences.filepaths.save_version=0
# Keep only converted outlines for lettering, without external typeface dependencies.
for f in list(b.data.fonts):
 if not f.users:b.data.fonts.remove(f)
b.ops.export_scene.gltf(filepath=os.path.abspath('calculator.glb'),export_apply=True,export_animations=False)
b.ops.wm.save_as_mainfile(filepath=os.path.abspath('calculator.blend'))

