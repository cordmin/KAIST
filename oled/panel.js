import * as T from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
const $=s=>document.querySelector(s), stage=$('main'), note=$('#note');
const renderer=new T.WebGLRenderer({alpha:true,antialias:true});
renderer.setPixelRatio(Math.min(devicePixelRatio,2));
renderer.outputColorSpace=T.SRGBColorSpace;
stage.prepend(renderer.domElement);
const scene=new T.Scene(), camera=new T.OrthographicCamera(-6,6,4,-4,.1,80);
camera.position.z=20;
scene.add(new T.HemisphereLight(0xffffff,0xab927d,2));
const key=new T.DirectionalLight(0xfff3db,3);
key.position.set(-4,6,5);
scene.add(key);
const panels=[], layers=[], paths=[];
let mode=0, angle=.46, tilt=.41, zoom=1, spread=0, rgb=[100,55,10], power=true, bright=75;
const roles=[
 ['화면 전체에 흰빛을 비춰요.','한 방향으로 진동하는 빛을 골라요.','전압에 따라 액정의 배열이 바뀌면서 빛의 편광 상태가 달라져요.','각 부분에서 빨강, 초록, 파랑 중 한 가지 빛을 주로 통과시켜요.','액정을 지난 빛의 편광 상태에 따라 통과하는 양이 달라져요.','보호 유리 아래에서 세 가지 빛이 합쳐져 보입니다.'],
 ['각 화소에 흐르는 전류를 조절해요.','전극에서 들어온 전자와 정공이 만나면서 유기물이 빛을 내요.','투명한 유리가 화면을 보호해요.']
];
const names=[
 ['백라이트','뒤 편광판','박막 트랜지스터와 액정층','색 필터','앞 편광판','화면 · 보호 유리'],
 ['기판과 박막 트랜지스터','유기 발광층과 전극','화면 · 보호 유리']
];
function paint(kind){
 const canvas=document.createElement('canvas');
 canvas.width=960; canvas.height=576;
 const c=canvas.getContext('2d');
 function fill(color,x=0,y=0,w=960,h=576){c.fillStyle=color;c.fillRect(x,y,w,h)}
 fill('#090a10');
 if(kind==='sky'){
   let seed=23;
   const rand=()=> (seed=seed*16807%2147483647)/2147483647;
   c.globalCompositeOperation='lighter';
   c.translate(480,288);c.rotate(-.32);c.scale(1,.53);
   for(let i=0;i<42000;i++){
     const r=rand()**1.4*590, a=r*.009+Math.floor(rand()*3)*2.094+(rand()-.5)*1.2;
     const x=r*Math.cos(a)+(rand()-.5)*80,y=r*Math.sin(a)+(rand()-.5)*95;
     c.globalAlpha=rand()*.38;
     fill(r<100?'#ffb64b':r<245?'#ed577d':'#539fff',x,y,2,3);
     c.globalAlpha=.008;
     fill(r<155?'#ff9843':'#573bba',x-12,y-14,24,28);
   }
   c.resetTransform();
   for(let i=0;i<1500;i++){c.globalAlpha=rand();fill('#fff',rand()*960,rand()*576,rand()*2,2)}
 }else if(kind==='cells'||kind==='emit'){
   for(let y=0;y<576;y+=24)for(let x=0;x<960;x+=8){
     const i=x/8%3;
     fill(['#ff3445','#2af998','#338aff'][i],x+1,y+1,6,21);
   }
 }else if(kind==='circuit'||kind==='liquid'){
   fill(kind==='liquid'?'#3e666e':'#36271a');
   for(let y=0;y<576;y+=24)for(let x=0;x<960;x+=24){
     fill('#e2af59',x,y,24,2);fill('#d99844',x,y,2,24);
     fill('#13141a',x+2,y+2,9,8);fill('#ffde98',x+3,y+3,5,3);
     if(kind==='liquid'){c.save();c.translate(x+15,y+14);c.rotate(.65);fill('#a6d4d6',-2,-8,4,16);c.restore()}
   }
 }else if(kind==='front'||kind==='rear'){
   fill('#36404f');
   for(let i=0;i<960;i+=6)kind==='front'?fill('#7c8997',i,0,2,576):fill('#8496ac',0,i,960,2);
 }else fill('#fff');
 const map=new T.CanvasTexture(canvas);
 map.colorSpace=T.SRGBColorSpace;map.anisotropy=4;
 return map;
}
const maps=Object.fromEntries(['sky','cells','emit','circuit','liquid','front','rear','white'].map(k=>[k,paint(k)]));
function build(model){
 [['white','rear','liquid','cells','front','sky'],['circuit','emit','sky']].forEach((keys,side)=>{
   const group=new T.Group();
   scene.add(group);panels.push(group);
   keys.forEach((kind,i)=>{
     const last=i===keys.length-1;
     const part=model.getObjectByName(i===0?'Base':last?'Cover':'Film').clone();
     const face=new T.Mesh(new T.PlaneGeometry(4.87,2.87),new T.MeshBasicMaterial({map:maps[kind]}));
     face.rotation.x=-Math.PI/2;face.position.y=i===0?.117:last?.054:.03;
     part.add(face);group.add(part);
     part.userData.label=names[side][i];part.userData.role=roles[side][i];
     layers.push({part,face,kind,i,side,count:keys.length});
   });
   for(let x=-2;x<=2;x++)for(let z=-1;z<=1;z++){
     const line=new T.Mesh(new T.CylinderGeometry(.009,.009,1,6),new T.MeshBasicMaterial({transparent:true,opacity:.5}));
     const dot=new T.Mesh(new T.SphereGeometry(.044,10,8),new T.MeshBasicMaterial());
     line.position.set(x,0,z);dot.position.copy(line.position);
     group.add(line,dot);paths.push({line,dot,side,x,z});
   }
 });
}
const options=$('#options');
function choose(n){
 mode=n;power=true;bright=75;rgb=[100,55,10];
 zoom=1;angle=.46;tilt=.41;
 $('#hint').hidden=true;
 options.replaceChildren();
 function button(text,fn){
   const el=document.createElement('button');el.textContent=text;
   el.onclick=()=>{fn(el);update()};options.append(el);
 }
 function slider(name,value,fn){
   const label=document.createElement('label');
   label.textContent=name;
   const input=document.createElement('input');input.type='range';input.value=value;
   const out=document.createElement('output');out.textContent=value;
   input.oninput=()=>{out.textContent=input.value;fn(+input.value);update()};
   label.append(input,out);options.append(label);
 }
 if(n===1){
   button('백라이트 끄기',el=>{power=!power;el.textContent=power?'백라이트 끄기':'백라이트 켜기'});
   slider('화면 밝기',bright,v=>bright=v);
 }
 if(n===2)rgb.forEach((v,i)=>slider(['빨강','초록','파랑'][i],v,k=>rgb[i]=k));
 update();
}
function update(){
 $("#hint").hidden=true;
 const values=mode===2?rgb:Array(3).fill(mode===1?bright:100);
 const color=new T.Color().setRGB(...values.map(v=>v/100),T.SRGBColorSpace);
 const off=!values.some(Boolean);
 $('#left').textContent=['백라이트 → 액정과 편광판으로 빛 조절',power?'백라이트 켜짐':'백라이트 꺼짐','색 필터를 통과하는 빛 조절'][mode];
 $('#right').textContent=['유기 발광층 → 화소가 직접 발광',off?'발광 정지':'유기 발광층에서 출발','세 가지 빛의 세기 조절'][mode];
 note.textContent=[
 '',
 power?'밝기를 낮춰 보세요. LCD는 빛이 통과하는 양을 줄이고, OLED는 화소가 내는 빛을 줄여요.':'LCD의 뒤쪽 광원을 끄면 화면이 꺼져요. OLED는 별도의 뒤쪽 광원이 필요 없어요.',
 '세 값을 바꿔 같은 색을 만들어 보세요. 빨강과 초록을 최대로 올리고 파랑을 끄면 어떤 색이 될까요?',
 ][mode];
 for(const {face,kind,side} of layers){
   const mat=face.material;
   if(kind==='sky'){
     mat.map=mode===0?maps.sky:maps.white;
     mat.color.copy(color);
     if(!side)mat.color.lerp(new T.Color(0xffffff),.012);
     if(!side&&!power)mat.color.set(0);
   }else if(kind==='emit'||kind==='cells'){
     mat.color.copy(color);
     if(!side)mat.color.multiplyScalar(power?.86:.025).addScalar(.018);
   }else if(kind==='white')mat.color.set(power?0xffffff:0x19191a);
   else if(!side)mat.color.set(power?0xffffff:0x555555);
 }
 for(const {line,dot,side} of paths){
   line.visible=dot.visible=mode!==0&&(side?!off:power);
   line.material.color.copy(side?color:new T.Color(0xfff5d5));
   line.material.opacity=side?.65:.36;
   line.userData.color=color;line.userData.off=off;
 }
}
function frame(t){
 if(tour){drawTour(t);return}
 spread+=(1-spread)*.12;
 const aspect=stage.clientWidth/stage.clientHeight;
 const w=Math.max(12.8,7.4*aspect)/zoom;
 camera.left=-w/2;camera.right=w/2;camera.top=w/2/aspect;camera.bottom=-camera.top;
 camera.updateProjectionMatrix();
 panels.forEach((p,i)=>{
   p.position.x=(i-.5)*Math.max(6.25,w*.5);
   p.rotation.set(tilt,angle,0,'XYZ');
 });
 for(const {part,i,count,side} of layers){
   part.position.y=(i-(count-1)/2)*(.18+spread*(side?1.34:.64));
 }
 for(const {line,dot,side,x,z} of paths){
   const height=(side?1:2.5)*(.18+spread*(side?1.34:.64));
   const low=side?0:-height, high=line.userData.off?height*.6:height;
   line.scale.y=high-low;line.position.y=(high+low)/2;
   dot.position.y=low+(high-low)*((t*.00065+(x+2)*.14+(z+1)*.2)%1);
   dot.material.color.copy(!side&&dot.position.y<height*.2?line.material.color:line.userData.color);
 }
 renderer.render(scene,camera);
}
const canvas=renderer.domElement;
let drag;
canvas.onpointerdown=e=>{canvas.setPointerCapture(e.pointerId);drag=[e.clientX,e.clientY,angle,tilt];$('#hint').hidden=true};
canvas.onpointermove=e=>{
 if(!drag)return;
 angle=drag[2]+(e.clientX-drag[0])*.008;
 tilt=T.MathUtils.clamp(drag[3]+(e.clientY-drag[1])*.006,.04,1.57);
};
canvas.onpointercancel=()=>drag=null;
canvas.onpointerup=e=>{
 if(!drag)return;
 const moved=Math.hypot(e.clientX-drag[0],e.clientY-drag[1]);drag=null;
 if(moved>5)return;
 const ray=new T.Raycaster();
 ray.setFromCamera({x:e.offsetX/canvas.clientWidth*2-1,y:1-e.offsetY/canvas.clientHeight*2},camera);
 if(tour){pickLayer(ray);return}
 let obj=ray.intersectObjects(layers.map(l=>l.part),true)[0]?.object;
 while(obj&&!obj.userData.label)obj=obj.parent;
 if(!obj)return;
 const hint=$('#hint');hint.textContent=obj.userData.label;hint.hidden=false;note.textContent=obj.userData.label+" · "+obj.userData.role;
 hint.style.left=Math.min(e.offsetX,canvas.clientWidth-hint.offsetWidth)+'px';
 hint.style.top=Math.max(0,e.offsetY-46)+'px';
};
canvas.onwheel=e=>{e.preventDefault();zoom=T.MathUtils.clamp(zoom*Math.exp(-e.deltaY*.001),.8,1.7)};
new ResizeObserver(()=>renderer.setSize(stage.clientWidth,stage.clientHeight,false)).observe(stage);
new GLTFLoader().load('../assets/models/panel.glb',({scene:model})=>{
 build(model);
 setupTour(model);
 choose(0);renderer.setAnimationLoop(frame);
},undefined,error=>{console.error(error);note.textContent='패널 모형을 불러오지 못했습니다.'});

// 상세 관찰 순서는 패널 뒷면에서 관찰자 쪽으로 진행한다.
const tours=[
 [
 ['백라이트','white','작은 LED에서 나온 빛을 확산판이 퍼뜨려 화면 전체를 고르게 밝혀요.', '확산판에서 빛이 퍼져요'],
 ['뒤 편광판','rear','이 모형에서 뒤 편광판은 가로로 진동하는 빛만 통과시켜요. 이 빛이 앞 편광판을 지나려면 진동 방향이 세로로 바뀌어야 해요.', '통과한 빛의 진동 방향'],
 ['박막 트랜지스터','circuit','한 줄의 트랜지스터가 동시에 열려 각 화소에 밝기를 정하는 전압을 전달해요. 다음 줄로 넘어가도 각 화소는 다음 갱신까지 전압을 거의 그대로 유지해요.', '전압을 쓰는 행 · 느린 재생'],
 ['액정층','liquid','빛은 양쪽 모두 통과해요. 분자가 비틀려 있으면 빛의 진동 방향이 90° 돌아가고, 분자가 일어서면 가로 방향을 유지해요.', '금빛 막대 · 빛의 진동 방향'],
 ['색 필터','cells','흰빛 중에서 각 필터와 같은 색의 빛만 통과해요.', '빨간 필터를 통과한 빨간빛'],
 ['앞 편광판','front','필름의 세로선은 빛이 통과할 수 있는 진동 방향을 나타내요. 왼쪽의 세로 진동은 통과하고 오른쪽의 가로 진동은 흡수돼요.', '앞 편광판의 통과 방향'],
 ['보호 유리','sky','세 가지 빛이 합쳐져 그림이 돼요. 투명한 유리는 화면을 긁힘과 충격에서 보호해요.', '보호 유리']
 ],[
 ['구동 기판','circuit','트랜지스터가 화소에 흐르는 전류를 조절해요. 같은 초록색 화소도 전류가 클수록 더 밝게 빛나요.', '금빛 점 · 전류의 크기 비교'],
 ['양극+유기분자+음극','emit','아래 양극에서 정공(금빛 고리)이 올라오고 위 음극에서 전자(하늘색 점)가 내려와요. 둘이 만나면 유기 분자가 에너지를 얻고, 이 에너지를 빛으로 내놓을 수 있어요.', '유기 발광층 · 전자와 정공이 만나는 곳'],
 ['보호 유리','sky','투명한 유리가 화소에서 나온 빛을 통과시키면서 화면을 긁힘과 충격에서 보호해요.', '보호 유리']
 ]
];
const stack=new T.Group(), focus=new T.Group(), effects=new T.Group();
const plates=[], animated=[];
const shadowFrame=new T.MeshBasicMaterial({color:0x414044});
const mutedMaps=new Map();
function mutedMap(map){
 if(!mutedMaps.has(map)){
   const c=document.createElement('canvas');
   c.width=map.image.width;c.height=map.image.height;
   const ctx=c.getContext('2d');
   ctx.filter='grayscale(1) brightness(.22)';ctx.drawImage(map.image,0,0);
   ctx.filter='none';ctx.fillStyle='rgba(39,39,42,.48)';ctx.fillRect(0,0,c.width,c.height);
   const texture=new T.CanvasTexture(c);texture.colorSpace=T.SRGBColorSpace;
   mutedMaps.set(map,texture);
 }
 return mutedMaps.get(map);
}
const trim=new T.Group();
const gold=new T.MeshBasicMaterial({color:0xffd58a});
function makeTrim(){
 for(const sign of [-1,1]){
   const edge=new T.Mesh(block,gold),side=new T.Mesh(block,gold);
   edge.scale.set(5.02,.05,.035);edge.position.z=sign*1.5;
   side.scale.set(.035,.05,3);side.position.x=sign*2.5;
   trim.add(edge,side);
 }
}
let tour=0, step=0, elapsed=0, lastTime=0, running=true, source;

const ball=new T.SphereGeometry(.064,16,10), ring=new T.TorusGeometry(.076,.021,8,24);
const rod=new T.CapsuleGeometry(.032,.36,5,10), block=new T.BoxGeometry();
const colors=[0xff4036,0x38ff84,0x428dff];
function effect(shape,color,move,opacity=1){
 const obj=new T.Mesh(shape,new T.MeshBasicMaterial({color,transparent:true,opacity,depthWrite:false}));
 effects.add(obj);
 animated.push(t=>move(obj,t));
 if(shape===ball||shape===ring)halo(obj,shape===ring?.47:.61);
 if(shape===rod||shape===ring){
   obj.material.dispose();
   obj.material=new T.MeshStandardMaterial({color,metalness:.34,roughness:.24,emissive:color,emissiveIntensity:.25});
 }
 return obj;
}
function setupTour(model){
 const buttons=document.querySelectorAll('#scene button');
 buttons.forEach(button=>{
   button.disabled=false;
   button.setAttribute('aria-pressed',button.value==='0');
   button.onclick=()=>{
     buttons.forEach(b=>b.setAttribute('aria-pressed',b===button));
     openTour({lcd:1,oled:2}[button.value]||0,button.value);
   };
 });
 source=model;makeTrim();
 scene.add(stack,focus);stack.visible=focus.visible=false;
 $('#prev').onclick=()=>selectStep(step-1);
 $('#next').onclick=()=>selectStep(step+1);

 $('#play').onclick=()=>{

   running=!running;lastTime=0;
   $('#play').textContent=running?'일시 정지':'재생';
 };
}
function openTour(i,value){
 tour=i;
 document.body.classList.toggle('tour',!!i);
 $('#leader').style.display=i?'block':'none';
 $('#sceneText').hidden=$('#detail').hidden=$('#legend').hidden=!i;
 panels.forEach(p=>p.visible=!i);
 stack.visible=focus.visible=!!i;
 if(!i)return choose(Number(value));
 plates.forEach(({face})=>{face.geometry.dispose();face.material.dispose()});
 stack.clear();plates.length=0;
 $('#chapters').replaceChildren();
 const sheets=tours[i-1].flatMap(([title,kind],chapter)=>
   (kind==='emit'?['rear','emit','front']:[kind]).map(map=>({kind:map,chapter})));

 sheets.forEach(({kind,chapter},j,list)=>{
   const plate=source.getObjectByName(!j?'Base':j===list.length-1?'Cover':'Film').clone();
   const face=new T.Mesh(new T.PlaneGeometry(4.87,2.87),new T.MeshBasicMaterial({map:maps[kind]}));
   face.rotation.x=-Math.PI/2;face.position.y=!j?.12:j===list.length-1?.055:.03;
   plate.add(face);stack.add(plate);plates.push({chapter,plate,face,map:maps[kind],shell:plate.children.slice(0,-1).map(m=>m.material)});
 });
 tours[i-1].forEach(([title],j)=>{
   const b=document.createElement('button');
   b.textContent=title;b.onclick=()=>selectStep(j);
   $('#chapters').append(b);
 });
 plates.forEach(item=>{item.trim=trim.clone();stack.add(item.trim)});
 selectStep(0,true);
}
function pickLayer(ray){
 let hit=ray.intersectObjects(plates.map(item=>item.plate),true)[0]?.object;
 while(hit&&hit.parent!==stack)hit=hit.parent;
 if(hit)selectStep(plates.find(item=>item.plate===hit).chapter);
}

function selectStep(j,play=running){

 step=j;elapsed=play?0:1600;lastTime=0;running=play;
 angle=.38;tilt=.44;zoom=1;
 const [title,kind,story,legend]=tours[tour-1][j];
 const optical=title==='액정층'||title==='앞 편광판';
 $('#legend').classList.toggle('pixel',optical);
 $('#paths').hidden=!optical&&(tour!==2||title==='보호 유리');
 const pair=tour===2?oledPairs[j]:title==='액정층'?['낮은 전압 · 비틀린 배열','높은 전압 · 수직 배열']:['낮은 전압 · 통과','높은 전압 · 차단'];
 if(pair)[...$('#paths').children].forEach((el,i)=>el.textContent=pair[i]);
 $('#caption').textContent=title;
 $('#story').textContent=story;
 $('#legend').textContent=legend;
 $('#prev').disabled=!j;$('#next').disabled=j===tours[tour-1].length-1;
 $('#play').textContent=running?'일시 정지':'재생';
 [...$('#chapters').children].forEach((b,k)=>b.setAttribute('aria-pressed',k===j));
 plates.forEach(({plate,face,map,shell,chapter,trim},k)=>{
   trim.visible=chapter===j;
   plate.position.x=0;
   plate.position.y=(k-(plates.length-1)/2)*.75;
   shell.forEach((material,i)=>plate.children[i].material=chapter===j?material:shadowFrame);
   face.material.map=chapter===j?map:mutedMap(map);
   face.material.color.setScalar(chapter===j?1.65:1);
   if(chapter===j){
     trim.position.copy(plate.position);trim.position.y+=face.position.y;
   }
 });
 effects.traverse(m=>{m.material?.dispose();if(m.isInstancedMesh)m.dispose()});
 effects.clear();animated.length=0;
 const previous=focus.children[0];
 if(previous)previous.traverse(o=>{if(o.isMesh)o.material.dispose()});
 focus.clear();
 const selected=plates.filter(item=>item.chapter===j);
 const big=selected[Math.floor(selected.length/2)].plate.clone();
 big.position.set(0,0,0);
 focus.add(big,effects);
 const surface=big.children.at(-1);
 surface.material=surface.material.clone();surface.material.color.setScalar(1);
 surface.material.transparent=true;
 surface.material.depthWrite=false;
 if(title==='색 필터'){tilt=.23;angle=.22;surface.visible=false;}
 if(title==='백라이트')surface.material.map=maps.white;
 if(title==='백라이트')surface.material.color.set(0x282933);
 surface.material.opacity=kind==='sky'?1:kind==='circuit'?.88:.45;
 big.children.slice(0,-1).forEach(m=>{
   m.material=m.material.clone();m.material.transparent=true;m.material.opacity=.28;m.material.depthWrite=false;
 });
 makeMotion(title,surface);
}
function makeMotion(title,surface){
 if(tour===2&&title!=='보호 유리')return oledMotion(surface);
 const at=(o,x,y,z)=>o.position.set(x,y,z);
 if(title==='백라이트')arrayModel('Diode',6,4,.77,.68,.155);
 if(title==='박막 트랜지스터')arrayModel('Switch',10,6,.47,.46,.16);
 const cycle=t=>t-Math.floor(t);

 if(title==='보호 유리'){
   effect(block,0xaadfff,o=>{
     o.scale.set(5,.07,3);at(o,0,.74,0);
   },.17);
   return;
 }
 if(title==='박막 트랜지스터'){
   effect(block,0xffcf53,(o,t)=>{
     o.scale.set(4.85,.025,.42);at(o,0,.24,(Math.floor(t*2)%6-2.5)*.46);
   },.55);
   for(let r=0;r<6;r++)for(let k=0;k<10;k++){
     effect(block,0xffc453,(o,t)=>{
       o.scale.set(.18,.01,.21);at(o,(k-4.5)*.47,.25,(r-2.5)*.46);
       const writtenFrame=Math.floor((t*2-r)/6);
       o.material.opacity=.1+.86*(.5+.5*Math.sin(k*3+r+writtenFrame*2));
     });
   }
   return;
 }
 if(title==='앞 편광판'){
   // 세로선은 필름의 통과축을 나타낸다.
   angle=.52;tilt=.74;
   surface.material.map=maps.white;surface.material.color.set(0x7495aa);
   surface.material.opacity=.33;
   for(let k=-19;k<=19;k++)effect(block,0xb0d6e4,o=>{
     at(o,k*.125,.052,0);o.scale.set(.009,.012,2.83);
   },.56);
   for(const x of [-1.25,1.25]){
     const pass=x<0,stop=pass?2.16:.06;
     const start=-2.16;
     effect(block,0xffedb8,o=>{
       at(o,x,(stop+start)/2,0);o.scale.set(.016,stop-start,.016);
     },.65);
     // 진동의 크기와 방향을 진행축에 수직인 선분으로 표시한다.
     const count=pass?112:56;
     for(let k=0;k<count;k++){
       const y=start+(stop-start)*k/count;
       effect(block,0xffd275,(o,t)=>{
         const v=.5*Math.sin((y-.06)*5.4-t*4);
         at(o,x+(pass?0:v/2),y,pass?v/2:0);
         o.scale.set(pass?.028:Math.abs(v),.026,pass?Math.abs(v):.028);
       },.9);
     }
     for(let i=0;i<4;i++)effect(ball,0xffedbd,(o,t)=>{
       const y=start+4.32*cycle(t*.17+i/4);
       o.visible=y<stop;at(o,x,y,0);
     });
     for(const z of [-1,1])effect(block,0xdff6ff,o=>{
       at(o,x,.079,z*.94);o.scale.set(.042,.012,.61);
     });
   }
   return;
 }
 if(title==='액정층'){
   // 표면 부근의 배향 효과를 생략하고 액정 내부의 두 배열만 비교한다.
   angle=.26;tilt=.36;
   surface.parent.visible=false;
   for(const y of [0,3.4]){
     effect(block,0x92c8db,o=>{at(o,0,y,0);o.scale.set(5.5,.055,2.88)},.16);
     for(const sign of [-1,1]){
       effect(block,0xc8e8f1,o=>{at(o,0,y,sign*1.44);o.scale.set(5.5,.026,.025)},.72);
       effect(block,0xc8e8f1,o=>{at(o,sign*2.75,y,0);o.scale.set(.025,.026,2.88)},.72);
     }
   }
   const identity=new T.Quaternion();
   const axis=new T.Vector3(0,1,0);
   for(const side of [-1,1]){
     const x=side*1.48;
     effect(block,0xffdc85,o=>{at(o,x,1.7,.38);o.scale.set(.018,5.2,.018)},.75);
     for(let i=0;i<8;i++){
       const bar=effect(block,0xffce58,()=>{});
       const tips=[-1,1].map(()=>effect(ball,0xffeba3,()=>{}));
       animated.push(t=>{
         const y=5.2*cycle(t*.18+i/8)-.9;
         const a=side<0?Math.PI/2*T.MathUtils.clamp(y/3.4,0,1):0;
         at(bar,x,y,.38);bar.scale.set(1.12,.045,.045);bar.rotation.y=-a;
         tips.forEach((tip,n)=>{
           const d=n?.56:-.56;
           at(tip,x+d*Math.cos(a),y,.38+d*Math.sin(a));tip.scale.setScalar(.8);
         });
       });
     }
     for(let k=0;k<5;k++){
       const a=k*Math.PI/8;
       const direction=new T.Vector3(Math.cos(a),0,Math.sin(a));
       const initial=new T.Quaternion().setFromUnitVectors(axis,direction);
       for(const dx of [-.92,.92])for(const z of [-.84,0,.84]){
         effect(rod,0x95d9d7,(o,t)=>{
           at(o,side*1.48+dx,.35+k*.68,z);
           o.scale.set(1.35,1.26,1.35);
           o.quaternion.copy(initial);
           if(side>0)o.quaternion.slerp(identity,T.MathUtils.smoothstep(t,0,1.1));
         });
       }
     }
   }
   return;
 }
 for(let i=0;i<24;i++){
   const x=(i%6-2.5)*.77,z=(Math.floor(i/6)-1.5)*.68,c=colors[i%3];
   const phase=t=>cycle(t*.55+(i%6)*.12+Math.floor(i/6)*.08);
   if(title==='백라이트'){
     const chip=effect(block,0xfff7dc,(o,t)=>{
       at(o,x,.245,z);o.scale.set(.18,.01,.17);
       o.material.opacity=.6+.4*Math.sin(t*4+i);
     });
     halo(chip,5);
     effect(ball,0xfff6d9,(o,t)=>{
       const u=phase(t);at(o,x+.26*u*Math.cos(i),.21+u*1.5,z+.26*u*Math.sin(i));
       o.scale.setScalar(.55+u*.64);o.material.opacity=1-u;
     });
     if(!i)effect(block,0xfff5db,o=>{at(o,0,1.65,0);o.scale.set(5,.05,3)},.38);
   }else if(title==='뒤 편광판'){
     if(i<18)effect(block,0xc6d4d9,o=>{
       o.scale.set(4.78,.016,.018);
       at(o,0,.065,(i-8.5)*.16);
     },.48);
     effect(rod,0xfff1bc,(o,t)=>{
       const y=(phase(t)-.5)*3.05;
       at(o,x,y,z);
       o.rotation.z=Math.PI/2;o.rotation.y=y<0?i*1.72:0;
       o.scale.y=y>=0?Math.abs(Math.cos(i*1.72)):1;
     });
   }else if(title==='색 필터'){
     if(i>=6)continue;
     effect(block,c,o=>{at(o,x,.1,0);o.scale.set(.74,.06,2.86)},.82);
     colors.forEach((color,channel)=>{
       const dx=x+(channel-1)*.19,pass=color===c;
       const top=pass?1.55:.1;
       effect(block,color,o=>{
         at(o,dx,(top-1.45)/2,0);o.scale.set(.018,top+1.45,.018);
       },.65);
       for(let n=0;n<2;n++)effect(ball,color,(o,t)=>{
         const y=cycle(t*.38+n*.5)*3-1.45;
         at(o,dx,y,0);o.scale.setScalar(.8);
         o.visible=y<.1||pass;
       });
     });

   }
 }
}
// 모든 장면에 같은 설명 공간을 확보해 선택 시 모형이 움직이지 않게 한다.
let reservedTextHeight=0;
function measureTextSpace(){
 const probe=$('#sceneText').cloneNode(true);
 probe.hidden=false;
 probe.style.visibility='hidden';
 probe.removeAttribute('id');
 probe.className='sceneText';
 const heading=probe.querySelector('h2'),body=probe.querySelector('div');
 heading.removeAttribute('id');body.removeAttribute('id');
 body.removeAttribute('aria-live');
 stage.append(probe);
 reservedTextHeight=0;
 for(const [title,,story] of tours.flat()){
   heading.textContent=title;body.textContent=story;
   reservedTextHeight=Math.max(reservedTextHeight,probe.offsetHeight);
 }
 probe.remove();
}
new ResizeObserver(measureTextSpace).observe(stage);
document.fonts.ready.then(measureTextSpace);
function drawTour(t){
 if(running&&lastTime)elapsed+=Math.min(500,t-lastTime);
 lastTime=t;
 const a=stage.clientWidth/stage.clientHeight;
 const w=Math.max(11.2,6.6*a);
 camera.left=-w/2;camera.right=w/2;camera.top=w/2/a;camera.bottom=-camera.top;
 camera.updateProjectionMatrix();
 stack.rotation.set(.33,.4,0);const height=w/a;
 const storyBottom=$('#sceneText').offsetTop+reservedTextHeight;
 const free=Math.max(.26,1-storyBottom/stage.clientHeight-.06);
 stack.scale.setScalar(Math.min(w*.051,free*height/5.8));
 stack.position.set(-w*.325,height*(free/2-.46),0);
 const title=tours[tour-1][step][0];
 const lift=tour===2?step!==1:['액정층','백라이트','보호 유리'].includes(title);
 const extent=tour===2?(lift?4.45:4.8):title==='액정층'?6.15:title==='앞 편광판'?4.95:lift?4.05:4.4;
 const scale=Math.min(height*.87/extent,w*.103)*zoom;
 const offset=tour===2?-scale*(lift?.94:.4):lift?-scale*(title==='액정층'?1.66:.79):-.04;
 focus.position.set(w*.15,offset,4);
 focus.scale.setScalar(scale);
 focus.rotation.set(tilt,angle,0);
 const seconds=elapsed/1000;
 animated.forEach(fn=>fn(seconds));

 renderer.render(scene,camera);
 pointTo(title,seconds);
}
const haloMap=(()=>{
 const c=document.createElement('canvas');c.width=c.height=128;
 const ctx=c.getContext('2d'),g=ctx.createRadialGradient(64,64,0,64,64,64);
 for(const [p,a] of [[0,1],[.14,.7],[.4,.19],[1,0]])g.addColorStop(p,'rgba(255,255,255,'+a+')');
 ctx.fillStyle=g;ctx.fillRect(0,0,128,128);return new T.CanvasTexture(c);
})();
function halo(target,size){
 const s=new T.Sprite(new T.SpriteMaterial({map:haloMap,transparent:true,blending:T.AdditiveBlending,depthWrite:false}));
 s.scale.setScalar(size);target.add(s);
 animated.push(()=>{s.material.color.copy(target.material.color);s.material.opacity=target.material.opacity});
}
function arrayModel(name,cols,rows,dx,dz,y){
 const unit=source.getObjectByName(name);
 unit.updateMatrixWorld(true);
 unit.traverse(mesh=>{
   if(!mesh.isMesh)return;
   const batch=new T.InstancedMesh(mesh.geometry,mesh.material.clone(),cols*rows);
   const part=new T.Matrix4().copy(unit.matrixWorld).invert().multiply(mesh.matrixWorld);
   for(let j=0;j<rows;j++)for(let i=0;i<cols;i++){
     const m=new T.Matrix4().makeTranslation((i-(cols-1)/2)*dx,y,(j-(rows-1)/2)*dz);
     batch.setMatrixAt(j*cols+i,m.multiply(part));
   }
   effects.add(batch);
 });
}
function pointTo(title,time){
 const row=(Math.floor(time*2)%6-2.5)*.46;
 const points={
 '백라이트':[1,1.65,0],'앞 편광판':[1.25,.07,-.94],'액정층':[1.48,1.71,.38],'색 필터':[.195,.73,0],
 '구동 기판':[1.175,.2,row],'박막 트랜지스터':[1.175,.2,row],
 '보호 유리':[1,.74,0],
 '유기 발광층':[1.155,0,-.34],'뒤 편광판':[1.155,.8,-.34]
 };
 const oledTargets=[[1.25,.65,0],[-1.25,0,0],[1,.74,0]];
 const point=focus.localToWorld(new T.Vector3(...(tour===2?oledTargets[step]:points[title]))).project(camera);
 if(tour===2||title==='액정층'||title==='앞 편광판'){
   [...$('#paths').children].forEach((el,i)=>{
     const v=focus.localToWorld(new T.Vector3((i?1:-1)*(title==='액정층'?1.48:1.25),tour===2&&step===1?-1.1:title==='앞 편광판'?-1.55:title==='액정층'?-.66:0,title==='앞 편광판'?.77:1.65)).project(camera);
     el.style.left=(1+v.x)*50+'%';el.style.top=(1-v.y)*50+3+'%';
   });
 }
 const label=$('#legend'),x=(1+point.x)*stage.clientWidth/2,y=(1-point.y)*stage.clientHeight/2;
 const endX=label.offsetLeft+label.offsetWidth*.5,endY=label.offsetTop+label.offsetHeight+6;
 $('#leader path').setAttribute('d','M'+x+' '+y+' L'+endX+' '+endY+' h'+label.offsetWidth*.5);
 $('#leader circle').setAttribute('cx',x);$('#leader circle').setAttribute('cy',y);
}
const oledPairs=[
 ['작은 전류 · 어두움','큰 전류 · 밝음'],
 ['전류가 흐름','전류가 끊김'],
];
function oledMotion(surface){
 const driver=step===0;
 angle=.24;tilt=driver?.5:.32;
 const gold=0xffbd49,blue=0x62d7ff;
 function plate(x,y,z,w,h,d,color,alpha=1){
   return effect(block,color,o=>{
     o.position.set(x,y,z);o.scale.set(w,h,d);
   },alpha);
 }
 function film(x,y,color,opacity){
   plate(x,y,0,2.32,.038,2.76,color,opacity);
   for(const z of [-1.38,1.38])plate(x,y,z,2.32,.022,.022,color,.85);
   for(const dx of [-1.16,1.16])plate(x+dx,y,0,.022,.022,2.76,color,.85);
 }
 if(driver)arrayModel('Switch',10,6,.47,.46,.16);
 if(step===1)surface.parent.visible=false;
 for(const sign of [-1,1]){
   const x=sign*1.25,active=sign<0;
   if(driver){
     // 같은 색의 두 화소에 공급하는 전류와 발광량을 비교한다.
     const power=active?.22:1;
     film(x,1.14,0x86a5b0,.15);
     for(let k=0;k<3;k++){
       const px=x+(k-1)*.65;
       plate(px,.65,0,.016,.85,.016,gold,.55);
       for(let n=0;n<(active?1:4);n++)effect(ball,gold,(o,t)=>{
         o.position.set(px,.24+.9*((t*.7+n/4)%1),0);o.scale.setScalar(.68);
       });
       plate(px,1.19,0,.52,.05,1.94,0x43ee9e,power);
       for(let j=-1;j<=1;j++)effect(ball,0x68ffab,(o,t)=>{
         const u=(t*.8+k*.2+j*.3+1)%1;
         o.position.set(px,1.25+u*.74,j*.64);o.scale.setScalar(.85);
         o.material.opacity=power*(1-u);
       });
     }
   }else{
     const on=active;
     film(x,-1.1,gold,.28);
     film(x,1.1,blue,.22);
     film(x,0,0x968c81,.16);
     for(let k=0;k<3;k++){
       const px=x+(k-1)*.68,c=colors[k];
       for(let j=-2;j<=2;j++)plate(px,0,j*.46,.53,.045,.38,c,on?.38:.055);
       for(let j=-1;j<=1;j++){
         const u=t=>(t*.36+k*.13+(j+1)*.27)%1;
         for(const charge of [-1,1]){
           if(!on)continue;
           effect(charge<0?ring:ball,charge<0?gold:blue,(o,t)=>{
             const f=u(t);o.visible=f<.53;
             o.position.set(px,charge*1.08*(1-f/.53),j*.71);
             o.rotation.y=-angle;
           });
         }
         if(on)effect(ball,c,(o,t)=>{
           const f=(u(t)-.53)/.47;
           o.visible=f>=0;o.position.set(px,Math.max(0,f)*2.05,j*.71);
           o.scale.setScalar(.9+1.9*Math.exp(-Math.max(0,f)*12));
         });
       }
     }
   }
 }
}
