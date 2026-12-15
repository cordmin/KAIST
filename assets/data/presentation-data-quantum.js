/**
 * KAIST CPRL - 양자컴퓨터 모듈 슬라이드 데이터 (1~4차시)
 * assets/data/presentation-data-quantum.js
 * 1920×1080 지면형 덱 (assets/css/presentation-stage.css) · 모션 그래픽 & 전용 이미지 교체 반영
 */
if (typeof getToolAsset === 'undefined') {
  function getToolAsset(filename) {
    const isSub = (typeof window !== 'undefined' && window.location && window.location.pathname)
      ? (window.location.pathname.includes('/oled/') || window.location.pathname.includes('/quantum/'))
      : false;
    return (isSub ? '../' : '') + 'image/tools/' + filename;
  }
}

if (typeof window.presentationModalData === 'undefined') {
  window.presentationModalData = {};
}

// image/ 바로 아래 사진
function qImg(f) { return getToolAsset('../' + f); }
const qSup = n => `<tspan baseline-shift="super" font-size="62%">${n}</tspan>`;

// ---------------------------------------------------------------------------
// 과학 원리 모션 그래픽 SVG
// ---------------------------------------------------------------------------

// 1차시: 체스판과 쌀알 (칸마다 2배씩 기하급수적 확산 모션)
function qChessboard() {
  let cells = '';
  for (let i = 0; i < 64; i++) {
    const r = Math.floor(i / 8), c = i % 8, x = 20 + c * 100, y = 20 + r * 100;
    const d = (0.14 + i * 0.022).toFixed(3) + 's';
    cells += `<rect x="${x}" y="${y}" width="96" height="96" fill="${(r + c) % 2 ? '#1d1d1d' : '#2a2a2a'}"/>`;
    if (i < 6) {
      const n = 2 ** i, cols = Math.ceil(Math.sqrt(n)), step = 64 / cols;
      let grains = '';
      for (let k = 0; k < n; k++) grains += `<ellipse cx="${x + 16 + step / 2 + (k % cols) * step}" cy="${y + 22 + step / 2 + Math.floor(k / cols) * step}" rx="${Math.min(7, step * .32)}" ry="${Math.min(4.2, step * .2)}" fill="#f1e6c8"/>`;
      cells += `<g class="m-step-fade" style="--d:${d}">${grains}<text x="${x + 8}" y="${y + 18}" font-size="15" font-weight="700" fill="#9d988d">${n}</text></g>`;
    } else {
      cells += `<rect class="m-step-fade" style="--d:${d}" x="${x + 6}" y="${y + 6}" width="84" height="84" rx="4" fill="#f1e6c8" opacity="${(0.12 + 0.88 * (i - 6) / 57).toFixed(2)}"/>`;
    }
  }
  return `<svg viewBox="0 0 840 840" style="width:100%;height:100%;display:block">
    <rect width="840" height="840" fill="#111"/>${cells}
    <g class="m-pop" style="--d:1.58s">
      <rect x="720" y="720" width="96" height="96" fill="none" stroke="#e2bd72" stroke-width="5"/>
      <text x="768" y="778" font-size="26" font-weight="800" fill="#111" text-anchor="middle">2${qSup(63)}</text>
    </g>
  </svg>`;
}

// 1차시: 전자가 하나 늘 때마다 경우의 수 2배 (단계별 가지 드로잉 + 노드 점등)
function qTree() {
  let lines = '', nodes = '', labels = '';
  const xs = [80, 420, 760, 1100, 1440];
  const yOf = (lv, k) => 70 + (k + .5) * (440 / 2 ** lv);
  for (let lv = 0; lv < 4; lv++)
    for (let k = 0; k < 2 ** lv; k++)
      for (const ch of [0, 1]) {
        const k2 = k * 2 + ch;
        const x1 = xs[lv], y1 = yOf(lv, k), x2 = xs[lv + 1], y2 = yOf(lv + 1, k2);
        const len = Math.ceil(Math.hypot(x2 - x1, y2 - y1));
        const d = (0.22 + lv * 0.36).toFixed(2) + 's';
        lines += `<line class="m-draw" style="--len:${len};--d:${d};--dur:.55s" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${ch ? '#ff8a6a' : '#5aa9ff'}" stroke-width="${3.2 - lv * .5}" opacity=".88"/>`;
      }
  for (let lv = 0; lv <= 4; lv++) {
    const d = (0.1 + lv * 0.36).toFixed(2) + 's';
    for (let k = 0; k < 2 ** lv; k++)
      nodes += `<circle class="m-pop" style="--d:${d}" cx="${xs[lv]}" cy="${yOf(lv, k)}" r="${lv ? 13 - lv * 2 : 16}" fill="${lv ? '#f4f1ea' : '#e2bd72'}"/>`;
  }
  const lab = ['', '전자 1개 · 2가지', '전자 2개 · 4가지', '전자 3개 · 8가지', '전자 4개 · 16가지'];
  for (let lv = 1; lv <= 4; lv++)
    labels += `<text class="m-step-fade" style="--d:${(0.24 + (lv - 1) * 0.36).toFixed(2)}s" x="${xs[lv]}" y="40" font-size="30" font-weight="800" fill="#f4f1ea" text-anchor="middle">${lab[lv]}</text>`;
  return `<svg viewBox="0 0 1560 530" style="width:100%;height:auto;display:block">${lines}${nodes}${labels}
    <g font-size="24" font-weight="700" class="m-step-fade" style="--d:1.65s"><circle cx="1200" cy="510" r="8" fill="#5aa9ff"/><text x="1216" y="518" fill="#5aa9ff">상태 가</text><circle cx="1340" cy="510" r="8" fill="#ff8a6a"/><text x="1356" y="518" fill="#ff8a6a">상태 나</text></g>
  </svg>`;
}

// 1차시 요약 전용 미니 분기 트리 (기존 qCrop 대체)
function qTreeMini() {
  const xs = [46, 146, 246, 346];
  const yOf = (lv, k) => 42 + (k + .5) * (216 / 2 ** lv);
  let lines = '', nodes = '';
  for (let lv = 0; lv < 3; lv++)
    for (let k = 0; k < 2 ** lv; k++)
      for (const ch of [0, 1]) {
        const k2 = k * 2 + ch;
        const x1 = xs[lv], y1 = yOf(lv, k), x2 = xs[lv + 1], y2 = yOf(lv + 1, k2);
        const len = Math.ceil(Math.hypot(x2 - x1, y2 - y1));
        lines += `<line class="m-draw" style="--len:${len};--d:${(.22 + lv * .24).toFixed(2)}s;--dur:.45s" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${ch ? '#ff8a6a' : '#5aa9ff'}" stroke-width="2.6" opacity=".88"/>`;
      }
  for (let lv = 0; lv <= 3; lv++)
    for (let k = 0; k < 2 ** lv; k++)
      nodes += `<circle class="m-pop" style="--d:${(.14 + lv * .24).toFixed(2)}s" cx="${xs[lv]}" cy="${yOf(lv, k)}" r="${lv ? 7.5 - lv : 9}" fill="${lv ? '#f4f1ea' : '#e2bd72'}"/>`;
  return `<svg viewBox="0 0 400 300" style="width:100%;height:100%;display:block;background:#0b0d12">${lines}${nodes}
    <text x="146" y="28" font-size="18" font-weight="800" fill="#cfcac0" text-anchor="middle">2</text>
    <text x="246" y="28" font-size="18" font-weight="800" fill="#cfcac0" text-anchor="middle">4</text>
    <text x="346" y="28" font-size="18" font-weight="800" fill="#e2bd72" text-anchor="middle">8 … 2${qSup('N')}</text>
  </svg>`;
}

// 1차시: 자릿수 사다리 (로그 스케일 순차 점등 모션)
function qLadder() {
  const X = e => 40 + e * 29.4;
  let t = '';
  for (let e = 0; e <= 55; e += 5) {
    t += `<line x1="${X(e)}" x2="${X(e)}" y1="${e % 10 ? 292 : 284}" y2="${e % 10 ? 308 : 316}" stroke="rgba(244,241,234,.5)" stroke-width="2"/>`;
    if (e % 10 === 0) t += `<text x="${X(e)}" y="350" font-size="26" font-weight="700" fill="#9d988d" text-anchor="middle">10${qSup(e)}</text>`;
  }
  const up = [[0.6, '수소 분자', '4가지', '#5aa9ff', 70], [3.0, '물 분자', '1,024가지', '#5aa9ff', 190], [30.7, '카페인', `약 5×10${qSup(30)}가지`, '#ffb347', 110], [53, '페니실린', `약 10${qSup(53)}가지`, '#ff6a52', 110]];
  const down = [[18.9, '지구의 모든 모래알', `약 7.5×10${qSup(18)}개`], [50.1, '지구 전체 원자', `약 10${qSup(50)}개`]];
  up.forEach(([e, a, b, c, h], idx) => {
    const d = (0.38 + idx * 0.28).toFixed(2) + 's';
    t += `<g class="m-step-fade" style="--d:${d}">
      <line x1="${X(e)}" x2="${X(e)}" y1="300" y2="${300 - h}" stroke="${c}" stroke-width="3"/><circle cx="${X(e)}" cy="300" r="11" fill="${c}"/>
      <text x="${X(e)}" y="${300 - h - 44}" font-size="32" font-weight="800" fill="${c}" text-anchor="${e > 50 ? 'end' : e < 5 ? 'start' : 'middle'}">${a}</text>
      <text x="${X(e)}" y="${300 - h - 10}" font-size="26" font-weight="600" fill="#f4f1ea" text-anchor="${e > 50 ? 'end' : e < 5 ? 'start' : 'middle'}">${b}</text>
    </g>`;
  });
  down.forEach(([e, a, b], idx) => {
    const d = (0.85 + idx * 0.45).toFixed(2) + 's';
    t += `<g class="m-step-fade" style="--d:${d}">
      <line x1="${X(e)}" x2="${X(e)}" y1="300" y2="400" stroke="#cfcac0" stroke-width="2" stroke-dasharray="6 6"/><rect x="${X(e) - 9}" y="291" width="18" height="18" fill="#cfcac0" transform="rotate(45 ${X(e)} 300)"/>
      <text x="${X(e)}" y="440" font-size="28" font-weight="700" fill="#cfcac0" text-anchor="middle">${a}</text>
      <text x="${X(e)}" y="476" font-size="25" fill="#9d988d" text-anchor="middle">${b}</text>
    </g>`;
  });
  return `<svg viewBox="0 0 1696 500" style="width:100%;height:auto;display:block;overflow:visible">
    <defs><linearGradient id="qLad" x1="0" x2="1"><stop offset="0" stop-color="#5aa9ff"/><stop offset=".55" stop-color="#ffb347"/><stop offset="1" stop-color="#ff6a52"/></linearGradient></defs>
    <rect class="m-bar-grow" style="--d:.16s" x="40" y="296" width="1617" height="8" rx="4" fill="url(#qLad)"/>${t}
    <text x="1657" y="30" font-size="24" fill="#9d988d" text-anchor="end">눈금 한 칸마다 0이 5개씩 더 붙습니다</text>
  </svg>`;
}

// 2차시: 도는 동전 (연속 회전 광택 모션)
function qCoinSpinLarge() {
  return `<svg viewBox="0 0 800 600" style="width:100%;height:100%;display:block">
    <defs><radialGradient id="qCoinGs" cx=".4" cy=".35" r=".8"><stop offset="0" stop-color="#f4f4f2"/><stop offset=".55" stop-color="#b9bcc0"/><stop offset="1" stop-color="#7c8086"/></radialGradient>
      <radialGradient id="qFloors" cx=".5" cy=".3" r=".9"><stop offset="0" stop-color="#2b2f36"/><stop offset="1" stop-color="#0b0c0e"/></radialGradient></defs>
    <rect width="800" height="600" fill="url(#qFloors)"/>
    <ellipse cx="400" cy="500" rx="150" ry="22" fill="#000" opacity=".55"/>
    <ellipse cx="400" cy="290" rx="190" ry="205" fill="url(#qCoinGs)" opacity=".08"/>
    <ellipse cx="400" cy="290" rx="130" ry="205" fill="url(#qCoinGs)" opacity=".14"/>
    <ellipse class="m-coin-spin" cx="400" cy="290" rx="74" ry="205" fill="url(#qCoinGs)" opacity=".36"/>
    <ellipse cx="400" cy="290" rx="22" ry="205" fill="url(#qCoinGs)"/>
    <path class="m-signal-flow" d="M190 160 Q400 60 610 160" fill="none" stroke="#b794ff" stroke-width="6" stroke-linecap="round" opacity=".88"/>
    <path d="M592 140 L612 162 L584 172" fill="none" stroke="#b794ff" stroke-width="6" stroke-linecap="round" stroke-linejoin="round" opacity=".88"/>
    <path class="m-signal-flow" d="M610 420 Q400 520 190 420" fill="none" stroke="#b794ff" stroke-width="6" stroke-linecap="round" opacity=".55"/>
    <text x="150" y="300" font-size="88" font-weight="800" fill="#5aa9ff" text-anchor="middle" opacity=".92">0</text>
    <text x="650" y="300" font-size="88" font-weight="800" fill="#ff8a6a" text-anchor="middle" opacity=".92">1</text>
  </svg>`;
}

// 2차시: 측정 결과 누운 동전 전용 컷 (기존 qCrop 대체)
function qCoinFlat(face = '0') {
  return `<svg viewBox="0 0 520 250" style="width:100%;height:100%;display:block;background:#0b0d12">
    <defs><radialGradient id="qCfG${face}" cx=".4" cy=".35" r=".8"><stop offset="0" stop-color="#f4f4f2"/><stop offset=".55" stop-color="#b9bcc0"/><stop offset="1" stop-color="#7c8086"/></radialGradient></defs>
    <ellipse cx="260" cy="158" rx="198" ry="66" fill="#000" opacity=".55"/>
    <ellipse cx="260" cy="140" rx="190" ry="64" fill="#6b6f75"/>
    <ellipse cx="260" cy="126" rx="190" ry="64" fill="url(#qCfG${face})"/>
    <ellipse cx="260" cy="126" rx="160" ry="52" fill="none" stroke="#8d9197" stroke-width="3.5"/>
    <text x="260" y="126" font-size="108" font-weight="800" fill="${face === '0' ? '#2f6db5' : '#b8553e'}" text-anchor="middle" dominant-baseline="middle" transform="translate(0 126) scale(1 .36) translate(0 -126)">${face}</text>
  </svg>`;
}

// 1차시: 계산기 화면 1E30 = 10의 30제곱
function qCalcE() {
  return `<svg viewBox="0 0 400 300" style="width:100%;height:100%;display:block;background:#101217">
    <rect x="40" y="34" width="320" height="104" rx="8" fill="#c9d3b8"/>
    <text class="m-step-fade" style="--d:.3s" x="336" y="112" font-size="66" font-weight="700" fill="#1d2418" text-anchor="end" font-family="ui-monospace, Consolas, monospace">1E30</text>
    <text class="m-pop" style="--d:.52s" x="200" y="200" font-size="48" font-weight="800" fill="#e2bd72" text-anchor="middle">= 10${qSup(30)}</text>
    <text class="m-step-fade" style="--d:.66s" x="200" y="256" font-size="24" font-weight="600" fill="#cfcac0" text-anchor="middle">1 뒤에 0이 30개</text>
  </svg>`;
}

// 3차시: 자리 값 표 (순차 점등)
function qPlaceValue(bits, places, result) {
  const n = bits.length, w = 300 / n;
  return `<svg viewBox="0 0 400 300" style="width:100%;height:100%;display:block;background:#0b0d12">
    ${bits.map((b, i) => {
      const x = 50 + i * w, d = (0.18 + i * 0.12).toFixed(2) + 's';
      return `<g class="m-step-fade" style="--d:${d}">
        <text x="${x + w / 2}" y="58" font-size="20" font-weight="700" fill="#9d988d" text-anchor="middle">${places[i]}의 자리</text>
        <rect x="${x + 5}" y="74" width="${w - 10}" height="104" rx="6" fill="${b ? 'rgba(226,189,114,.16)' : '#15171c'}" stroke="${b ? '#e2bd72' : '#444'}" stroke-width="2.5"/>
        <text x="${x + w / 2}" y="148" font-size="62" font-weight="800" fill="${b ? '#e2bd72' : '#8a857b'}" text-anchor="middle">${b}</text>
      </g>`;
    }).join('')}
    <text class="m-pop" style="--d:.72s" x="200" y="252" font-size="42" font-weight="800" fill="#f4f1ea" text-anchor="middle">${result}</text>
  </svg>`;
}

// 3차시: 깃발 네 개로 수 나타내기 (깃발 펄럭임 + 수식 순차 점등)
function qFlags() {
  const places = [8, 4, 2, 1], X = i => 150 + i * 200;
  const rows = [[[0, 0, 1, 1], '0011', '2 + 1 = 3'], [[0, 1, 0, 0], '0100', '4']];
  let g = places.map((p, i) => `<text x="${X(i) + 30}" y="40" font-size="28" font-weight="700" fill="#9d988d" text-anchor="middle">${p}의 자리</text>`).join('');
  rows.forEach(([bits, bin, eq], r) => {
    const y = 80 + r * 240, rd = (0.18 + r * 0.45).toFixed(2) + 's';
    let rowG = '';
    bits.forEach((b, i) => {
      const x = X(i);
      rowG += `<line x1="${x}" y1="${y}" x2="${x}" y2="${y + 176}" stroke="#8d9197" stroke-width="7" stroke-linecap="round"/>
        <ellipse cx="${x}" cy="${y + 180}" rx="34" ry="8" fill="#000" opacity=".6"/>
        ${b ? `<path class="m-flag-wave" style="--d:${(i * .25).toFixed(2)}s" d="M${x + 4} ${y + 4} L${x + 124} ${y + 34} L${x + 4} ${y + 64} Z" fill="#e2bd72" style="filter:drop-shadow(0 0 14px rgba(226,189,114,.55))"/>`
            : `<path d="M${x + 4} ${y + 112} L${x + 40} ${y + 176} L${x + 4} ${y + 176} Z" fill="#4a4c52"/>`}
        <text x="${x + 30}" y="${y + 228}" font-size="40" font-weight="800" fill="${b ? '#e2bd72' : '#6b6f75'}" text-anchor="middle">${b}</text>`;
    });
    rowG += `<text x="1010" y="${y + 104}" font-size="92" font-weight="800" fill="#f4f1ea" letter-spacing="6">${bin}</text>
      <text x="1010" y="${y + 172}" font-size="50" font-weight="800" fill="#e2bd72">= ${eq}</text>`;
    g += `<g class="m-step-fade" style="--d:${rd}">${rowG}</g>`;
  });
  return `<svg viewBox="0 0 1696 560" style="width:100%;height:auto;display:block">${g}
    <line x1="930" y1="70" x2="930" y2="540" stroke="rgba(244,241,234,.16)" stroke-width="2"/></svg>`;
}

// 1차시: 경우의 수 비교 막대 (순차 확장 모션)
function qPowerBars() {
  const items = [['모래알 수', 18.9, '#8a857b', '10¹⁹'], ['카페인', 30.7, '#ffb347', '10³⁰'], ['지구 원자 수', 50.1, '#8a857b', '10⁵⁰'], ['페니실린', 53, '#ff6a52', '10⁵³']];
  return `<svg viewBox="0 0 400 300" style="width:100%;height:100%;display:block;background:#0b0d12">
    ${items.map(([n, e, c, t], i) => {
      const y = 34 + i * 64, w = 236 * e / 53, d = (0.25 + i * 0.16).toFixed(2) + 's';
      return `<text x="128" y="${y + 30}" font-size="21" font-weight="700" fill="${c === '#8a857b' ? '#cfcac0' : c}" text-anchor="end">${n}</text>
        <rect class="m-bar-grow" style="--d:${d}" x="140" y="${y + 4}" width="${w}" height="38" rx="3" fill="${c}"/>
        <text class="m-step-fade" style="--d:${(0.55 + i * 0.16).toFixed(2)}s" x="${140 + w - 8}" y="${y + 31}" font-size="20" font-weight="800" fill="#0a0a0a" text-anchor="end">${t}</text>`;
    }).join('')}
  </svg>`;
}

// 4차시: 식히기(떨림 줄이기)와 준비(0으로 맞추기)의 차이 (진동 → 정지 모션)
function qCoolPrep() {
  const atom = (x, y, b, d = '.2s') => `<g class="m-step-fade" style="--d:${d}"><circle cx="${x}" cy="${y}" r="20" fill="${b ? '#17253a' : '#14151a'}" stroke="${b ? '#5aa9ff' : '#666'}" stroke-width="2.5"/><text x="${x}" y="${y + 8}" font-size="22" font-weight="800" fill="${b ? '#f4f1ea' : '#8a857b'}" text-anchor="middle">${b}</text></g>`;
  const arr = (y, d) => `<g class="m-step-fade" style="--d:${d}"><path d="M178 ${y} H222" stroke="#e2bd72" stroke-width="4"/><path d="M220 ${y - 9} L234 ${y} L220 ${y + 9} Z" fill="#e2bd72"/></g>`;
  return `<svg viewBox="0 0 400 300" style="width:100%;height:100%;display:block;background:#0b0d12">
    <text x="24" y="40" font-size="24" font-weight="800" fill="#b794ff">식히기 · 떨림 줄이기</text>
    <g class="m-ion-shake">
      ${[-20, 0, 20].map(d => `<circle cx="${100 + d}" cy="92" r="20" fill="none" stroke="#b794ff" stroke-width="2" opacity="${d ? .35 : 1}"/>`).join('')}
    </g>
    <path d="M60 122 q40 14 80 0" fill="none" stroke="#b794ff" stroke-width="2" opacity=".5"/>
    ${arr(92, '.4s')}<circle class="m-pop" style="--d:.55s" cx="300" cy="92" r="20" fill="#181226" stroke="#b794ff" stroke-width="2.5"/>
    <line x1="24" y1="150" x2="376" y2="150" stroke="rgba(244,241,234,.14)"/>
    <text x="24" y="190" font-size="24" font-weight="800" fill="#5aa9ff">준비 · 모두 0으로</text>
    ${atom(56, 244, 1, '.25s')}${atom(106, 244, 0, '.3s')}${atom(156, 244, 1, '.35s')}${arr(244, '.55s')}${atom(264, 244, 0, '.7s')}${atom(314, 244, 0, '.78s')}${atom(364, 244, 0, '.86s')}
  </svg>`;
}

// 2차시: 스위치 · 동전 · 지구본 모형 (동전 회전 + 지구본 화살표 진동 모션)
function qQubitPanels() {
  return `<svg viewBox="0 0 1696 560" style="width:100%;height:auto;display:block">
    <defs><radialGradient id="qSph" cx=".38" cy=".32" r=".75"><stop offset="0" stop-color="#3a3f4a"/><stop offset="1" stop-color="#121418"/></radialGradient>
      <marker id="qArr" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0 L10 5 L0 10 Z" fill="#e2bd72"/></marker></defs>
    <g transform="translate(140 60)" class="m-step-fade" style="--d:.12s">
      <text x="140" y="0" font-size="34" font-weight="800" fill="#f4f1ea" text-anchor="middle">비트</text>
      <rect x="40" y="70" width="200" height="96" rx="48" fill="#2a2a2a" stroke="#555" stroke-width="2"/>
      <circle cx="88" cy="118" r="38" fill="#5aa9ff"/><text x="88" y="130" font-size="34" font-weight="800" fill="#0a0a0a" text-anchor="middle">0</text>
      <text x="196" y="130" font-size="34" font-weight="800" fill="#666" text-anchor="middle">1</text>
      <rect x="40" y="220" width="200" height="96" rx="48" fill="#2a2a2a" stroke="#555" stroke-width="2"/>
      <circle cx="192" cy="268" r="38" fill="#ff8a6a"/><text x="192" y="280" font-size="34" font-weight="800" fill="#0a0a0a" text-anchor="middle">1</text>
      <text x="84" y="280" font-size="34" font-weight="800" fill="#666" text-anchor="middle">0</text>
      <text x="140" y="400" font-size="30" font-weight="700" fill="#cfcac0" text-anchor="middle">0 또는 1 중 딱 하나</text>
      <text x="140" y="444" font-size="26" fill="#9d988d" text-anchor="middle">스위치 · 누운 동전</text>
    </g>
    <path class="m-draw" style="--len:130;--d:.35s" d="M520 290 H640" stroke="#555" stroke-width="3" stroke-dasharray="8 8"/>
    <g transform="translate(700 60)" class="m-step-fade" style="--d:.4s">
      <text x="140" y="0" font-size="34" font-weight="800" fill="#f4f1ea" text-anchor="middle">큐비트 (비유)</text>
      <ellipse cx="140" cy="200" rx="110" ry="120" fill="#b9bcc0" opacity=".1"/>
      <ellipse class="m-coin-spin" cx="140" cy="200" rx="64" ry="120" fill="#b9bcc0" opacity=".28"/>
      <ellipse cx="140" cy="200" rx="16" ry="120" fill="#d6d8db"/>
      <text x="20" y="214" font-size="44" font-weight="800" fill="#5aa9ff" text-anchor="middle">0</text>
      <text x="260" y="214" font-size="44" font-weight="800" fill="#ff8a6a" text-anchor="middle">1</text>
      <text x="140" y="400" font-size="30" font-weight="700" fill="#cfcac0" text-anchor="middle">0과 1이 섞인 중첩</text>
      <text x="140" y="444" font-size="26" fill="#9d988d" text-anchor="middle">도는 동전에 비유</text>
    </g>
    <path class="m-draw" style="--len:130;--d:.65s" d="M1080 290 H1200" stroke="#555" stroke-width="3" stroke-dasharray="8 8"/>
    <g transform="translate(1260 60)" class="m-step-fade" style="--d:.7s">
      <text x="160" y="0" font-size="34" font-weight="800" fill="#f4f1ea" text-anchor="middle">지구본 모형</text>
      <circle cx="160" cy="210" r="140" fill="url(#qSph)" stroke="#6b6f75" stroke-width="2"/>
      <ellipse cx="160" cy="210" rx="140" ry="40" fill="none" stroke="#e2bd72" stroke-width="2.5" stroke-dasharray="7 7"/>
      <line x1="160" y1="70" x2="160" y2="350" stroke="#6b6f75" stroke-width="2"/>
      <circle cx="160" cy="70" r="12" fill="#5aa9ff"/><circle cx="160" cy="350" r="12" fill="#ff8a6a"/>
      <text x="196" y="62" font-size="28" font-weight="800" fill="#5aa9ff">북극 = 0</text>
      <text x="196" y="372" font-size="28" font-weight="800" fill="#ff8a6a">남극 = 1</text>
      <line class="m-needle-swing" x1="160" y1="210" x2="292" y2="232" stroke="#e2bd72" stroke-width="6" marker-end="url(#qArr)"/>
      <text x="160" y="410" font-size="30" font-weight="700" fill="#cfcac0" text-anchor="middle">화살표가 적도를 가리키면</text>
      <text x="160" y="450" font-size="26" fill="#9d988d" text-anchor="middle">0과 1이 반반으로 섞인 중첩</text>
    </g>
  </svg>`;
}

// 2차시: 미로 1,024갈래 (좌측 순차 스캔 vs 우측 정답 확률 증폭 모션)
function qMaze() {
  let grid = '';
  for (let k = 0; k < 1024; k++) {
    const x = 40 + (k % 32) * 17, y = 90 + Math.floor(k / 32) * 13;
    const isAns = k === 777;
    grid += `<rect x="${x}" y="${y}" width="14" height="10" fill="${isAns ? '#e2bd72' : '#2a2a2a'}"/>`;
    if (k < 520) {
      grid += `<rect class="m-step-fade" style="--d:${(0.14 + k * 0.0038).toFixed(3)}s" x="${x}" y="${y}" width="14" height="10" fill="#6b6f75"/>`;
    }
  }
  let flat = '', peak = '';
  for (let k = 0; k < 32; k++) {
    flat += `<rect x="${830 + k * 25}" y="206" width="18" height="14" fill="#5aa9ff" opacity=".8"/>`;
    if (k === 24) {
      peak += `<rect class="m-peak-bar" x="${830 + k * 25}" y="320" width="18" height="200" fill="#e2bd72" style="filter:drop-shadow(0 0 12px rgba(226,189,114,.55))"/>`;
    } else {
      peak += `<rect class="m-flat-bar" x="${830 + k * 25}" y="506" width="18" height="14" fill="#5aa9ff"/>`;
    }
  }
  return `<svg viewBox="0 0 1696 580" style="width:100%;height:100%;display:block">
    <text x="40" y="44" font-size="32" font-weight="800" fill="#f4f1ea">일반 컴퓨터 · 하나씩 확인</text>
    ${grid}
    <text x="40" y="560" font-size="26" fill="#cfcac0">회색은 이미 확인한 길, 금색이 정답 길 · 운이 나쁘면 1,024번</text>
    <text x="830" y="44" font-size="32" font-weight="800" fill="#f4f1ea">양자 컴퓨터 · 정답이 나올 확률 키우기</text>
    <text x="830" y="140" font-size="26" fill="#9d988d">처음: 모든 길이 나올 확률이 똑같음</text>
    <line x1="830" y1="220" x2="1630" y2="220" stroke="#444" stroke-width="2"/>${flat}
    <text x="830" y="290" font-size="26" fill="#9d988d">약 25번 반복한 뒤: 측정하면 정답 길이 나올 확률이 매우 높음</text>
    <line x1="830" y1="520" x2="1630" y2="520" stroke="#444" stroke-width="2"/>${peak}
    <text class="m-step-fade" style="--d:1.75s" x="1439" y="560" font-size="26" font-weight="800" fill="#e2bd72" text-anchor="middle">정답 길</text>
  </svg>`;
}

// 3차시: 1+1(반가산)과 3+1(연쇄 받아올림) 신호 흐름 모션 다이어그램
function qCarryPaths() {
  return `<svg viewBox="0 0 1696 540" style="width:100%;height:auto;display:block">
    <defs>
      <marker id="qArrG" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0 L10 5 L0 10 Z" fill="#e2bd72"/></marker>
      <marker id="qArrR" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0 L10 5 L0 10 Z" fill="#ff6a52"/></marker>
      <marker id="qArrGr" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0 L10 5 L0 10 Z" fill="#b8ef3c"/></marker>
    </defs>

    <!-- 왼쪽: 1 + 1 = 10₂ (2) -->
    <text x="40" y="44" font-size="34" font-weight="800" fill="#f4f1ea">1 + 1 = 10<tspan baseline-shift="sub" font-size="65%">2</tspan> (십진수 2)</text>
    <text x="40" y="84" font-size="25" fill="#9d988d">두 입력이 모두 1일 때 XOR와 AND가 역할을 나눕니다</text>

    <g class="m-pop" style="--d:.16s">
      <circle cx="96" cy="210" r="38" fill="#1a1c22" stroke="#e2bd72" stroke-width="3"/>
      <text x="96" y="222" font-size="34" font-weight="800" fill="#e2bd72" text-anchor="middle">1</text>
      <text x="96" y="156" font-size="24" font-weight="700" fill="#cfcac0" text-anchor="middle">입력 A</text>
      <circle cx="96" cy="380" r="38" fill="#1a1c22" stroke="#e2bd72" stroke-width="3"/>
      <text x="96" y="392" font-size="34" font-weight="800" fill="#e2bd72" text-anchor="middle">1</text>
      <text x="96" y="452" font-size="24" font-weight="700" fill="#cfcac0" text-anchor="middle">입력 B</text>
    </g>

    <path d="M136 210 H240 L310 198" fill="none" stroke="#e2bd72" stroke-width="3.5" opacity=".32"/>
    <path class="m-signal-flow" d="M136 210 H240 L310 198" fill="none" stroke="#e2bd72" stroke-width="3.5"/>
    <path d="M136 380 H210 L310 222" fill="none" stroke="#e2bd72" stroke-width="3.5" opacity=".25"/>
    <path class="m-signal-flow" d="M136 380 H210 L310 222" fill="none" stroke="#e2bd72" stroke-width="3.5" opacity=".8"/>
    <path d="M136 210 H210 L310 368" fill="none" stroke="#e2bd72" stroke-width="3.5" opacity=".25"/>
    <path class="m-signal-flow" d="M136 210 H210 L310 368" fill="none" stroke="#e2bd72" stroke-width="3.5" opacity=".8"/>
    <path d="M136 380 H240 L310 392" fill="none" stroke="#e2bd72" stroke-width="3.5" opacity=".32"/>
    <path class="m-signal-flow" d="M136 380 H240 L310 392" fill="none" stroke="#e2bd72" stroke-width="3.5"/>

    <g class="m-step-fade" style="--d:.42s">
      <rect x="315" y="160" width="170" height="100" rx="10" fill="#122119" stroke="#b8ef3c" stroke-width="3"/>
      <text x="400" y="206" font-size="32" font-weight="800" fill="#b8ef3c" text-anchor="middle">XOR</text>
      <text x="400" y="240" font-size="22" font-weight="700" fill="#cfcac0" text-anchor="middle">서로 다르면 1</text>
    </g>
    <g class="m-step-fade" style="--d:.56s">
      <rect x="315" y="330" width="170" height="100" rx="10" fill="#241414" stroke="#ff6a52" stroke-width="3"/>
      <text x="400" y="376" font-size="32" font-weight="800" fill="#ff6a52" text-anchor="middle">AND</text>
      <text x="400" y="410" font-size="22" font-weight="700" fill="#cfcac0" text-anchor="middle">둘 다 1이면 1</text>
    </g>

    <line class="m-draw" style="--len:100;--d:.7s" x1="485" y1="210" x2="575" y2="210" stroke="#b8ef3c" stroke-width="4" marker-end="url(#qArrGr)"/>
    <g class="m-step-fade" style="--d:.85s">
      <text x="600" y="204" font-size="40" font-weight="800" fill="#b8ef3c">0</text>
      <text x="642" y="202" font-size="28" font-weight="800" fill="#f4f1ea">1의 자리 답</text>
      <text x="642" y="236" font-size="22" fill="#9d988d">현재 자리에 남는 값</text>
    </g>

    <line class="m-draw" style="--len:100;--d:.88s" x1="485" y1="380" x2="575" y2="380" stroke="#ff6a52" stroke-width="4" marker-end="url(#qArrR)"/>
    <g class="m-step-fade" style="--d:1.02s">
      <text x="600" y="374" font-size="40" font-weight="800" fill="#ff6a52">1</text>
      <text x="642" y="372" font-size="28" font-weight="800" fill="#ff6a52">2의 자리 받아올림</text>
      <text x="642" y="406" font-size="22" fill="#9d988d">윗자리로 보내는 1</text>
    </g>

    <line x1="870" y1="24" x2="870" y2="510" stroke="rgba(244,241,234,.18)" stroke-width="2"/>

    <!-- 오른쪽: 3 + 1 = 100₂ (4) 연쇄 받아올림 -->
    <text x="930" y="44" font-size="34" font-weight="800" fill="#f4f1ea">3 + 1 = 100<tspan baseline-shift="sub" font-size="65%">2</tspan> (십진수 4)</text>
    <text x="930" y="84" font-size="25" fill="#9d988d">받아올림이 1의 자리 → 2의 자리 → 4의 자리로 이어집니다</text>

    <g font-size="24" font-weight="700" text-anchor="middle">
      <text x="1140" y="148" fill="#e2bd72">4의 자리</text>
      <text x="1320" y="148" fill="#b794ff">2의 자리</text>
      <text x="1500" y="148" fill="#f4f1ea">1의 자리</text>
    </g>

    <path class="m-draw" style="--len:180;--d:.85s" d="M1480 232 Q1410 170 1344 198" fill="none" stroke="#ff6a52" stroke-width="4" marker-end="url(#qArrR)"/>
    <text class="m-step-fade" style="--d:.95s" x="1410" y="176" font-size="22" font-weight="800" fill="#ff6a52" text-anchor="middle">받아올림 1</text>
    <path class="m-draw" style="--len:180;--d:1.25s" d="M1300 232 Q1230 170 1164 198" fill="none" stroke="#ff6a52" stroke-width="4" marker-end="url(#qArrR)"/>
    <text class="m-step-fade" style="--d:1.35s" x="1230" y="176" font-size="22" font-weight="800" fill="#ff6a52" text-anchor="middle">받아올림 1</text>

    <g font-size="58" font-weight="800" text-anchor="middle">
      <text x="1010" y="275" font-size="30" fill="#9d988d">3 =</text>
      <text x="1320" y="275" fill="#b794ff">1</text>
      <text x="1500" y="275" fill="#f4f1ea">1</text>

      <text x="960" y="348" font-size="44" fill="#9d988d">+</text>
      <text x="1010" y="348" font-size="30" fill="#9d988d">1 =</text>
      <text x="1320" y="348" fill="#9d988d">0</text>
      <text x="1500" y="348" fill="#f4f1ea">1</text>

      <line x1="940" y1="382" x2="1580" y2="382" stroke="rgba(244,241,234,.5)" stroke-width="3"/>

      <g class="m-step-fade" style="--d:1.5s">
        <text x="1010" y="458" font-size="30" fill="#e2bd72">4 =</text>
        <text x="1140" y="462" fill="#e2bd72">1</text>
        <text x="1320" y="462" fill="#9d988d">0</text>
        <text x="1500" y="462" fill="#9d988d">0</text>
      </g>
    </g>
    <text x="1320" y="512" font-size="24" font-weight="700" fill="#cfcac0" text-anchor="middle">1의 자리(0)만 보지 않고 세 자리 답(100)을 함께 읽습니다</text>
  </svg>`;
}

// 3차시 요약 전용 미니 반가산 도식 (기존 qCrop 대체)
function qCarryMini() {
  return `<svg viewBox="0 0 400 300" style="width:100%;height:100%;display:block;background:#0b0d12">
    <circle cx="58" cy="100" r="24" fill="#1a1c22" stroke="#e2bd72" stroke-width="2.5"/><text x="58" y="108" font-size="26" font-weight="800" fill="#e2bd72" text-anchor="middle">1</text>
    <circle cx="58" cy="204" r="24" fill="#1a1c22" stroke="#e2bd72" stroke-width="2.5"/><text x="58" y="212" font-size="26" font-weight="800" fill="#e2bd72" text-anchor="middle">1</text>
    <path class="m-signal-flow" d="M84 100 H148 M84 204 H148 M112 100 L148 192 M112 204 L148 112" fill="none" stroke="#e2bd72" stroke-width="2.5"/>
    <rect x="152" y="68" width="112" height="64" rx="8" fill="#122119" stroke="#b8ef3c" stroke-width="2.5"/>
    <text x="208" y="108" font-size="26" font-weight="800" fill="#b8ef3c" text-anchor="middle">XOR</text>
    <rect x="152" y="172" width="112" height="64" rx="8" fill="#241414" stroke="#ff6a52" stroke-width="2.5"/>
    <text x="208" y="212" font-size="26" font-weight="800" fill="#ff6a52" text-anchor="middle">AND</text>
    <line class="m-draw" style="--len:56;--d:.45s" x1="264" y1="100" x2="314" y2="100" stroke="#b8ef3c" stroke-width="3"/>
    <text class="m-pop" style="--d:.58s" x="346" y="109" font-size="34" font-weight="800" fill="#b8ef3c" text-anchor="middle">0</text>
    <text x="346" y="136" font-size="16" font-weight="700" fill="#cfcac0" text-anchor="middle">자리 답</text>
    <line class="m-draw" style="--len:56;--d:.6s" x1="264" y1="204" x2="314" y2="204" stroke="#ff6a52" stroke-width="3"/>
    <text class="m-pop" style="--d:.72s" x="346" y="213" font-size="34" font-weight="800" fill="#ff6a52" text-anchor="middle">1</text>
    <text x="346" y="240" font-size="16" font-weight="700" fill="#ff6a52" text-anchor="middle">받아올림</text>
  </svg>`;
}

// 4차시: 받아올림 먼저 vs 자리 답 먼저 순서 비교 (순차 스텝 드로잉 모션)
function qOrderCompare() {
  const atoms = (x0, y, bits, hi, showLabels = false, d = '.15s') => {
    const labels = ['첫째', '둘째', '받아올림'];
    return `<g class="m-step-fade" style="--d:${d}">${bits.map((b, i) => {
      const cx = x0 + i * 124;
      const stroke = hi === i ? '#e2bd72' : (b ? '#5aa9ff' : '#555');
      const fill = b ? '#17253a' : '#14151a';
      const tc = hi === i ? '#e2bd72' : (b ? '#f4f1ea' : '#8a857b');
      return `<circle cx="${cx}" cy="${y}" r="40" fill="${fill}" stroke="${stroke}" stroke-width="${hi === i ? 4 : 2.5}"/>
        <text x="${cx}" y="${y + 14}" font-size="42" font-weight="800" fill="${tc}" text-anchor="middle">${b}</text>
        ${showLabels ? `<text x="${cx}" y="${y - 54}" font-size="22" font-weight="700" fill="#9d988d" text-anchor="middle">${labels[i]}</text>` : ''}`;
    }).join('')}</g>`;
  };
  return `<svg viewBox="0 0 1696 520" style="width:100%;height:auto;display:block">
    <defs>
      <marker id="qOrdOk" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0 L10 5 L0 10 Z" fill="#b8ef3c"/></marker>
      <marker id="qOrdNo" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0 L10 5 L0 10 Z" fill="#ff6a52"/></marker>
    </defs>

    <!-- 왼쪽: 받아올림 먼저 -->
    <text x="60" y="48" font-size="40" font-weight="800" fill="#b8ef3c">받아올림 먼저</text>
    ${atoms(130, 168, [1, 1, 0], -1, true, '.15s')}
    <text class="m-step-fade" style="--d:.18s" x="480" y="180" font-size="30" font-weight="700" fill="#cfcac0">1 + 1 입력</text>
    <line class="m-draw" style="--len:64;--d:.4s" x1="254" y1="220" x2="254" y2="274" stroke="#b8ef3c" stroke-width="4" marker-end="url(#qOrdOk)"/>
    ${atoms(130, 326, [1, 1, 1], 2, false, '.55s')}
    <text class="m-step-fade" style="--d:.58s" x="480" y="338" font-size="30" font-weight="800" fill="#e2bd72">① 받아올림 → 1</text>
    <line class="m-draw" style="--len:64;--d:.82s" x1="254" y1="378" x2="254" y2="432" stroke="#b8ef3c" stroke-width="4" marker-end="url(#qOrdOk)"/>
    ${atoms(130, 480, [1, 0, 1], 1, false, '.98s')}
    <text class="m-step-fade" style="--d:1.0s" x="480" y="476" font-size="30" font-weight="800" fill="#f4f1ea">② 자리 답 → 0</text>
    <text class="m-pop" style="--d:1.15s" x="480" y="514" font-size="34" font-weight="800" fill="#b8ef3c">답: 10(2진법) = 2</text>

    <line x1="848" y1="16" x2="848" y2="512" stroke="rgba(244,241,234,.18)" stroke-width="2"/>

    <!-- 오른쪽: 자리 답 먼저 -->
    <text x="920" y="48" font-size="40" font-weight="800" fill="#ff6a52">자리 답 먼저</text>
    ${atoms(990, 168, [1, 1, 0], -1, true, '.28s')}
    <text class="m-step-fade" style="--d:.3s" x="1340" y="180" font-size="30" font-weight="700" fill="#cfcac0">1 + 1 입력</text>
    <line class="m-draw" style="--len:64;--d:.58s" x1="1114" y1="220" x2="1114" y2="274" stroke="#ff6a52" stroke-width="4" marker-end="url(#qOrdNo)"/>
    ${atoms(990, 326, [1, 0, 0], 1, false, '.74s')}
    <text class="m-step-fade" style="--d:.76s" x="1340" y="338" font-size="30" font-weight="800" fill="#ff6a52">① 둘째가 0으로 바뀜</text>
    <line class="m-draw" style="--len:64;--d:1.02s" x1="1114" y1="378" x2="1114" y2="432" stroke="#ff6a52" stroke-width="4" marker-end="url(#qOrdNo)"/>
    ${atoms(990, 480, [1, 0, 0], 2, false, '1.18s')}
    <text class="m-step-fade" style="--d:1.2s" x="1340" y="476" font-size="30" font-weight="800" fill="#cfcac0">② 받아올림 실패</text>
    <text class="m-pop" style="--d:1.35s" x="1340" y="514" font-size="34" font-weight="800" fill="#ff6a52">답: 00(2진법) = 0</text>
  </svg>`;
}

// 4차시 요약 전용 미니 순서 도식 (기존 qCrop 대체)
function qOrderMini() {
  const row = (y, bits, hi, tag, col, d) => `<g class="m-step-fade" style="--d:${d}">
    ${bits.map((b, i) => `<circle cx="${66 + i * 64}" cy="${y}" r="22" fill="${b ? '#17253a' : '#14151a'}" stroke="${hi === i ? '#e2bd72' : (b ? '#5aa9ff' : '#555')}" stroke-width="${hi === i ? 3 : 2}"/><text x="${66 + i * 64}" y="${y + 8}" font-size="24" font-weight="800" fill="${hi === i ? '#e2bd72' : (b ? '#f4f1ea' : '#8a857b')}" text-anchor="middle">${b}</text>`).join('')}
    <text x="242" y="${y + 7}" font-size="21" font-weight="800" fill="${col}">${tag}</text>
  </g>`;
  return `<svg viewBox="0 0 400 300" style="width:100%;height:100%;display:block;background:#0b0d12">
    ${row(64, [1, 1, 0], -1, '1+1 입력', '#cfcac0', '.18s')}
    ${row(152, [1, 1, 1], 2, '① 받아올림 1', '#e2bd72', '.44s')}
    ${row(240, [1, 0, 1], 1, '② 자리 답 0', '#b8ef3c', '.72s')}
  </svg>`;
}

// 4차시: 레이저 조사 시간(10μs vs 5μs) 레이저 발사 & 중첩 회전 모션
function qLaserPulse() {
  return `<svg viewBox="0 0 860 600" style="width:100%;height:100%;display:block;background:#0b0d12">
    <defs>
      <marker id="qLpA" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0 L10 5 L0 10 Z" fill="#5aa9ff"/></marker>
      <marker id="qLpG" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0 L10 5 L0 10 Z" fill="#e2bd72"/></marker>
    </defs>

    <!-- 상단: 10μs -->
    <text x="56" y="90" font-size="34" font-weight="800" fill="#5aa9ff">10μs · 뒤집기</text>
    <circle cx="116" cy="196" r="46" fill="#161922" stroke="#9d988d" stroke-width="3"/>
    <text x="116" y="211" font-size="42" font-weight="800" fill="#cfcac0" text-anchor="middle">0</text>

    <rect x="216" y="168" width="330" height="56" rx="28" fill="rgba(90,169,255,.08)" stroke="#5aa9ff" stroke-width="2.5"/>
    <rect class="m-laser-beam" style="--d:0s" x="216" y="168" width="330" height="56" rx="28" fill="rgba(90,169,255,.32)"/>
    <text x="381" y="206" font-size="28" font-weight="800" fill="#ffffff" text-anchor="middle">레이저 10μs</text>
    <line class="m-draw" style="--len:92;--d:.55s" x1="560" y1="196" x2="646" y2="196" stroke="#5aa9ff" stroke-width="4" marker-end="url(#qLpA)"/>

    <g class="m-pop" style="--d:.8s">
      <circle cx="724" cy="196" r="46" fill="#1b2d4a" stroke="#5aa9ff" stroke-width="3.5" style="filter:drop-shadow(0 0 14px rgba(90,169,255,.45))"/>
      <text x="724" y="211" font-size="42" font-weight="800" fill="#ffffff" text-anchor="middle">1</text>
    </g>

    <line x1="56" y1="306" x2="804" y2="306" stroke="rgba(244,241,234,.14)" stroke-width="1.5"/>

    <!-- 하단: 5μs -->
    <text x="56" y="388" font-size="34" font-weight="800" fill="#e2bd72">5μs · 중첩</text>
    <circle cx="116" cy="490" r="46" fill="#161922" stroke="#9d988d" stroke-width="3"/>
    <text x="116" y="505" font-size="42" font-weight="800" fill="#cfcac0" text-anchor="middle">0</text>

    <rect x="216" y="462" width="166" height="56" rx="28" fill="rgba(226,189,114,.08)" stroke="#e2bd72" stroke-width="2.5"/>
    <rect class="m-laser-beam" style="--d:.45s" x="216" y="462" width="166" height="56" rx="28" fill="rgba(226,189,114,.32)"/>
    <text x="299" y="500" font-size="28" font-weight="800" fill="#fff4d6" text-anchor="middle">5μs</text>
    <line class="m-draw" style="--len:82;--d:.95s" x1="396" y1="490" x2="472" y2="490" stroke="#e2bd72" stroke-width="4" marker-end="url(#qLpG)"/>

    <g class="m-pop" style="--d:1.15s">
      <circle class="m-qubit-spin" cx="550" cy="490" r="46" fill="#252116" stroke="#e2bd72" stroke-width="3.5" stroke-dasharray="11 7"/>
      <text x="550" y="502" font-size="30" font-weight="800" fill="#e2bd72" text-anchor="middle">중첩</text>
    </g>

    <line class="m-draw" style="--len:56;--d:1.5s" x1="606" y1="490" x2="658" y2="490" stroke="#e2bd72" stroke-width="3" stroke-dasharray="5 5" marker-end="url(#qLpG)"/>
    <text class="m-step-fade" style="--d:1.55s" x="632" y="472" font-size="20" font-weight="700" fill="#e2bd72" text-anchor="middle">+5μs</text>
    <g class="m-pop" style="--d:1.75s">
      <circle cx="724" cy="490" r="46" fill="#1b2d4a" stroke="#5aa9ff" stroke-width="3.5"/>
      <text x="724" y="505" font-size="42" font-weight="800" fill="#ffffff" text-anchor="middle">1</text>
    </g>
  </svg>`;
}

// ---------------------------------------------------------------------------
// 전용 스튜디오 벡터 (중복·잘라쓰기 완전 해소용)
// ---------------------------------------------------------------------------
function qToolArt(kind) {
  const bg = '<rect width="400" height="300" fill="#101217"/>';
  if (kind === 'stones') {
    let s = '';
    const pts = [[90, 120, 1], [140, 100, 0], [120, 160, 1], [180, 140, 0], [70, 185, 0], [160, 200, 1], [210, 95, 1]];
    for (const [x, y, w] of pts) s += `<ellipse cx="${x}" cy="${y + 6}" rx="26" ry="10" fill="#000" opacity=".5"/><ellipse cx="${x}" cy="${y}" rx="26" ry="18" fill="${w ? '#eceae4' : '#1f2023'}" stroke="${w ? '#bbb' : '#444'}" stroke-width="1.5"/>`;
    for (let k = 0; k < 70; k++) { const x = 250 + (k * 37) % 120, y = 90 + (k * 53) % 150, a = (k * 47) % 180; s += `<ellipse cx="${x}" cy="${y}" rx="7" ry="3.5" fill="#f1e6c8" transform="rotate(${a} ${x} ${y})"/>`; }
    return `<svg viewBox="0 0 400 300" style="width:100%;height:100%;display:block">${bg}${s}</svg>`;
  }
  if (kind === 'tray') {
    return `<svg viewBox="0 0 400 300" style="width:100%;height:100%;display:block">${bg}
      <rect x="44" y="52" width="312" height="196" rx="18" fill="#181c24" stroke="#e2bd72" stroke-width="3"/>
      <rect x="62" y="70" width="276" height="160" rx="10" fill="#0d1016" stroke="rgba(244,241,234,.18)" stroke-width="1.5"/>
      ${[[120,126,1],[168,144,0],[136,184,0],[220,132,1],[262,172,1],[210,188,0]].map(([x,y,w]) => `<circle cx="${x}" cy="${y}" r="18" fill="${w ? '#eceae4' : '#252932'}" stroke="${w ? '#bbb' : '#555'}" stroke-width="1.5"/>`).join('')}
      <text x="200" y="276" font-size="18" font-weight="700" fill="#9d988d" text-anchor="middle">트레이 안쪽에서만 다루기</text>
    </svg>`;
  }
  if (kind === 'team') {
    const items = [['수소 H₂', '4가지', '#5aa9ff', 40, 56], ['물 H₂O', '1,024가지', '#5aa9ff', 210, 56], ['카페인', '5×10³⁰', '#ffb347', 40, 166], ['페니실린', '10⁵³', '#ff6a52', 210, 166]];
    return `<svg viewBox="0 0 400 300" style="width:100%;height:100%;display:block">${bg}
      ${items.map(([a, b, c, x, y], i) => `<g class="m-step-fade" style="--d:${(.18 + i * .12).toFixed(2)}s">
        <rect x="${x}" y="${y}" width="150" height="86" rx="8" fill="#161922" stroke="${c}" stroke-width="2"/>
        <text x="${x + 75}" y="${y + 36}" font-size="22" font-weight="800" fill="#f4f1ea" text-anchor="middle">${a}</text>
        <text x="${x + 75}" y="${y + 68}" font-size="20" font-weight="700" fill="${c}" text-anchor="middle">${b}</text>
      </g>`).join('')}
    </svg>`;
  }
  if (kind === 'coin_prep') {
    return `<svg viewBox="0 0 400 400" style="width:100%;height:100%;display:block;background:#101217">
      <defs><radialGradient id="qCpBr" cx=".38" cy=".34" r=".72"><stop offset="0" stop-color="#f6df9e"/><stop offset=".6" stop-color="#c99b43"/><stop offset="1" stop-color="#7c5b1e"/></radialGradient></defs>
      <ellipse cx="200" cy="316" rx="112" ry="20" fill="#000" opacity=".55"/>
      <circle cx="200" cy="196" r="118" fill="url(#qCpBr)" stroke="#f5dfa4" stroke-width="3"/>
      <circle cx="200" cy="196" r="96" fill="none" stroke="rgba(255,244,210,.45)" stroke-width="2" stroke-dasharray="6 4"/>
      <text x="200" y="218" font-size="84" font-weight="800" fill="#3a2808" text-anchor="middle">0 / 1</text>
    </svg>`;
  }
  if (kind === 'tray_spin') {
    return `<svg viewBox="0 0 400 300" style="width:100%;height:100%;display:block">${bg}
      <rect x="44" y="48" width="312" height="204" rx="18" fill="#171b23" stroke="#e2bd72" stroke-width="2.5"/>
      <ellipse cx="200" cy="212" rx="64" ry="12" fill="#000" opacity=".6"/>
      <ellipse cx="200" cy="144" rx="54" ry="58" fill="#d8b467" opacity=".14"/>
      <ellipse class="m-coin-spin" cx="200" cy="144" rx="28" ry="58" fill="#e2bd72" opacity=".45"/>
      <ellipse cx="200" cy="144" rx="8" ry="58" fill="#f3d896"/>
    </svg>`;
  }
  if (kind === 'palm_cover') {
    return `<svg viewBox="0 0 400 300" style="width:100%;height:100%;display:block">${bg}
      <ellipse cx="200" cy="232" rx="92" ry="26" fill="#7c5b1e"/>
      <ellipse cx="200" cy="222" rx="92" ry="26" fill="#d4aa54"/>
      <path class="m-draw" style="--len:64;--d:.28s" d="M200 104 V178" stroke="#e2bd72" stroke-width="4"/>
      <polygon class="m-step-fade" style="--d:.52s" points="188,168 212,168 200,186" fill="#e2bd72"/>
      <rect x="108" y="54" width="184" height="44" rx="22" fill="#232834" stroke="#f4f1ea" stroke-width="2.5"/>
      <text x="200" y="83" font-size="22" font-weight="800" fill="#f4f1ea" text-anchor="middle">손바닥으로 가볍게</text>
    </svg>`;
  }
  if (kind === 'metaphor') {
    return `<svg viewBox="0 0 400 300" style="width:100%;height:100%;display:block">${bg}
      <ellipse class="m-coin-spin" cx="116" cy="142" rx="22" ry="54" fill="#e2bd72" opacity=".75"/>
      <circle cx="284" cy="142" r="56" fill="#181d29" stroke="#5aa9ff" stroke-width="2.5"/>
      <ellipse cx="284" cy="142" rx="56" ry="16" fill="none" stroke="#e2bd72" stroke-width="2" stroke-dasharray="5 4"/>
      <text x="200" y="154" font-size="38" font-weight="800" fill="#9d988d" text-anchor="middle">≈</text>
      <text x="116" y="240" font-size="20" font-weight="700" fill="#cfcac0" text-anchor="middle">도는 동전</text>
      <text x="284" y="240" font-size="20" font-weight="700" fill="#cfcac0" text-anchor="middle">지구본 비유</text>
    </svg>`;
  }
  if (kind === 'pens') {
    return `<svg viewBox="0 0 400 400" style="width:100%;height:100%;display:block;background:#101217">
      <g transform="rotate(-36 200 200)">
        <rect x="148" y="64" width="24" height="236" rx="10" fill="#1c2230" stroke="#93c5fd" stroke-width="2.5"/>
        <rect x="148" y="114" width="24" height="18" fill="#5aa9ff"/>
        <polygon points="148,300 172,300 160,334" fill="#e5e7eb"/>
        <rect x="212" y="76" width="22" height="224" rx="4" fill="#d4aa54"/>
        <polygon points="212,300 234,300 223,334" fill="#f3dfb8"/>
        <polygon points="219,322 227,322 223,334" fill="#1f2937"/>
      </g>
    </svg>`;
  }
  if (kind === 'flag_states') {
    return `<svg viewBox="0 0 720 480" style="width:100%;height:100%;display:block;background:#0b0d12">
      <g class="m-step-fade" style="--d:.16s">
        <line x1="190" y1="64" x2="190" y2="288" stroke="#9ca3af" stroke-width="9" stroke-linecap="round"/>
        <path class="m-flag-wave" d="M196 70 L338 108 L196 146 Z" fill="#e2bd72" style="filter:drop-shadow(0 0 18px rgba(226,189,114,.55))"/>
        <text x="220" y="346" font-size="40" font-weight="800" fill="#e2bd72" text-anchor="middle">올림 = 1</text>
      </g>
      <line x1="360" y1="54" x2="360" y2="358" stroke="rgba(244,241,234,.14)" stroke-width="2"/>
      <g class="m-step-fade" style="--d:.34s">
        <line x1="510" y1="64" x2="510" y2="288" stroke="#9ca3af" stroke-width="9" stroke-linecap="round"/>
        <path d="M516 206 L568 288 L516 288 Z" fill="#4b5563"/>
        <text x="530" y="346" font-size="40" font-weight="800" fill="#9d988d" text-anchor="middle">내림 = 0</text>
      </g>
    </svg>`;
  }
  if (kind === 'predict') {
    return `<svg viewBox="0 0 400 300" style="width:100%;height:100%;display:block">${bg}
      <rect x="40" y="96" width="128" height="96" rx="10" fill="#181c24" stroke="#e2bd72" stroke-width="2.5"/>
      <text x="104" y="140" font-size="22" font-weight="800" fill="#e2bd72" text-anchor="middle">먼저 예상</text>
      <text x="104" y="172" font-size="26" font-weight="800" fill="#f4f1ea" text-anchor="middle">?</text>
      <path class="m-draw" style="--len:56;--d:.35s" d="M178 144 H224" stroke="#9d988d" stroke-width="3.5"/>
      <rect class="m-step-fade" style="--d:.52s" x="234" y="96" width="128" height="96" rx="10" fill="#122119" stroke="#b8ef3c" stroke-width="2.5"/>
      <text class="m-step-fade" style="--d:.55s" x="298" y="140" font-size="22" font-weight="800" fill="#b8ef3c" text-anchor="middle">깃발 확인</text>
      <text class="m-step-fade" style="--d:.6s" x="298" y="172" font-size="26" font-weight="800" fill="#f4f1ea" text-anchor="middle">0011 = 3</text>
    </svg>`;
  }
  if (kind === 'gate_focus') {
    return `<svg viewBox="0 0 400 300" style="width:100%;height:100%;display:block">${bg}
      <rect x="44" y="54" width="312" height="82" rx="10" fill="#122119" stroke="#b8ef3c" stroke-width="2.5"/>
      <text x="72" y="104" font-size="28" font-weight="800" fill="#b8ef3c">XOR</text>
      <text x="330" y="103" font-size="22" font-weight="700" fill="#f4f1ea" text-anchor="end">현재 자리 답</text>
      <rect x="44" y="164" width="312" height="82" rx="10" fill="#241414" stroke="#ff6a52" stroke-width="2.5"/>
      <text x="72" y="214" font-size="28" font-weight="800" fill="#ff6a52">AND</text>
      <text x="330" y="213" font-size="22" font-weight="700" fill="#f4f1ea" text-anchor="end">윗자리 받아올림</text>
    </svg>`;
  }
  if (kind === 'tr_switch') {
    return `<svg viewBox="0 0 400 300" style="width:100%;height:100%;display:block">${bg}
      <text x="32" y="54" font-size="22" font-weight="800" fill="#5aa9ff">전압 ON · 길 열림 (1)</text>
      <path d="M32 96 H368" stroke="#5aa9ff" stroke-width="5" opacity=".3"/>
      <path class="m-signal-flow" d="M32 96 H368" stroke="#5aa9ff" stroke-width="5"/>
      <circle cx="200" cy="96" r="16" fill="#5aa9ff"/>
      <line x1="32" y1="154" x2="368" y2="154" stroke="rgba(244,241,234,.14)"/>
      <text x="32" y="204" font-size="22" font-weight="800" fill="#9d988d">전압 OFF · 차단 (0)</text>
      <path d="M32 246 H166 M234 246 H368" stroke="#6b6f75" stroke-width="5"/>
      <line x1="176" y1="226" x2="224" y2="266" stroke="#ff6a52" stroke-width="4"/>
    </svg>`;
  }
  if (kind === 'model_note') {
    return `<svg viewBox="0 0 400 300" style="width:100%;height:100%;display:block">${bg}
      <circle cx="122" cy="182" r="34" fill="#161922" stroke="#9d988d" stroke-width="3"/><text x="122" y="192" font-size="30" font-weight="800" fill="#cfcac0" text-anchor="middle">0</text>
      <text x="122" y="246" font-size="20" font-weight="700" fill="#9d988d" text-anchor="middle">낮은 구슬</text>
      <circle cx="278" cy="112" r="34" fill="#1b2d4a" stroke="#5aa9ff" stroke-width="3.5" style="filter:drop-shadow(0 0 14px rgba(90,169,255,.55))"/><text x="278" y="122" font-size="30" font-weight="800" fill="#ffffff" text-anchor="middle">1</text>
      <text x="278" y="246" font-size="20" font-weight="700" fill="#5aa9ff" text-anchor="middle">높고 밝은 구슬</text>
    </svg>`;
  }
  if (kind === 'meaning_1plus1') {
    return `<svg viewBox="0 0 400 300" style="width:100%;height:100%;display:block">${bg}
      <text x="200" y="92" font-size="44" font-weight="800" fill="#e2bd72" text-anchor="middle">1 + 1 = 10₂</text>
      <rect x="44" y="132" width="312" height="52" rx="8" fill="#122119" stroke="#b8ef3c" stroke-width="2"/>
      <text x="200" y="166" font-size="22" font-weight="700" fill="#b8ef3c" text-anchor="middle">상태 조작 · 측정 원리 이해</text>
      <rect x="44" y="202" width="312" height="52" rx="8" fill="#241414" stroke="#ff6a52" stroke-width="2"/>
      <text x="200" y="236" font-size="22" font-weight="700" fill="#ff8a6a" text-anchor="middle">덧셈 속도 자랑용 아님</text>
    </svg>`;
  }
  if (kind === 'ion_pipeline') {
    const steps = [['식히기', '#b794ff'], ['0 준비', '#5aa9ff'], ['레이저 조작', '#e2bd72'], ['확인용 빛', '#b8ef3c']];
    return `<svg viewBox="0 0 400 300" style="width:100%;height:100%;display:block">${bg}
      ${steps.map(([label, c], i) => {
        const y = 32 + i * 62, d = (0.16 + i * 0.14).toFixed(2) + 's';
        return `<g class="m-step-fade" style="--d:${d}">
          <rect x="44" y="${y}" width="312" height="48" rx="8" fill="#151822" stroke="${c}" stroke-width="2"/>
          <text x="72" y="${y + 32}" font-size="22" font-weight="800" fill="${c}">${i + 1}</text>
          <text x="116" y="${y + 32}" font-size="23" font-weight="700" fill="#f4f1ea">${label}</text>
        </g>`;
      }).join('')}
    </svg>`;
  }
  return '';
}

window.presentationModalData.quantum = {
    // -----------------------------------------------------------------------
    // 양자 1차시: 슈퍼컴퓨터도 멈춰버린 분자의 세계
    // -----------------------------------------------------------------------
    1: {
      lessonTitle: '[1차시] 슈퍼컴퓨터도 멈춰버린 분자의 세계: 원자 레고 퍼즐과 지수 폭발',
      badge: '양자 1차시 · 지수 폭발',
      design: 'stage',
      slides: [
        {
          title: '이번 시간에는?',
          layout: 'cover',
          content: `
            <div class="ps-cover-bg"><img src="${qImg('oled_quantum_sim_lab.jpg')}" alt="컴퓨터 화면 속 분자 모형"></div>
            <div class="ps-cover-txt">
              <div class="ps-kicker">양자 1차시 · 지수 폭발</div>
              <div class="ps-ask">이번 시간에는?</div>
              <h1 style="font-size:104px">슈퍼컴퓨터도<br>멈춰 버린<br>분자의 세계</h1>
            </div>
          `
        },
        {
          title: '체스판과 쌀알',
          content: `
            <h2>체스판과 쌀알</h2>
            <div class="ps-body ps-split" style="grid-template-columns:780px 1fr">
              <figure>${qChessboard()}</figure>
              <div class="txt">
                <div><h3>한 칸 갈 때마다 2배</h3>
                  <p>첫 칸에 쌀 1톨, 둘째 칸에 2톨, 셋째 칸에 4톨… 이렇게 2배씩 늘리면 64칸을 모두 합해 <strong>약 1,800경 톨</strong>이 됩니다. 전 세계가 수백 년 동안 거두는 쌀보다 많은 양입니다.</p></div>
                <p class="ps-q2" style="font-size:48px">“1초에 100경 번 계산하는 슈퍼컴퓨터도 왜 커피 속 <em>카페인 분자 하나</em>를 정확히 계산하지 못할까?”</p>
              </div>
            </div>
          `
        },
        {
          title: '학습 목표',
          layout: 'goal-slide is-quantum',
          content: `
            <div class="ps-goal-grid">
              <div class="ps-goal-left"><h2>학습 목표</h2><span class="ps-goal-badge">양자 1차시 · 지수 폭발</span><div class="ps-goal-rule"></div></div>
              <p class="ps-goal" style="font-size:62px">분자 속 전자가 늘어날수록 계산해야 할 경우의 수가 2의 거듭제곱으로 불어나는 <u>지수 폭발</u>을 계산해 보고, 슈퍼컴퓨터로도 <u>분자를 정확히 계산하기 어려운 까닭</u>을 설명할 수 있다.</p>
            </div>
          `
        },
        {
          title: '탐구 준비물',
          content: `
            <h2>탐구 준비물</h2>
            <div class="ps-body">
              <div class="ps-tools4 three">
                <figure><div class="ps-ph"><img src="${getToolAsset('v2/shared_prep_tablet.jpg')}" alt="스마트기기"></div><h3><span class="n">1</span>스마트기기</h3><p>계산기 기능으로 2<sup>N</sup> 계산</p></figure>
                <figure><div class="ps-ph">${qToolArt('stones')}</div><h3><span class="n">2</span>바둑알 또는 쌀알 모형</h3><p>2배씩 늘어나는 양 체감</p></figure>
                <figure><div class="ps-ph"><img src="${getToolAsset('q_ws1.jpg')}" alt="지수 폭발 체험 활동지" style="object-position:top"></div><h3><span class="n">3</span>지수 폭발 체험 활동지</h3><p>분자별 경우의 수 기록</p></figure>
              </div>
            </div>
          `
        },
        {
          title: '탐구활동 시 주의 사항',
          content: `
            <h2>탐구활동 시 주의 사항</h2>
            <div class="ps-body ps-cols3">
              <figure><div class="ps-ph">${qToolArt('tray')}</div><h3><span class="n">1</span>모형 분실 방지</h3>
                <p>바둑알과 쌀알 모형은 <strong>트레이 안에서</strong> 다룹니다.</p></figure>
              <figure><div class="ps-ph">${qCalcE()}</div><h3><span class="n">2</span>큰 수 읽기</h3>
                <p>계산기의 <strong>E</strong>는 10의 거듭제곱입니다. <strong>1E30 = 10<sup>30</sup></strong></p></figure>
              <figure><div class="ps-ph">${qToolArt('team')}</div><h3><span class="n">3</span>나누어 계산하기</h3>
                <p>분자를 나누어 맡아 계산하고, 무엇과 비교하면 크기가 실감 나는지 이야기합니다.</p></figure>
            </div>
          `
        },
        {
          title: '전자가 하나 늘 때마다 경우의 수는 2배',
          content: `
            <h2>전자가 하나 늘 때마다 경우의 수는 2배</h2>
            <div class="ps-body">
              <div style="margin:auto 0">${qTree()}</div>
              <div class="ps-two">
                <p><strong>서로 영향을 주고받는 전자.</strong> 음(-)전하를 띤 전자들은 서로 밀어내고 양(+)전하를 띤 원자핵에는 끌려가므로, 전자 하나씩 따로 계산할 수 없습니다.</p>
                <p><strong>아주 단순하게 생각해도 2<sup>N</sup>.</strong> 전자 하나가 두 가지 상태 중 하나를 가진다고만 해도, 전자가 N개이면 2<sup>N</sup>가지 경우를 함께 따져야 합니다.</p>
              </div>
            </div>
          `
        },
        {
          title: '분자별 전자 수와 경우의 수',
          content: `
            <h2>분자별 전자 수와 경우의 수</h2>
            <div class="ps-body">
              <table class="ps-table">
                <thead><tr><th style="width:17%">물질</th><th style="width:17%">화학식</th><th style="width:12%">전자 수</th><th style="width:22%">경우의 수 (2<sup>N</sup>)</th><th>무엇보다 많을까?</th></tr></thead>
                <tbody>
                  <tr><td>수소 분자</td><td>H<sub>2</sub></td><td>2개</td><td>2<sup>2</sup> = 4가지</td><td style="color:#cfcac0">순식간에 계산</td></tr>
                  <tr><td>물 분자</td><td>H<sub>2</sub>O</td><td>10개</td><td>2<sup>10</sup> = 1,024가지</td><td style="color:#cfcac0">순식간에 계산</td></tr>
                  <tr><td>카페인</td><td>C<sub>8</sub>H<sub>10</sub>N<sub>4</sub>O<sub>2</sub></td><td>102개</td><td>약 5×10<sup>30</sup>가지</td>
                    <td><div class="ps-reveal" style="--c:#ffb347" onclick="this.classList.toggle('revealed')"><button type="button">결과 확인</button><span class="res"><i></i>지구의 모든 모래알보다 많음</span></div></td></tr>
                  <tr><td>페니실린</td><td>C<sub>16</sub>H<sub>18</sub>N<sub>2</sub>O<sub>4</sub>S</td><td>176개</td><td>약 10<sup>53</sup>가지</td>
                    <td><div class="ps-reveal" style="--c:#ff6a52" onclick="this.classList.toggle('revealed')"><button type="button">결과 확인</button><span class="res"><i></i>지구 전체 원자 수보다 많음</span></div></td></tr>
                </tbody>
              </table>
            </div>
          `
        },
        {
          title: '지수 폭발',
          content: `
            <h2>지수 폭발</h2>
            <div class="ps-body">
              <div style="margin:auto 0">${qLadder()}</div>
              <p class="ps-def"><b>지수 폭발이란?</b>하나가 늘 때마다 2배씩 곱해져 수가 걷잡을 수 없이 커지는 현상. 지구의 모든 원자를 컴퓨터 메모리로 써도 페니실린의 경우의 수를 다 적어 둘 수 없습니다.</p>
            </div>
          `
        },
        {
          title: '화학자의 고민과 파인만의 제안',
          content: `
            <h2>화학자의 고민과 파인만의 제안</h2>
            <div class="ps-body ps-split" style="grid-template-columns:1.3fr 1fr">
              <figure style="align-self:center;background:none"><img src="${qImg('quantum_superconducting_vs_iontrap.jpg')}" alt="오늘날 연구되는 두 가지 양자 컴퓨터" style="height:auto"></figure>
              <div class="txt">
                <div><h3>직접 만들어 보는 수밖에</h3>
                  <p>분자를 정확히 계산할 수 없어, 화학자들은 수많은 물질을 직접 만들고 시험하며 실패를 거듭해 왔습니다. 신약 하나를 개발하는 데 보통 <strong>10년 이상, 수조 원</strong>이 듭니다.</p></div>
                <div><h3>리처드 파인만, 1981년</h3>
                  <p>“자연은 양자역학을 따르므로, 자연을 흉내 내려면 <strong>컴퓨터도 양자역학의 원리로 만들어야 한다</strong>.” 이 생각이 양자 컴퓨터 연구의 출발점이 되었습니다. 왼쪽은 오늘날 연구되는 두 가지 양자 컴퓨터입니다.</p></div>
              </div>
            </div>
          `
        },
        {
          title: '1차시 핵심 배움 정리',
          content: `
            <h2>1차시 핵심 배움 정리</h2>
            <div class="ps-body ps-cols3">
              <figure><div class="ps-ph">${qTreeMini()}</div><h3><span class="n">1</span>전자 하나에 2배</h3>
                <p>서로 영향을 주고받는 전자는 하나 늘 때마다 경우의 수가 <strong>2배</strong>가 됩니다.</p></figure>
              <figure><div class="ps-ph">${qPowerBars()}</div><h3><span class="n">2</span>지수 폭발 2<sup>N</sup></h3>
                <p>카페인은 모래알 수를, 페니실린은 지구 원자 수를 넘어섭니다.</p></figure>
              <figure><div class="ps-ph"><img src="${qImg('home_quantum.jpg')}" alt="양자 컴퓨터를 살펴보는 한국 학생들"></div><h3><span class="n">3</span>양자 컴퓨터가 필요한 까닭</h3>
                <p>양자역학을 따르는 분자는 양자역학으로 작동하는 컴퓨터로 계산해야 합니다.</p></figure>
            </div>
          `
        },
        {
          title: '다음 시간에는?',
          content: `
            <div class="ps-next-bg"><img src="${qImg('quantum_trapped_ion_chip.jpg')}" alt="양자 큐비트를 구현하는 정밀 양자 칩"></div>
            <div class="ps-next-txt">
              <h2>다음 시간에는?</h2>
              <p class="ps-q3">“컴퓨터의 비트가 0과 1을 동시에 품을 수 있다면 무엇이 달라질까?”</p>
              <p>도는 동전으로 큐비트의 ‘중첩’을 알아봅니다.</p>
            </div>
          `
        }
      ]
    },

    // -----------------------------------------------------------------------
    // 양자 2차시: 0과 1이 동시에 춤추는 마법
    // -----------------------------------------------------------------------
    2: {
      lessonTitle: '[2차시] 0과 1이 동시에 춤추는 마법: 동전 팽이와 양자 큐비트',
      badge: '양자 2차시 · 비트와 큐비트',
      design: 'stage',
      slides: [
        {
          title: '이번 시간에는?',
          layout: 'cover',
          content: `
            <div class="ps-cover-bg"><img src="${getToolAsset('quantum_coin_state.png')}" alt="도는 황동 동전과 지구본 모형"></div>
            <div class="ps-cover-txt">
              <div class="ps-kicker">양자 2차시 · 비트와 큐비트</div>
              <div class="ps-ask">이번 시간에는?</div>
              <h1 style="font-size:104px">0과 1이<br>동시에 춤추는<br>동전 팽이</h1>
            </div>
          `
        },
        {
          title: '멈춘 동전과 도는 동전',
          content: `
            <h2>멈춘 동전과 도는 동전</h2>
            <div class="ps-body">
              <div class="ps-trio duo">
                <figure><img src="${getToolAsset('q2_coin_still.jpg')}" alt="책상에 누운 동전"><figcaption>책상에 누운 동전 · 앞면(0) 아니면 뒷면(1) 중 딱 하나</figcaption></figure>
                <figure><img src="${getToolAsset('q2_coin_spin.jpg')}" alt="팽이처럼 빠르게 도는 동전"><figcaption>팽이처럼 도는 동전 · 앞뒤가 섞여 아직 정해지지 않음</figcaption></figure>
              </div>
              <p class="ps-question">“도는 동전은 지금 앞면일까, 뒷면일까? 손으로 <span class="uv">덮는 순간</span>에는 무슨 일이 일어날까?”</p>
            </div>
          `
        },
        {
          title: '학습 목표',
          layout: 'goal-slide is-quantum',
          content: `
            <div class="ps-goal-grid">
              <div class="ps-goal-left"><h2>학습 목표</h2><span class="ps-goal-badge">양자 2차시 · 비트와 큐비트</span><div class="ps-goal-rule"></div></div>
              <p class="ps-goal" style="font-size:62px">바닥에 놓인 동전(비트)과 회전하는 동전(큐비트)을 비교하여 <u>비트와 큐비트의 차이</u>를 설명하고, <u>양자 컴퓨터가 문제를 푸는 방식</u>을 이해할 수 있다.</p>
            </div>
          `
        },
        {
          title: '탐구 준비물',
          content: `
            <h2>탐구 준비물</h2>
            <div class="ps-body">
              <div class="ps-tools4">
                <figure><div class="ps-ph">${qToolArt('coin_prep')}</div><h3><span class="n">1</span>동전</h3><p>학생 1인당 1개</p></figure>
                <figure><div class="ps-ph"><img src="${getToolAsset('v2/oled2_safety_tablet_desk.jpg')}" alt="스마트기기"></div><h3><span class="n">2</span>스마트기기</h3><p>가상실험실 접속</p></figure>
                <figure><div class="ps-ph"><img src="${getToolAsset('quantum_coin_qubit_lab.jpg')}" alt="동전 팽이와 큐비트 중첩 가상실험실" style="object-fit:contain;background:#05060a"></div><h3><span class="n">3</span>가상실험실</h3><p>동전 팽이와 큐비트 중첩</p></figure>
                <figure><div class="ps-ph"><img src="${getToolAsset('q_ws2.jpg')}" alt="2차시 활동지" style="object-position:top"></div><h3><span class="n">4</span>활동지</h3><p>비트와 큐비트 비교</p></figure>
              </div>
            </div>
          `
        },
        {
          title: '탐구활동 시 주의 사항',
          content: `
            <h2>탐구활동 시 주의 사항</h2>
            <div class="ps-body ps-cols3">
              <figure><div class="ps-ph">${qToolArt('tray_spin')}</div><h3><span class="n">1</span>트레이 안에서 돌리기</h3>
                <p>동전이 튕겨 나가지 않도록 트레이 안쪽에서 부드럽게 돌립니다.</p></figure>
              <figure><div class="ps-ph">${qToolArt('palm_cover')}</div><h3><span class="n">2</span>손바닥으로 덮기</h3>
                <p>손톱이 부딪히지 않도록 <strong>손바닥 전체로 가볍게</strong> 덮습니다.</p></figure>
              <figure><div class="ps-ph">${qToolArt('metaphor')}</div><h3><span class="n">3</span>비유임을 기억하기</h3>
                <p>도는 동전과 지구본은 <strong>비유 모형</strong>입니다. 실제 동전이 양자 상태인 것은 아닙니다.</p></figure>
            </div>
          `
        },
        {
          title: '직접 해 보기: 도는 동전을 덮으면?',
          content: `
            <h2>직접 해 보기: 도는 동전을 덮으면?</h2>
            <div class="ps-body">
              <div style="flex:1;min-height:0;display:grid;grid-template-columns:1.25fr 260px 1fr;gap:0;align-items:center">
                <figure style="height:100%;max-height:560px">${qCoinSpinLarge()}</figure>
                <svg viewBox="0 0 260 200" style="width:100%;height:auto"><path class="m-draw" style="--len:200;--d:.3s" d="M20 100 H210" stroke="#e2bd72" stroke-width="6"/><path class="m-step-fade" style="--d:.7s" d="M206 82 L240 100 L206 118 Z" fill="#e2bd72"/>
                  <text x="130" y="66" font-size="28" font-weight="800" fill="#e2bd72" text-anchor="middle">손바닥으로</text><text x="130" y="152" font-size="28" font-weight="800" fill="#e2bd72" text-anchor="middle">덮는 순간</text></svg>
                <div style="display:grid;grid-template-rows:1fr auto 1fr;gap:10px;height:100%;max-height:560px">
                  <figure style="min-height:0">${qCoinFlat('0')}</figure>
                  <div style="text-align:center;font-size:30px;font-weight:700;color:var(--mute)">또는</div>
                  <figure style="min-height:0">${qCoinFlat('1')}</figure>
                </div>
              </div>
              <div class="ps-ask-row">
                <p><b>생각해 보기</b>손바닥으로 덮는 행동은 양자 컴퓨터에서 무엇에 해당할까요?</p>
                <div class="ps-reveal" style="--c:#e2bd72" onclick="this.classList.toggle('revealed')"><button type="button">결과 확인</button><span class="res" style="font-size:40px"><i></i>측정</span></div>
              </div>
            </div>
          `
        },
        {
          title: '비트와 큐비트',
          content: `
            <h2>비트와 큐비트</h2>
            <div class="ps-body">
              <div style="margin:auto 0">${qQubitPanels()}</div>
              <p class="ps-def"><b>중첩이란?</b>측정하기 전까지 0과 1이 일정한 비율로 함께 섞여 있는 상태. 측정하면 그 비율에 따라 0 또는 1 하나로 정해집니다.</p>
            </div>
          `
        },
        {
          title: '가상실험실: 동전 팽이와 큐비트 중첩',
          content: `
            <h2>가상실험실: 동전 팽이와 큐비트 중첩</h2>
            <div class="ps-body">
              <div class="ps-rail" style="margin-bottom:20px"><span style="--rc:#e2bd72">1단계 · 상태 정하기</span><span style="--rc:#b794ff">2단계 · 100번 측정</span><span style="--rc:#5aa9ff">3단계 · 비율 확인</span></div>
              <div class="ps-cols3 ps-steps">
                <figure><div class="ps-ph"><img src="${getToolAsset('q2_lab_bit.jpg')}" alt="누운 동전(비트) 100번 측정 화면" style="object-fit:contain;background:#05060a"></div>
                  <h3 style="margin-top:22px;font-size:36px">누운 동전(비트) 확인</h3>
                  <p style="margin-top:10px;font-size:26px">앞면(0)·뒷면(1)이 고정되어 <strong>100번 모두 같은 값</strong>이 나옵니다.</p></figure>
                <figure><div class="ps-ph"><img src="${getToolAsset('q2_lab_qubit90.jpg')}" alt="도는 동전 적도 90도 100번 측정 화면" style="object-fit:contain;background:#05060a"></div>
                  <h3 style="margin-top:22px;font-size:36px">적도(90°)에서 100번 측정</h3>
                  <p style="margin-top:10px;font-size:26px">화살표가 적도를 가리키면 <strong>0과 1이 거의 반반</strong>씩 나옵니다.</p></figure>
                <figure><div class="ps-ph"><img src="${getToolAsset('q2_lab_qubit45.jpg')}" alt="화살표를 45도로 기울여 100번 측정한 화면" style="object-fit:contain;background:#05060a"></div>
                  <h3 style="margin-top:22px;font-size:36px">화살표 기울기 바꾸기</h3>
                  <p style="margin-top:10px;font-size:26px"><strong>북극(0 쪽)</strong>에 가까울수록 0, <strong>남극(1 쪽)</strong>에 가까울수록 1이 많습니다.</p></figure>
              </div>
              <div class="ps-ask-row" style="margin-top:26px;padding-top:24px">
                <p><b>관찰 질문</b>화살표 기울기를 바꿀 때마다 100번 측정 결과의 비율은 어떻게 달라질까요?</p>
                <button type="button" class="ps-cta" onclick="openVirtualLabModal('q2')">2차시 큐비트 가상실험실 열기</button>
              </div>
            </div>
          `
        },
        {
          title: '가상실험실 결과 비교: 비트 vs 큐비트',
          content: `
            <h2>가상실험실 결과 비교: 비트 vs 큐비트</h2>
            <div class="ps-body">
              <div class="ps-compare">
                <figure><div class="ps-ph"><img src="${getToolAsset('q2_lab_bit.jpg')}" alt="누운 동전 비트 100번 측정 결과"></div>
                  <figcaption>누운 동전 · 고전 비트<span>0이 100번 · 1이 0번 · 측정해도 원래 값 그대로</span></figcaption></figure>
                <figure><div class="ps-ph"><img src="${getToolAsset('q2_lab_qubit90.jpg')}" alt="도는 동전 큐비트 90도 100번 측정 결과"></div>
                  <figcaption style="color:#e2bd72">도는 동전(90°) · 양자 큐비트<span>0과 1이 거의 반반 · 측정하는 순간 하나로 정해짐</span></figcaption></figure>
              </div>
            </div>
          `
        },
        {
          title: '미로 찾기로 보는 차이',
          content: `
            <h2>미로 찾기로 보는 차이</h2>
            <div class="ps-body">
              <div style="flex:1;min-height:0;margin-bottom:32px">${qMaze()}</div>
              <p class="ps-def"><b>오해 주의</b>측정하면 답은 하나만 나오므로 “모든 길을 동시에 가 보고 한 번에 꺼낸다”는 것은 오해입니다. 양자 컴퓨터는 모든 계산이 아니라, 분자 속 전자 계산처럼 양자 원리가 쓰이는 특정 문제에 강합니다.</p>
            </div>
          `
        },
        {
          title: '2차시 핵심 정리: 비트와 큐비트',
          content: `
            <h2>2차시 핵심 정리: 비트와 큐비트</h2>
            <div class="ps-body">
              <table class="ps-table">
                <thead><tr><th style="width:24%">비교 항목</th><th style="width:34%">비트</th><th>큐비트</th></tr></thead>
                <tbody>
                  <tr><td>동전 비유</td><td>책상에 누운 동전</td><td>팽이처럼 도는 동전</td></tr>
                  <tr><td>정보의 표현</td><td>0 또는 1 중 딱 하나</td>
                    <td><div class="ps-reveal" style="--c:#b794ff" onclick="this.classList.toggle('revealed')"><button type="button">결과 확인</button><span class="res"><i></i>0과 1이 섞인 중첩</span></div></td></tr>
                  <tr><td>측정하면</td><td>원래 값 그대로</td>
                    <td><div class="ps-reveal" style="--c:#5aa9ff" onclick="this.classList.toggle('revealed')"><button type="button">결과 확인</button><span class="res"><i></i>0 또는 1 하나로 정해짐</span></div></td></tr>
                  <tr><td>10개로 1,024갈래 미로</td><td>하나씩 확인</td>
                    <td><div class="ps-reveal" style="--c:#e2bd72" onclick="this.classList.toggle('revealed')"><button type="button">결과 확인</button><span class="res"><i></i>정답 확률을 키워 약 25번 만에</span></div></td></tr>
                </tbody>
              </table>
            </div>
          `
        },
        {
          title: '다음 시간에는?',
          content: `
            <div class="ps-next-bg"><img src="${getToolAsset('q3_lab_calc.jpg')}" alt="깃발 사람 계산기 가상실험실 회로"></div>
            <div class="ps-next-txt">
              <h2>다음 시간에는?</h2>
              <p class="ps-q3">“깃발에는 올림과 내림 두 상태만 있는데, 어떻게 계산기가 될까?”</p>
              <p>깃발로 수를 나타내고, 계산 규칙(AND·XOR)을 연결해 받아올림을 만드는 ‘깃발 사람 계산기’를 탐구합니다.</p>
            </div>
          `
        }
      ]
    },

    // -----------------------------------------------------------------------
    // 양자 3차시: 깃발 사람 계산기: 깃발은 어떻게 계산이 될까?
    // -----------------------------------------------------------------------
    3: {
      lessonTitle: '[3차시] 깃발 사람 계산기: 깃발은 어떻게 계산이 될까?',
      badge: '양자 3차시 · 이진수와 계산 규칙',
      design: 'stage',
      slides: [
        {
          title: '이번 시간에는?',
          layout: 'cover',
          content: `
            <div class="ps-cover-bg"><img src="${getToolAsset('quantum_flag_people.png')}" alt="과학실에서 깃발을 들고 서 있는 한국 학생들"></div>
            <div class="ps-cover-txt">
              <div class="ps-kicker">양자 3차시 · 이진수와 계산 규칙</div>
              <div class="ps-ask">이번 시간에는?</div>
              <h1 style="font-size:100px">깃발 사람 계산기:<br>깃발은 어떻게<br>계산이 될까?</h1>
            </div>
          `
        },
        {
          title: '올림과 내림, 두 상태로 수와 덧셈을?',
          content: `
            <h2>올림과 내림, 두 상태로 수와 덧셈을?</h2>
            <div class="ps-body">
              <div class="ps-trio duo">
                <figure>${qToolArt('flag_states')}<figcaption>깃발을 올리면 1, 내리면 0 · 두 가지 상태</figcaption></figure>
                <figure><img src="${getToolAsset('q3_lab_num.jpg')}" alt="네 깃발로 0011 = 3을 나타낸 가상실험실 화면" style="object-fit:contain;background:#05060a"><figcaption>네 명의 깃발을 모으면 0부터 15까지 표현</figcaption></figure>
              </div>
              <p class="ps-question">“깃발에는 올림과 내림 두 상태만 있는데, <span class="uv">3이나 4를 나타내고 덧셈까지</span> 할 수 있을까?”</p>
            </div>
          `
        },
        {
          title: '학습 목표',
          layout: 'goal-slide is-quantum',
          content: `
            <div class="ps-goal-grid">
              <div class="ps-goal-left"><h2>학습 목표</h2><span class="ps-goal-badge">양자 3차시 · 이진수와 계산 규칙</span><div class="ps-goal-rule"></div></div>
              <p class="ps-goal" style="font-size:64px">깃발의 두 상태로 수를 표현하고, <u>AND와 XOR를 연결</u>해 덧셈의 <u>자리 답과 받아올림</u>을 설명할 수 있다.</p>
            </div>
          `
        },
        {
          title: '탐구 준비물',
          content: `
            <h2>탐구 준비물</h2>
            <div class="ps-body">
              <div class="ps-tools4">
                <figure><div class="ps-ph"><img src="${getToolAsset('v2/shared_prep_tablet.jpg')}" alt="인터넷 연결 기기"></div><h3><span class="n">1</span>인터넷 연결 기기</h3><p>개인 또는 2인 1대</p></figure>
                <figure><div class="ps-ph"><img src="${getToolAsset('q3_lab_adder.jpg')}" alt="깃발 사람 계산기 가상실험실" style="object-fit:contain;background:#05060a"></div><h3><span class="n">2</span>가상실험실</h3><p>깃발 사람 계산기</p></figure>
                <figure><div class="ps-ph"><img src="${getToolAsset('q_ws3.jpg')}" alt="3차시 활동지" style="object-position:top"></div><h3><span class="n">3</span>활동지</h3><p>자리 값·게이트·덧셈 기록</p></figure>
                <figure><div class="ps-ph">${qToolArt('pens')}</div><h3><span class="n">4</span>필기도구</h3><p>신호 경로와 답 정리</p></figure>
              </div>
            </div>
          `
        },
        {
          title: '탐구활동 시 주의 사항',
          content: `
            <h2>탐구활동 시 주의 사항</h2>
            <div class="ps-body ps-cols3">
              <figure><div class="ps-ph">${qToolArt('predict')}</div><h3><span class="n">1</span>먼저 예상하고 확인</h3>
                <p>깃발을 바꾸기 전에 어떤 수가 나올지 <strong>먼저 말로 예상</strong>합니다.</p></figure>
              <figure><div class="ps-ph">${qPlaceValue([1, 0, 0], [4, 2, 1], '= 4 (백이 아님)')}</div><h3><span class="n">2</span>이진수와 십진수 구별</h3>
                <p>오른쪽부터 <strong>1 · 2 · 4 · 8</strong>의 자리입니다.</p></figure>
              <figure><div class="ps-ph">${qToolArt('gate_focus')}</div><h3><span class="n">3</span>덧셈 규칙에 집중</h3>
                <p><strong>AND와 XOR</strong>가 만드는 자리 답과 받아올림 경로를 추적합니다.</p></figure>
            </div>
          `
        },
        {
          title: '1단계 · 깃발로 수 나타내기',
          content: `
            <h2>1단계 · 깃발로 수 나타내기</h2>
            <div class="ps-body">
              <div style="margin:auto 0">${qFlags()}</div>
              <div class="ps-ask-row">
                <p><b>생각해 보기</b><strong>0011</strong>(3)에서 맨 오른쪽 깃발만 내리면 수는 얼마가 될까요?</p>
                <div class="ps-reveal" style="--c:#e2bd72" onclick="this.classList.toggle('revealed')"><button type="button">결과 확인</button><span class="res"><i></i>0010 = 2</span></div>
              </div>
            </div>
          `
        },
        {
          title: '2단계 · 두 계산 규칙 비교: AND와 XOR',
          content: `
            <h2>2단계 · 두 계산 규칙 비교: AND와 XOR</h2>
            <div class="ps-body">
              <table class="ps-table">
                <thead><tr><th style="width:22%">A · B 깃발 입력</th><th style="width:39%">AND · 둘 다 1이면 1</th><th>XOR · 서로 다르면 1</th></tr></thead>
                <tbody>
                  <tr><td>0 (내림) · 0 (내림)</td><td>0</td><td>0</td></tr>
                  <tr><td>0 (내림) · 1 (올림)</td><td>0</td><td>1</td></tr>
                  <tr><td>1 (올림) · 0 (내림)</td><td>0</td><td>1</td></tr>
                  <tr><td>1 (올림) · 1 (올림)</td>
                    <td><div class="ps-reveal" style="--c:#ff6a52" onclick="this.classList.toggle('revealed')"><button type="button">결과 확인</button><span class="res"><i></i>1 · 다음 자리 받아올림</span></div></td>
                    <td><div class="ps-reveal" style="--c:#b8ef3c" onclick="this.classList.toggle('revealed')"><button type="button">결과 확인</button><span class="res"><i></i>0 · 현재 자리 답</span></div></td></tr>
                </tbody>
              </table>
              <p class="ps-foot" style="margin-top:28px"><strong>생각해 보기</strong> · 1 + 1에서 XOR 출력은 0인데, 왜 계산 결과가 0으로 끝나지 않고 2가 될까요?</p>
            </div>
          `
        },
        {
          title: '가상실험실 탐구: 게이트에서 사람 계산기까지',
          content: `
            <h2>가상실험실 탐구: 게이트에서 사람 계산기까지</h2>
            <div class="ps-body">
              <div class="ps-rail" style="margin-bottom:20px"><span style="--rc:#b8ef3c">1단계 · 게이트</span><span style="--rc:#e2bd72">2단계 · 사람 계산기</span><span style="--rc:#5aa9ff">3단계 · 버튼 계산기</span></div>
              <div class="ps-cols3 ps-steps">
                <figure><div class="ps-ph"><img src="${getToolAsset('q3_lab_gate.jpg')}" alt="2 게이트 XOR 화면" style="object-fit:contain;background:#05060a"></div>
                  <h3 style="margin-top:22px;font-size:36px">AND · XOR 표 완성</h3>
                  <p style="margin-top:10px;font-size:26px"><strong>「2 게이트」</strong>에서 입력을 00·01·10·11로 바꿔 출력을 기록합니다.</p></figure>
                <figure><div class="ps-ph"><img src="${getToolAsset('q3_lab_adder.jpg')}" alt="3 사람 계산기 3+1=4 실행 화면" style="object-fit:contain;background:#05060a"></div>
                  <h3 style="margin-top:22px;font-size:36px">3+1과 1+1 경로 추적</h3>
                  <p style="margin-top:10px;font-size:26px"><strong>「3 사람 계산기」</strong>에서 3+1과 1+1의 받아올림 경로를 짚어 봅니다.</p></figure>
                <figure><div class="ps-ph"><img src="${getToolAsset('q3_lab_calc.jpg')}" alt="4 버튼 계산기 3+1=4 회로 화면" style="object-fit:contain;background:#05060a"></div>
                  <h3 style="margin-top:22px;font-size:36px">버튼 계산기 회로 확인</h3>
                  <p style="margin-top:10px;font-size:26px"><strong>「4 버튼 계산기」</strong>에서 3+1=4를 눌러 게이트 7개 연결을 확인합니다.</p></figure>
              </div>
              <div class="ps-ask-row" style="margin-top:26px;padding-top:24px">
                <p><b>관찰 질문</b>두 입력이 모두 1일 때 XOR의 0과 AND의 1은 각각 어디로 전달되나요?</p>
                <button type="button" class="ps-cta" onclick="openVirtualLabModal('q3')">3차시 깃발 사람 계산기 열기</button>
              </div>
            </div>
          `
        },
        {
          title: '받아올림 경로 추적: 1+1과 3+1',
          content: `
            <h2>받아올림 경로 추적: 1+1과 3+1</h2>
            <div class="ps-body">
              <div style="margin:auto 0">${qCarryPaths()}</div>
              <p class="ps-def"><b>덧셈의 핵심</b>XOR는 현재 자리의 답을 만들고, AND는 다음 자리로 보내는 받아올림을 만듭니다. 두 출력을 함께 읽어야 정확한 답이 됩니다.</p>
            </div>
          `
        },
        {
          title: '계산 규칙에서 실제 장치로: 트랜지스터',
          content: `
            <h2>계산 규칙에서 실제 장치로: 트랜지스터</h2>
            <div class="ps-body">
              <div class="ps-compare">
                <figure><div class="ps-ph"><img src="${getToolAsset('q3_lab_tr.jpg')}" alt="5 트랜지스터 N형 문이 열린 화면"></div>
                  <figcaption>가상실험실 「5 트랜지스터」<span>게이트에 전기를 주면 전자가 지나는 길이 열림 · 통과(1) / 차단(0)</span></figcaption></figure>
                <figure><div class="ps-ph"><img src="${qImg('classical_silicon_bit_transistor.jpg')}" alt="실제 반도체 칩 속 트랜지스터 전자 흐름" style="object-fit:cover"></div>
                  <figcaption style="color:#5aa9ff">실제 컴퓨터 속 실리콘 트랜지스터<span>사람과 깃발은 비유 · 실제 회로는 전압과 전류의 두 상태로 계산</span></figcaption></figure>
              </div>
              <p class="ps-foot">실제 컴퓨터 안에는 작은 사람들이 깃발을 들고 있지 않습니다. 전기 신호로 길을 여닫는 수십억 개의 트랜지스터가 같은 규칙을 순식간에 실행합니다.</p>
            </div>
          `
        },
        {
          title: '3차시 핵심 배움 정리',
          content: `
            <h2>3차시 핵심 배움 정리</h2>
            <div class="ps-body ps-cols3">
              <figure><div class="ps-ph">${qPlaceValue([0, 0, 1, 1], [8, 4, 2, 1], '= 2 + 1 = 3')}</div><h3><span class="n">1</span>자리 값 1 · 2 · 4 · 8</h3>
                <p>깃발의 올림(1)과 내림(0)으로 수를 나타냅니다.</p></figure>
              <figure><div class="ps-ph">${qCarryMini()}</div><h3><span class="n">2</span>자리 답과 받아올림</h3>
                <p>1+1에서 <strong>XOR는 자리 답 0</strong>, <strong>AND는 받아올림 1</strong> → 10(2진법) = 2</p></figure>
              <figure><div class="ps-ph">${qToolArt('tr_switch')}</div><h3><span class="n">3</span>깃발에서 전기 회로로</h3>
                <p>실제 컴퓨터는 <strong>전압과 전류</strong>로 통과·차단을 구별하는 트랜지스터로 계산합니다.</p></figure>
            </div>
          `
        },
        {
          title: '다음 시간에는?',
          content: `
            <div class="ps-next-bg"><img src="${qImg('quantum_oven_loading.jpg')}" alt="진공 챔버 속 레이저와 금빛 전극에 포획된 이온"></div>
            <div class="ps-next-txt">
              <h2>다음 시간에는?</h2>
              <p class="ps-q3">“깃발 대신 원자, 손 대신 레이저로 1 + 1을 계산할 수 있을까?”</p>
              <p>진공 통 속 이온트랩에서 빛으로 원자의 상태를 바꾸고 답을 읽어 내는 양자 프로세서를 해부합니다.</p>
            </div>
          `
        }
      ]
    },

    // -----------------------------------------------------------------------
    // 양자 4차시: 이온트랩 양자 프로세서 해부: 레이저는 어떻게 답을 남길까?
    // -----------------------------------------------------------------------
    4: {
      lessonTitle: '[4차시] 이온트랩 양자 프로세서 해부: 레이저는 어떻게 답을 남길까?',
      badge: '양자 4차시 · 이온트랩 프로세서',
      design: 'stage',
      slides: [
        {
          title: '이번 시간에는?',
          layout: 'cover',
          content: `
            <div class="ps-cover-bg"><img src="${qImg('quantum_trapped_ion_coulomb_crystal_hd.jpg')}" alt="초고진공 통 속 금빛 전극과 빛나는 이온 줄"></div>
            <div class="ps-cover-txt">
              <div class="ps-kicker">양자 4차시 · 이온트랩 프로세서</div>
              <div class="ps-ask">이번 시간에는?</div>
              <h1 style="font-size:100px">이온트랩<br>양자 프로세서:<br>레이저로 1+1</h1>
            </div>
          `
        },
        {
          title: '깃발 대신 원자, 손 대신 레이저',
          content: `
            <h2>깃발 대신 원자, 손 대신 레이저</h2>
            <div class="ps-body">
              <div class="ps-trio duo">
                <figure>${qToolArt('flag_states')}<figcaption>3차시 · 손으로 깃발을 올려 1 + 1 = 10<sub>2</sub> 계산</figcaption></figure>
                <figure><img src="${qImg('quantum_laser_manipulation.jpg')}" alt="레이저로 이온 상태를 정밀하게 조작하는 양자 칩"><figcaption>4차시 · 진공 통 속 원자에 레이저를 쏘아 0과 1 상태 조작</figcaption></figure>
              </div>
              <p class="ps-question">“깃발을 바꾸던 손을 <span class="uv">레이저</span>가 대신한다면, 계산의 답은 어디에 어떻게 남을까?”</p>
            </div>
          `
        },
        {
          title: '학습 목표',
          layout: 'goal-slide is-quantum',
          content: `
            <div class="ps-goal-grid">
              <div class="ps-goal-left"><h2>학습 목표</h2><span class="ps-goal-badge">양자 4차시 · 이온트랩 프로세서</span><div class="ps-goal-rule"></div></div>
              <p class="ps-goal" style="font-size:60px">이온의 <u>준비 · 조작 · 측정</u>을 구별하고, 원자 세 개로 <u style="white-space:nowrap">1 + 1을 계산</u>하며 받아올림과 자리 답을 만드는 <u>순서가 중요한 까닭</u>을 설명할 수 있다.</p>
            </div>
          `
        },
        {
          title: '탐구 준비물',
          content: `
            <h2>탐구 준비물</h2>
            <div class="ps-body">
              <div class="ps-tools4">
                <figure><div class="ps-ph"><img src="${getToolAsset('v2/oled2_safety_step_tap.jpg')}" alt="인터넷 연결 기기"></div><h3><span class="n">1</span>인터넷 연결 기기</h3><p>개인 또는 2인 1대</p></figure>
                <figure><div class="ps-ph"><img src="${getToolAsset('q4_lab_hw_ready.jpg')}" alt="이온트랩 양자 프로세서 해부 가상실험실" style="object-fit:contain;background:#05060a"></div><h3><span class="n">2</span>가상실험실</h3><p>이온트랩 양자 프로세서</p></figure>
                <figure><div class="ps-ph"><img src="${getToolAsset('q_ws4.jpg')}" alt="4차시 활동지" style="object-position:top"></div><h3><span class="n">3</span>활동지</h3><p>버튼 역할·상태 변화 기록</p></figure>
                <figure><div class="ps-ph">${qToolArt('pens')}</div><h3><span class="n">4</span>필기도구</h3><p>단계별 상태와 답 정리</p></figure>
              </div>
            </div>
          `
        },
        {
          title: '탐구활동 시 주의 사항',
          content: `
            <h2>탐구활동 시 주의 사항</h2>
            <div class="ps-body ps-cols3">
              <figure><div class="ps-ph">${qToolArt('model_note')}</div><h3><span class="n">1</span>설명용 모형</h3>
                <p>구슬 높이와 빛의 색은 이해를 돕는 <strong>설명용 표현</strong>입니다.</p></figure>
              <figure><div class="ps-ph">${qCoolPrep()}</div><h3><span class="n">2</span>식히기와 준비 구별</h3>
                <p><strong>떨림을 줄이는 일</strong>과 <strong>0으로 맞추는 일</strong>은 서로 다릅니다.</p></figure>
              <figure><div class="ps-ph">${qToolArt('meaning_1plus1')}</div><h3><span class="n">3</span>1+1의 의미</h3>
                <p>상태를 바꾸고 읽는 원리를 보여 주는 예이며, <strong>속도 이점을 뜻하지 않습니다</strong>.</p></figure>
            </div>
          `
        },
        {
          title: '가상실험실 1 · 원자와 레이저 해부',
          content: `
            <h2>가상실험실 1 · 원자와 레이저 해부</h2>
            <div class="ps-body">
              <div class="ps-rail" style="margin-bottom:20px"><span style="--rc:#b794ff">1단계 · 식히기와 준비</span><span style="--rc:#5aa9ff">2단계 · 레이저 조작</span><span style="--rc:#e2bd72">3단계 · 확인용 빛 측정</span></div>
              <div class="ps-cols3 ps-steps">
                <figure><div class="ps-ph"><img src="${getToolAsset('q4_lab_hw_ready.jpg')}" alt="진공 통 속 이온 7개를 모두 0으로 준비한 화면" style="object-fit:contain;background:#05060a"></div>
                  <h3 style="margin-top:22px;font-size:36px">진공 통 · 전극 · 준비</h3>
                  <p style="margin-top:10px;font-size:26px"><strong>원자 식히기</strong>로 떨림을 줄인 뒤, <strong>상태 준비하기</strong>로 모두 0에 맞춥니다.</p></figure>
                <figure><div class="ps-ph"><img src="${getToolAsset('q4_lab_hw_laser.jpg')}" alt="제어 레이저가 금도금 전극 사이에 떠 있는 이온 일곱 개에 닿는 화면" style="object-fit:contain;background:#05060a"></div>
                  <h3 style="margin-top:22px;font-size:36px">레이저 5μs · 10μs</h3>
                  <p style="margin-top:10px;font-size:26px"><strong>10μs</strong>는 0↔1 완전 뒤집기, 절반인 <strong>5μs</strong>는 0과 1의 중첩입니다.</p></figure>
                <figure><div class="ps-ph"><img src="${getToolAsset('q4_lab_hw_measure.jpg')}" alt="확인용 빛을 비추어 카메라로 0과 1을 읽는 화면" style="object-fit:contain;background:#05060a"></div>
                  <h3 style="margin-top:22px;font-size:36px">카메라로 결과 읽기</h3>
                  <p style="margin-top:10px;font-size:26px"><strong>확인용 빛</strong>을 비추면 1인 원자만 빛나 카메라가 밝은 점으로 읽습니다.</p></figure>
              </div>
              <div class="ps-ask-row" style="margin-top:26px;padding-top:24px">
                <p><b>관찰 질문</b>원자를 식히기만 하면 원자의 상태도 저절로 모두 0이 될까요?</p>
                <button type="button" class="ps-cta" onclick="openVirtualLabModal('q4')">4차시 이온트랩 가상실험실 열기</button>
              </div>
            </div>
          `
        },
        {
          title: '가상실험실 2 · 원자 세 개로 1+1 계산하기',
          content: `
            <h2>가상실험실 2 · 원자 세 개로 1+1 계산하기</h2>
            <div class="ps-body">
              <div class="ps-rail" style="margin-bottom:20px"><span style="--rc:#5aa9ff">1 · 입력 110</span><span style="--rc:#e2bd72">2 · 받아올림 111</span><span style="--rc:#b8ef3c">3 · 자리 답 101 → 2</span></div>
              <div class="ps-cols3 ps-steps">
                <figure><div class="ps-ph"><img src="${getToolAsset('q4_lab_add_input.jpg')}" alt="왼쪽과 가운데 원자에 1을 넣은 110 화면" style="object-fit:contain;background:#05060a"></div>
                  <h3 style="margin-top:22px;font-size:36px">1 + 1 넣기 (110)</h3>
                  <p style="margin-top:10px;font-size:26px">0으로 준비한 뒤 왼쪽(첫째 수)과 가운데(둘째 수)에 1을 넣습니다.</p></figure>
                <figure><div class="ps-ph"><img src="${getToolAsset('q4_lab_add_carry.jpg')}" alt="오른쪽 받아올림 원자가 1로 바뀐 111 화면" style="object-fit:contain;background:#05060a"></div>
                  <h3 style="margin-top:22px;font-size:36px">받아올림 만들기 (111)</h3>
                  <p style="margin-top:10px;font-size:26px">두 입력이 모두 1이므로 오른쪽 <strong>받아올림 원자</strong>를 1로 뒤집습니다.</p></figure>
                <figure><div class="ps-ph"><img src="${getToolAsset('q4_lab_add_done.jpg')}" alt="자리 답 0과 받아올림 1을 읽어 10₂ = 2가 나온 화면" style="object-fit:contain;background:#05060a"></div>
                  <h3 style="margin-top:22px;font-size:36px">자리 답 & 결과 확인 (101)</h3>
                  <p style="margin-top:10px;font-size:26px">가운데를 0으로 바꾼 뒤 오른쪽(1)·가운데(0)를 읽어 <strong>10<sub>2</sub> = 2</strong>를 확인합니다.</p></figure>
              </div>
              <p class="ps-def" style="padding-top:24px;font-size:36px"><b>답 읽는 법</b>왼쪽 원자는 첫째 입력 1을 보관합니다. 답은 오른쪽 원자(받아올림 1)를 앞자리, 가운데 원자(자리 답 0)를 뒷자리로 읽습니다.</p>
            </div>
          `
        },
        {
          title: '한 단계씩 세 원자의 상태 기록하기',
          content: `
            <h2>한 단계씩 세 원자의 상태 기록하기</h2>
            <div class="ps-body">
              <table class="ps-table">
                <thead><tr><th style="width:34%">단계</th><th style="width:20%">왼쪽<small style="display:block;font-weight:500">첫째 수</small></th><th style="width:24%">가운데<small style="display:block;font-weight:500">둘째 수 → 자리 답</small></th><th>오른쪽<small style="display:block;font-weight:500">받아올림</small></th></tr></thead>
                <tbody>
                  <tr><td>원자 식히기 · 상태 준비</td><td>0</td><td>0</td><td>0</td></tr>
                  <tr><td>1 + 1 넣기</td><td>1</td><td>1</td><td>0</td></tr>
                  <tr><td>받아올림 만들기</td><td>1</td><td>1</td>
                    <td><div class="ps-reveal" style="--c:#e2bd72" onclick="this.classList.toggle('revealed')"><button type="button">결과 확인</button><span class="res"><i></i>1</span></div></td></tr>
                  <tr><td>자리 답 만들기</td><td>1</td>
                    <td><div class="ps-reveal" style="--c:#b8ef3c" onclick="this.classList.toggle('revealed')"><button type="button">결과 확인</button><span class="res"><i></i>0</span></div></td>
                    <td style="color:#e2bd72;font-weight:800">1</td></tr>
                </tbody>
              </table>
              <p class="ps-foot" style="margin-top:24px"><strong>답 읽기</strong> · 왼쪽 원자는 입력 보관용입니다. 오른쪽(1)과 가운데(0)만 읽어 <strong>10(2진법) = 2</strong>가 됩니다.</p>
            </div>
          `
        },
        {
          title: '순서를 바꾸면 왜 틀린 답이 나올까?',
          content: `
            <h2>순서를 바꾸면 왜 틀린 답이 나올까?</h2>
            <div class="ps-body">
              <div style="margin:auto 0">${qOrderCompare()}</div>
              <p class="ps-def"><b>순서가 중요한 까닭</b>자리 답을 먼저 바꾸면 둘째 1이 0으로 지워져 받아올림을 만들 수 없습니다.</p>
            </div>
          `
        },
        {
          title: '레이저 조사 시간과 이온 줄의 흔들림',
          content: `
            <h2>레이저 조사 시간과 이온 줄의 흔들림</h2>
            <div class="ps-body ps-split" style="grid-template-columns:1.1fr 1fr">
              <figure style="background:#0b0d12">${qLaserPulse()}</figure>
              <div class="txt">
                <div><h3>10μs와 5μs</h3>
                  <p><strong>10μs</strong>는 0과 1을 완전히 뒤집고, 절반인 <strong>5μs</strong>는 중첩을 만듭니다. 중첩을 측정하면 0 또는 1 하나가 나옵니다.</p></div>
                <div><h3>확장 탐구 · 원자 줄의 공동 진동</h3>
                  <p>전기를 띤 이온들은 서로 밀어내므로, 하나가 흔들리면 <strong>줄 전체가 함께 움직여</strong> 옆 원자에 신호를 전합니다.</p></div>
              </div>
            </div>
          `
        },
        {
          title: '4차시 핵심 배움 정리',
          content: `
            <h2>4차시 핵심 배움 정리</h2>
            <div class="ps-body ps-cols3">
              <figure><div class="ps-ph">${qToolArt('ion_pipeline')}</div><h3><span class="n">1</span>준비 · 조작 · 측정</h3>
                <p>식히기 → 0으로 준비 → 레이저 조작 → 확인용 빛으로 읽기</p></figure>
              <figure><div class="ps-ph">${qOrderMini()}</div><h3><span class="n">2</span>받아올림 먼저</h3>
                <p><strong>110 → 111 → 101</strong>, 받아올림·자리 답만 읽어 <strong>10(2진법) = 2</strong></p></figure>
              <figure><div class="ps-ph"><img src="${qImg('quantum_trapped_ion_sim.jpg')}" alt="이온트랩 진공 챔버와 분자 전자 구조 시뮬레이션"></div><h3><span class="n">3</span>양자 컴퓨터의 강점</h3>
                <p>1+1은 원리를 보여 주는 예이고, 강점은 <strong>분자 속 전자 계산</strong>처럼 경우의 수가 폭발하는 문제에서 드러납니다.</p></figure>
            </div>
          `
        }
      ]
    }
};
