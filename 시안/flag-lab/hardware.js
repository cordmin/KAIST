import * as T from 'three';
import {OrbitControls} from 'three/addons/controls/OrbitControls.js';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js';
const scene=new T.Scene(), camera=new T.PerspectiveCamera(25,1,.56,110), r=new T.WebGLRenderer({antialias:true,alpha:true});
r.setPixelRatio(Math.min(2,Math.max(1.45,devicePixelRatio)));r.toneMapping=T.ACESFilmicToneMapping;r.toneMappingExposure=.97;
r.shadowMap.enabled=true;r.shadowMap.type=T.PCFSoftShadowMap;
r.setClearColor(0,0);
scene.environment=new T.PMREMGenerator(r).fromScene(new RoomEnvironment(),.04).texture;
document.querySelector('main').prepend(r.domElement);
const orbit=new OrbitControls(camera,r.domElement);orbit.target.set(.42,1.57,0);orbit.enablePan=false;orbit.minDistance=5.4;orbit.maxDistance=94;orbit.maxPolarAngle=1.54;

const $=s=>document.querySelector(s);

let extra=false,view=0,gate=0,transition=0,channelLevel=0,changeTime=0;
let bare=false,mos=false,on=false,open=false,amount=0,frame,travel=null;
const V=(x,y,z)=>new T.Vector3(x,y,z);
const stage=$('main');
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
const clamp=t=>Math.min(1,Math.max(0,t));
const ease=t=>{t=clamp(t);return t*t*(3-2*t)};
function resize(){
 if(extra)return;
 camera.aspect=stage.clientWidth/stage.clientHeight;
 camera.updateProjectionMatrix();r.setSize(stage.clientWidth,stage.clientHeight);
}
function framing(i){
 const [target,offset]=[
  [V(0,.52,.21),V(5.9,15.8,11.75)],
  [V(0,3.08,0),V(19,9.6,14.6)],
  [V(0,.32,0),V(1.55,18,6.8)],
  [V(0,.4,.23),V(3.65,15.45,9.7)],
  [V(0,1.25,0),V(0,3.92,11.04)]
 ][Math.min(i,4)];
 const k=Math.max(i>=4?.86:i===3?1.015:.948,(i>=4?2.32:i===3?1.22:i===2?1.56:1.07)/camera.aspect);
 return {target,eye:target.clone().addScaledVector(offset,k)};
}
function aim(eye,target){
 camera.position.copy(eye);orbit.target.copy(target);camera.lookAt(target)
}
function home(){
 travel=null;const end=framing(view);aim(end.eye,end.target);orbit.update();
}
resize();

function light(x,y,z,c,p){const l=new T.DirectionalLight(c,p);l.position.set(x,y,z);scene.add(l);return l}
const key=light(-4,9,3,0xfff8ed,1.82);key.castShadow=true;key.shadow.mapSize.set(2048,2048);
key.shadow.normalBias=.006;key.shadow.bias=-.0001;key.shadow.radius=3;
Object.assign(key.shadow.camera,{left:-6,right:7,top:9,bottom:-6,far:24});key.shadow.camera.updateProjectionMatrix();
light(3,5,-5,0xf4f9ff,1.27);light(3,2,4,0xfffaff,.33);


async function load(id){
 const data=Uint8Array.from(atob($(id).textContent),c=>c.charCodeAt(0));
 const model=(await new GLTFLoader().parseAsync(data.buffer,'')).scene;scene.add(model);
 model.traverse(o=>{if(o.isMesh)o.castShadow=o.receiveShadow=true});return model
}
const [calc,nmos,pmos,die]=await Promise.all(['#data','#nmos','#pmos','#die'].map(load));
const chip=new T.Group();scene.add(chip);chip.add(nmos,pmos);
const board=calc.getObjectByName('Board'),lid=calc.getObjectByName('Face'),keys=calc.getObjectByName('Keys');
// TT08 제조 자료의 969번 계산기 영역만 집계. 인접한 134개 설계는 제외.
// https://github.com/TinyTapeout/tinytapeout-08/tree/b4342ed12fe5759cf989cc621f22d3e4d539341d/projects/tt_um_shuangyu_top
// SKY130 배치도의 확산층과 폴리실리콘 교차 부위를 표준 셀 회로와 대조했다.
// 각 극성별 논리 회로 6,629개 + 전원 안정화용 MOS 484개. 게이트 수와는 다르다.
const calcRegion={n:6629+484,p:6629+484,x:12,y:0};
const mosCount=calcRegion.n+calcRegion.p;
const ko=n=>n.toLocaleString('ko-KR');
const dieSize=2.9;
const calcSpot=V(dieSize*((calcRegion.x+.5)/16-.5),.7,dieSize*(.5-(calcRegion.y+.5)/32));
// TT08 shuttle_index.json의 구획을 기존 교육용 칩 모형에 표시. 배선은 단순화했다.
function markCalculator(){
 const map=document.createElement('canvas');
 map.width=1024;map.height=1280;
 const c=map.getContext('2d');
 c.fillStyle='#1b2b35';c.fillRect(0,0,map.width,map.height);
 for(let y=0;y<1280;y+=5){
  c.fillStyle=y%40?'#36444b':'#a38659';c.fillRect(0,y,1024,1.6)
 }
 const sections=[[0,0,1,1],[1,0,1,1],[2,0,1,1],[3,0,1,1],[4,0,1,1],[5,0,1,1],[6,0,1,1],[7,0,1,1],[8,0,1,1],[9,0,1,1],[10,0,1,1],[11,0,1,1],[13,0,1,1],[14,0,1,1],[15,0,1,1],[0,1,8,2],[8,1,4,2],[12,1,2,2],[14,1,2,2],[0,3,2,2],[2,3,1,2],[3,3,1,2],[4,3,1,2],[5,3,1,2],[6,3,1,2],[7,3,1,2],[8,3,1,2],[9,3,1,2],[10,3,1,2],[11,3,1,2],[12,3,1,2],[13,3,1,2],[14,3,1,2],[15,3,1,2],[0,5,1,2],[1,5,1,2],[2,5,1,2],[3,5,1,2],[4,5,1,2],[5,5,1,2],[6,5,1,2],[7,5,1,2],[8,5,1,2],[9,5,1,2],[10,5,1,2],[11,5,1,2],[12,5,1,1],[13,5,1,1],[14,5,1,1],[15,5,1,1],[12,6,1,1],[13,6,1,1],[14,6,1,1],[15,6,1,1],[0,7,1,2],[1,7,1,2],[2,7,1,2],[3,7,1,2],[4,7,4,2],[8,7,1,1],[9,7,1,1],[10,7,1,1],[11,7,1,1],[12,7,1,1],[13,7,1,1],[14,7,1,1],[15,7,1,1],[8,8,1,1],[9,8,1,1],[10,8,1,1],[11,8,1,1],[12,8,1,1],[13,8,1,1],[14,8,1,1],[15,8,1,1],[0,9,1,2],[1,9,1,2],[2,9,1,2],[3,9,1,2],[4,9,1,2],[5,9,2,2],[7,9,1,2],[8,9,1,1],[9,9,1,1],[10,9,1,1],[11,9,1,1],[12,9,1,1],[13,9,1,1],[14,9,1,1],[15,9,1,1],[8,10,1,1],[9,10,1,1],[10,10,1,1],[11,10,1,1],[12,10,1,1],[13,10,1,1],[14,10,1,1],[15,10,1,1],[0,11,1,1],[1,11,1,1],[2,11,1,1],[3,11,1,1],[4,11,1,1],[5,11,1,1],[6,11,1,1],[7,11,1,1],[8,11,1,1],[9,11,1,1],[10,11,1,1],[11,11,1,1],[12,11,1,1],[13,11,1,1],[14,11,1,1],[15,11,1,1],[0,12,1,1],[1,12,1,1],[2,12,1,1],[3,12,1,1],[4,12,1,1],[7,14,1,1],[7,15,1,1],[8,19,2,2],[10,19,1,2],[11,19,1,2],[12,19,2,2],[14,19,1,2],[15,19,1,2],[8,21,2,2],[10,21,1,2],[11,21,1,2],[12,21,1,2],[13,21,1,2],[14,21,1,2],[15,21,1,2]];
 const plate=['#7d7766','#606d73','#866845','#546d69','#5e5764'];
 for(const [col,row,w,h] of sections){
  const x=64*col+3,y=40*(32-row-h)+3,width=w*64-6,height=h*40-6;
  c.fillStyle=plate[(row+col*3+w)%plate.length];c.fillRect(x,y,width,height);
  c.fillStyle='#131b29';
  for(let i=3;i<height-3;i+=9)c.fillRect(x+3,y+i,width-6,4);
  c.fillStyle='#c7ba915e';
  for(let i=7;i<width;i+=16)c.fillRect(x+i,y+2,2,height-4)
 }
 c.fillStyle='#cbac68';c.fillRect(510,0,4,1280);
 const x=calcRegion.x*64,y=(31-calcRegion.y)*40;
 c.fillStyle='#ffe096';c.fillRect(x,y,64,40);
 c.fillStyle='#bd651d';c.fillRect(x+5,y+5,54,30);
 const texture=new T.CanvasTexture(map);
 texture.colorSpace=T.SRGBColorSpace;texture.anisotropy=Math.min(8,r.capabilities.getMaxAnisotropy());
 const layout=new T.Mesh(new T.PlaneGeometry(dieSize,dieSize),new T.MeshStandardMaterial({map:texture,roughness:.47,metalness:.42}));
 layout.rotation.x=-Math.PI/2;layout.position.y=.693;die.add(layout)
}
markCalculator();
const base=calc.getObjectByName('Base'),pad=calc.getObjectByName('Pad');
const metal=new Set(['e2ded1','c5c3b9','faf8ec','282c2e','de491f','5d6468','a9aca6']);
const mats={};calc.traverse(o=>{if(!o.isMesh)return;
 for(const m of [].concat(o.material)){
 if(mats[m.name])continue;mats[m.name]=m;
 m.envMapIntensity=.55;
 if(metal.has(m.name))m.onBeforeCompile=shader=>{
 shader.fragmentShader=shader.fragmentShader.replace('#include <dithering_fragment>','#include <dithering_fragment>\n gl_FragColor.rgb+=(fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.005838))))-.5)*.021;')
 }
 }});
function getSegment(id){return calc.getObjectByName(id).material}
const dark=getSegment('Seg110'),pale=getSegment('Seg000');
pale.color.copy(mats.a3ac93.color).multiplyScalar(.93);
const get=n=>calc.getObjectByName(n);
const names=['MC','MR','M−','M+','√','±','%','π','x²','÷','←','7','8','9','×','C','4','5','6','−','AC','1','2','3','+','0','00','.','='];
const two=i=>String(i).padStart(2,'0');
const buttons=names.map((_,i)=>get('Key'+two(i)));
const operators=['+','−','×','÷'];
const bits=['012345','12','01643','01623','5612','05623','056432','012','0123456','012356'];
let value='0',memory=0,first=null,op='',fresh=true,error=false;
function show(){
 const digits=value.replace('.','').padStart(12,' ');
 const dot=value.includes('.')?11-(value.length-value.indexOf('.')-1):-1;
 for(let i=0;i<12;i++){
  let seg=digits[i]==='-'?'6':digits[i]==='E'?'04563':bits[digits[i]]||'';
  for(let j=0;j<7;j++)get('Seg'+two(i)+j).material=seg.includes(j)?dark:pale;
  get('Point'+two(i)).material=i===dot?dark:pale;
 }
 get('Memory').material=memory?dark:pale;
 operators.forEach((o,i)=>get('Op'+i).material=o===op?dark:pale);
 $('output').textContent=value;
}
function answer(n){
 fresh=true;
 if(Number.isFinite(n)&&Math.abs(n)<1e12){
  const decimals=Math.max(0,12-String(Math.trunc(n)).length-(n<0&&n>-1?1:0));
  const num=Number(n.toFixed(decimals));
  if(String(num).replace('.','').length<=12 && !String(num).includes('e') && (n===0 || num!==0)){value=String(num);return}
 }
 value='E';op='';first=null;error=true
}
function solve(){
 let n=Number(value);
 if(op)answer(op==='+'?first+n:op==='−'?first-n:op==='×'?first*n:first/n);
 op='';first=null;
}
function input(s){
 if(s==='AC'){value='0';first=null;op='';fresh=true;error=false;memory=0}
 else if(s==='C'){value='0';fresh=false;error=false}
 else if(error)return;
 else if(/^[0-9.]+$/.test(s)){
  let next=fresh?'0':value;
  if(s==='.'&&next.includes('.'))return;
  next=(next+s).replace(/^0+(?=\d)/,'');
  if(next.replace('.','').length<=12){value=next;fresh=false}
 }else if(operators.includes(s)){
  if(op&&!fresh)solve();
  if(!error){first=Number(value);op=s;fresh=true}
 }else if(s==='='){solve();fresh=true}
 else if(s==='←'){value=fresh?'0':value.slice(0,-1);if(!value||value==='-')value='0';fresh=false}
 else if(s==='MC')memory=0;
 else if(s==='MR'){answer(memory);fresh=false}
 else if(s==='M+'||s==='M−'){memory+=(s==='M+'?1:-1)*Number(value);fresh=true}
 else {
  const n=Number(value);
  answer(s==='±'?-n:s==='√'?Math.sqrt(n):s==='x²'?n*n:s==='π'?Math.PI:n*((op==='+'||op==='−')?first:1)/100);
  if(op)fresh=false;
 }
 show()
}
const ray=new T.Raycaster();
function hit(e){
 const rect=r.domElement.getBoundingClientRect();
 ray.setFromCamera(new T.Vector2((e.clientX-rect.left)/rect.width*2-1,1-(e.clientY-rect.top)/rect.height*2),camera);
 let part=ray.intersectObject(calc,true)[0]?.object;
 while(part&&part.parent!==keys)part=part.parent;
 return buttons.indexOf(part)
}
let press=null,origin=null;
function pressKey(i){
 if(extra||travel||i<0||view!==0||mos||bare||open||amount>0)return;
 if(press)press.obj.position.y=0;
 press={obj:buttons[i],time:performance.now()};
 input(names[i]);update()
}
r.domElement.addEventListener('pointerdown',e=>{origin=[e.clientX,e.clientY]});
r.domElement.addEventListener('pointerup',e=>{
 if(document.activeElement.tagName==='BUTTON')document.activeElement.blur();
 if(origin && !travel && (view===2||view===3) && Math.hypot(e.clientX-origin[0],e.clientY-origin[1])<5){
   const pt=$('#target');
   if(Math.hypot(e.clientX-Number(pt.getAttribute('cx')),e.clientY-stage.getBoundingClientRect().top-Number(pt.getAttribute('cy')))<52) display(view+1);
 }
 if(origin&&view===0&&!mos&&!bare&&!open&&Math.hypot(e.clientX-origin[0],e.clientY-origin[1])<5)pressKey(hit(e));origin=null
});
addEventListener('keydown',e=>{
 if(e.ctrlKey||e.altKey||e.metaKey||e.target.tagName==='BUTTON'&&e.key==='Enter')return;
 const code=({'/':'÷','*':'×','-':'−',Backspace:'←',Enter:'=',Escape:'AC'})[e.key]||e.key;
 pressKey(names.indexOf(code))
});
show();

// 0~2단계는 같은 모형의 각 부품을 움직이고, 확대할 때만 다른 배율의 모형으로 넘어간다.
function assemble(level){
 const spread=Math.min(level,1),lift=Math.max(0,level-1);
 board.position.y=1.4*(spread-lift);
 for(const [part,height] of [[base,0],[pad,3],[lid,4.5],[keys,6.08]]){
  const side=part===base?-1:1;
  part.visible=lift<1;
  part.position.set(-side*lift*13,spread*height+side*lift*11,0);
 }
}
function select(i){
 calc.visible=i<3;die.visible=i===3;chip.visible=i>=4;
 nmos.visible=i===4;pmos.visible=i===5;
}
function focus(i){return i===2?V(0,.494,-1.67):i===3?calcSpot.clone():framing(i).target}
// 기판 위 실제 부품의 위치를 화면에 투영한다. 회전하거나 확대해도 끝점은 부품을 따라간다.
const labels=$('#labels'),marker=$('#marker');
const parts=[
 [focus(2),             1,.22,'계산용 칩','CMOS 방식 · 연산과 화면 제어'],
 [V(-1.175,.341,-2.999),-1,.16,'화면 연결 단자','계산 결과를 화면에 전달'],
 [V(1.734,.334,-1.08),   1,.56,'회로 배선','키 신호를 칩으로 전달'],
 [V(-.958,.336,1.485),  -1,.74,'키 접점','누른 키를 감지']
].map(([point,side,row,title,description],i)=>{
 const g=el('g',{},marker),line=el('path',{},g),dot=el('circle',{r:5},g);
 const label=document.createElement(i?'div':'button');
 label.className='part'+(side<0?' left':'');
 if(!i){label.id='call';dot.id='target'}
 const name=document.createElement('b'),detail=document.createElement('span');
 name.textContent=title;detail.textContent=description;
 label.append(name,detail);labels.append(label);
 return {point,side,row,title,description,line,dot,label,name,detail}
});
function placeLabels(opacity){
 const w=stage.clientWidth,h=stage.clientHeight;
 labels.style.opacity=opacity;
 $('#call').style.pointerEvents=travel?'none':'auto';
 camera.updateMatrixWorld();
 for(const item of bare?parts:[parts[0]]){
  const {point,side,row,line,dot,label}=item;
  const anchor=bare?board.localToWorld(point.clone()):focus(3);
  anchor.project(camera);
  const x=(anchor.x+1)*w/2,y=(1-anchor.y)*h/2;
  const offset=Math.min(h*.47,w*(w<610?.23:.305));
  const tx=w/2+side*offset,ty=h*(bare?row:.61);
  const stop=tx-side*10,bend=stop-side*Math.min(48,w*.032);
  line.setAttribute('d','M'+x+' '+y+' L'+bend+' '+ty+' H'+stop);
  dot.setAttribute('cx',x);dot.setAttribute('cy',y);
  label.style.left=tx+'px';label.style.top=ty+'px'
 }
}
function startMove(prior){
 if(reduced.matches||prior===view){home();return}
 const start={eye:camera.position.clone(),target:orbit.target.clone()};
 const compare=prior>=4&&view>=4;
 const end=framing(view);
 const continuous=prior<3&&view<3;
 travel={start,end,prior,initial:amount,time:performance.now(),continuous,compare,ms:compare?460:continuous?1050:1180};
}
// 두 배율을 겹쳐 보여 주는 구간에도 각각의 3D 장면을 그린다.
const buffer=new T.WebGLRenderTarget(1,1,{type:T.HalfFloatType});
const overlay=new T.Scene(),screenCamera=new T.OrthographicCamera(-1,1,1,-1,0,2);
const surface=new T.MeshBasicMaterial({map:buffer.texture,transparent:true,depthTest:false,depthWrite:false});
const quad=new T.Mesh(new T.PlaneGeometry(2,2),surface);quad.position.z=-1;overlay.add(quad);
function renderMove(t){
 const {start,end,prior,compare}=travel;
 const towards=view>prior;
 const mix=compare?ease(t):ease((t-.38)/.26);
 const near=(pose,i,f,forward)=>{
  const pivot=forward?focus(i):pose.target;
  const target=pose.target.clone().lerp(pivot,ease(f*2.45));
  const dist=forward?1-.86*f:1+1.18*f;
  const eye=pose.eye.clone().sub(pose.target).multiplyScalar(dist).add(target);
  aim(eye,target)
 };
 if(mix<1){
  select(prior);if(prior<3)assemble(prior);
  near(start,prior,compare?0:ease(t/.79),towards);
  if(mix>0){
   buffer.setSize(r.domElement.width,r.domElement.height);
   r.setRenderTarget(buffer);r.render(scene,camera);r.setRenderTarget(null)
  }else r.render(scene,camera);
 }
 if(mix>0){
  select(view);if(view<3)assemble(view);
  near(end,view,compare?0:ease((1-t)/.79),!towards);
  r.render(scene,camera);
  if(mix<1){
   surface.opacity=1-mix;
   r.autoClear=false;r.render(overlay,screenCamera);r.autoClear=true
  }
 }
}
function draw(now){
 cancelAnimationFrame(frame);
 const t=travel?clamp((now-travel.time)/travel.ms):1;
 if(travel&&travel.continuous){
  const {start,end,initial}=travel,k=ease(t);
  amount=initial+(view-initial)*k;
  aim(start.eye.clone().lerp(end.eye,k),start.target.clone().lerp(end.target,k))
 }else amount=view<3?view:0;
 if(t===1&&travel){
  const {end}=travel;travel=null;aim(end.eye,end.target);
 }
 select(view);if(view<3)assemble(amount);
 if(press){
  const k=T.MathUtils.clamp((now-press.time)/204,0,1);
  press.obj.position.y=-.046*Math.sin(Math.PI*k);if(k===1)press=null
 }

 if(mos){
  $('#students').style.opacity=travel&&!travel.compare?ease((t-.48)/.45):1;
  carriers.style.visibility=travel?'hidden':'visible'
 }
 if(travel&&!travel.continuous)renderMove(t);else r.render(scene,camera);
 if(bare||view===3)placeLabels(ease((t-.78)/.22));
 if(!travel&&pending!==null){const queued=pending;pending=null;display(queued);return}
 if(travel||press)frame=requestAnimationFrame(draw);
 else if(mos){alignCharges();animateCharges()}
}
function update(){if(!extra)draw(performance.now())}
const stages=['계산기','분해','회로 기판','칩 내부','N형 게이트','P형 게이트','논리 게이트','우리 주변 기기'];

const headings=[
 '12자리 탁상용 계산기 속을 열어 볼까요?',
 '키를 누르면 고무판 아래의 두 접점이 연결돼요.',
 '12자리 계산기 칩 EM34014A는 N형과 P형 트랜지스터를 함께 써요.',
 '교육용 칩 TT08의 3자리 계산기 회로에는 트랜지스터가 <strong>'+ko(mosCount)+'개</strong> 있어요.',
 'N형 게이트는 깃발을 올리면 열려요.',
 'P형 게이트는 깃발을 내리면 열려요.'
];
function el(tag,attrs,parent){
 const node=document.createElementNS('http://www.w3.org/2000/svg',tag);
 for(const [k,v] of Object.entries(attrs))node.setAttribute(k,v);
 parent.append(node);return node
}
function caption(parent,x,y,s,size=23,fill='#f4f1ea',anchor='middle'){
 const node=el('text',{x,y,fill,'font-size':size,'text-anchor':anchor},parent);
 node.textContent=s;return node
}
// 앞 장면과 같은 학생을 쓰고, 도중에 다시 눌러도 그 자세에서 방향을 바꾼다.
function student(node,shirt,variant,speed=290){
 el('ellipse',{class:'foot',cx:0,cy:1,rx:36,ry:5},node);
 const arm=el('g',{},node),body=el('g',{},node),pose=pupil(body,arm,shirt,variant);
 let level=0,frameId;
 return (value,jump=false)=>{
  cancelAnimationFrame(frameId);
  const from=level,start=performance.now(),duration=jump||reduced.matches?0:speed;
  function move(now){
   const t=duration?clamp((now-start)/duration):1;
   level=from+(value-from)*ease(t);pose(level);
   if(t<1)frameId=requestAnimationFrame(move)
  }
  move(start)
 }
}
const inputFlag=student($('#gateInput svg'),'#99c2d7',0,135),resultFlag=student($('#gateResult svg'),'#eee7db',1,105);
let shown;
function showResult(active,jump=false){
 if(shown===active&&!jump)return;
 shown=active;resultFlag(+active,jump);
 $('#gateResult b').textContent=active?'통과':'차단';
 $('#gateResult').dataset.open=String(active)
}
$('#gateInput').onclick=()=>{gate^=1;gatePaint()};

// 고정된 단면의 절연막 아랫면을 y=0으로 삼는다. 전하는 절연막을 통과하지 않는다.
const carriers=el('svg',{id:'carriers',viewBox:'-300 -202 600 284','aria-hidden':'true'},stage);
const palette=[{ink:'#113452',rim:'#4883b4',fill:'#c1e7ff'},{ink:'#702d17',rim:'#b4552b',fill:'#ffd0a3'}];
const layer=()=>el('g',{},carriers);
const voltages=[-1,0,1].map(()=>caption(carriers,0,0,'',15.5));
const fields=layer(),forces=layer(),gateSurface=layer(),bodyParticles=layer(),channelBand=layer();
// 소스와 드레인의 전압 차가 작은 선형 영역을 가정해 반전층 두께를 일정하게 표시한다.
const band=el('rect',{x:-140,y:0,width:280,height:22},channelBand);
const runners=el('g',{id:'carrierFlow'},carriers);
function charge(parent,x,y,positive,gateCharge=false){
 const node=el('g',{transform:'translate('+x+' '+y+')'},parent);
 const c=palette[+positive];
 if(!gateCharge)el('circle',{r:9.3,fill:c.fill,stroke:c.ink,'stroke-width':1.35},node);
 el('path',{d:'M-4.7 0H4.7'+(positive?'M0 -4.7V4.7':''),fill:'none',stroke:gateCharge?c.fill:c.ink,'stroke-width':gateCharge?3.3:2.7,'stroke-linecap':'round'},node);
 return node
}
let bulk,stream,nextEmission;
function configureCharges(p){
 for(const group of [gateSurface,bodyParticles,runners,fields,forces])group.replaceChildren();
 const c=palette[+p];
 band.setAttribute('fill',c.rim);
 for(const x of [-120,-80,-40,0,40,80,120]){
  charge(gateSurface,x,-33,!p,true);
  if(Math.abs(x)>40){
   el('path',{d:'M'+x+' -24v23',stroke:'#35271b','stroke-width':1.25,'stroke-dasharray':'2 2'},fields)
  }
 }
 // 산화막 아래에서 각 전하가 받는 힘의 방향. 전기장 자체의 방향과 구분한다.
 for(const x of [-120,-80,-40,0,40,80,120]){
  const down=(x+120)%80===0;
  el('path',{d:'M0 -7V7 M-4 3L0 7L4 3',transform:'translate('+x+' 33) scale(1 '+(down?1:-1)+')',stroke:palette[+(down?!p:p)].fill,'stroke-width':2.2,fill:'none','stroke-linecap':'round','stroke-linejoin':'round'},forces)
 }
 bulk=Array.from({length:4},(_,i)=>charge(bodyParticles,0,0,!p));
 for(const side of [-1,1]){
  charge(bodyParticles,side*247,15,p);
  charge(bodyParticles,side*161,40,p)
 }
 nextEmission=0;
 stream=Array.from({length:10},()=>({node:charge(runners,-210,11,p),born:null}));
}
function alignCharges(){
 // 단면과 금속 단자의 화면 좌표에 전하와 전압 표시를 맞춘다.
 camera.updateMatrixWorld();
 const w=stage.clientWidth,h=stage.clientHeight;
 const xy=(x,y,z)=>{const pt=V(x,y,z).project(camera);return [(pt.x+1)*w/2,(1-pt.y)*h/2]};
 const [left,top]=xy(-3,1.451,1.19),unit=(w/2-left)/300;
 Object.assign(carriers.style,{left:left+'px',top:top-202*unit+'px',width:600*unit+'px',height:284*unit+'px'});
 const p=view===5;
 voltages.forEach((label,i)=>{
  const [x,y]=xy((i-1)*2.047,i===1?2.735:2.195,0);
  const high=i===1?!!gate:i===0?p:!p;
  label.setAttribute('x',(x-w/2)/unit);label.setAttribute('y',(y-top)/unit+5);
  if(i===1)label.textContent=high?'높은 전압 (1)':'낮은 전압 (0)';
  else label.textContent=(i===2?'약간 ':'')+(high?'높음':'낮음');
  label.setAttribute('fill',high?'#ffdfac':'#d1edff')
 })
}
// 게이트가 만드는 반전층은 색의 농도로, 소스와 드레인 사이의 전압이 만드는
// 순이동은 입자로 구분한다. N형의 전자와 P형의 정공 모두 이 배치에서는 왼쪽에서 출발한다.
function moveCarriers(now,formed){
 const transit=1850;
 if(!on&&!formed){
  runners.style.opacity=0;
  for(const particle of stream)particle.born=null;
  nextEmission=0;
  return
 }
 runners.style.opacity=on?1:formed;
 if(on&&!reduced.matches&&now>=nextEmission){
  const particle=stream.find(item=>item.born===null);
  if(particle){
   particle.born=now;
   nextEmission=now+transit/(stream.length-1)
  }
 }
 stream.forEach((particle,i)=>{
  const {node,born}=particle;
  const t=reduced.matches?(i+.5)/stream.length:born===null?1:clamp((now-born)/transit);
  if(t>=1){
   particle.born=null;
   node.style.opacity=0;
   return
  }
  const x=-210+420*t;
  node.setAttribute('transform','translate('+x+' 11)');
  node.style.opacity=ease(t/.055)*ease((1-t)/.065)
 })
}
function animateCharges(){
 // 클릭 직후에도 프레임 시작 시각으로 되감기지 않도록 항상 현재 시각을 읽는다.
 const now=performance.now();
 const ms=Math.max(0,now-changeTime);
 const duration=on?680:420;
 const level=reduced.matches?+on:transition+(+on-transition)*ease(ms/duration);
 channelLevel=level;
 const p=view===5,formed=ease((level-.32)/.68);
 gateSurface.style.opacity=on?1:0;
 fields.style.opacity=.86*level;
 forces.style.opacity=on?formed*(reduced.matches?1:.8+.2*Math.cos(ms/230)):0;
 // 기판의 다수 운반자가 먼저 표면에서 밀려나고, 문턱 전압을 넘으면 반전층이 짙어진다.
 bulk.forEach((node,i)=>{
  const x=(i-1.5)*80,drift=i%2?1:-1;
  const y=18+drift*5+ease(level*1.42)*43;
  node.setAttribute('transform','translate('+x+' '+y+')')
 });
 channelBand.style.opacity=.9*formed;
 moveCarriers(now,formed);
 const msg=on?(level<.999?'통로 형성 중':'소스에서 드레인으로 '+(p?'정공(+) 이동':'전자(−) 이동')):(formed?'통로가 닫히는 중':'통로 차단');
 if($('#change').textContent!==msg)$('#change').textContent=msg;
 if(!reduced.matches&&(on||ms<duration))frame=requestAnimationFrame(animateCharges)
}
function gatePaint(initial=false){
 const p=view===5;
 on=p?!gate:!!gate;
 transition=initial?+on:channelLevel;changeTime=performance.now()-(initial||reduced.matches?1100:0);
 if(initial)configureCharges(p);
 inputFlag(gate,initial);
 $('#gateInput').setAttribute('aria-pressed',String(!!gate));
 $('#gateInput b').textContent='입력 '+gate;
 $('#gateInput span').textContent=gate?'깃발 내리기':'깃발 올리기';
 $('#signal').textContent=on?'':(gate?'게이트와 소스 모두 높음':'게이트와 소스 모두 낮음')+'　→';
 if(on){
  for(const [positive,action] of [[!p,'밀어냄'],[p,'끌어당김']]){
   const s=document.createElement('span');s.style.color=palette[+positive].fill;
   s.textContent=(positive?'정공(+) ':'전자(−) ')+action;
   $('#signal').append(s)
  }
 }
 showResult(on,initial);
 if(!initial&&!travel){
  cancelAnimationFrame(frame);alignCharges();animateCharges()
 }
}

// 스위치 모형. 위쪽 P형과 아래쪽 N형 중 출력에 연결되는 경로만 강조한다.
const gold='#f1c66f',blue='#a4c8dd',muted='#756f67';
const diagram=$('#diagram'),inputs=[0,0];
let kind='NOT',paintLogic;
function flagControl(x,y,scale,i){
 const input=i<2,letter=i?'B':'A',color=input?(i?gold:blue):'#f4f1ea';
 const g=el('g',{transform:'translate('+x+' '+y+')',id:input?'input'+letter:'logicResult'},diagram);
 if(input){
  g.setAttribute('class','flag');g.setAttribute('tabindex',0);g.setAttribute('role','button');
  el('rect',{class:'hit',x:-94,y:-210*scale,width:213,height:210*scale+50},g);
  g.onclick=()=>{inputs[i]^=1;paintLogic(false)};
  g.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();if(!e.repeat)g.onclick()}}
 }else g.setAttribute('aria-live','polite');
 const raise=student(el('g',{transform:'scale('+scale+')'},g),color,[0,3,1][i]);
 const label=caption(g,0,37,'',26,color);
 return (value,jump)=>{
  raise(value,jump);
  g.setAttribute('data-bit',value);
  label.textContent=(input?'입력 '+letter:'출력')+'  '+value;
  if(input){g.setAttribute('aria-label','입력 '+letter+' 깃발');g.setAttribute('aria-pressed',String(!!value))}
 }
}
function showLogic(type){
 kind=type;
 const single=type==='NOT',invert=type==='AND'||type==='OR',and=type==='NAND'||type==='AND';
 const X=555,Y=227;
 $('h1').textContent={
  NOT:'NOT 게이트는 입력을 반대로 바꿔요.',
  NAND:'NAND 게이트는 두 입력이 모두 1일 때만 0을 내보내요.',
  AND:'AND 게이트는 두 입력이 모두 1일 때만 1을 내보내요.',
  NOR:'NOR 게이트는 두 입력이 모두 0일 때만 1을 내보내요.',
  OR:'OR 게이트는 입력이 하나라도 1이면 1을 내보내요.'
 }[type];
 for(const b of $('#types').children)b.setAttribute('aria-pressed',String(type===b.textContent));
 diagram.replaceChildren();
 const a=flagControl(single?195:150,single?286:165,single?1.02:.78,0);
 const b=single?null:flagControl(150,383,.78,1);
 const result=flagControl(1024,286,1.02,2);
 function wire(d,color=muted,w=5){
  return el('path',{d,stroke:color,'stroke-width':w,fill:'none'},diagram)
 }
 function dot(x,y,r,fill){return el('circle',{cx:x,cy:y,r,fill},diagram)}
 const at=(x,y)=>'M'+x+' '+y;
 function network(p){
  const color=p?gold:blue,top=p?56:Y,bottom=p?Y:398,mid=(top+bottom)/2;
  const parallel=!single&&(p===and);
  const railY=p?top:bottom;
  caption(diagram,X,p?32:441,p?'높은 전압  1':'낮은 전압  0',24,color);
  wire(at(X-52,railY)+'h104',color,6);
  const links=[];
  if(parallel){
   for(const y of [top,bottom]){
    const edge=y===top?y+19:y-19;
    links.push(wire(at(X,y)+'V'+edge+'m-126 0h252'));
   }
  }
  const switches=(single?[0]:[0,1]).map(i=>{
   const x=parallel?X+(i?126:-126):X;
   const center=single||parallel?mid:mid+(i?41:-41);
   const height=single||parallel?32:21;
   const start=center-height,end=center+height;
   const y1=parallel?top+19:i?mid:top;
   const y2=parallel?bottom-19:single||i?bottom:mid;
   const leads=wire(at(x,y1)+'V'+start+at(x,end)+'V'+y2);
   const pivot=el('g',{transform:'translate('+x+' '+start+')'},diagram);
   const blade=el('line',{class:'blade',x1:0,x2:0,y1:0,y2:height*2,stroke:muted,'stroke-width':6,'stroke-linecap':'round'},pivot);
   const contacts=[start,end].map(y=>{const circle=dot(x,y,6,'#121214');circle.setAttribute('stroke-width',3.6);return circle});
   const inputColor=i?gold:blue;
   const signal=caption(diagram,x-64,center+(single?-10:7),'',22,inputColor,'end');
   caption(diagram,x+70,center+8,p?'P형':'N형',23);
   if(single){
    wire(at(314,Y)+'H396V'+center+'H'+(x-24),inputColor,2.4);
    if(p)dot(396,Y,5,inputColor)
   }else wire(at(x-52,center)+'h24',inputColor,2.4);
   return active=>{
    const closed=inputs[i]===(p?0:1);
    const c=active&&closed?color:closed?'#d1ccc1':muted;
    signal.textContent=(i?'B':'A')+' = '+inputs[i];
    for(const part of [leads,blade,...contacts])part.setAttribute('stroke',c);
    blade.style.transform='rotate('+(closed?0:-42)+'deg)';
    blade.setAttribute('data-closed',String(closed))
   }
  });
  return ()=>{
   const passes=i=>inputs[i]===(p?0:1);
   const active=single?passes(0):parallel?passes(0)||passes(1):passes(0)&&passes(1);
   for(const part of links)part.setAttribute('stroke',active?color:muted);
   for(const paint of switches)paint(active);
   return active
  }
 }
 const upper=network(true),lower=network(false);
 const joint=dot(X,Y,9,gold);
 const path=wire(at(X,Y)+'H'+(invert?778:932));
 const level=caption(diagram,invert?734:834,Y-17,'',26);
 let after,flipped;
 if(invert){
  wire(at(778,Y-34)+'v68l61 -34Z','#f5f1e8',3.4);
  after=wire(at(857,Y)+'H932');
  const ring=dot(848,Y,9,'#101012');ring.setAttribute('stroke','#f5f1e8');ring.setAttribute('stroke-width',3.4);
  caption(diagram,809,Y+62,'NOT',21);
  flipped=caption(diagram,902,Y-17,'',26)
 }
 paintLogic=jump=>{
  const high=upper(),low=lower(),out=+(invert?low:high);
  const c=high?gold:blue;
  joint.setAttribute('fill',c);path.setAttribute('stroke',c);
  level.textContent=+high;level.setAttribute('fill',c);
  if(invert){
   after.setAttribute('stroke',out?gold:blue);
   flipped.textContent=out;flipped.setAttribute('fill',out?gold:blue)
  }
  a(inputs[0],jump);if(b)b(inputs[1],jump);result(out,jump);
 };
 paintLogic(true)
}
for(const name of ['NOT','NAND','AND','NOR','OR']){
 const button=document.createElement('button');
 button.textContent=name;button.onclick=()=>showLogic(name);$('#types').append(button)
}

// CMOS 게이트의 예와 실제 회로의 트랜지스터 수를 같은 눈금으로 비교한다.
function devices(){
 $('h1').textContent='우리 주변 기기에는 트랜지스터가 몇 개쯤 있을까요?';
 const chart=$('#devices svg');chart.replaceChildren();
 const rows=[['NOT 게이트',2],['AND 게이트',6],['TT08 계산기 회로',mosCount],
  ['스마트폰 칩 A15',150e8],['노트북 칩 M3',250e8],['인공지능 칩 블랙웰',2080e8]];
 caption(chart,257,34,'한 칸마다 1,000배',18,'#b9b6af','end');
 const x=n=>330+Math.log10(n)*52;
 ['1개','1천 개','100만 개','10억 개','1조 개'].forEach((s,i)=>{
   const at=x(1000**i);
   el('line',{x1:at,x2:at,y1:53,y2:458,stroke:'#fff3'},chart);
   caption(chart,at,34,s,20,'#b9b6af')
 });
 rows.forEach(([name,n],i)=>{
   const y=84+68*i,c=i===2?'#ffcf66':'#b0cadb';
   const value=n>=1e8?ko(n/1e8)+'억':ko(n);
   caption(chart,306,y+8,name,25,i===2?c:'#f4f1ea','end');
   el('rect',{x:330,y:y-14,width:x(n)-330,height:28,rx:4,fill:c,style:'animation-delay:'+i*65+'ms'},chart);
   caption(chart,x(n)+18,y+8,(i>=3?'약 ':'')+value+'개',25,c,'start')
 })
}

const nav=$('nav');
stages.forEach((s,i)=>{const b=document.createElement('button');b.textContent=s;b.onclick=()=>display(i);nav.append(b)});
let ready=false,pending=null;
function display(i){
 const lesson=i>=6,wasLesson=extra;
 if(travel&&!lesson){pending=i;return}
 extra=lesson;
 const gateView=i===4||i===5;
 document.body.classList.toggle('gate',gateView);
 r.domElement.hidden=lesson;
 $('#logic').hidden=i!==6;$('#devices').hidden=i!==7;
 $('#students').hidden=$('#state').hidden=!gateView;
 orbit.enabled=!gateView&&!lesson;
 labels.hidden=i!==2&&i!==3;
 labels.classList.toggle('inside',i===3);
 const chipLabel=parts[0];
 chipLabel.name.textContent=i===3?'트랜지스터 영역':chipLabel.title;
 chipLabel.detail.textContent=i===3?'N형 '+ko(calcRegion.n)+'개 · P형 '+ko(calcRegion.p)+'개':chipLabel.description;
 [...nav.children].forEach((b,k)=>b.setAttribute('aria-current',String(i===k)));
 if((lesson||wasLesson)&&!reduced.matches){
  stage.animate([{opacity:0,transform:'translateY(6px)'},{opacity:1,transform:'none'}],{duration:350,easing:'ease-out'})
 }
 if(lesson){
  cancelAnimationFrame(frame);travel=null;pending=null;
  if(i===6){
   if(!wasLesson&&mos)inputs[0]=gate;
   showLogic(kind)
  }else devices();
  return
 }
 const prior=view;view=i;mos=gateView;bare=i===2;open=i===1;
 resize();
 $('h1').innerHTML=headings[i];
 if(mos){if(prior<4)gate=0;gatePaint(true)}
 if(!ready||wasLesson){ready=true;home()}else startMove(prior);
 if(travel)$('header').animate([{opacity:.55,transform:'translateY(4px)'},{opacity:1,transform:'translateY(0)'}],{duration:340,easing:'ease-out'});
 update()
}
$('#call').onclick=()=>display(view+1);
orbit.addEventListener('start',()=>{if(travel){pending=null;home();update()}});
orbit.addEventListener('change',update);
window.addEventListener('resize',()=>{if(!extra){pending=null;resize();home();update()}});document.addEventListener('click',()=>parent.postMessage('tapped','*'));display(+document.body.dataset.entry);
