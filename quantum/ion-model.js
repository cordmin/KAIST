import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { EXRLoader } from 'three/addons/loaders/EXRLoader.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

import * as T from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

// Blender의 section 속성으로 전체 장치, 전극 조립체, 네 전극을 나눈다.
// 같은 재질의 고정 부품은 한 번에 그리되 관찰 단계별로 독립적으로 숨길 수 있게 한다.
function assemble(model, positions) {
  const parts = [new T.Group(), new T.Group(), new T.Group()];
  const bins = parts.map(() => new Map());
  model.updateMatrixWorld();
  const centers = Array.from(
    { length: 7 },
    (_, channel) => model.getObjectByName('Channel' + channel + '_광학_단자').matrixWorld.elements[12],
  );
  model.traverse((o) => {
    if (!o.isMesh) return;
    const m = o.material,
      group = /^Channel(\d)/.exec(o.name);
    if (group) {
      // 일곱 개의 광학 단자와 각 배선을 해당 이온의 x 좌표로 옮긴다.
      const channel = Number(group[1]);
      const index = (channel * (positions.length - 1)) / 6;
      if (!Number.isInteger(index)) return;
      o.matrixWorld.elements[12] += positions[index] - centers[channel];
    }
    const s = o.userData.section,
      level = s === 3 && /^(고주파|직류)/.test(o.name) ? 2 : s === 3 || s === 4 ? 1 : 0;
    const bin = bins[level];
    let paint = m;
    if (o.name.startsWith('진공실_내벽')) {
      paint = m.clone();
      paint.name = '내벽';
      paint.color.multiplyScalar(0.58);
      paint.roughness = 0.45;
    }
    if (!bin.has(paint)) bin.set(paint, []);
    bin.get(paint).push(o.geometry.clone().applyMatrix4(o.matrixWorld));
  });

  for (const [i, bin] of bins.entries())
    for (const [m, batch] of bin) {
      const g = mergeGeometries(batch);
      if (!g) throw Error('모델 병합 실패 ' + m.name);
      for (const f of batch) f.dispose();
      const part = new T.Mesh(g, m);
      part.castShadow = part.receiveShadow = !m.transparent;
      if (m.transparent) {
        m.depthWrite = false;
        m.side = T.FrontSide;
      }
      // 금속 표면의 미세한 가공 무늬와 접촉부의 그늘. 뒷벽 반사는 이온의 형광보다 약하게 한다.
      m.envMapIntensity = m.name === '내벽' ? 0.37 : 1.04;
      if (m.metalness > 0.85) {
        m.onBeforeCompile = (s) => {
          s.vertexShader =
            'varying vec3 point3;\n' +
            s.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\npoint3=position;');
          s.fragmentShader =
            'varying vec3 point3;\n' +
            s.fragmentShader
              .replace(
                '#include <roughnessmap_fragment>',
                `#include <roughnessmap_fragment>
    float grain = fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.545);
    float r=length(point3.xz);
    float groove=sin((point3.y+r)*1024.0);
    roughnessFactor=clamp(roughnessFactor+(grain-.5)*.013+groove*.003,.12,.6);
    float a=1.0;
    if(point3.y< -1.275 && r<3.02){
     vec2 foot=abs(point3.xz)-vec2(1.905,0.);
     float dist=length(max(abs(foot)-vec2(.35,.96),vec2(0.)));
     a*=1.-.73*exp(-dist*8.)*smoothstep(1.38,1.5,-point3.y);
     a*=.98-.4*smoothstep(2.68,3.,r);
    }
    if(r>2.98&&r<3.01&&abs(point3.y)<1.43){a*=.98-.44*smoothstep(.76,1.47,abs(point3.y));}
    diffuseColor.rgb*=a*(.989+.021*grain);`,
              )
              .replace(
                '#include <opaque_fragment>',
                `
     float cavity=smoothstep(2.08,2.78,-point3.z)*(1.-smoothstep(.85,1.49,abs(point3.y)))*(1.-smoothstep(1.67,2.69,abs(point3.x)));
     outgoingLight*=mix(1.,.108,cavity);
     #include <opaque_fragment>
    `,
              );
        };
      }
      parts[i].add(part);
    }
  return parts;
}

function lighting(scene, renderer) {
  renderer.toneMappingExposure = 1.04;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = T.PCFSoftShadowMap;
  renderer.shadowMap.autoUpdate = false;
  renderer.shadowMap.needsUpdate = true;
  const stripe = new T.DirectionalLight(0xfff2dd, 0.33);
  stripe.position.set(7, 1.6, 0.2);
  scene.add(stripe);
  const key = new T.DirectionalLight(0xfff6ec, 2.03);
  key.position.set(-4, 7, 4);
  key.castShadow = true;
  key.shadow.mapSize.set(2048, 2048);
  Object.assign(key.shadow.camera, { left: -7, right: 7, bottom: -7, top: 7, near: 0.1, far: 21 });
  key.shadow.normalBias = 0.006;
  key.shadow.bias = -0.000096;
  scene.add(key);
  const rim = new T.DirectionalLight(0xe1ebff, 1.94);
  rim.position.set(4.4, 3.45, -4.55);
  scene.add(rim);
  const soft = new T.DirectionalLight(0xffebcf, 0.92);
  soft.position.set(3, -2, 4);
  scene.add(soft);
  scene.add(new T.HemisphereLight(0xf4f7ff, 0xc1aa93, 0.34));
}

// 화면을 회전하면 지시선을 숨기고, 정해진 시점으로 돌아오면 새 좌표로 다시 그린다.
function observation(stage, renderer, camera, controls, parts) {
  const states = [
    [new T.Vector3(3.3, 4.05, 16.05), new T.Vector3(-0.52, -0.049, 0)],
    [new T.Vector3(1.03, 1.23, 7.45), new T.Vector3(0, -0.3, 0)],
    [new T.Vector3(4.93, 0, 0), new T.Vector3(0, 0, 0)],
  ];
  const note = document.createElement('div');
  note.className = 'viewtools';
  note.innerHTML =
    '<nav aria-label="관찰 위치"><button>장치 전체</button><button>전극 확대</button><button>축 방향 단면</button></nav><span>드래그로 회전 · 휠로 확대</span>';
  stage.appendChild(note);
  const foot = document.createElement('div');
  foot.className = 'cutnote';
  stage.append(foot);
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svg.classList.add('leaders');
  stage.append(svg);
  const defs = [
    ['진공 용기', -2.47, 1.49, -1.87, 0, 0.307],
    ['확인용 빛', -4.84, 0.232, 0, 0, 0.449],
    ['냉각 레이저', -3.18, -0.242, 3.18, 0, 0.711],
    ['형광 카메라', 0.465, 2.67, 0.42, 1, 0.246],
    ['금도금 전극', 1.37, 0.412, 0.419, 1, 0.394],
    ['제어 레이저', 1.258, 0, 3.978, 1, 0.767],
  ];
  function element(t, par) {
    const el = document.createElementNS(svg.namespaceURI, t);
    par.append(el);
    return el;
  }
  const axial = [
    ['직류 전극', 1.52, 0.341, 0.341, 0, 0.31],
    ['고주파 전극', 1.52, 0.341, -0.341, 1, 0.31],
    ['고주파 전극', 1.52, -0.341, 0.341, 0, 0.69],
    ['직류 전극', 1.52, -0.341, -0.341, 1, 0.69],
  ];
  const captions = defs.concat(axial).map(([name, x, y, z, side, f], index) => {
    const g = element('g', svg),
      line = element('path', g),
      a = element('circle', g),
      label = element('text', g);
    if (name === '형광 카메라') g.classList.add('camera-label');
    label.textContent = name;
    label.setAttribute('text-anchor', side ? 'start' : 'end');
    a.setAttribute('r', '3.3');
    return { axialView: index >= defs.length, v: new T.Vector3(x, y, z), side, f, g, a, label, line };
  });
  const buttons = [...note.querySelectorAll('button')];
  let view = 0,
    touched = false,
    transition = null;
  function size() {
    const w = stage.clientWidth,
      h = stage.clientHeight;
    if (!w || !h) return;
    camera.aspect = w / h;
    const narrow = w / h < 1.38;
    const scale = Math.max(1, (view === 0 ? 1.7 : 1.49) / camera.aspect, view === 0 && h < 910 ? 1.07 : 1);
    camera.fov = T.MathUtils.radToDeg(2 * Math.atan(Math.tan(T.MathUtils.degToRad(16)) * scale));
    camera.updateProjectionMatrix();
    if (transition || touched || view === 1 || narrow) {
      svg.style.display = 'none';
      return;
    }
    svg.style.display = 'block';

    camera.updateMatrixWorld();
    for (const { axialView, v, side, f, g, a, label, line } of captions) {
      g.style.display = axialView === (view === 2) ? '' : 'none';
      const s = v.clone().project(camera),
        px = (s.x + 1) * 0.5 * w,
        py = (1 - s.y) * 0.5 * h;
      const tx = w * 0.5 + (side ? 1 : -1) * (view === 2 ? 0.422 * h : Math.min(0.367 * w, 0.647 * h)),
        ty = h * f,
        k = side ? 1 : -1;
      label.setAttribute('x', tx + k * 8);
      label.setAttribute('y', ty + 5);
      a.setAttribute('cx', px);
      a.setAttribute('cy', py);
      const elbow = px + k * Math.min(0.08 * h, Math.abs(px - tx) * 0.4);
      line.setAttribute('d', 'M' + px + ',' + py + ' L' + elbow + ',' + ty + ' H' + tx);
    }
  }
  function highlight() {
    buttons.forEach((b, i) => b.setAttribute('aria-pressed', i === view && !touched));
  }
  function choose(i, snap = false) {
    touched = false;
    view = i;
    highlight();
    const [pos, target] = states[i];

    if (snap) {
      camera.position.copy(pos);
      controls.target.copy(target);
      controls.update();
      camera.updateMatrixWorld();
      size();
    } else
      transition = {
        from: camera.position.clone(),
        to: pos,
        start: performance.now(),
        old: controls.target.clone(),
        target,
      };
    stage.dataset.angle = i;
    parts.forEach((p, j) => (p.visible = j >= i));
    renderer.shadowMap.needsUpdate = true;
    foot.textContent = [
      '앞면과 덮개 일부를 잘라낸 모형입니다. 이온 크기와 간격, 빛의 경로를 강조했습니다.',
      '전하를 띤 원자를 이온이라고 해요. 네 전극 사이에 이온이 한 줄로 떠 있습니다.',
      '이온 줄을 끝에서 보면 여러 이온이 겹쳐 보여요.',
    ][i];
  }
  buttons.forEach((b, i) => (b.onclick = () => choose(i)));
  controls.addEventListener('start', () => {
    transition = null;
    touched = true;
    highlight();
    size();
  });
  choose(0, true);
  renderer.setSize(stage.clientWidth, stage.clientHeight, false);
  const resize = new ResizeObserver(() => {
    renderer.setSize(stage.clientWidth, stage.clientHeight, false);
    size();
  });
  resize.observe(stage);
  addEventListener('pagehide', () => resize.disconnect(), { once: true });
  return () => {
    if (transition) {
      const a = transition,
        t = Math.max(0, Math.min(1, (performance.now() - a.start) / 640)),
        k = t * t * (3 - 2 * t);
      camera.position.lerpVectors(a.from, a.to, k);
      controls.target.lerpVectors(a.old, a.target, k);
      controls.update();
      if (t >= 1) transition = null;
      size();
    }
    const d = camera.position.distanceTo(controls.target);
    const clip = view === 0 ? Math.max(0.075, Math.min(d - 2.62, 8 - d)) : 0.075;
    if (camera.near !== clip) {
      camera.near = clip;
      camera.updateProjectionMatrix();
    }
  };
}
function glowMap() {
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = 64;
  const g = canvas.getContext('2d'),
    r = g.createRadialGradient(32, 32, 0, 32, 32, 32);
  r.addColorStop(0, '#fff');
  r.addColorStop(0.3, 'rgba(170,205,255,.85)');
  r.addColorStop(1, 'rgba(90,150,255,0)');
  g.fillStyle = r;
  g.fillRect(0, 0, 64, 64);
  return new T.CanvasTexture(canvas);
}

function optics(scene, positions, labels) {
  const mesh = (geometry, material, x = 0, y = 0, z = 0, parent = scene) => {
    const o = new T.Mesh(geometry, material);
    o.position.set(x, y, z);
    parent.add(o);
    return o;
  };
  const glowTex = glowMap(),
    adding = positions.length === 3;
  const sphere = new T.SphereGeometry(adding ? 0.06 : 0.04, 24, 16);
  const ions = positions.map((x) => {
    const core = mesh(sphere, new T.MeshBasicMaterial({ color: 0xffffff, toneMapped: false }), x);
    const glow = new T.Sprite(
      new T.SpriteMaterial({
        map: glowTex,
        transparent: true,
        depthWrite: false,
        blending: T.AdditiveBlending,
        opacity: 0.5,
      }),
    );
    glow.position.set(x, 0, 0);
    glow.scale.setScalar(0.22);
    scene.add(glow);
    const d = document.createElement(adding ? 'button' : 'b');
    d.className = 'dig3';
    labels.appendChild(d);
    if (adding) d.type = 'button';
    return { x, core, glow, d, th: Math.random() < 0.5 ? 0 : Math.PI, ph: Math.random() * 6, target: 0.22, op: 0.5 };
  });
  const beamMat = (color, opacity) =>
    new T.MeshBasicMaterial({ color, transparent: true, opacity, blending: T.AdditiveBlending, depthWrite: false });
  function group() {
    const g = new T.Group();
    g.visible = false;
    scene.add(g);
    return g;
  }
  // 앞쪽 렌즈 배열에서 각 이온을 거쳐 뒤쪽 관측창까지 직진한다.
  const gate = group(),
    pairArm = group();
  function beam(x, parent, thin, wide) {
    const g = new T.Group();
    parent.add(g);
    for (const [radius, color, alpha] of [
      [0.012, thin, 0.9],
      [0.06, wide, 0.25],
    ]) {
      mesh(new T.CylinderGeometry(radius, radius, 7.12, 12), beamMat(color, alpha), x, 0, 0, g).rotation.x =
        Math.PI / 2;
    }
    return g;
  }
  const ionBeam = positions.map((x) => beam(x, gate, '#cfe2ff', '#4f8cff'));
  const pairBeam = positions.map((x) => beam(x, pairArm, '#ffe0c2', '#ff8a3d'));
  const [first, , last] = positions.slice(-3);
  const link = mesh(new T.CylinderGeometry(0.012, 0.012, last - first, 8), beamMat('#ffb36b', 0.7), (first + last) / 2);
  link.rotation.z = Math.PI / 2;
  link.visible = false;
  // 냉각 광학계의 축과 동일하게 기울인다. 넓은 빛은 전극 사이의 좁은 틈을 통과한다.
  const cool = group(),
    probe = group();
  cool.rotation.set(0, Math.PI / 4, 0.055);
  for (const [r, c, op] of [
    [0.013, '#e6dcff', 0.96],
    [0.123, '#9d7bff', 0.23],
  ]) {
    const m = mesh(new T.CylinderGeometry(r, r > 0.05 ? 1.56 : r, 6, 48), beamMat(c, op), -0.57, 0, 0, cool);
    m.rotation.z = Math.PI / 2;
    if (r > 0.05) m.scale.x = 0.113;
  }
  for (const [r, c, op] of [
    [0.015, '#fff8dd', 0.96],
    [0.07, '#f5d8a0', 0.21],
  ]) {
    mesh(new T.CylinderGeometry(r, r, 7.8, 12), beamMat(c, op), -0.01, 0, 0, probe).rotation.z = Math.PI / 2;
  }

  // 화면의 흰 점은 위치 표시다. 측정 중에는 검출된 이온만 밝게 남긴다.
  const ring = document.createElement('canvas');
  ring.width = ring.height = 128;
  const ctx = ring.getContext('2d'),
    gradient = ctx.createRadialGradient(64, 64, 0, 64, 64, 64);
  gradient.addColorStop(0, 'rgba(160,200,255,0)');
  gradient.addColorStop(0.62, 'rgba(160,200,255,.05)');
  gradient.addColorStop(0.82, 'rgba(225,238,255,.9)');
  gradient.addColorStop(1, 'rgba(160,200,255,0)');
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, 128, 128);
  const waveMap = new T.CanvasTexture(ring),
    waves = [];
  function removeWave(index) {
    const [wave] = waves.splice(index, 1);
    scene.remove(wave.sprite);
    wave.sprite.material.dispose();
  }
  function readout(bits) {
    while (waves.length) removeWave(waves.length - 1);
    const start = performance.now();
    ions.forEach((ion, i) => {
      ion.core.material.color.setHex(bits?.[i] === 0 ? 0x526175 : 0xffffff);
      if (!bits?.[i]) return;
      for (let j = 0; j < 11; j++) {
        const sprite = new T.Sprite(
          new T.SpriteMaterial({ map: waveMap, transparent: true, depthWrite: false, blending: T.AdditiveBlending }),
        );
        sprite.visible = false;
        scene.add(sprite);
        waves.push({ sprite, ion, time: start + 100 * j });
      }
    });
  }
  function updateWaves(now) {
    for (let i = waves.length - 1; i >= 0; i--) {
      const { sprite, ion, time } = waves[i],
        progress = (now - time) / 1000;
      if (progress < 0) continue;
      if (progress >= 1) {
        removeWave(i);
        continue;
      }
      if (!sprite.visible) {
        sprite.position.copy(ion.core.position);
        sprite.visible = true;
      }
      sprite.scale.setScalar(0.15 + 2.1 * progress);
      sprite.material.opacity = 1 - progress;
    }
  }
  addEventListener('pagehide', () => waveMap.dispose(), { once: true });

  return { readout, updateWaves, mesh, ions, gate, pairArm, ionBeam, pairBeam, link, cool, probe };
}

export async function createIonModel(stage, canvas, labels, count, gap) {
  const positions = Array.from({ length: count }, (_, i) => (i - (count - 1) / 2) * gap);
  // 반사 환경은 블렌더에 포함된 Greg Zaal의 Studio 조명(CC0)이다.
  const [{ scene: model }, texture] = await Promise.all([
    new GLTFLoader().loadAsync(new URL('../assets/models/ion-trap.glb', import.meta.url).href),
    new EXRLoader().loadAsync(new URL('../assets/models/ion-studio.exr', import.meta.url).href),
  ]);
  const scene = new T.Scene(),
    camera = new T.PerspectiveCamera(32, 1, 0.075, 100);
  const renderer = new T.WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 1.6));
  renderer.toneMapping = T.ACESFilmicToneMapping;
  const env = new T.PMREMGenerator(renderer),
    pmrem = env.fromEquirectangular(texture);
  scene.environment = pmrem.texture;
  env.dispose();
  texture.dispose();
  const parts = assemble(model, positions);
  scene.add(...parts);
  lighting(scene, renderer);
  const controls = new OrbitControls(camera, canvas);
  controls.enableDamping = true;
  controls.enablePan = false;
  controls.minDistance = 3.8;
  controls.maxDistance = 25;
  const updateView = observation(stage, renderer, camera, controls, parts);
  const equipment = optics(scene, positions, labels);
  addEventListener(
    'pagehide',
    () => {
      controls.dispose();
      pmrem.dispose();
      scene.traverse((o) => {
        o.geometry?.dispose();
        o.material?.map?.dispose();
        o.material?.dispose();
      });
      renderer.dispose();
    },
    { once: true },
  );
  function update(now) {
    equipment.updateWaves(now);
    controls.update();
    updateView();
    camera.updateMatrixWorld();
  }
  const anchor = new T.Vector3();
  function place(el, x, y) {
    anchor.set(x, y, 0).project(camera);
    el.style.left = Math.round((anchor.x + 1) * 0.5 * stage.clientWidth) + 'px';
    el.style.top = Math.round((1 - anchor.y) * 0.5 * stage.clientHeight) + 'px';
  }
  return { T, place, update, draw: () => renderer.render(scene, camera), ...equipment };
}
