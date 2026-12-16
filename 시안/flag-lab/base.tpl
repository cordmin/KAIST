<!doctype html>
<html lang="ko">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>깃발 사람 계산기 | 양자 3차시 가상실험실</title>
  <script type="importmap">{"imports":{"three":"https://cdn.jsdelivr.net/npm/three@0.160.1/build/three.module.js","three/addons/":"https://cdn.jsdelivr.net/npm/three@0.160.1/examples/jsm/"}}</script>
  <style>
    :root { color-scheme: dark; font-family: Pretendard, "Noto Sans KR", system-ui, sans-serif; --ink: #f4f1ea; --dim: #9d988d; --line: rgba(244, 241, 234, .12); --gold: #e2bd72; --flag: #f0c75e; }
    * { box-sizing: border-box; }
    [hidden] { display: none !important; }
    html, body { margin: 0; height: 100%; background: #05060a; color: var(--ink); }
    button, input { font: inherit; color: inherit; }
    button { cursor: pointer; }

    .stage { position: relative; height: 100vh; min-height: 600px; overflow: hidden; background: radial-gradient(ellipse 70% 45% at 50% 82%, #1d1a14 0%, #0a0a0d 60%, #05060a 100%); }
    /* 7번 3D 장면: 그림 판(svg) 아래에 깔리고, 이름표는 3D 위치를 따라다님 */
    canvas.three { position: absolute; inset: 0; width: 100%; height: 100%; display: block; }
    .lab3, .dig3 { position: absolute; transform: translate(-50%, -50%); pointer-events: none; white-space: nowrap; z-index: 1; }
    .lab3 { color: #d9d4c8; font-size: 1rem; font-weight: 800; text-shadow: 0 1px 4px #000; }
    .lab3.left { transform: translate(6px, -50%); } /* 물체 바로 오른쪽에 붙는 이름표 */
    .cam3 { position: absolute; transform: translate(10px, -50%); padding: 10px 14px 14px; border-radius: 6px; background: #050608; box-shadow: 0 0 0 1px rgba(244,241,234,.18), 0 8px 20px rgba(0,0,0,.6); pointer-events: none; z-index: 1; }
    .cam3 small { display: block; margin-bottom: 8px; color: #9d988d; font-size: .9rem; font-weight: 800; }
    .cam3 div { display: flex; gap: 12px; }
    .cam3 i { width: 18px; height: 18px; border-radius: 50%; background: #1c1e24; }
    .cam3 i.on { background: #fff; box-shadow: 0 0 8px 3px rgba(150,190,255,.9); }
    .lab3.timer3 { color: #b9d4ff; font-size: 1.45rem; font-weight: 900; font-variant-numeric: tabular-nums; }
    .qstate { display: flex; align-items: center; gap: 10px; padding: 0 14px 0 0; margin-right: 2px; border-right: 1px solid rgba(244,241,234,.12); }
    .qstate small { color: #c9c4b8; font-size: .85rem; font-weight: 800; white-space: nowrap; }
    .qrow { display: flex; align-items: stretch; gap: 5px; height: 40px; width: 150px; }
    .qlg { display: flex; flex-direction: column; justify-content: space-between; margin-right: 2px; font-size: .8rem; font-weight: 900; }
    .qlg b:first-child { color: var(--flag); } .qlg b:last-child { color: #ff6a55; }
    .qstate i { position: relative; flex: 1; border-radius: 4px; background: #b8443a; overflow: hidden; }
    .qstate i b { position: absolute; left: 0; right: 0; top: 0; background: var(--flag); }
    .dig3 { font-size: 1.5rem; font-weight: 900; text-shadow: 0 0 3px #000, 0 1px 6px #000; }
    #scene { position: absolute; left: 0; top: 64px; width: 100%; height: calc(100% - 64px); display: block; } /* 위쪽 장면 목록 아래부터 그림 (창이 가로로 길어도 제목이 목록을 가리지 않게) */
    .title { position: absolute; left: 28px; top: 22px; pointer-events: none; }
    .title small { color: var(--gold); font-size: .78rem; font-weight: 800; }
    .title h1 { margin: .25rem 0 0; font-size: clamp(1.2rem, 1.8vw, 1.6rem); font-weight: 900; letter-spacing: -.04em; }
    .sound { position: absolute; right: 24px; top: 24px; z-index: 2; display: inline-flex; align-items: center; gap: .45rem; padding: .45rem .8rem; border: 1px solid var(--line); border-radius: 999px; background: rgba(12, 13, 18, .7); color: var(--dim); font-size: .8rem; font-weight: 800; }
    .sound svg { width: 12px; height: 12px; fill: currentColor; }

    /* 장면 고르기: 위쪽 진행 막대 한 곳에서만 넘어감. 지나온 칸은 금색으로 참 */
    .steps { position: absolute; left: 50%; top: 28px; transform: translateX(-50%); display: grid; grid-template-columns: repeat(7, 108px); gap: 6px; margin: 0; padding: 0; list-style: none; z-index: 2; }
    .steps button { width: 100%; display: grid; gap: 9px; justify-items: center; padding: 0; border: 0; background: none; color: rgba(244, 241, 234, .45); font-size: .88rem; font-weight: 800; white-space: nowrap; transition: color .2s; }
    .steps button::before { content: ""; justify-self: stretch; height: 5px; border-radius: 3px; background: rgba(244, 241, 234, .14); transition: background .25s; }
    .steps button.done::before { background: rgba(226, 189, 114, .5); }
    .steps button[aria-current="true"]::before { background: var(--gold); }
    .steps button[aria-current="true"], .steps button:hover { color: var(--ink); }
    .steps button:hover:not([aria-current="true"])::before { background: rgba(244, 241, 234, .35); }
    .steps b { font-weight: 800; color: rgba(244, 241, 234, .35); margin-right: .3rem; }
    .steps button[aria-current="true"] b { color: var(--gold); }
    @media (max-width: 1350px) { .steps { grid-template-columns: repeat(7, 88px); } .steps button { font-size: .78rem; } }

    /* SVG 글자 */
    .person { transition: opacity .5s; }
    .person.click { cursor: pointer; }
    .person.click:hover .body, .person.click:focus-visible .body { filter: brightness(1.2); }
    .person.click:focus, .pick:focus { outline: none; }
    .person.gone { opacity: .25; }
    .halo { fill: none; stroke: var(--gold); stroke-width: 2; stroke-dasharray: 6 10; opacity: 0; transition: opacity .4s; transform-box: fill-box; transform-origin: center; animation: turn 5s linear infinite; }
    .spin .halo { opacity: .75; }
    @keyframes turn { to { transform: rotate(360deg); } }
    .digit { font-size: 56px; font-weight: 900; text-anchor: middle; paint-order: stroke; stroke: #05060a; stroke-width: 6px; }
    .tag { font-size: 22px; font-weight: 800; fill: var(--ink); text-anchor: middle; }
    .tag.sub { font-size: 17px; font-weight: 700; fill: var(--dim); }
    .h1 { font-size: 38px; font-weight: 900; fill: var(--ink); text-anchor: middle; letter-spacing: -.03em; }
    .h2 { font-size: 21px; font-weight: 700; fill: var(--dim); text-anchor: middle; }
    .wire { fill: none; stroke: rgba(244, 241, 234, .22); stroke-width: 2; stroke-dasharray: 3 6; }
    .cap { font-size: 16px; font-weight: 700; fill: var(--dim); text-anchor: middle; }
    .big { font-size: 40px; font-weight: 900; text-anchor: middle; fill: var(--ink); font-variant-numeric: tabular-nums; }
    .sum { font-size: 54px; font-weight: 900; text-anchor: middle; font-variant-numeric: tabular-nums; }
    .tbl { font-size: 20px; font-weight: 800; text-anchor: middle; font-variant-numeric: tabular-nums; }
    .pick { cursor: pointer; transition: opacity .3s; }
    .pick:hover { opacity: .85 !important; }
    .qrow { transition: opacity .6s, transform .9s cubic-bezier(.2, .8, .2, 1); }
    .hl { fill: var(--flag); opacity: 0; transition: opacity .8s; }

    /* 아래 조작 막대 */
    .dock { position: absolute; left: 50%; bottom: 22px; transform: translateX(-50%); display: flex; align-items: center; gap: 14px; padding: 10px 12px 10px 20px; border: 1px solid var(--line); border-radius: 999px; background: rgba(12, 13, 18, .82); backdrop-filter: blur(14px); box-shadow: 0 20px 50px rgba(0, 0, 0, .5); white-space: nowrap; z-index: 3; }
    .dock:empty { display: none; }
    /* 7번 3D 장면: 단추를 맨 위 가로줄로 (왼쪽부터 차례대로) */
    .dock.top { top: 104px; bottom: auto; padding: 8px 10px 8px 16px; }
    .act { padding: .75rem 1.4rem; border: 0; border-radius: 999px; background: linear-gradient(180deg, #f1d9a4, #c29b52); color: #0b0b10; font-weight: 900; font-size: .95rem; box-shadow: 0 0 22px rgba(226, 189, 114, .35); }
    .act:disabled { opacity: .4; cursor: default; box-shadow: none; }
    .ghost { padding: .65rem 1.05rem; border: 1px solid var(--line); border-radius: 999px; background: none; color: var(--dim); font-weight: 800; font-size: .9rem; }
    .ghost:hover, .ghost.on { color: var(--ink); }
    .ghost.on { border-color: rgba(226, 189, 114, .7); }

    /* 사람 계산기 시동 단추: 검은 받침 + 가는 금빛 테두리, 그 안에 검은 단추와 금빛 글씨 */
    .start { position: absolute; transform: translate(-50%, 0); z-index: 3; width: 132px; height: 132px; border: 0; padding: 0; border-radius: 50%; display: grid; place-items: center; background: radial-gradient(circle, #2a2b30 60%, #111216 61%, #0a0a0c 100%); box-shadow: 0 0 0 4px #1a1b1f, 0 0 0 6px rgba(240, 199, 94, .4), 0 16px 34px rgba(0, 0, 0, .75); animation: breathe 2.2s ease-in-out infinite; }
    .start span { width: 100px; height: 100px; border-radius: 50%; display: grid; place-content: center; justify-items: center; gap: 2px; color: var(--flag); background: radial-gradient(circle at 50% 30%, #3a3c42, #15161a 70%); box-shadow: inset 0 2px 2px rgba(255, 255, 255, .18), inset 0 -6px 10px rgba(0, 0, 0, .6), 0 4px 8px rgba(0, 0, 0, .6); text-shadow: 0 0 10px rgba(240, 199, 94, .6); transition: transform .08s, box-shadow .08s; }
    .start b { font-size: 1.6rem; font-weight: 900; line-height: 1; }
    .start small { font-size: .62rem; font-weight: 800; letter-spacing: .3em; margin-right: -.3em; opacity: .7; }
    .start:hover span { filter: brightness(1.15); }
    .start:active span { transform: scale(.96) translateY(2px); box-shadow: inset 0 3px 8px rgba(0, 0, 0, .8); }
    .start:disabled { cursor: default; animation: none; }
    .start:disabled span { opacity: .45; }
    @keyframes breathe { 50% { box-shadow: 0 0 0 4px #1a1b1f, 0 0 0 6px rgba(240, 199, 94, .95), 0 0 30px rgba(240, 199, 94, .6), 0 16px 34px rgba(0, 0, 0, .75); } }

    /* 진짜 전자계산기 */
    .calc { position: absolute; left: 83%; top: 52%; transform: translate(-50%, -50%); width: 330px; padding: 24px 22px 20px; border-radius: 30px; background: linear-gradient(160deg, #34363c, #1b1c20 70%); box-shadow: inset 0 1px 0 rgba(255, 255, 255, .12), inset 0 -3px 0 rgba(0, 0, 0, .4), 0 30px 60px rgba(0, 0, 0, .6); z-index: 2; }
    .calc .brand { display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; color: #8d8f96; font-size: .7rem; font-weight: 800; }
    .calc .solar { width: 74px; height: 18px; border-radius: 3px; background: repeating-linear-gradient(90deg, #2a1d14 0 17px, #120c08 17px 18px); box-shadow: inset 0 0 0 1px #000; }
    .lcd { height: 110px; padding: 10px 14px; border-radius: 8px; background: linear-gradient(180deg, #b9c3a1, #a5b08c); box-shadow: inset 0 3px 8px rgba(0, 0, 0, .45), 0 0 0 3px #111; color: #1d2418; text-align: right; font-family: "Consolas", "D2Coding", monospace; overflow: hidden; }
    .lcd small { display: block; height: 1.3em; font-size: .9rem; font-weight: 700; opacity: .7; white-space: nowrap; }
    .lcd strong { display: block; font-size: 3rem; font-weight: 700; line-height: 1.1; white-space: nowrap; }
    /* ?edit 때만 나오는 위치 값 상자: 평소엔 왼쪽 아래 작은 띠로 접혀 있다가 마우스를 올리면 펼쳐짐 */
    .editpane { position: absolute; left: 8px; bottom: 8px; width: 160px; height: 22px; z-index: 5; font: 12px/1.4 monospace; background: #111; color: #eee; border: 1px solid #555; opacity: .6; resize: none; overflow: hidden; }
    .editpane:hover, .editpane:focus { width: min(720px, 60%); height: 150px; opacity: 1; overflow: auto; }
    .lcd strong:has(i) { display: flex; justify-content: flex-end; align-items: center; } /* 나누기 답: 몫: ○ 나머지: ○ (글자와 숫자 세로 가운데) */
    .lcd strong i { font-size: 1.5rem; font-style: normal; margin: 0 .3em 0 .7em; }
    .keys { display: grid; grid-template-columns: repeat(4, 1fr); gap: 12px; margin-top: 20px; }
    .keys button { height: 56px; border: 0; border-radius: 11px; background: linear-gradient(180deg, #4b4d54, #393b41); color: #f1efe9; font-size: 1.25rem; font-weight: 800; box-shadow: inset 0 1px 0 rgba(255, 255, 255, .15), 0 3px 0 #141518, 0 5px 8px rgba(0, 0, 0, .4); transition: transform .06s; }
    .keys button:active, .keys button.press { transform: translateY(2px); box-shadow: inset 0 1px 0 rgba(255, 255, 255, .1), 0 1px 0 #141518; }
    .keys .op { background: linear-gradient(180deg, #d8b673, #b8924a); color: #17130b; }
    .keys .op.on { outline: 2px solid #f6e2b4; }
    .keys .eq { background: linear-gradient(180deg, #e6c98d, #c49d55); color: #17130b; }
    .keys .eq { grid-column: span 3; }
    .keys .clr { background: linear-gradient(180deg, #8b4a40, #6c362f); }
    /* 게이트에 마우스를 올리면 뜨는 말풍선 */
    .tip { position: absolute; z-index: 4; transform: translate(-50%, calc(-100% - 14px)); padding: .55rem .9rem; border-radius: 12px; background: #f4f1ea; color: #15161a; font-size: .92rem; font-weight: 800; white-space: nowrap; pointer-events: none; box-shadow: 0 10px 24px rgba(0, 0, 0, .5); }
    .tip::after { content: ""; position: absolute; left: 50%; bottom: -6px; margin-left: -7px; /* 1px 겹쳐서 화면 배율에 따라 틈이 생기지 않게 */ border: 7px solid transparent; border-bottom: 0; border-top-color: #f4f1ea; }
    .calc .limit { margin-top: 12px; color: #8d8f96; font-size: .74rem; font-weight: 700; text-align: center; }

  </style>
</head>
<body>
  <section class="stage" id="stage" aria-label="깃발 사람 계산기 무대">
    <svg id="scene" viewBox="0 0 1200 760" preserveAspectRatio="xMidYMid meet" aria-live="polite"></svg>
    <button class="sound" id="sound" type="button" aria-pressed="true"></button>
    <div class="title"><small>양자 3차시 가상실험실</small><h1>깃발 사람 계산기</h1></div>
    <ol class="steps" id="steps" aria-label="장면 고르기"></ol>
    <div class="dock" id="dock"></div>
    <div class="tip" id="tip" hidden></div>
  </section>

  <script type="module">
    import { audio, setLevels, sfx, soundButton } from '../oled/lab-sound.js';
    const $ = id => document.getElementById(id);
    const NS = 'http://www.w3.org/2000/svg';
    const svg = $('scene'), dock = $('dock'), stage = $('stage');
    const wait = ms => new Promise(r => setTimeout(r, ms));
    const COMBOS = [[0, 0], [0, 1], [1, 0], [1, 1]];
    const FLAG = '#f0c75e', LOW = '#77736b', DIMLINE = 'rgba(244,241,234,.25)';
    const SHIRT = { in1: '#e9e5dc', in2: '#8f74c9', AND: '#c4473f', OR: '#4a86c8', XOR: '#3f9a62', NOT: '#9a9488', CNOT: '#d07a3a', plain: '#c9c2b2' };
    const ud = v => v ? '올림' : '내림';

    // ---------- 계산 규칙 (게이트) ----------
    const AND = (a, b) => a & b, OR = (a, b) => a | b, XOR = (a, b) => a ^ b, NOT = a => 1 - a;
    // 강의 그림의 두 자리 덧셈 회로 (XOR·AND 짝 3개 + OR 1개)
    function adder2(a, b) {
      const [a1, a2, b1, b2] = [a & 1, a >> 1, b & 1, b >> 1];
      const s1 = XOR(a1, b1), c1 = AND(a1, b1), x2 = XOR(a2, b2), c2 = AND(a2, b2);
      const s2 = XOR(x2, c1), c3 = AND(x2, c1), s3 = OR(c2, c3);
      return { a1, a2, b1, b2, s1, c1, x2, c2, s2, c3, s3 };
    }
    function gateRun(name, a, b) {
      if (name === 'NOT') return [a, NOT(a)];
      if (name === 'CNOT') return [a, b, a, b ^ a];
      return [a, b, { AND, OR, XOR }[name](a, b)];
    }

    // 스스로 점검
    for (let a = 0; a < 4; a++) for (let b = 0; b < 4; b++) { const r = adder2(a, b); console.assert(r.s3 * 4 + r.s2 * 2 + r.s1 === a + b, '두 자리 덧셈 회로 오류'); }


    // ---------- SVG 도우미 ----------
    function el(tag, attrs = {}, parent) {
      const e = document.createElementNS(NS, tag);
      for (const k in attrs) e.setAttribute(k, attrs[k]);
      if (parent) parent.appendChild(e);
      return e;
    }
    // 색(fill)은 style로 넣어야 글자 class의 기본색보다 앞섬
    function text(parent, x, y, str, cls, attrs = {}) {
      // 색(fill)·정렬(text-anchor)은 style로 넣어야 글자 class의 기본값보다 앞섬
      const { fill, 'text-anchor': anchor, ...rest } = attrs;
      const st = (fill ? `fill:${fill};` : '') + (anchor ? `text-anchor:${anchor};` : '') + (rest.style || '');
      const t = el('text', { x, y, class: cls, ...rest, ...(st ? { style: st } : {}) }, parent);
      t.textContent = str; return t;
    }
    // 재질 그라데이션 (트랜지스터·진공 통)
    const defs = el('defs', {}, svg);
    function grad(id, stops, radial = false) {
      const g = el(radial ? 'radialGradient' : 'linearGradient', radial ? { id } : { id, x1: 0, y1: 0, x2: 0, y2: 1 }, defs);
      stops.forEach(([o, c]) => el('stop', { offset: o, 'stop-color': c }, g));
    }
    grad('gSub', [[0, '#4a4352'], [1, '#221f28']]);
    grad('gN', [[0, '#4b6f9e'], [1, '#2b4166']]);
    grad('gP', [[0, '#c97a64'], [1, '#7e3b2e']]);
    grad('gNsub', [[0, '#2f3d52'], [1, '#1a2230']]);
    grad('gGate', [[0, '#e6e6ea'], [.5, '#a9abb3'], [1, '#6f727b']]);
    grad('gCu', [[0, '#eab07a'], [1, '#93542a']]);
    grad('gGold', [[0, '#f6dc8e'], [.5, '#c9a04a'], [1, '#8a6a22']]);
    grad('gSteel', [[0, '#c3c7cd'], [.7, '#7d828a'], [1, '#3e4248']], true);
    grad('gSpot', [[0, 'rgba(240,199,94,.6)'], [1, 'rgba(240,199,94,0)']], true);
    grad('gCone', [[0, 'rgba(240,199,94,0)'], [1, 'rgba(240,199,94,.28)']]);
    grad('gIon', [[0, '#ffffff'], [.35, '#a9d0ff'], [1, 'rgba(90,150,255,0)']], true);
    let layer = el('g', {}, svg);
    const bin = (v, w) => v.toString(2).padStart(w, '0');

    // ---------- 사람 ----------
    // 깃발 하나: 1 = 올림, 0 = 내림, 'spin' = 흔듦, 'ask' = 내림 + '?' , 'off' = 내림 + 숫자 없음
    let people = [];
    const ARM = { up: -160, down: -14 };
    function person(x, y, { label = '', sub = '', shirt = SHIRT.plain, s = 1, onClick, digit = true, digitSide = false, small = false } = {}) {
      const g = el('g', { transform: `translate(${x} ${y}) scale(${s})`, class: 'person' }, layer);
      el('ellipse', { cx: 0, cy: 3, rx: 38, ry: 7, fill: 'rgba(0,0,0,.6)' }, g);
      el('circle', { cx: 0, cy: -100, r: 84, class: 'halo' }, g);
      const body = el('g', { class: 'body' }, g);
      for (const fx of [-9, 9]) el('ellipse', { cx: fx, cy: -2, rx: 10, ry: 5, fill: '#ece8df' }, body);
      el('path', { d: 'M-19 -78 H19 L16 -4 H2 L0 -50 L-2 -4 H-16 Z', fill: '#2a2d36' }, body); // 긴바지: 허리부터 발목까지 한 벌
      el('line', { x1: -19, y1: -110, x2: -25, y2: -70, stroke: shirt, 'stroke-width': 9, 'stroke-linecap': 'round' }, body);
      el('circle', { cx: -25, cy: -66, r: 5.5, fill: '#e7bf98' }, body);
      el('path', { d: 'M-22 -116 Q0 -125 22 -116 L19 -74 H-19 Z', fill: shirt }, body);
      el('path', { d: 'M-8 -119 Q0 -112 8 -119', fill: 'none', stroke: 'rgba(0,0,0,.25)', 'stroke-width': 2 }, body);
      el('rect', { x: -5, y: -127, width: 10, height: 10, fill: '#d6a67d' }, body);
      el('circle', { cx: 0, cy: -139, r: 15, fill: '#e7bf98' }, body);
      el('path', { d: 'M-15.6 -137 Q-17 -158 0 -156 Q17 -158 15.6 -137 Q13 -148 2 -147 Q-9 -149 -15.6 -137Z', fill: '#16110d' }, body);
      // 깃발 든 오른팔. 깃발천은 몸 안쪽에 달아서 들어 올리면 바깥쪽으로 펄럭임
      const arm = el('g', {}, g);
      el('line', { x1: 0, y1: 0, x2: 0, y2: 40, stroke: shirt, 'stroke-width': 9, 'stroke-linecap': 'round' }, arm);
      el('circle', { cx: 0, cy: 45, r: 5.5, fill: '#e7bf98' }, arm);
      el('line', { x1: 0, y1: 38, x2: 0, y2: 104, stroke: '#b59f72', 'stroke-width': 3, 'stroke-linecap': 'round' }, arm);
      el('path', { d: 'M0 66 Q-22 60 -44 68 L-44 102 Q-22 95 0 102 Z', fill: FLAG, stroke: 'rgba(0,0,0,.3)' }, arm);
      const dg = digit ? (digitSide ? text(g, -50, -112, '', 'digit', { 'text-anchor': 'end' }) : text(g, 0, -192, '', 'digit')) : null;
      if (label) text(layer, x, y + (small ? 22 : 28), label, small ? 'tag sub' : 'tag', small ? { fill: '#d9d4c8' } : {});
      if (sub) text(layer, x, y + 50, sub, 'tag sub');
      const p = { g, arm, dg, a: ARM.down, state: 'off', phase: Math.random() * 6, at: [x, y, s],
        set(st) {
          p.state = st; g.classList.toggle('spin', st === 'spin');
          if (dg) { dg.textContent = st === 'spin' || st === 'ask' ? '?' : st === 'off' ? '' : String(st); dg.setAttribute('fill', st === 1 ? FLAG : st === 0 ? '#8a857b' : '#f4f1ea'); }
        },
        gone(v) { g.classList.toggle('gone', v); } };
      if (onClick) {
        g.classList.add('click'); g.setAttribute('tabindex', '0'); g.setAttribute('role', 'button'); g.setAttribute('aria-label', `${label} 깃발 바꾸기`);
        g.addEventListener('click', () => { audio(); onClick(); });
        g.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onClick(); } });
      }
      people.push(p);
      return p;
    }
    const waist = p => [p.at[0], p.at[1] - 95 * p.at[2]];
    // 두 점을 잇는 '신호 전달' 줄 (곧은 화살표 또는 위로 휜 줄)
    function wire([x1, y1], [x2, y2], lift = 0) {
      const d = lift ? `M${x1} ${y1} C${x1} ${y1 - lift} ${x2} ${y2 - lift} ${x2} ${y2}` : `M${x1} ${y1} L${x2} ${y2}`;
      const path = el('path', { d, class: 'wire' });
      layer.insertBefore(path, layer.firstChild);
      return path;
    }
    function pulse(path, color = FLAG, ms = 600) {
      const len = path.getTotalLength(), t0 = performance.now(), p0 = path.getPointAtLength(0);
      const dot = el('circle', { r: 8, fill: color, cx: p0.x, cy: p0.y }, path.parentNode); // 줄과 같은 묶음에 (묶음이 옮겨져도 점이 줄 위로 감), 처음부터 줄 시작점에
      return new Promise(res => {
        const step = now => {
          const k = Math.min(1, (now - t0) / ms), pt = path.getPointAtLength(len * k);
          dot.setAttribute('cx', pt.x); dot.setAttribute('cy', pt.y);
          if (k < 1) requestAnimationFrame(step); else { dot.remove(); res(); }
        };
        requestAnimationFrame(step);
      });
    }
    const colorOf = st => st === 'spin' ? '#f4f1ea' : st === 1 ? FLAG : LOW;

    // 그림(게이트, 사람)에 마우스를 올리면 말풍선으로 설명을 보여 줌
    function tipOn(g, say) {
      const tip = $('tip');
      g.addEventListener('mouseenter', () => {
        const b = g.getBoundingClientRect(), r = stage.getBoundingClientRect();
        tip.textContent = say;
        tip.hidden = false; tip.style.top = `${b.top - r.top}px`;
        const w = tip.offsetWidth / 2 + 8; // 화면 끝에서 잘리지 않게 안쪽으로 당김
        tip.style.left = `${Math.min(Math.max(b.left + b.width / 2 - r.left, w), r.width - w)}px`;
      });
      g.addEventListener('mouseleave', () => { tip.hidden = true; });
    }
    // 게이트 기호 (전자 회로에서 쓰는 모양). 가운데 (x, y). ends() = 들어오고 나가는 선 끝 좌표
    function gateSymbol(parent, name, x, y, k = 1) {
      const g = el('g', { transform: `translate(${x} ${y}) scale(${k})` }, parent);
      const col = SHIRT[name], lines = [], vals = [], ends = [];
      const ln = (x1, y1, x2, y2, end) => { lines.push(el('line', { x1, y1, x2, y2, stroke: DIMLINE, 'stroke-width': 4, 'stroke-linecap': 'round' }, g)); ends.push([x + end[0] * k, y + end[1] * k]); };
      const val = (vx, vy, anchor) => vals.push(text(g, vx, vy - 12, '', 'tag', { 'text-anchor': anchor, 'font-size': 24 }));
      if (name === 'CNOT') {
        ln(-95, -28, 0, -28, [-95, -28]); ln(-95, 28, 0, 28, [-95, 28]); ln(0, -28, 95, -28, [95, -28]); ln(0, 28, 95, 28, [95, 28]);
        el('line', { x1: 0, y1: -28, x2: 0, y2: 43, stroke: col, 'stroke-width': 3 }, g);
        el('circle', { cx: 0, cy: -28, r: 8, fill: col }, g);
        el('circle', { cx: 0, cy: 28, r: 15, fill: '#14151a', stroke: col, 'stroke-width': 3 }, g);
        el('line', { x1: -15, y1: 28, x2: 15, y2: 28, stroke: col, 'stroke-width': 3 }, g);
        val(-80, -28, 'start'); val(-80, 28, 'start'); val(80, -28, 'end'); val(80, 28, 'end');
      } else {
        if (name === 'NOT') ln(-95, 0, -30, 0, [-95, 0]); else { ln(-95, -22, -30, -22, [-95, -22]); ln(-95, 22, -30, 22, [-95, 22]); }
        ln(40, 0, 95, 0, [95, 0]);
        const D = { AND: 'M-40 -42 H2 A42 42 0 0 1 2 42 H-40 Z', OR: 'M-46 -42 Q8 -42 44 0 Q8 42 -46 42 Q-28 0 -46 -42 Z', XOR: 'M-38 -42 Q14 -42 46 0 Q14 42 -38 42 Q-20 0 -38 -42 Z', NOT: 'M-34 -36 L30 0 L-34 36 Z' };
        el('path', { d: D[name], fill: '#14151a', stroke: col, 'stroke-width': 3.5 }, g);
        if (name === 'XOR') el('path', { d: 'M-52 -42 Q-34 0 -52 42', fill: 'none', stroke: col, 'stroke-width': 3.5 }, g);
        if (name === 'NOT') el('circle', { cx: 37, cy: 0, r: 7, fill: '#14151a', stroke: col, 'stroke-width': 3.5 }, g);
        if (name === 'NOT') val(-80, 0, 'start'); else { val(-80, -22, 'start'); val(-80, 22, 'start'); }
        val(80, 0, 'end');
      }
      tipOn(g, GATES[name]);
      return { g, ends, set(v) { v.forEach((b, i) => { lines[i].setAttribute('stroke', b === 1 ? FLAG : DIMLINE); vals[i].textContent = b; vals[i].style.fill = (b === 1 ? FLAG : b === '?' ? '#f4f1ea' : '#8a857b'); }); } };
    }
    // ---------- 움직임 ----------
    function frame(now) {
      const t = now / 1000;
      let spinning = 0;
      for (const p of people) {
        let ta;
        // 중첩(spin): 깃발을 아주 빠르게 위아래로 흔듦 (1초에 약 4번). 따라가는 속도도 빠르게 해서 흔들림이 줄지 않게
        if (p.state === 'spin') { spinning++; ta = ARM.down + (ARM.up - ARM.down) * (.5 + .5 * Math.sin(t * 26 + p.phase)); }
        else ta = ARM.down + (ARM.up - ARM.down) * (+p.state || 0); // 0 = 내림, 1 = 올림, 그 사이 = 중간 높이
        p.a += (ta - p.a) * (p.state === 'spin' ? .6 : .2);
        p.arm.setAttribute('transform', `translate(19 -112) rotate(${p.a.toFixed(1)})`);
      }
      setLevels({ spin: Math.min(1, spinning * .12) });
      requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);

    // ---------- 장면 틀 ----------
    let token = 0, extras = [], H = [];
    // 무대 위 제목 한 줄 + 설명 한두 줄
    function headline(h1, h2 = '', h3 = '') { H[0].textContent = h1; H[1].textContent = h2; H[2].textContent = h3; }
    function clear() {
      token++;
      layer.remove(); layer = el('g', {}, svg); people = [];
      H = [text(layer, 600, 112, '', 'h1'), text(layer, 600, 150, '', 'h2'), text(layer, 600, 180, '', 'h2')];
      extras.forEach(e => e.remove()); extras = [];
      $('tip').hidden = true;
      dock.innerHTML = ''; dock.style.bottom = dock.style.top = ''; // 장면마다 단추 줄 높이를 따로 정할 수 있게 되돌림
    }
    // 단추 줄 윗변을 그림 좌표 y에 맞춤 (창이 가로로 길든 세로로 길든 그림 바로 아래에 붙음)
    function dockAt(y) {
      const place = () => { const m = svg.getScreenCTM(), r = stage.getBoundingClientRect(); dock.style.top = `${m.f + y * m.d - r.top}px`; dock.style.bottom = 'auto'; };
      place(); addEventListener('resize', place); extras.push({ remove: () => removeEventListener('resize', place) });
    }
    function btn(cls, label, onClick, parent = dock) {
      const b = document.createElement('button'); b.type = 'button'; b.className = cls; b.textContent = label;
      b.addEventListener('click', () => { audio(); onClick(b); }); parent.appendChild(b); return b;
    }

    // ---------- 1. 깃발로 숫자 쓰기 ----------
    function sceneNumber() {
      const v = [1, 0, 1, 1], PV = [8, 4, 2, 1], POW = ['2³', '2²', '2¹', '2⁰'], X = i => 270 + i * 170;
      headline('깃발을 올리면 1, 내리면 0');
      // 사람(깃발 끝 ~ 이름표) 위아래로 같은 간격을 두고 윗줄 이진법, 아랫줄 십진법
      const S = 1.05, FEET = 520, GAP = 40;
      const top = FEET - 211 * S, bottom = FEET + 32;          // 깃발 올린 끝, 이름표 글자 아래 끝 (화면에서 잰 값)
      const YB = top - GAP, YD = bottom + GAP + 39;             // 숫자 글자 아래 끝(밑줄)·위 끝(밑줄-39)이 GAP만큼 떨어지게
      const row = (y, name, sub) => { text(layer, 190, y - 16, name, 'tag', { 'text-anchor': 'end' }); text(layer, 190, y + 8, sub, 'tag sub', { 'text-anchor': 'end' }); };
      row(YB, '이진법', '0과 1로 쓴 수'); row(YD, '십진법', '우리가 쓰는 수');
      const bits = PV.map((pv, i) => text(layer, X(i), YB, '', 'sum'));
      const binAll = text(layer, X(3) + 160, YB, '', 'sum', { 'text-anchor': 'start', fill: FLAG });
      // 친구마다 맡은 수: 2³ = 8, 2² = 4, 2¹ = 2, 2⁰ = 1. 깃발을 올렸을 때만 더해짐
      const vals = PV.map((pv, i) => text(layer, X(i), YD, '', 'sum'));
      [0, 1, 2].forEach(i => text(layer, X(i) + 85, YD - 2, '+', 'sum', { fill: '#77736b' }));
      const total = text(layer, X(3) + 160, YD, '', 'sum', { 'text-anchor': 'start', fill: FLAG });
      const show = () => {
        P.forEach((p, i) => p.set(v[i]));
        bits.forEach((t, i) => { t.textContent = v[i]; t.style.fill = v[i] ? FLAG : '#5d5a54'; });
        vals.forEach((t, i) => { t.textContent = v[i] ? PV[i] : 0; t.style.fill = v[i] ? FLAG : '#5d5a54'; });
        binAll.textContent = `=  ${v.join('')}`;
        total.textContent = `=  ${v.reduce((s, b, i) => s + b * PV[i], 0)}`;
      };
      const P = PV.map((pv, i) => person(X(i), FEET, { s: S, digit: false, label: `${POW[i]} = ${pv}`, onClick: () => { v[i] ^= 1; sfx.tick(); show(); } }));
      show();
    }

    // ---------- 2. 게이트: 깃발이 지나가는 문 ----------
    const GATES = {
      NOT: '들어온 깃발을 반대로 바꾸는 문',
      AND: '둘 다 올리면 올리는 문',
      OR: '하나라도 올리면 올리는 문',
      XOR: '하나만 올리면 올리는 문',
      CNOT: 'A가 올리면 B를 뒤집는 문'
    };
    function sceneGates(name = 'NOT') {
      const my = token, v = { a: 1, b: 0 }, cnot = name === 'CNOT', not = name === 'NOT';
      headline(`${name} 게이트`, GATES[name]);
      Object.keys(GATES).forEach((n, i) => {
        const x = 300 + i * 150, g = el('g', { class: 'pick', role: 'button', tabindex: 0, 'aria-label': `${n} 게이트 고르기`, opacity: n === name ? 1 : .35 }, layer);
        el('rect', { x: x - 70, y: 205, width: 140, height: 100, rx: 8, fill: 'transparent' }, g);
        gateSymbol(g, n, x, 240, .48);
        text(g, x, 296, n, 'tag', { fill: SHIRT[n] });
        const pick = () => { audio(); sfx.tick(); go(1, n); };
        g.addEventListener('click', pick);
        g.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); pick(); } });
      });
      const sym = gateSymbol(layer, name, 600, 470, 1.25);
      const ends = sym.ends, ins = [], outs = [];
      // CNOT 오른쪽은 B·A 순서로 서서(왼쪽과 거울처럼) 점선이 엇갈리지 않게 함
      const SC = .9;
      const mkIn = (key, x, label, y = 640) => {
        const p = person(x, y, { s: SC, label, shirt: SHIRT.in1, onClick: () => { v[key] ^= 1; sfx.tick(); update(); } });
        ins.push([p, key, wire(waist(p), ends[ins.length], 0)]);
      };
      const mkOut = (x, label, shirt, y = 640) => {
        const p = person(x, y, { s: SC, label, shirt });
        outs.push([p, wire(ends[ends.length - (cnot ? 2 : 1) + outs.length], waist(p), 0)]);
      };
      if (not) mkIn('a', 260, 'A');
      else { mkIn('a', 180, 'A'); mkIn('b', 330, 'B'); }
      if (cnot) { mkOut(1010, 'A', SHIRT.in1); mkOut(860, 'B', SHIRT.CNOT); }
      else mkOut(920, `${name} 친구`, SHIRT[name]);
      // 왼쪽 친구의 깃발을 바꾸면 바로 신호가 게이트를 지나 결과가 나옴
      let runId = 0;
      async function update() {
        const id = ++runId;
        ins.forEach(([p, k]) => p.set(v[k]));
        outs.forEach(([p]) => p.set('off'));
        sym.set([...(not ? [v.a] : [v.a, v.b]), ...outs.map(() => '?')]);
        await Promise.all(ins.map(([p, , w]) => pulse(w, colorOf(p.state))));
        if (my !== token || id !== runId) return;
        const r = gateRun(name, v.a, v.b), o = r.slice(not ? 1 : 2);
        sym.set(r);
        await Promise.all(outs.map(([, w], i) => pulse(w, colorOf(o[i]))));
        if (my !== token || id !== runId) return;
        outs.forEach(([p], i) => p.set(o[i])); sfx.click();
      }
      update();
    }

    // ---------- 3. 사람 계산기: 두 자리 덧셈 (강의 그림) ----------
    function sceneAdder() {
      const my = token, s = .48, v = { a: 3, b: 1 };
      const X0 = 420, X1 = 650, X2 = 880, X3 = 1105; // 왼쪽은 세로셈, 오른쪽은 사람 회로
      layer.setAttribute('transform', 'translate(0 -60)'); // 위쪽 제목 없이 전체를 위로
      const o = { s, digitSide: true, small: true };
      const P = {
        a1: person(X0, 260, { ...o, shirt: SHIRT.in1, label: 'A의 1의 자리', onClick: () => tog('a1') }),
        b1: person(X0, 395, { ...o, shirt: SHIRT.in1, label: 'B의 1의 자리', onClick: () => tog('b1') }),
        a2: person(X0, 545, { ...o, shirt: SHIRT.in2, label: 'A의 2의 자리', onClick: () => tog('a2') }),
        b2: person(X0, 680, { ...o, shirt: SHIRT.in2, label: 'B의 2의 자리', onClick: () => tog('b2') }),
        s1: person(X1, 260, { ...o, shirt: SHIRT.XOR }),
        c1: person(X1, 395, { ...o, shirt: SHIRT.AND, label: 'AND' }),
        x2: person(X1, 545, { ...o, shirt: SHIRT.XOR, label: 'XOR' }),
        c2: person(X1, 680, { ...o, shirt: SHIRT.AND, label: 'AND' }),
        s2: person(X2, 395, { ...o, shirt: SHIRT.XOR }),
        c3: person(X2, 545, { ...o, shirt: SHIRT.AND, label: 'AND' }),
        s3: person(X3, 450, { ...o, shirt: SHIRT.OR })
      };
      const ROLE = {
        a1: 'A의 1의 자리 숫자를 들어요 · 누르면 바뀜', b1: 'B의 1의 자리 숫자를 들어요 · 누르면 바뀜',
        a2: 'A의 2의 자리 숫자를 들어요 · 누르면 바뀜', b2: 'B의 2의 자리 숫자를 들어요 · 누르면 바뀜',
        s1: '하나만 올리면 올려요 → 1의 자리 답', c1: '둘 다 올리면 올려요 → 2의 자리로 받아올림',
        x2: '하나만 올리면 올려요 → 2의 자리끼리 더한 값', c2: '둘 다 올리면 올려요 → 4의 자리로 받아올림',
        s2: '둘 중 하나만 올리면 올려요 → 2의 자리 답', c3: '둘 다 올리면 올려요 → 4의 자리로 받아올림',
        s3: '하나라도 올리면 올려요 → 4의 자리 답'
      };
      Object.entries(ROLE).forEach(([k, t]) => tipOn(P[k].g, t));
      // 답을 든 친구 세 명: 금빛 조명 아래 서 있음
      [['s1', '1의 자리 답 · XOR'], ['s2', '2의 자리 답 · XOR'], ['s3', '4의 자리 답 · OR']].forEach(([k, t]) => {
        const [x, y] = P[k].at;
        layer.insertBefore(el('ellipse', { cx: x, cy: y + 3, rx: 62, ry: 15, fill: 'url(#gSpot)' }), layer.firstChild);
        layer.insertBefore(el('path', { d: `M${x - 16} ${y - 150} L${x + 16} ${y - 150} L${x + 58} ${y + 4} L${x - 58} ${y + 4} Z`, fill: 'url(#gCone)' }), layer.firstChild);
        text(layer, x, y + 22, t, 'tag sub', { fill: FLAG });
      });
      const W = (f, t) => { const [x1, y1] = waist(P[f]), [x2, y2] = waist(P[t]); return [wire([x1 + 22, y1], [x2 - 32, y2]), f]; };
      const L1 = [W('a1', 's1'), W('b1', 's1'), W('a1', 'c1'), W('b1', 'c1'), W('a2', 'x2'), W('b2', 'x2'), W('a2', 'c2'), W('b2', 'c2')];
      const L2 = [W('c1', 's2'), W('x2', 's2'), W('c1', 'c3'), W('x2', 'c3')];
      // 맨 아래 AND 올림 → 답 4의 자리: 가운데 AND 친구와 겹치지 않게 아래로 돌아서 감
      const elbow = (f, t) => {
        const [x1, y1] = waist(P[f]), [x2, y2] = waist(P[t]);
        const path = el('path', { d: `M${x1 + 22} ${y1} H${X2 + 40} L${x2 - 28} ${y2 + 34}`, class: 'wire' });
        layer.insertBefore(path, layer.firstChild);
        return [path, f];
      };
      const L3 = [W('c3', 's3'), elbow('c2', 's3')];
      // 오른쪽 위: 이진법 세로셈 (강의 그림과 같은 모양), 아래: 십진법
      const CX = { 4: 140, 2: 210, 1: 280 }, PURPLE = '#a78ce0';
      text(layer, 210, 250, '이진법', 'tag');
      [[4, '#9d988d'], [2, PURPLE], [1, '#f4f1ea']].forEach(([n, c]) => text(layer, CX[n], 290, `${n}의 자리`, 'tag sub', { fill: c }));
      const cell = (n, y) => text(layer, CX[n], y, '', 'sum', { style: 'font-size:42px' });
      const C = { a2: cell(2, 350), a1: cell(1, 350), b2: cell(2, 410), b1: cell(1, 410), s3: cell(4, 485), s2: cell(2, 485), s1: cell(1, 485) };
      text(layer, 110, 350, 'A', 'tag', { fill: '#9d988d' }); text(layer, 110, 410, 'B', 'tag', { fill: '#9d988d' });
      text(layer, 66, 408, '+', 'sum', { fill: '#f4f1ea', style: 'font-size:40px' });
      el('line', { x1: 50, x2: 310, y1: 428, y2: 428, stroke: '#f4f1ea', 'stroke-width': 3 }, layer);
      text(layer, 210, 560, '십진법', 'tag');
      const dec = text(layer, 210, 610, '', 'sum', { style: 'font-size:38px' });
      const note = text(layer, 210, 660, '', 'tag sub');
      const putIn = (k, b) => { C[k].textContent = b; C[k].setAttribute('fill', k.endsWith('2') ? PURPLE : '#f4f1ea'); };
      let runId = 0;
      const bits = () => adder2(v.a, v.b);
      function ask() {
        runId++;
        const r = bits();
        ['a1', 'b1', 'a2', 'b2'].forEach(k => { P[k].set(r[k]); P[k].gone(false); });
        ['s1', 'c1', 'x2', 'c2', 's2', 'c3', 's3'].forEach(k => P[k].set('off'));
        ['s1', 's2', 's3'].forEach(k => { C[k].textContent = '?'; C[k].setAttribute('fill', '#f4f1ea'); });
        dec.textContent = `${v.a} + ${v.b} = ?`; dec.setAttribute('fill', '#f4f1ea');
        note.textContent = '';
      }
      function tog(k) {
        v[k[0]] ^= 1 << (+k[1] - 1); sfx.tick(); ask();
        putIn(k, bits()[k]);
      }
      async function run(fast = false) {
        const id = ++runId, r = bits(), ms = fast ? 300 : 650;
        for (const [ws, outs] of [[L1, ['s1', 'c1', 'x2', 'c2']], [L2, ['s2', 'c3']], [L3, ['s3']]]) {
          await Promise.all(ws.map(([w, f]) => pulse(w, colorOf(P[f].state), ms)));
          if (my !== token || id !== runId) return false;
          // 답을 든 친구가 깃발을 드는 순간, 세로셈 답 줄의 그 자리도 함께 나옴
          outs.forEach(k => { P[k].set(r[k]); if (k[0] === 's') { C[k].textContent = r[k]; C[k].setAttribute('fill', r[k] ? FLAG : '#8a857b'); } }); sfx.tick();
          await wait(fast ? 100 : 250);
        }
        dec.textContent = `${v.a} + ${v.b} = ${v.a + v.b}`; dec.setAttribute('fill', FLAG);
        return true;
      }
      // 오른쪽 위 시동 단추
      const go1 = document.createElement('button');
      go1.type = 'button'; go1.className = 'start'; go1.setAttribute('aria-label', '계산 시작');
      go1.innerHTML = '<span><b>시작</b><small>START</small></span>';
      go1.addEventListener('click', async () => { audio(); ask(); if (await run()) sfx.click(); }); // 늘 누를 수 있음. 누를 때마다 처음부터 다시 계산
      stage.appendChild(go1); extras.push(go1);
      // 단추를 '답 4의 자리' 친구 이름표 바로 아래에 둠 (화면 크기가 바뀌어도 따라감)
      const placeStart = () => {
        if (!go1.isConnected) return removeEventListener('resize', placeStart);
        const pt = svg.createSVGPoint(); pt.x = P.s3.at[0]; pt.y = P.s3.at[1] + 48;
        const q = pt.matrixTransform(layer.getScreenCTM()), r = stage.getBoundingClientRect();
        go1.style.left = `${q.x - r.left}px`; go1.style.top = `${q.y - r.top}px`;
      };
      placeStart(); addEventListener('resize', placeStart);
      ask();
      ['a1', 'b1', 'a2', 'b2'].forEach(k => putIn(k, bits()[k]));
    }

    // ---------- 4. 버튼 계산기: 0~3 사칙연산을 게이트로 ----------
    // 게이트 한 줄: [이름, 종류, 입력1, 입력2, 몇째 줄, 높이]. a0·a1·b0·b1 = A·B의 1의 자리·2의 자리 깃발
    // 버튼 계산기 입력 줄: 사람 허리 높이를 같은 간격(110)으로. 더하기 첫째 줄 게이트도 이 높이에 맞춤
    const EDIT = new URLSearchParams(location.search).has('edit');
    const LOOP = { top: 190, bot: 700 }; // 나누기 되풀이 줄: 위로 도는 줄 높이 · 아래로 도는 줄 높이
    const ROWS = [['a0', 'A 1의 자리', 255, SHIRT.in1], ['b0', 'B 1의 자리', 380, SHIRT.in2], ['a1', 'A 2의 자리', 490, SHIRT.in1], ['b1', 'B 2의 자리', 610, SHIRT.in2]];
    const CIRCUITS = {
      '+': { gates: [['s0', 'XOR', 'a0', 'b0', 1, 270, 330], ['c0', 'AND', 'a0', 'b0', 1, 380], ['x1', 'XOR', 'a1', 'b1', 1, 490], ['c1', 'AND', 'a1', 'b1', 1, 600], ['s1', 'XOR', 'c0', 'x1', 2, 395, 525], ['c2', 'AND', 'c0', 'x1', 2, 475, 525], ['s2', 'OR', 'c2', 'c1', 3, 545, 680]],
        out: ['s0', 's1', 's2'], how: 'XOR(하나만 올렸니?)가 그 자리 답을, AND(둘 다 올렸니?)가 받아올림을 만들어요' },
      '-': { gates: [['d0', 'XOR', 'a0', 'b0', 1, 260, 325], ['n0', 'NOT', 'a0', null, 1, 360, 325], ['x1', 'XOR', 'a1', 'b1', 1, 550, 325], ['br', 'AND', 'n0', 'b0', 2, 420, 490], ['d1', 'XOR', 'br', 'x1', 3, 500, 645]], outPos: { d0: [815, 300], d1: [820, 640] },
        out: ['d0', 'd1'], how: '자리 답은 덧셈처럼 XOR, 받아내림은 "위는 0, 아래는 1이니?"를 NOT과 AND로 물어요' },
      '*': { gates: [['p0', 'AND', 'a0', 'b0', 1, 270, 330], ['m1', 'AND', 'a1', 'b0', 1, 365, 330], ['m2', 'AND', 'a0', 'b1', 1, 490, 330], ['m3', 'AND', 'a1', 'b1', 1, 585, 330], ['p1', 'XOR', 'm1', 'm2', 2, 375, 500], ['k', 'AND', 'm1', 'm2', 2, 475, 500], ['p2', 'XOR', 'k', 'm3', 3, 490, 665], ['p3', 'AND', 'k', 'm3', 3, 605, 665]],
        out: ['p0', 'p1', 'p2', 'p3'], how: '한 자리끼리 곱은 AND 하나면 돼요(1×1만 1). 나온 조각들을 XOR·AND로 더해요' }
    };
    const GATE_FN = { AND, OR, XOR, NOT };
    function runCircuit(op, a, b) {
      const v = { a0: a & 1, a1: a >> 1, b0: b & 1, b1: b >> 1 };
      for (const [id, kind, i1, i2] of CIRCUITS[op].gates) v[id] = GATE_FN[kind](v[i1], v[i2]);
      return v;
    }
    const circuitValue = (op, a, b) => { const v = runCircuit(op, a, b); return CIRCUITS[op].out.reduce((s, id, i) => s + (v[id] << i), 0); };
    for (let a = 0; a < 4; a++) for (let b = 0; b < 4; b++) console.assert(circuitValue('+', a, b) === a + b && circuitValue('*', a, b) === a * b && (a < b || circuitValue('-', a, b) === a - b), '사칙연산 회로 오류');
    // 게이트 모양만 작게 (나눗셈 그림의 빼기 회로 상자 안)
    const GPATH = { AND: 'M-40 -42 H2 A42 42 0 0 1 2 42 H-40 Z', OR: 'M-46 -42 Q8 -42 44 0 Q8 42 -46 42 Q-28 0 -46 -42 Z', XOR: 'M-38 -42 Q14 -42 46 0 Q14 42 -38 42 Q-20 0 -38 -42 Z', NOT: 'M-34 -36 L30 0 L-34 36 Z' };
    function miniGate(parent, name, x, y, k) {
      const g = el('g', { transform: `translate(${x} ${y}) scale(${k})` }, parent);
      el('path', { d: GPATH[name], fill: SHIRT[name], opacity: .9 }, g);
      if (name === 'XOR') el('path', { d: 'M-52 -42 Q-34 0 -52 42', fill: 'none', stroke: SHIRT[name], 'stroke-width': 8 }, g);
      if (name === 'NOT') el('circle', { cx: 40, cy: 0, r: 9, fill: SHIRT[name] }, g);
      tipOn(g, GATES[name]);
      return g;
    }

    function sceneCalc() {
      const my = token, COLX = { 1: 330, 2: 500, 3: 650 };
      const calc = document.createElement('div'); calc.className = 'calc';
      calc.innerHTML = `<div class="brand"><span>깃발 계산기</span><span class="solar"></span></div>
        <div class="lcd"><small id="expr"></small><strong id="disp">0</strong></div>
        <div class="keys">${['0', '1', '2', '3', '+', '−', '×', '÷', 'C', '='].map(k => `<button type="button" data-k="${k}" class="${'÷×−+'.includes(k) ? 'op' : k === '=' ? 'eq' : k === 'C' ? 'clr' : ''}">${k}</button>`).join('')}</div>
        <div class="limit">깃발 2개로 쓸 수 있는 0~3까지</div>`;
      stage.appendChild(calc); extras.push(calc);
      layer.setAttribute('transform', 'translate(0 -10)'); // 제목과 그림 전체 높이 (장면 목록과 떨어지게 살짝만 위로)
      // 계산기를 그림 오른쪽 빈자리(가로 910~1170)에 맞춰 놓고, 그림과 같은 비율로 줄이고 늘림
      const place = () => {
        if (!calc.isConnected) return removeEventListener('resize', place);
        const m = svg.getScreenCTM(), r = stage.getBoundingClientRect();
        calc.style.left = `${m.e + 1040 * m.a - r.left}px`; calc.style.top = `${m.f + 460 * m.d - r.top}px`;
        calc.style.transform = `translate(-50%, -50%) scale(${m.a * 260 / 330})`;
      };
      place(); addEventListener('resize', place);
      const OPS = { '+': '+', '−': '-', '×': '*', '÷': '/' };
      let a = 0, op = null, b = null, done = false, runId = 0, cg = null, view, drawnDiv = false; // 처음엔 C 누른 것처럼 0
      const stale = id => my !== token || id !== runId;
      const bit = (v, k) => (v >> +k[1]) & 1;
      // 휘어진 신호 줄 (회로 그림 맨 아래 층에 깔림)
      const link = ([x1, y1], [x2, y2]) => { const m = (x1 + x2) / 2, p = el('path', { d: `M${x1} ${y1} C${m} ${y1} ${m} ${y2} ${x2} ${y2}`, class: 'wire' }); cg.insertBefore(p, cg.firstChild); return p; };
      const inputs = rows => Object.fromEntries(rows.map(([id, label, y, shirt, px = 120]) => {
        const p = person(px, y, { s: .42, digitSide: true, small: true, label, shirt }), [x, wy] = waist(p);
        return [id, { p, at: [x + 22, wy] }];
      }));

      // 주소 끝에 ?edit 를 붙이면 게이트를 마우스로 끌어 옮길 수 있음. 옮긴 값은 아래 상자에 나옴
      let pane;
      if (EDIT) {
        pane = document.createElement('textarea'); pane.readOnly = true;
        pane.className = 'editpane'; pane.title = '마우스를 올리면 펼쳐져요';
        stage.appendChild(pane); extras.push(pane);
      }
      const showGates = () => {
        if (!pane) return;
        const o = OPS[op] || '+';
        const c = o === '/' ? '-' : o;
        pane.value = `'${c}': [\n` + CIRCUITS[c].gates.map(t => '  ' + JSON.stringify(t)).join(',\n') + '\n]\n답 사람: ' + JSON.stringify(CIRCUITS[c].outPos ?? {}) + '\n입력 사람: ' + JSON.stringify(ROWS.map(r => [r[0], r[2], r[4] ?? 120])) + '\n되풀이 줄: ' + JSON.stringify(LOOP);
      };
      function dragGate(g, x0, y0, put) {
        g.style.cursor = 'move';
        g.addEventListener('pointerdown', e => {
          e.preventDefault();
          const at = ev => { const q = svg.createSVGPoint(); q.x = ev.clientX; q.y = ev.clientY; return q.matrixTransform(layer.getScreenCTM().inverse()); };
          const p0 = at(e);
          const move = ev => { const p = at(ev), r = v => Math.round(v / 5) * 5; put(r(x0 + p.x - p0.x), r(y0 + p.y - p0.y)); draw(); };
          const up = () => { removeEventListener('pointermove', move); removeEventListener('pointerup', up); };
          addEventListener('pointermove', move); addEventListener('pointerup', up);
        });
      }

      // 더하기·빼기·곱하기: 깃발 → 게이트 → 게이트 → 답 깃발
      // A = 위쪽 수 이름, OUT = 답 사람 이름 (나누기에서는 '남은 수', '뺀 결과'로 바꿔 씀)
      function circuitView(o, A = 'A', OUT = '답') {
        const C = CIRCUITS[o], gs = [];
        // ROWS 한 줄 = [이름, 이름표, 허리 높이, 옷 색, 가로 위치(없으면 120)]
        const src = inputs(ROWS.map(([id, label, w, shirt, px]) => [id, label.replace('A', A), w + 40, shirt, px])); // 사람 허리 높이 = 줄 높이
        if (EDIT) ROWS.forEach(r => dragGate(src[r[0]].p.g, r[4] ?? 120, r[2] + 40, (nx, ny) => { r[4] = nx; r[2] = ny - 40; }));
        for (const t of C.gates) {
          const [id, kind, i1, i2, col, y, x = COLX[col]] = t; // 7번째 값 = 가로 위치 (없으면 그 줄 기본값)
          const sym = gateSymbol(cg, kind, x, y, .6);
          text(cg, x, y + 44, kind, 'tag sub', { fill: SHIRT[kind] });
          if (EDIT) dragGate(sym.g, x, y, (nx, ny) => { t[6] = nx; t[5] = ny; });
          const ins = (kind === 'NOT' ? [i1] : [i1, i2]).map((s, j) => [link(src[s].at, sym.ends[j]), s]);
          src[id] = { at: sym.ends[ins.length] }; gs.push({ id, col, sym, ins });
        }
        const outs = C.out.map((id, i) => {
          // 답 사람 자리: C.outPos 에 적어 두면 그 자리, 없으면 이어진 게이트 높이를 따라감
          const y = src[id].at[1], [px, py] = C.outPos?.[id] ?? [820, y + 40];
          const p = person(px, py, { s: .42, digitSide: true, small: true, label: `${OUT} ${2 ** i}의 자리`, shirt: SHIRT.plain });
          if (EDIT) dragGate(p.g, px, py, (nx, ny) => { (C.outPos ??= {})[id] = [nx, ny]; });
          return { id, p, w: link(src[id].at, [px - 30, py - 40]) };
        });
        return {
          how: C.how, n: C.gates.length,
          src, outs,
          set(x = a, y = b) {
            const v = runCircuit(o, x, y ?? 0);
            ['a0', 'a1'].forEach(k => src[k].p.set(v[k])); ['b0', 'b1'].forEach(k => src[k].p.set(y == null ? 'ask' : v[k]));
            gs.forEach(g => g.sym.set([...g.ins.map(() => ''), ''])); outs.forEach(x => x.p.set('off'));
          },
          // 신호가 한 줄씩 게이트를 지나감
          async run(id, x = a, y = b) {
            const v = runCircuit(o, x, y);
            for (const col of [1, 2, 3]) {
              const now = gs.filter(g => g.col === col);
              await Promise.all(now.flatMap(g => g.ins.map(([w, s]) => pulse(w, v[s] ? FLAG : LOW, 550))));
              if (stale(id)) return false;
              now.forEach(g => g.sym.set([...g.ins.map(([, s]) => v[s]), v[g.id]])); sfx.tick();
            }
            await Promise.all(outs.map(x => pulse(x.w, v[x.id] ? FLAG : LOW, 550)));
            if (stale(id)) return false;
            outs.forEach(x => x.p.set(v[x.id])); return true;
          }
        };
      }

      // 나누기: 빼기 회로로 B를 몇 번 뺄 수 있는지 셈. 뺀 결과는 '남은 수'로 되돌아감
      // 나누기: 빼기 회로(− 화면과 같은 그림)를 되풀이. 뺀 결과가 다시 '남은 수'로 돌아가고, 뺀 횟수가 몫
      function divideView() {
        const v = circuitView('-', '남은 수', '뺀 결과');
        // 되풀이 줄: 뺀 결과 → 오른쪽으로 나와 아래로 돌아 → 왼쪽에서 다시 '남은 수' 사람에게 들어감
        const [ox, o0] = waist(v.outs[0].p), o1 = waist(v.outs[1].p)[1], [ix, i0] = waist(v.src.a0.p), i1 = waist(v.src.a1.p)[1];
        const RX = ox + 60, BOT = LOOP.bot, LX = 22, wireP = d => { const p = el('path', { d, class: 'wire' }); cg.insertBefore(p, cg.firstChild); return p; };
        // 1의 자리 → 1의 자리는 위로, 2의 자리 → 2의 자리는 아래로 돌아감 (두 줄이 만나지 않음)
        const TOP = LOOP.top, loops = [[o0, i0, TOP, 'top'], [o1, i1, BOT, 'bot']].map(([oy, iy, ty, key]) => {
          const d = `M${ox + 25} ${oy} H${RX} V${ty} H${LX} V${iy} H${ix - 30}`;
          // 편집 때: 줄 위에 안 보이는 굵은 손잡이를 깔아서 위아래로 끌 수 있게
          if (EDIT) dragGate(el('path', { d, fill: 'none', stroke: 'transparent', 'stroke-width': 16, style: 'cursor:ns-resize' }, cg), 0, ty, (nx, ny) => { LOOP[key] = ny; });
          return wireP(d);
        });
        [i0, i1].forEach(y => el('path', { d: `M${ix - 42} ${y - 8} L${ix - 30} ${y} L${ix - 42} ${y + 8}`, fill: 'none', stroke: FLAG, 'stroke-width': 3, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, cg));
        text(cg, (LX + RX) / 2, BOT + 28, '↺ 뺀 결과는 남은 수로 돌아가요 · 남은 수가 B보다 크거나 같으면 또 빼요', 'tag sub', { fill: FLAG });
        // 가운데 아래 두 줄: 지금 하는 일 / 끝났을 때 몫·나머지 풀이
        const judge = text(cg, 450, 630, '', 'tag', { fill: FLAG }), why = text(cg, 450, 668, '', 'tag');
        const eul = n => n === 2 ? '를' : '을'; // 0영을 1일을 2이를 3삼을
        return {
          set() { v.set(); judge.textContent = ''; why.textContent = ''; },
          async run(id) {
            let rem = a, n = 0;
            for (;;) {
              v.set(rem, b);
              if (rem < b) {
                judge.textContent = `남은 수 ${rem}에서는 ${b}${eul(b)} 더 못 빼요`;
                why.textContent = `${b}${eul(b)} ${n}번 뺐어요 → 몫 ${n}, 나머지 ${rem}`; sfx.tick(); return true;
              }
              judge.textContent = `${n + 1}번째 빼기: ${rem} − ${b}`;
              if (!(await v.run(id, rem, b))) return false;
              await Promise.all(loops.map((w, i) => pulse(w, ((rem - b) >> i) & 1 ? FLAG : LOW, 700)));
              if (stale(id)) return false;
              rem -= b; n++; sfx.tick();
            }
          }
        };
      }


      function draw() {
        runId++;
        const o = OPS[op] || '+';
        // 회로를 새로 그려도 같은 모양이면 사람 팔 높이를 이어받음 (+ 만 눌렀을 때 깃발을 다시 올리지 않게)
        const arms = cg && (o === '/') === drawnDiv ? people.filter(p => cg.contains(p.g)).map(p => p.a) : [];
        if (cg) { people = people.filter(p => !cg.contains(p.g)); cg.remove(); }
        cg = el('g', { transform: o === '/' ? 'translate(0 -40)' : '' }, layer); drawnDiv = o === '/'; // 나누기는 설명 줄이 없어 그림을 더 위로
        const saved = layer;
        layer = cg; view = o === '/' ? divideView() : circuitView(o); layer = saved;
        people.filter(p => cg.contains(p.g)).forEach((p, i) => { if (arms[i] != null) p.a = arms[i]; });
        view.set(); showGates();
        $('expr').textContent = op ? `${a} ${op}` : '';
        $('disp').textContent = b ?? a;
        calc.querySelectorAll('.op').forEach(k => k.classList.toggle('on', k.dataset.k === op && b == null));
        if (o === '/') headline(`${a} ÷ ${b ?? '?'} = ?`); // 풀이(몇 번 뺐는지)는 그림 아래 문장이 맡음
        else headline(op ? `${a} ${op} ${b ?? '?'} = ?` : '수를 누르고 + − × ÷ 를 골라 보세요', view.how, `이 회로에 든 게이트 ${view.n}개`);
      }
      function refuse(d, why) { $('disp').textContent = d; $('expr').textContent = `${a} ${op} ${b}`; headline(d, why); }
      async function equals() {
        if (!op || b == null) return;
        const o = OPS[op], qt = Math.floor(a / b), rm = a % b;
        if (o === '/' && b === 0) return refuse('못 나눠요', '0으로는 나눌 수 없어요');
        if (o === '-' && a < b) return refuse('못 빼요', '작은 수에서 큰 수를 빼면 0보다 작아져요. 이 계산기는 0~3만 써요');
        draw(); const id = runId;
        $('expr').textContent = `${a} ${op} ${b} =`;
        if (!(await view.run(id))) return;
        const res = { '+': a + b, '-': a - b, '*': a * b, '/': `몫 ${qt}, 나머지 ${rm}` }[o];
        if (o === '/') $('disp').innerHTML = `<i>몫:</i>${qt}<i>나머지:</i>${rm}`; else $('disp').textContent = res;
        H[0].textContent = `${a} ${op} ${b} = ${res}`; sfx.click(); done = true;
      }
      calc.addEventListener('click', e => {
        const k = e.target.closest('button')?.dataset.k; if (!k) return;
        audio(); sfx.tick();
        if (k === '=') return equals();
        if (done) { if (!OPS[k]) op = null; b = null; done = false; }
        if (k === 'C') { a = 0; op = null; b = null; }
        else if (OPS[k]) { op = k; b = null; }
        else if (!op) a = +k; else b = +k;
        draw();
      });
      document.addEventListener('keydown', function onKey(e) {
        if (my !== token) return document.removeEventListener('keydown', onKey);
        const map = { '/': '÷', '*': '×', '-': '−', '+': '+', Enter: '=', '=': '=', Escape: 'C' };
        const k = /^[0-3]$/.test(e.key) ? e.key : map[e.key];
        const key = k && calc.querySelector(`button[data-k="${k}"]`);
        if (key) { e.preventDefault(); key.classList.add('press'); setTimeout(() => key.classList.remove('press'), 120); key.click(); }
      });
      draw();
    }

    // ---------- 6. 깃발과 큐비트: 자물쇠 비밀번호 찾기 (깃발은 하나씩, 양자는 그로버 방식) ----------
    // 연습 문제: 선생님이 몰래 정한 비밀번호. 양자 컴퓨터는 모르고, 자물쇠(검사 회로)만 넣은 번호가 맞는지 앎
    // 자물쇠 통과 ≠ 확인: 맞는 줄의 막대를 몰래 뒤집을 뿐, 결과를 내보내지 않아 중첩이 그대로 남음
    // 양자 쪽: 줄마다 '크기'(진폭) a. 확인하면 그 줄이 나올 가능성 = a².
    //  자물쇠 통과 = 열리는 줄의 a를 거꾸로(-a), 키우기 = 모든 a를 평균선 기준으로 뒤집기(2·평균 - a)
    const groverMark = (a, t) => a.map((x, i) => i === t ? -x : x);
    const groverGrow = a => { const m = a.reduce((s, x) => s + x, 0) / a.length; return a.map(x => 2 * m - x); };
    { // 스스로 점검: 3큐비트에서 두 번 하면 정답 가능성 약 94.5%
      let a = Array(8).fill(1 / Math.sqrt(8));
      for (let k = 0; k < 2; k++) a = groverGrow(groverMark(a, 5));
      console.assert(Math.abs(a[5] ** 2 - .9453) < .001, '그로버 계산 오류');
    }
    // 숫자 뒤 '을/를': 영·일·삼·육·칠은 받침이 있어 '을', 이·사·오는 '를'
    const eul = n => [2, 4, 5].includes(n) ? '를' : '을';
    function sceneQuantum() {
      const my = token, DIM = '#3d3a35';
      H[1].style.display = H[2].style.display = 'none'; // 6번은 큰 제목 한 줄만
      layer.setAttribute('transform', 'translate(0 -30)'); // 아래 단추와 떨어지게 전체를 위로
      H[0].setAttribute('y', 152); // 큰 제목만 아래 그림 쪽으로 내림 (위 장면 목록과 떨어지게)
      dockAt(632); // 단추 줄 높이를 트랜지스터 장면과 같게
      const CL = 250, CR = 850; // 왼쪽(깃발)·오른쪽(양자) 가운데. 자물쇠가 오른쪽에 붙어도 화면 가운데에 오게 왼쪽으로 당김
      el('line', { x1: 575, x2: 575, y1: 215, y2: 660, stroke: 'rgba(244,241,234,.12)', 'stroke-width': 2 }, layer);
      // 한쪽 = 제목 + 친구 3명 + 8가지 수 목록
      function side(cx, title, shirt) {
        text(layer, cx, 236, title, 'tag', { style: 'font-size:28px' });
        const sub = text(layer, cx, 266, '', 'tag sub');
        const P = [0, 1, 2].map(i => person(cx - 100 + i * 100, 400, { s: .55, digit: false, shirt }));
        // 한 줄 = 세 친구 깃발 아래에 0·1, 오른쪽 끝에 십진법 수
        const rows = [0, 1, 2, 3, 4, 5, 6, 7].map(v => {
          const g = el('g', { style: `fill: ${DIM}; transition: fill .3s, opacity .5s` }, layer);
          bin(v, 3).split('').forEach((d, i) => text(g, cx - 100 + i * 100, 448 + v * 28, d, 'tbl', { style: 'font-size:24px' }));
          text(g, cx + 175, 448 + v * 28, `= ${v}`, 'tbl', { 'text-anchor': 'start', style: 'font-size:24px' });
          return g;
        });
        const flags = v => P.forEach((p, i) => p.set((v >> (2 - i)) & 1));
        return { sub, P, rows, flags };
      }
      const L = side(CL, '고전 컴퓨터', SHIRT.in1), Q = side(CR, '양자 컴퓨터', SHIRT.in2);
      // 친구들 오른쪽에 잠긴 자물쇠. 비밀번호가 맞으면 고리가 들리며 '찰칵' 풀림
      function padlock(x, y) {
        const g = el('g', { transform: `translate(${x} ${y}) scale(1.15)` }, layer);
        const lockG = g; // 움찔할 때 이 묶음을 살짝 흔듦
        // 고리: 왼쪽 다리는 길어서 몸통 속 깊이(36)까지, 오른쪽 다리는 짧아서 몸통 윗부분(8)까지만 꽂힘. 몸통이 다리 끝을 가림
        const hook = el('path', { d: 'M-17 36 V-20 A17 17 0 0 1 17 -20 V8', fill: 'none', stroke: '#c9c4b8', 'stroke-width': 8, 'stroke-linecap': 'round' }, g);
        const body = el('rect', { x: -28, y: 0, width: 56, height: 46, rx: 8, fill: '#b98f3e', stroke: '#6e521c', 'stroke-width': 2, style: 'transition: fill .3s' }, g);
        el('rect', { x: -24, y: 3, width: 48, height: 7, rx: 3, fill: 'rgba(255,255,255,.2)' }, g); // 윗면 빛
        el('circle', { cx: 0, cy: 19, r: 6, fill: '#3b2c10' }, g); el('path', { d: 'M-3 21 H3 L2 34 H-2 Z', fill: '#3b2c10' }, g); // 열쇠 구멍
        // k: 0 = 잠김, 1 = 열림. 고리가 곧게 위로 튀어 올라 짧은 다리만 빠짐 (긴 다리는 몸통에 남음, 기울지 않음)
        const pose = k => hook.setAttribute('transform', `translate(0 ${-24 * (1 - (1 - k) ** 3)})`); // 24 올라가면 짧은 다리 끝이 몸통 위로 뚜렷이 떨어지고, 긴 다리(36)는 몸통 속에 남음
        return {
          open() {
            (sfx.clack || sfx.click)(); body.setAttribute('fill', FLAG); // 예전 소리 파일이 남아 있어도 열리게
            const t0 = performance.now(), step = now => { const k = Math.min(1, (now - t0) / 160); pose(k); if (k < 1 && !stale()) requestAnimationFrame(step); };
            requestAnimationFrame(step);
          },
          close() { pose(0); body.setAttribute('fill', '#b98f3e'); },
          // 움찔: 맞는 번호가 지나가면 자물쇠가 알아채고 살짝 덜컹 (열리지는 않음)
          twitch() {
            (sfx.rattle || sfx.tick)(); // 예전 소리 파일이 남아 있어도 멈추지 않게
            const base = `translate(${x} ${y}) scale(1.15)`, t0 = performance.now(), step = now => {
              const t = Math.min(1, (now - t0) / 450);
              lockG.setAttribute('transform', `${base} rotate(${7 * Math.sin(t * Math.PI * 6) * (1 - t)} 0 46)`); pose(.12 * Math.sin(Math.PI * t));
              if (t < 1 && !stale()) requestAnimationFrame(step); else { lockG.setAttribute('transform', base); pose(0); }
            };
            requestAnimationFrame(step);
          }
        };
      }
      L.lock = padlock(CL + 210, 345); Q.lock = padlock(CR + 210, 345);
      // 양자 쪽 줄마다 크기 막대: 가운데 세로선이 0, 오른쪽 = 바른 크기, 왼쪽 = 거꾸로 뒤집힌 크기
      const Z = CR - 188, SC = 62, YR = v => 440 + v * 28;
      el('line', { x1: Z, x2: Z, y1: 424, y2: 650, stroke: 'rgba(244,241,234,.35)', 'stroke-width': 1.5 }, layer);
      const qbars = [0, 1, 2, 3, 4, 5, 6, 7].map(v => el('rect', { x: Z, y: YR(v) - 7, width: 0, height: 14, rx: 2, fill: '#8f74c9', style: 'transition: x .6s, width .6s, fill .3s' }, layer));
      const avg = el('line', { x1: Z, x2: Z, y1: 420, y2: 654, stroke: FLAG, 'stroke-width': 2, 'stroke-dasharray': '5 5', opacity: 0, style: 'transition: opacity .3s' }, layer);
      const avgT = text(layer, Z, 414, '평균', 'tag sub', { fill: FLAG, opacity: 0, style: 'transition: opacity .3s' });
      let ans = 5, amp = null, step = 0, busy = false, lDone = false;
      const SPD = .3; // 양자 쪽 기다림 배수 (작을수록 빠름)
      const stale = () => my !== token;
      const lock = fn => async () => { if (busy) return; busy = true; await fn(); busy = false; };
      // 크기 a를 막대와 줄 밝기로 (밝기 = 나올 가능성 a²)
      function paintQ() {
        amp.forEach((a, v) => {
          const w = Math.abs(a) * SC;
          qbars[v].setAttribute('x', a < 0 ? Z - w : Z); qbars[v].setAttribute('width', w);
          qbars[v].setAttribute('fill', a < 0 ? '#ff6a55' : a > .6 ? FLAG : '#8f74c9');
          Q.rows[v].style.fill = '#f4f1ea'; Q.rows[v].style.opacity = .15 + .85 * Math.min(1, a * a * 2.5);
        });
      }
      const showAvg = on => { const m = amp.reduce((s, x) => s + x, 0) / 8; avg.setAttribute('x1', Z + m * SC); avg.setAttribute('x2', Z + m * SC); avgT.setAttribute('x', Z + m * SC); avg.setAttribute('opacity', on ? 1 : 0); avgT.setAttribute('opacity', on ? 1 : 0); };
      // 자물쇠 통과: 8줄이 한꺼번에 번쩍(하나씩 넣는 게 아님) → 자물쇠가 움찔 → 맞는 줄 막대만 뒤집힘
      async function oracle() {
        Q.rows.forEach(r => { r.style.fill = FLAG; r.style.opacity = 1; });
        Q.lock.twitch(); headline('8개 번호가 한꺼번에 자물쇠를 지나가요');
        await wait(550 * SPD); if (stale()) return;
        amp = groverMark(amp, ans); paintQ(); headline('맞는 번호의 막대만 몰래 뒤집혀요');
      }
      // 양자 단계: 중첩 → 표시 → 키우기 → 표시 → 키우기 → 확인
      const QSTEPS = [
        ['중첩 만들기', () => { amp = Array(8).fill(1 / Math.sqrt(8)); paintQ(); Q.P.forEach(p => p.set('spin')); sfx.rise(); headline('8가지 번호를 한꺼번에 품어요'); }],
        ['자물쇠 통과시키기', oracle],
        ['뒤집힌 줄 키우기', async () => { showAvg(true); headline('평균선을 거울 삼아 반대쪽으로 비춰요'); await wait(900 * SPD); if (stale()) return; amp = groverGrow(amp); paintQ(); sfx.rise(); await wait(700 * SPD); showAvg(false); }],
        ['자물쇠 통과시키기', oracle],
        ['뒤집힌 줄 키우기', async () => { showAvg(true); headline('평균선을 거울 삼아 반대쪽으로 비춰요'); await wait(900 * SPD); if (stale()) return; amp = groverGrow(amp); paintQ(); sfx.rise(); await wait(700 * SPD); showAvg(false); headline(`이제 확인하면 ${Math.round(amp[ans] ** 2 * 100)}% 확률로 비밀번호가 나와요`); }],
        ['확인하기', () => {
          let r = Math.random(), v = 0;
          for (; v < 7 && r > amp[v] ** 2; v++) r -= amp[v] ** 2;
          Q.flags(v); if (v === ans) Q.lock.open(); else sfx.thud(.5);
          Q.rows.forEach((row, k) => { row.style.opacity = k === v ? 1 : .12; row.style.fill = k === v ? FLAG : DIM; });
          Q.sub.textContent = v === ans ? `확인 1번으로 ${v}, 자물쇠가 열렸어요` : `확인 1번으로 ${v}, 안 열렸어요`;
          L.sub.textContent = lDone ? L.sub.textContent : `비밀번호는 ${ans}`; // 이제 공개
          headline(v === ans ? `확인 한 번으로 비밀번호 ${ans}${eul(ans)} 찾았어요` : `이번엔 빗나갔어요. 비밀번호는 ${ans}`);
        }]
      ];
      // 한 번 누르면 중첩 → 자물쇠 → 키우기 → 자물쇠 → 키우기 → 확인을 팍팍팍 빠르게 끝까지 (고전 쪽보다 빨리 끝남)
      const qb = btn('act', '양자 컴퓨터로 찾기', lock(async () => {
        if (step >= QSTEPS.length) return;
        for (; step < QSTEPS.length; step++) { await QSTEPS[step][1](); if (stale()) return; await wait(120); if (stale()) return; }
        qb.disabled = true;
      }));
      btn('act', '고전 컴퓨터로 찾기', lock(async () => {
        if (lDone) return;
        L.rows.forEach(r => r.style.fill = DIM);
        for (let v = 0; v < 8; v++) {
          L.flags(v); if (v) L.rows[v - 1].style.fill = '#77736b';
          L.rows[v].style.fill = FLAG; L.sub.textContent = `번호 ${v}${eul(v)} 자물쇠에 넣어 보는 중`; sfx.tick();
          await wait(550); if (stale()) return;
          if (v === ans) { L.sub.textContent = `${v + 1}번째에 열렸어요. 비밀번호는 ${ans}`; L.lock.open(); break; }
        }
        lDone = true;
        headline(`고전 컴퓨터는 ${ans + 1}번 넣어 봐야 했어요`);
      }));
      function reset() {
        ans = 6; amp = Array(8).fill(0); step = 0; lDone = false; // 비밀번호는 늘 6 (수업에서 같은 결과를 보이려고)
        for (const S of [L, Q]) { S.flags(0); S.lock.close(); S.rows.forEach(r => { r.style.fill = DIM; r.style.opacity = 1; }); }
        qbars.forEach(b => { b.setAttribute('width', 0); b.setAttribute('x', Z); });
        showAvg(false);
        L.sub.textContent = Q.sub.textContent = '자물쇠 비밀번호: ?';
        qb.disabled = false;
        headline('선생님이 몰래 정한 비밀번호(0~7)를 찾아요');
      }
      btn('ghost', '처음부터', () => { if (!busy) reset(); });
      // 단추 순서: 깃발 → 양자 → 처음부터
      dock.insertBefore(dock.children[1], dock.children[0]);
      reset();
    }

    // ---------- 6. 트랜지스터: N형·P형 문, 주변 기기 속 게이트 수 ----------
    // N형은 깃발을 올리면, P형은 내리면 열림
    const doorOpen = (type, x) => (type === 'N') === (x === 1);

    function sceneTransistor(view = 'N') {
      const me = SCENES.findIndex(s => s.run === sceneTransistor);
      dockAt(632); // 그림 바로 아래로 단추 줄을 올림 (주변 기기 그래프도 그 위에서 끝남)
      if (view === 'DEV') deviceView(); else doorView(view === 'P');
      [['N', 'N형 문'], ['P', 'P형 문'], ['DEV', '우리 주변 기기']].forEach(([k, t]) => {
        btn('ghost', t, () => { sfx.tick(); go(me, k); }).classList.toggle('on', k === view);
      });
    }

    // 문 하나 단면: N형은 전자, P형은 구멍(정공)이 지나다님
    function doorView(isP) {
      const my = token, T = layer;
      el('rect', { x: 150, y: 430, width: 900, height: 210, rx: 6, fill: isP ? 'url(#gNsub)' : 'url(#gSub)' }, T);
      text(T, 600, 620, '실리콘', 'tag sub');
      for (const x of [220, 780]) el('path', { d: `M${x} 430 H${x + 200} V495 Q${x + 200} 525 ${x + 170} 525 H${x + 30} Q${x} 525 ${x} 495 Z`, fill: isP ? 'url(#gP)' : 'url(#gN)' }, T);
      const channel = el('rect', { x: 420, y: 431, width: 360, height: 16, fill: FLAG, opacity: 0, style: 'transition: opacity .6s' }, T);
      el('rect', { x: 405, y: 418, width: 390, height: 13, fill: '#cfd8dc', opacity: .5 }, T);
      el('rect', { x: 420, y: 335, width: 360, height: 83, rx: 4, fill: 'url(#gGate)' }, T);
      for (const x of [270, 830]) el('rect', { x, y: 360, width: 100, height: 70, rx: 3, fill: 'url(#gCu)' }, T);
      const signs = [460, 530, 600, 670, 740].map(x => text(T, x, 414, isP ? '−' : '+', 'tag', { fill: isP ? '#5b8fd6' : '#c4473f', 'font-size': 30, opacity: 0 }));
      text(T, 600, 372, '게이트', 'tag', { fill: '#1d1f25' });
      text(T, 600, 396, '길을 여닫는 문', 'tag sub', { fill: '#33363e' });
      text(T, 320, 548, '소스', 'tag'); text(T, 320, 572, isP ? '구멍이 들어오는 곳' : '전자가 들어오는 곳', 'tag sub');
      text(T, 880, 548, '드레인', 'tag'); text(T, 880, 572, isP ? '구멍이 나가는 곳' : '전자가 나가는 곳', 'tag sub');
      const chLbl = text(T, 600, 478, isP ? '구멍이 지나는 길' : '전자가 지나는 길', 'tag sub', { fill: FLAG, opacity: 0, style: 'transition: opacity .6s' });
      const inP = person(130, 300, { s: .6, label: '입력 깃발', shirt: SHIRT.in1, onClick: () => toggle() });
      const outP = person(1075, 300, { s: .6, label: '문이 열렸나?', shirt: SHIRT.plain });
      el('path', { d: 'M160 243 H600 V335', class: 'wire' }, T);
      el('path', { d: 'M880 360 V243 H1045', class: 'wire' }, T);
      el('path', { d: 'M320 360 V292', class: 'wire' }, T);
      text(T, 320, 284, isP ? '전기(+) 연결' : '전자 공급', 'tag sub');
      // 알갱이: 소스·드레인에는 늘 많고, 길이 열리면 소스 → 길 → 드레인으로 흘러감
      const dots = el('g', {}, T);
      const dot = () => el('circle', isP ? { r: 4.5, fill: 'none', stroke: '#f2a38f', 'stroke-width': 2 } : { r: 4.5, fill: '#a9d4ff' }, dots);
      const still = [235, 795].flatMap(x0 => Array.from({ length: 18 }, () => ({ c: dot(), x: x0 + Math.random() * 170, y: 445 + Math.random() * 62, ph: Math.random() * 6 })));
      const PATH = [[320, 482], [425, 439], [775, 439], [880, 482]];
      const segLen = PATH.slice(1).map((p, i) => Math.hypot(p[0] - PATH[i][0], p[1] - PATH[i][1])), total = segLen.reduce((a, b) => a + b);
      const at = p => { let d = p * total, i = 0; while (i < segLen.length - 1 && d > segLen[i]) d -= segLen[i++]; const k = d / segLen[i]; return [PATH[i][0] + (PATH[i + 1][0] - PATH[i][0]) * k, PATH[i][1] + (PATH[i + 1][1] - PATH[i][1]) * k]; };
      const movers = Array.from({ length: 18 }, (_, i) => ({ c: dot(), p: i / 18 }));
      let on = 0;
      const open = () => doorOpen(isP ? 'P' : 'N', on);
      let flow = +open();
      outP.set(+open());
      (function tick(now) {
        if (my !== token) return;
        const t = now / 1000;
        still.forEach(d => { d.c.setAttribute('cx', d.x + Math.sin(t * 2 + d.ph) * 3); d.c.setAttribute('cy', d.y + Math.cos(t * 1.7 + d.ph) * 3); });
        flow += (+open() - flow) * .05;
        movers.forEach(m => { m.p = (m.p + .005 * flow) % 1; const [x, y] = at(m.p); m.c.setAttribute('cx', x); m.c.setAttribute('cy', y); m.c.setAttribute('opacity', flow); });
        if ((flow > .5) !== (outP.state === 1)) { outP.set(flow > .5 ? 1 : 0); sfx.tick(); }
        requestAnimationFrame(tick);
      })(performance.now());
      const HL = isP
        ? [['게이트에 전기를 주면 길이 막혀요', '게이트의 + 전기가 구멍(+)을 밀어내 길이 사라져요'],
           ['P형 문: 입력 깃발을 내리면 열려요', 'N형과 거꾸로예요. 전자가 빠진 빈자리, 구멍(+)이 지나다니는 문이에요', '게이트에 전기가 없으면 구멍이 모여 길이 생겨요']]
        : [['N형 문: 입력 깃발을 올리면 열려요', '전자(−)가 지나다니는 문이에요. 지금은 길이 막혀 있어요'],
           ['게이트에 전기를 주면 길이 열려요', '게이트의 + 전기가 전자를 끌어당겨 얇은 길이 생겨요', '전자가 소스에서 드레인으로 흘러가요']];
      const tb = btn('act', '', () => toggle());
      function paint() {
        const o = open();
        inP.set(on);
        channel.setAttribute('opacity', o ? .55 : 0); chLbl.setAttribute('opacity', o ? 1 : 0);
        signs.forEach(p => p.setAttribute('opacity', o ? 1 : 0));
        tb.textContent = on ? '입력 깃발 내리기' : '입력 깃발 올리기';
        headline(...HL[+o]);
      }
      function toggle() { on ^= 1; sfx.click(); paint(); }
      paint();
    }

    // 우리 주변 기기에 든 게이트 수 (게이트 하나 ≈ 문 4개로 어림). 막대 길이는 눈금 한 칸마다 1,000배
    function deviceView() {
      const DEV = [
        ['우리가 만든 덧셈 회로', '3번 장면의 2자리 덧셈', 7],
        ['1971년 전자계산기 칩', '인텔 4004 · 문 2,300개', 600],
        ['공학용 계산기 두뇌', '자일로그 Z80 · 문 약 8,500개', 2000],
        ['스마트폰 칩', '아이폰 15 프로 · 문 190억 개', 50e8],
        ['노트북 칩', '맥북 M3 · 문 250억 개', 60e8],
        ['인공지능 칩', '엔비디아 B200 · 문 2,080억 개', 500e8]
      ];
      const X0 = 470, W = 400, px = n => X0 + Math.log10(n) / 11 * W;
      const ko = n => n >= 1e8 ? `${(n / 1e8).toLocaleString('ko-KR')}억` : n.toLocaleString('ko-KR');
      const bars = DEV.map(([name, sub, n], i) => {
        const y = 230 + i * 68;
        text(layer, X0 - 22, y + 14, name, 'tag', { 'text-anchor': 'end' }); // 기기 이름만 흰 글자로 (회색 설명·눈금 글자는 뺌)
        text(layer, px(n) + 16, y + 14, `게이트 ${i ? '약 ' : ''}${ko(n)}개`, 'tag', { 'text-anchor': 'start', fill: i ? FLAG : SHIRT.in2 });
        return el('rect', { x: X0, y: y - 8, width: px(n) - X0, height: 28, rx: 4, fill: i ? FLAG : SHIRT.in2, style: `transform-origin: ${X0}px 0; transform: scaleX(0); transition: transform 1.2s cubic-bezier(.2,.8,.2,1) ${i * .15}s` }, layer);
      });
      requestAnimationFrame(() => requestAnimationFrame(() => bars.forEach(b => b.style.transform = 'scaleX(1)')));
      headline('게이트는 우리 주변 기기에 몇 개나 있을까?');
    }

    // ---------- 7. 지금과 앞으로: 번호가 많아지면 누가 빠른가 / 지금 할 수 있는 일 ----------
    // 그로버 반복 횟수 (번호 N개 중 정답 1개): 약 π/4 × √N
    const groverR = n => Math.max(1, Math.round(Math.PI / 4 * Math.sqrt(n)));
    console.assert(groverR(8) === 2 && groverR(1e6) === 785, '반복 횟수 계산 오류');
    // 걸리는 시간 (설명용 가정): 자물쇠 한 번에 고전 1μs, 양자 100μs (양자는 준비·측정에 시간이 더 듦)
    const timeKo = us => us < 1000 ? `${us.toLocaleString('ko-KR')}μs` : us < 1e6 ? `${+(us / 1000).toFixed(1)}ms` : us < 6e7 ? `${+(us / 1e6).toFixed(us < 1e7 ? 2 : 0)}초` : us < 3.6e9 ? `약 ${Math.round(us / 6e7)}분` : us < 8.64e10 ? `약 ${Math.round(us / 3.6e9)}시간` : us < 3.156e13 ? `약 ${Math.round(us / 8.64e10)}일` : `약 ${Math.round(us / 3.156e13).toLocaleString('ko-KR')}년`;
    function sceneNow(arg = 'RACE') {
      const [view, nn] = String(arg).split(':'), n = +nn || 8; // 'RACE:1000000' = 번호 100만 개
      const me = SCENES.findIndex(s => s.run === sceneNow);
      dockAt(632);
      if (view === 'RACE') raceView(n); else nowView();
      [['RACE', '번호가 많아지면'], ['NOW', '지금 할 수 있는 일']].forEach(([k, t]) => {
        btn('ghost', t, () => { sfx.tick(); go(me, k); }).classList.toggle('on', k === view);
      });
    }
    // 1만·100만·10억처럼 한글 단위로 짧게 (딱 떨어지지 않으면 쉼표 숫자)
    const countKo = c => c >= 1e16 && c % 1e16 === 0 ? `${c / 1e16}경 ` : c >= 1e12 && c % 1e12 === 0 ? `${c / 1e12}조 ` : c >= 1e8 && c % 1e8 === 0 ? `${c / 1e8}억 ` : c >= 1e4 && c % 1e4 === 0 ? `${c / 1e4}만 ` : c >= 1e5 ? `약 ${Math.round(c / 1e4).toLocaleString('ko-KR')}만 ` : c.toLocaleString('ko-KR');
    function raceView(n) {
      const me = SCENES.findIndex(s => s.run === sceneNow);
      const NS = [[8, '8'], [100, '100'], [1e4, '1만'], [1e6, '100만'], [1e9, '10억'], [1e12, '1조'], [1e16, '1경']], label = NS.find(([v]) => v === n)[1];
      headline(`번호 ${label}개 중에서 비밀번호 찾기`);
      // 번호 개수 고르기
      NS.forEach(([v, t], i) => {
        const x = 270 + i * 110, g = el('g', { class: 'pick', role: 'button', tabindex: 0, opacity: v === n ? 1 : .4 }, layer);
        el('rect', { x: x - 55, y: 160, width: 110, height: 44, fill: 'transparent' }, g);
        text(g, x, 192, `${t}개`, 'tag', { fill: v === n ? FLAG : '#f4f1ea', style: 'font-size:24px' });
        g.addEventListener('click', () => { audio(); sfx.tick(); go(me, 'RACE:' + v); });
      });
      el('line', { x1: 240, x2: 960, y1: 212, y2: 212, stroke: 'rgba(244,241,234,.15)', 'stroke-width': 1.5 }, layer);
      // 두 줄: 자물쇠를 쓰는 횟수(막대) + 걸리는 시간
      const X0 = 330, W = 560;
      const rows = [['고전 컴퓨터', n, 1, SHIRT.in1, 330], ['양자 컴퓨터', groverR(n), 100, SHIRT.in2, 500]];
      const times = rows.map(([, c, per]) => c * per), win = times[0] <= times[1] ? 0 : 1, tmax = Math.max(...times);
      const len = t => Math.max(4, t / tmax * W); // 막대 길이 = 걸리는 시간
      rows.forEach(([name, c, per, shirt, y], i) => {
        text(layer, 300, y - 10, name, 'tag', { 'text-anchor': 'end', style: 'font-size:24px' });
        text(layer, 300, y + 22, `자물쇠 ${countKo(c)}번`, 'tag', { 'text-anchor': 'end', fill: '#d9d4c8' });
        const bar = el('rect', { x: X0, y: y - 18, width: len(times[i]), height: 36, rx: 5, fill: i ? SHIRT.in2 : '#e9e5dc', style: `transform-origin: ${X0}px 0; transform: scaleX(0); transition: transform 1s cubic-bezier(.2,.8,.2,1) ${i * .15}s` }, layer);
        requestAnimationFrame(() => requestAnimationFrame(() => bar.style.transform = 'scaleX(1)'));
        text(layer, 1040, y + 10, timeKo(times[i]), 'sum', { fill: i === win ? FLAG : '#77736b', style: 'font-size:40px' });
      });
      text(layer, 1040, 268, '걸리는 시간', 'tag', { fill: '#d9d4c8' });
    }
    // ---------- 8번 분자 3D: 수소 분자 · 물 분자 · 소금 같은 결정 ----------
    // 길이 단위 = 그림 좌표(1200 × 760 화면 기준)
    // 전자는 '결합에 실제로 쓰이는 것'만 그 개수대로 그림 (구름처럼 부풀려 그리지 않음)
    //  · 수소 분자: 두 수소가 함께 나눠 가진 전자 2개가 두 핵 사이를 맴돎
    //  · 물: O–H 결합 2개에 전자가 2개씩, 모두 4개
    //  · 소금 같은 결정: 나눠 가진 전자는 없고, 작은 이온마다 전자 1개를 옆 큰 이온에게 넘겨줌
    function molecules3D(spots) {
      const my = token, canvas = document.createElement('canvas'); canvas.className = 'three';
      stage.insertBefore(canvas, svg); extras.push(canvas);
      (async () => {
        let T, RoomEnvironment;
        try { [T, { RoomEnvironment }] = await Promise.all([import('three'), import('three/addons/environments/RoomEnvironment.js')]); } catch { return; }
        if (my !== token) return;
        const renderer = new T.WebGLRenderer({ canvas, antialias: true, alpha: true });
        renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
        renderer.toneMapping = T.ACESFilmicToneMapping; renderer.toneMappingExposure = .9;
        const scene = new T.Scene();
        scene.environment = new T.PMREMGenerator(renderer).fromScene(new RoomEnvironment(renderer), .04).texture;
        scene.add(new T.AmbientLight('#dfe4ec', .35));
        const key = new T.DirectionalLight('#ffffff', 1.1); key.position.set(3, 5, 6); scene.add(key);
        const camera = new T.PerspectiveCamera(30, 1, 1, 10000);
        const V = (x, y, z) => new T.Vector3(x, y, z);
        const phys = (color, metalness, roughness, extra = {}) => new T.MeshPhysicalMaterial({ color, metalness, roughness, envMapIntensity: .45, ...extra });
        const ballMat = c => phys(c, 0, .3, { clearcoat: 1, clearcoatRoughness: .1, envMapIntensity: .6 });
        const bondMat = phys('#a3a9b3', .1, .35, { clearcoat: .6 });
        const ball = (g, p, r, mat) => { const m = new T.Mesh(new T.SphereGeometry(r, 40, 28), mat); m.position.set(...p); g.add(m); };
        const rod = (g, a, b, r) => { const A = V(...a), B = V(...b), d = B.clone().sub(A); const m = new T.Mesh(new T.CylinderGeometry(r, r, d.length(), 20), bondMat); m.position.copy(A).add(B).multiplyScalar(.5); m.quaternion.setFromUnitVectors(V(0, 1, 0), d.normalize()); g.add(m); };
        // 전자: 작고 밝은 파란 공 + 둘레 옅은 빛. 매 순간 자리를 옮김 (move: 시간 → 자리)
        const eMat = new T.MeshBasicMaterial({ color: '#9fd8ff' });
        const gTex = (() => { const c = document.createElement('canvas'); c.width = c.height = 64; const x = c.getContext('2d'), gr = x.createRadialGradient(32, 32, 0, 32, 32, 32); gr.addColorStop(0, 'rgba(160,215,255,.9)'); gr.addColorStop(1, 'rgba(90,160,255,0)'); x.fillStyle = gr; x.fillRect(0, 0, 64, 64); return new T.CanvasTexture(c); })();
        const electrons = [];
        const electron = (g, move) => {
          const m = new T.Mesh(new T.SphereGeometry(3.2, 16, 12), eMat); g.add(m);
          const glow = new T.Sprite(new T.SpriteMaterial({ map: gTex, transparent: true, depthWrite: false, blending: T.AdditiveBlending })); glow.scale.setScalar(18); m.add(glow);
          electrons.push({ m, move });
        };
        // 두 핵 사이를 도는 전자쌍: 결합 방향(u)을 따라 오가며 옆(v)으로 둥글게. 두 전자는 서로 반대편
        const pair = (g, A, B, w) => {
          const a = V(...A), b = V(...B), c = a.clone().add(b).multiplyScalar(.5), u = b.clone().sub(a), L = u.length() / 2; u.normalize();
          const v = Math.abs(u.y) < .9 ? V(0, 1, 0).cross(u).normalize() : V(1, 0, 0).cross(u).normalize();
          [0, Math.PI].forEach(ph => electron(g, t => c.clone().addScaledVector(u, L * .55 * Math.cos(t * w + ph)).addScaledVector(v, 9 * Math.sin(t * w + ph))));
        };
        // 큰 이온 둘레를 도는 전자 하나 (넘겨받은 전자)
        const orbit = (g, P, r, w, ph, tiltAx) => { const c = V(...P), q = new T.Quaternion().setFromAxisAngle(tiltAx, .9); electron(g, t => c.clone().add(V(r * Math.cos(t * w + ph), 0, r * Math.sin(t * w + ph)).applyQuaternion(q))); };
        const H = ballMat('#dfe3ea'), O = ballMat('#d8463c'), BIG = ballMat('#e2bd72'), SMALL = ballMat('#3f72ea');
        const mols = spots.map(() => { const g = new T.Group(); scene.add(g); return g; });
        // 01 수소 분자: 핵 사이 거리 ≈ 1.4 a0
        { const g = mols[0], A = [-15, 0, 0], B = [15, 0, 0];
          ball(g, A, 13, H); ball(g, B, 13, H); pair(g, A, B, 2.2); g.rotation.x = .3; }
        // 02 물 분자: O–H ≈ 1.8 a0, 두 팔 사이 104.5°
        { const g = mols[1], ha = 104.5 / 2 * Math.PI / 180, L = 40, Oc = [0, 10, 0], H1 = [-L * Math.sin(ha), 10 - L * Math.cos(ha), 0], H2 = [L * Math.sin(ha), 10 - L * Math.cos(ha), 0]; // 산소가 위, 수소 두 팔이 아래로
          ball(g, Oc, 18, O); ball(g, H1, 12, H); ball(g, H2, 12, H);
          pair(g, Oc, H1, 2.2); pair(g, Oc, H2, 2.2); g.rotation.x = .3; }
        // 03 소금 같은 이온 결정 3×3×3: 큰 이온(금색)이 작은 이온(파랑)의 전자를 받아 가져 구름이 큼
        { const g = mols[2], D = 54, smalls = [];
          for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) for (let k = 0; k < 3; k++) {
            const p = [(i - 1) * D, (j - 1) * D, (k - 1) * D], big = (i + j + k) % 2 === 0;
            ball(g, p, big ? 14 : 9, big ? BIG : SMALL); if (!big) smalls.push([i, j, k]);
          }
          // 작은 이온마다 전자 1개 → 바로 옆(가로 방향) 큰 이온 둘레로
          smalls.forEach(([i, j, k], n) => { const ni = i < 2 ? i + 1 : i - 1; orbit(g, [(ni - 1) * D, (j - 1) * D, (k - 1) * D], 21, 1.8, n * 1.3, V(Math.sin(n), 1, Math.cos(n)).normalize()); });
          g.rotation.x = .45; }
        // 화면 크기에 맞추기: 그림 좌표(spots)가 가리키는 화면 위치에, 그림 좌표 1 = 화면 같은 크기가 되게 분자를 놓음
        const DIST = 2000;
        const place = () => {
          const w = stage.clientWidth, h = stage.clientHeight; renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix();
          camera.position.set(0, 0, DIST); camera.lookAt(0, 0, 0);
          const m = svg.getScreenCTM(), r = stage.getBoundingClientRect(), wpp = 2 * DIST * Math.tan(camera.fov * Math.PI / 360) / h;
          spots.forEach(([x, y], i) => {
            const sx = m.e + x * m.a - r.left, sy = m.f + y * m.d - r.top;
            mols[i].position.set((sx - w / 2) * wpp, -(sy - h / 2) * wpp, 0); mols[i].scale.setScalar(m.a * wpp * [2.4, 2, 1][i]); // 작은 분자는 크게 확대해서 보여 줌
          });
        };
        place(); addEventListener('resize', place);
        (function loop(now) {
          if (my !== token) { removeEventListener('resize', place); renderer.dispose(); return; }
          mols.forEach((g, i) => g.rotation.y = now / 1000 * .5 + i); // 천천히 한 바퀴 약 13초
          electrons.forEach(e => e.m.position.copy(e.move(now / 1000)));
          renderer.render(scene, camera); requestAnimationFrame(loop);
        })(performance.now());
      })();
    }

    function nowView() {
      headline('지금 양자 컴퓨터는 어디까지 왔을까?');
      const saved = layer; layer = el('g', { transform: 'translate(0 40)' }, saved); // 그림·글 묶음을 제목과 단추 사이 가운데로
      // 오른쪽으로 갈수록 다루는 물질이 커짐. 맨 오른쪽 금빛 띠 = 슈퍼컴퓨터로도 오래 걸리는 곳
      const AY = 440; // 그림 아래 끝 (글은 이 바로 아래부터)
      // 분자 세 개: 분자 실험(oled/molecule-rescue)과 같은 3D 방식 — 광택 원자 공 + 막대 + 부드러운 빛 알갱이 전자 구름
      molecules3D([[250, 340], [600, 335], [925, 330]]); // 글 묶음을 40 내린 만큼 같이
      [[250, '01', '지금', '수소 같은 작은 분자로', '답을 아는 문제를 시험해요'], [600, '02', '다음', '물처럼 조금 더 큰 분자를', '정확하게 계산하기'], [925, '03', '기대', '신소재·약 분자의', '가장 안정한 구조 찾기']].forEach(([x, num, t, l1, l2]) => {
        const h = text(layer, x, AY + 40, '', 'tag', { style: 'font-size:28px' });
        el('tspan', { fill: FLAG }, h).textContent = num + ' '; el('tspan', {}, h).textContent = t;
        text(layer, x, AY + 74, l1, 'tag');
        text(layer, x, AY + 102, l2, 'tag');
      });
      layer = saved;
    }

    // ---------- 장면 고르기 ----------
    const SCENES = [
      { name: '깃발로 숫자', run: sceneNumber },
      { name: '게이트', run: sceneGates },
      { name: '사람 계산기', run: sceneAdder },
      { name: '버튼 계산기', run: sceneCalc },
      { name: '트랜지스터', run: sceneTransistor },
      { name: '깃발과 큐비트', run: sceneQuantum },
      { name: '지금과 앞으로', run: sceneNow }
    ];

    SCENES.forEach((s, i) => {
      const li = document.createElement('li');
      li.innerHTML = `<button type="button"><span><b>${i + 1}</b>${s.name}</span></button>`;
      li.firstChild.addEventListener('click', () => { audio(); sfx.tick(); go(i); });
      $('steps').appendChild(li);
    });
    function go(i, arg) {
      clear();
      [...$('steps').querySelectorAll('button')].forEach((b, k) => { b.setAttribute('aria-current', String(k === i)); b.classList.toggle('done', k < i); });
      SCENES[i].run(arg);
    }
    soundButton($('sound'));
    go(0);
  </script>
</body>
</html>
