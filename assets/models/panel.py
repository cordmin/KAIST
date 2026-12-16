import bpy, pathlib
bpy.ops.wm.read_factory_settings(use_empty=True)
materials={}
def box(name,pos,size,color,bevel=0):
    bpy.ops.mesh.primitive_cube_add(size=1,location=pos)
    obj=bpy.context.object
    obj.name=name
    obj.dimensions=size
    bpy.ops.object.transform_apply(location=False,rotation=False,scale=True)
    if bevel:
        mod=obj.modifiers.new('edge','BEVEL')
        mod.width=bevel
        mod.segments=3
        bpy.ops.object.modifier_apply(modifier=mod.name)
    if color not in materials:
        m=bpy.data.materials.new(color)
        m.diffuse_color=tuple((int(color[i:i+2],16)/255)**2.2 for i in (0,2,4))+(1,)
        m.metallic=.48
        m.roughness=.28
        m.use_nodes=True
        bsdf=m.node_tree.nodes.get('Principled BSDF')
        bsdf.inputs['Base Color'].default_value=m.diffuse_color
        bsdf.inputs['Metallic'].default_value=.4
        bsdf.inputs['Roughness'].default_value=.32
        materials[color]=m
    obj.data.materials.append(materials[color])
    return obj
def merge(name):
    bpy.ops.object.select_all(action='SELECT')
    for o in done: o.select_set(False)
    bpy.context.view_layer.objects.active=bpy.data.objects[name]
    bpy.ops.object.join()
    done.append(bpy.context.object)
done=[]
for name,c,h in [('Base','424750',.23),('Film','80aaba',.055),('Cover','22262f',.105)]:
    box(name,(0,0,0),(5,3,h),c,h*.31)
    for s in [-1,1]:
        box('rim',(0,s*1.48,0),(4.94,.024,h*.52),'c7d6df',.005)
        box('side',(s*2.48,0,0),(.024,2.91,h*.5),'c7d6df',.005)
    if name=='Base':
        for i in range(8):
            x=(i-3.5)*.57
            box('flex',(x,-1.54,0),(.48,.23,.06),'b46b21',.012)
            box('driver',(x,-1.57,.04),(.34,.1,.035),'191a21',.009)
            for j in range(16):
                box('pin',(x+(j-7.5)*.027,-1.64,.033),(.013,.03,.006),'ffcc69')
    merge(name)
# Enlarged repeating units for the optical and switching layers.
for name in ['Diode','Switch']:
    box(name,(0,0,0),(.41,.36,.038),'24282e',.014)
    for side in [-1,1]:
        box('bus',(side*.19,0,.023),(.013,.36,.008),'efbb67')
        for k in range(6):
            box('tab',(side*.15,(k-2.5)*.052,.026),(.06,.018,.009),'d3a465',.002)
    if name=='Diode':
        box('ceramic',(0,0,.046),(.27,.26,.05),'e6e4de',.018)
        box('phosphor',(0,0,.072),(.207,.2,.012),'ffe57c',.006)
    else:
        box('electrode',(.045,.03,.03),(.21,.245,.01),'627682',.004)
        box('gate',(-.073,-.06,.044),(.132,.095,.014),'c88032',.004)
        for k in range(4):
            box('channel',(-.11+k*.026,-.06,.055),(.011,.074,.007),'fddc91')
        box('contact',(-.133,.06,.042),(.022,.15,.008),'d58c37')
    merge(name)
bpy.ops.export_scene.gltf(filepath=str(pathlib.Path(__file__).with_name('panel.glb')),export_format='GLB')
