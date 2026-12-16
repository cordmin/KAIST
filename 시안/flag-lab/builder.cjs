const fs=require('fs'),dir='시안/flag-lab/';
const read=f=>fs.readFileSync(f,'utf8').replace(/^\uFEFF/,'').replaceAll('\r','');
const src=f=>read(dir+f);
const b64=f=>fs.readFileSync(f).toString('base64');
const png=n=>'data:image/png;base64,'+b64(dir+n+'.png');
let doc=read('quantum/flag-computer.html');
function cut(a,b,v){
 const start=doc.indexOf(a),end=doc.indexOf(b,start+1);if(start<0||end<0)throw Error(a+' / '+b);
 doc=doc.slice(0,start)+v+doc.slice(end)
}
const code=require('esbuild').buildSync({stdin:{contents:src('pupils.js').split("    grad('cloth'")[0]+'\n'+src('hardware.js'),resolveDir:process.cwd(),loader:'js',sourcefile:'hardware.js'},nodePaths:[__dirname+'/node_modules'],bundle:true,format:'esm',minify:true,write:false}).outputFiles[0].text;
let hw=src('hardware.tpl').replace('<body>','<body data-entry="0">');
for(const [id,file] of Object.entries({data:'시안/desk-calculator/calculator',nmos:dir+'mosN',pmos:dir+'mosP',die:dir+'die'}))
 hw+='<script type="application/octet-stream" id="'+id+'">'+b64(file+'.glb')+'</script>';
hw+='<script type="module">'+code+'</script></body></html>';
cut('    /* 사람 계산기 시동','    /* ?edit',src('surface.css'));
cut('    .lcd strong:has(i) {','    /* 게이트에','');
doc=doc.replace(/    \.calc \.limit \{.*\n/,'');
cut('    const ARM =','    function person',src('pupils.js'));
cut('      for (const fx of','      const dg = digit',`      const arm=el('g',{},g);
      g.insertBefore(arm,body);
      const pose=pupil(body,arm,shirt,people.length%4);
      pose(ARM.down);
`);
doc=doc.replace(/    \.person\.click:hover \.body, .*\n/,'')
 .replace("cx: 0, cy: 3, rx: 38, ry: 7","class: 'footlight', cx: 0, cy: 0, rx: 33, ry: 4.8")
 .replace("const p = { g, arm, dg,", "const p = { g, pose, dg,")
 .replace(/p\.arm\.setAttribute\('transform'.*;/,"p.pose(p.a);").replace('text(g, 0, -192','text(g, 0, -181')
 .replace("go1.innerHTML = '<span><b>시작</b><small>START</small></span>';","go1.title='계산 시작';")
 .replace("audio(); ask(); if (await run()) sfx.click();","audio(); ask(); go1.classList.add('running'); if (await run()) {go1.classList.remove('running');sfx.click()}")
 .replace('function ask() {\n        runId++;',"function ask() {\n        go1.classList.remove('running'); runId++;")
 .replace('await wait(fast ? 100 : 250);','await wait(fast ? 100 : 250); if (my !== token || id !== runId) return false;');
cut('      function padlock','      L.lock =',src('lock.js'));
cut("    function sceneTransistor","    // ---------- 7.",src('scene5.js'));
doc=doc.replace("import { audio, setLevels, sfx, soundButton } from '../oled/lab-sound.js';",()=>"const { audio, setLevels, sfx, soundButton } = (()=>{"+read('oled/lab-sound.js').replaceAll('export ','')+"\nreturn { audio, setLevels, sfx, soundButton }})();");
doc=doc.replace("      // 계산기를 그림 오른쪽",()=>src('lcd.js')+"      // 계산기를 그림 오른쪽");
const assets='const lockFrames='+JSON.stringify(Array.from({length:9},(_,i)=>png('lock'+i)))+';\nconst hardwarePage='+JSON.stringify(hw).replaceAll('</','<\\/')+';\n';
doc=doc.replace('    const $ = id',()=>assets+'    const $ = id').replace('</style>',()=>':root{--machine:url('+png('shell')+');--ignition:url('+png('start')+')}</style>');
doc=doc.replace('    go(0);\n  </script>',"    go(Math.min(6,Math.max(0,(parseInt(location.hash.slice(1))||1)-1)));\n  </script>");
fs.writeFileSync(dir+'index.html',doc);
console.log('bytes',doc.length)
