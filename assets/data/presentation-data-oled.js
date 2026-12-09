/**
 * KAIST CPRL - OLED 모듈 슬라이드 데이터 (1~4차시)
 * assets/data/presentation-data-oled.js
 * 1920×1080 지면형 덱 + 모션 그래픽 · 전용 사진 교체 반영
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

// 1차시 8번 슬라이드: 왼쪽은 촘촘하고 오른쪽으로 갈수록 느슨해지는 빛의 물결
function oledChirpWavePath() {
  let d = '', phase = 0;
  for (let x = 0; x <= 1696; x += 2) {
    phase += 4 * Math.PI / (26 + 220 * Math.pow(x / 1696, 1.6));
    d += (x ? 'L' : 'M') + x + ' ' + (84 + 46 * Math.sin(phase)).toFixed(1);
  }
  return d;
}

// 원자 모형: 가운데 원자핵(+), 주위에 전자(−) (부드러운 궤도 부유 모션)
function oledAtom() {
  const e = [
    [150, 178, '6px', '-9px', '3.4s', '0s'],
    [470, 210, '-7px', '-8px', '3.9s', '.4s'],
    [380, 444, '-8px', '7px', '3.6s', '.8s'],
    [176, 396, '7px', '8px', '4.1s', '.2s']
  ];
  return `<svg viewBox="0 0 640 560" style="width:100%;height:100%;display:block">
    <defs>
      <radialGradient id="oAtCloud"><stop offset="0" stop-color="#5aa9ff" stop-opacity=".28"/><stop offset=".75" stop-color="#5aa9ff" stop-opacity=".07"/><stop offset="1" stop-color="#5aa9ff" stop-opacity="0"/></radialGradient>
      <radialGradient id="oAtNuc" cx=".38" cy=".34" r=".7"><stop offset="0" stop-color="#fbe3ae"/><stop offset="1" stop-color="#b98a35"/></radialGradient>
    </defs>
    <circle class="m-pop" style="--d:.12s" cx="320" cy="290" r="250" fill="url(#oAtCloud)"/>
    <circle class="m-pop" style="--d:.2s" cx="320" cy="290" r="58" fill="url(#oAtNuc)"/>
    <text class="m-step-fade" style="--d:.26s" x="320" y="310" font-size="60" font-weight="800" fill="#3a2a08" text-anchor="middle">+</text>
    ${e.map(([x, y, dx, dy, dur, d], idx) => `<g class="m-orbit-drift" style="--dx:${dx};--dy:${dy};--dur:${dur};--d:${d}">
      <circle class="m-pop" style="--d:${(.28 + idx * .08).toFixed(2)}s" cx="${x}" cy="${y}" r="24" fill="#5aa9ff"/>
      <text class="m-step-fade" style="--d:${(.32 + idx * .08).toFixed(2)}s" x="${x}" y="${y + 11}" font-size="34" font-weight="800" fill="#06111f" text-anchor="middle">−</text>
    </g>`).join('')}
    <path class="m-draw" style="--len:160;--d:.55s" d="M320 348 V500" stroke="#e2bd72" stroke-width="2"/>
    <text class="m-step-fade" style="--d:.65s" x="320" y="540" font-size="32" font-weight="800" fill="#e2bd72" text-anchor="middle">원자핵 (+)</text>
    <path class="m-draw" style="--len:120;--d:.65s" d="M488 194 L560 120" stroke="#5aa9ff" stroke-width="2"/>
    <text class="m-step-fade" style="--d:.75s" x="560" y="104" font-size="32" font-weight="800" fill="#5aa9ff" text-anchor="middle">전자 (−)</text>
  </svg>`;
}

// 전자의 에너지 높이: full이면 ① 흡수 ② 열 ③ 형광빛(이동 전자 모션), 아니면 받고(↑) 내보냄(↓ ?)
function oledLadder(full, axis = true) {
  const L = 90, R = full ? 820 : 940, hi = 120, mid = 210, lo = 480;
  const mk = (id, c) => `<marker id="${id}" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="4" markerHeight="4" orient="auto"><path d="M0 0 L10 5 L0 10 Z" fill="${c}"/></marker>`;
  const dot = (x, y, on, d = '.3s') => on
    ? `<circle class="m-pop" style="--d:${d};filter:drop-shadow(0 0 10px #5aa9ff)" cx="${x}" cy="${y}" r="16" fill="#5aa9ff"/>`
    : `<circle cx="${x}" cy="${y}" r="16" fill="none" stroke="#5aa9ff" stroke-width="3" stroke-dasharray="5 5"/>`;
  let g = `<defs>${mk('oLdV', '#9b6bff')}${mk('oLdH', '#ff8a6a')}${mk('oLdB', '#5aa9ff')}${mk('oLdG', '#e2bd72')}${mk('oLdM', '#9d988d')}
      <filter id="oLdGlow" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation="6" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
    </defs>
    ${axis ? `<line class="m-draw" style="--len:490;--d:.15s" x1="30" y1="540" x2="30" y2="60" stroke="#9d988d" stroke-width="3" marker-end="url(#oLdM)"/><text class="m-step-fade" style="--d:.22s" x="52" y="58" font-size="26" font-weight="700" fill="#9d988d">에너지</text>` : ''}
    <line class="m-draw" style="--len:860;--d:.2s" x1="${L}" y1="${hi}" x2="${R}" y2="${hi}" stroke="#f4f1ea" stroke-width="4"/>
    <line class="m-draw" style="--len:860;--d:.2s" x1="${L}" y1="${lo}" x2="${R}" y2="${lo}" stroke="#f4f1ea" stroke-width="4"/>
    <text class="m-step-fade" style="--d:.28s" x="${R}" y="${hi - 22}" font-size="30" font-weight="800" fill="#f4f1ea" text-anchor="end">에너지가 높은 상태</text>
    <text class="m-step-fade" style="--d:.28s" x="${R}" y="${lo + 50}" font-size="30" font-weight="800" fill="#f4f1ea" text-anchor="end">원래 상태</text>`;
  if (!full) return g + `${dot(220, lo, false)}
    <line class="m-draw" style="--len:340;--d:.45s" x1="220" y1="${lo - 24}" x2="220" y2="${hi + 30}" stroke="#9b6bff" stroke-width="10" marker-end="url(#oLdV)"/>
    ${dot(220, hi, true, '.78s')}
    <g class="m-step-fade" style="--d:.58s">
      <text x="252" y="286" font-size="32" font-weight="800" fill="#b794ff">빛 에너지를</text>
      <text x="252" y="328" font-size="32" font-weight="800" fill="#b794ff">받으면</text>
    </g>
    <line class="m-step-fade" style="--d:1.0s" x1="660" y1="${hi + 24}" x2="660" y2="${lo - 30}" stroke="#e2bd72" stroke-width="8" stroke-dasharray="18 12" marker-end="url(#oLdG)"/>
    ${dot(660, lo, true, '1.15s')}
    <g class="m-step-fade" style="--d:1.05s">
      <text x="692" y="286" font-size="32" font-weight="800" fill="#e2bd72">에너지를 내보내며</text>
      <text x="692" y="328" font-size="32" font-weight="800" fill="#e2bd72">원래 상태로</text>
    </g>
    <text class="m-pop" style="--d:1.3s" x="692" y="430" font-size="84" font-weight="800" fill="#e2bd72">?</text>`;
  return g + `<line x1="380" y1="${mid}" x2="${R}" y2="${mid}" stroke="#f4f1ea" stroke-width="2" stroke-dasharray="8 8" opacity=".55"/>
    <g class="m-step-fade" style="--d:.42s">
      ${dot(200, lo, false)}
      <line class="m-draw" style="--len:340;--d:.46s" x1="200" y1="${lo - 24}" x2="200" y2="${hi + 30}" stroke="#9b6bff" stroke-width="10" marker-end="url(#oLdV)"/>
      <text x="228" y="300" font-size="32" font-weight="800" fill="#b794ff">① 흡수</text>
    </g>
    <g class="m-step-fade" style="--d:.98s">
      <line class="m-draw" style="--len:90;--d:1.02s" x1="420" y1="${hi + 10}" x2="420" y2="${mid - 16}" stroke="#ff8a6a" stroke-width="8" marker-end="url(#oLdH)"/>
      <path class="m-heat-wisp" d="M440 176 q8 -10 0 -20 q-8 -10 0 -20 M462 180 q8 -10 0 -20 q-8 -10 0 -20" fill="none" stroke="#ff8a6a" stroke-width="3.5" stroke-linecap="round"/>
      <text x="400" y="182" font-size="30" font-weight="800" fill="#ff8a6a" text-anchor="end">② 열</text>
    </g>
    <g class="m-step-fade" style="--d:1.48s">
      <line class="m-draw" style="--len:240;--d:1.52s" x1="660" y1="${mid + 22}" x2="660" y2="${lo - 30}" stroke="#5aa9ff" stroke-width="8" marker-end="url(#oLdB)"/>
      <text x="636" y="380" font-size="32" font-weight="800" fill="#5aa9ff" text-anchor="end">③ 형광빛</text>
    </g>
    <circle class="m-electron-orb" cx="200" cy="${lo}" r="18" fill="#5aa9ff" filter="url(#oLdGlow)"/>`;
}

// 물결 경로 (파장 lambda, 진폭 amp)
function oledWave(x0, x1, y, lambda, amp) {
  let d = '';
  for (let x = x0; x <= x1; x += 2) d += (x === x0 ? 'M' : 'L') + x + ' ' + (y - amp * Math.sin((x - x0) / lambda * 2 * Math.PI)).toFixed(1);
  return d;
}

// 2차시: 들어오는 자외선(365nm) → 전자의 에너지 높이 → 나가는 형광빛(450nm) 연속 파동 모션
function oledWaveShift() {
  return `<svg viewBox="0 0 1696 600" style="width:100%;height:auto;display:block;overflow:visible">
    <defs><marker id="oWsV" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0 L10 5 L0 10 Z" fill="#9b6bff"/></marker>
      <marker id="oWsB" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0 L10 5 L0 10 Z" fill="#5aa9ff"/></marker></defs>
    <g class="m-step-fade" style="--d:.12s">
      <text x="0" y="214" font-size="38" font-weight="800" fill="#b794ff">자외선 365nm</text>
      <text x="0" y="256" font-size="27" font-weight="600" fill="#cfcac0">파장이 짧고 에너지가 큼</text>
      <path d="${oledWave(0, 468, 330, 36, 30)}" fill="none" stroke="#9b6bff" stroke-width="5" opacity=".32"/>
      <path class="m-wave-flow-fast" d="${oledWave(0, 468, 330, 36, 30)}" fill="none" stroke="#b794ff" stroke-width="5" stroke-linecap="round"/>
      <line x1="470" y1="330" x2="604" y2="330" stroke="#9b6bff" stroke-width="5" marker-end="url(#oWsV)"/>
    </g>
    <g transform="translate(440 0)">${oledLadder(true, false)}</g>
    <g class="m-step-fade" style="--d:1.7s">
      <line x1="1124" y1="350" x2="1190" y2="350" stroke="#5aa9ff" stroke-width="5"/>
      <path d="${oledWave(1190, 1630, 350, 44, 30)}" fill="none" stroke="#5aa9ff" stroke-width="5" opacity=".32"/>
      <path class="m-wave-flow-slow" d="${oledWave(1190, 1630, 350, 44, 30)}" fill="none" stroke="#7bc0ff" stroke-width="5" stroke-linecap="round"/>
      <line x1="1630" y1="350" x2="1690" y2="350" stroke="#5aa9ff" stroke-width="5" marker-end="url(#oWsB)"/>
      <text x="1696" y="244" font-size="38" font-weight="800" fill="#5aa9ff" text-anchor="end">형광빛 450nm</text>
      <text x="1696" y="286" font-size="27" font-weight="600" fill="#cfcac0" text-anchor="end">파장이 길고 에너지가 작음</text>
    </g>
  </svg>`;
}

// 작은 에너지 등식 막대: top = [글, 색], parts = [[몫, 색, 글], ...]
function oledMiniEq(top, parts) {
  let x = 30, row = '';
  parts.forEach(([v, c, t], idx) => {
    const w = 340 * v / 100 - 6 * (parts.length - 1) / parts.length;
    const d = (0.55 + idx * 0.22).toFixed(2) + 's';
    row += `<rect class="m-bar-grow" style="--d:${d}" x="${x}" y="180" width="${w}" height="80" rx="4" fill="${c}"/><text class="m-step-fade" style="--d:${(0.75 + idx * 0.22).toFixed(2)}s" x="${x + w / 2}" y="232" font-size="${w < 120 ? 22 : 28}" font-weight="800" fill="#0a0a0a" text-anchor="middle">${t}</text>`;
    x += w + 6;
  });
  return `<svg viewBox="0 0 400 300" style="width:100%;height:100%;display:block;background:#0b0d12">
    <rect class="m-bar-grow" style="--d:.22s" x="30" y="40" width="340" height="80" rx="4" fill="${top[1]}"/><text class="m-step-fade" style="--d:.42s" x="200" y="92" font-size="30" font-weight="800" fill="#0a0a0a" text-anchor="middle">${top[0]}</text>
    <text class="m-step-fade" style="--d:.48s" x="200" y="166" font-size="40" fill="#9d988d" text-anchor="middle">=</text>${row}</svg>`;
}

// 4차시: 빨강·초록·파랑 빛의 에너지 (순차 확장 막대 모션)
function oledColorEnergy() {
  const rows = [['빨강', 650, '#ff5a4a'], ['초록', 530, '#4ade80'], ['파랑', 460, '#5aa9ff']];
  return `<svg viewBox="0 0 900 330" style="width:100%;height:auto;display:block">
    <text x="0" y="32" font-size="28" font-weight="700" fill="#9d988d">빛의 에너지 · 파장이 짧을수록 큼</text>
    ${rows.map(([n, nm, c], i) => {
      const y = 70 + i * 86, w = 520 * 460 / nm, d = (0.35 + i * 0.22).toFixed(2) + 's';
      return `<text x="0" y="${y + 40}" font-size="32" font-weight="800" fill="${c}">${n}</text>
        <text x="90" y="${y + 40}" font-size="24" font-weight="600" fill="#9d988d">${nm}nm</text>
        <rect class="m-bar-grow" style="--d:${d}" x="220" y="${y}" width="${w}" height="56" rx="3" fill="${c}"/>
        ${i === 2 ? `<text class="m-step-fade" style="--d:1.15s" x="${220 + w + 20}" y="${y + 40}" font-size="30" font-weight="800" fill="#5aa9ff">가장 큼</text>` : ''}`;
    }).join('')}
  </svg>`;
}

// 전용 정밀 벡터 비주얼 (기존 단체사진 잘라쓰기/오타 크롭 대체)
function oledToolLoupeArt() {
  return `<svg viewBox="0 0 400 400" style="width:100%;height:100%;display:block;background:#101217">
    <defs>
      <radialGradient id="oLpBg" cx=".5" cy=".46" r=".6"><stop offset="0" stop-color="#222733"/><stop offset="1" stop-color="#0d0f14"/></radialGradient>
      <linearGradient id="oLpMet" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#e5e7eb"/><stop offset=".45" stop-color="#9ca3af"/><stop offset="1" stop-color="#4b5563"/></linearGradient>
      <radialGradient id="oLpGlass" cx=".36" cy=".34" r=".7"><stop offset="0" stop-color="#7bc0ff" stop-opacity=".65"/><stop offset=".5" stop-color="#1d4ed8" stop-opacity=".42"/><stop offset="1" stop-color="#090d16"/></radialGradient>
    </defs>
    <rect width="400" height="400" fill="url(#oLpBg)"/>
    <ellipse cx="205" cy="316" rx="112" ry="22" fill="#000" opacity=".55"/>
    <rect x="226" y="168" width="118" height="64" rx="32" fill="#1f232c" stroke="#474d59" stroke-width="2.5"/>
    <circle cx="312" cy="200" r="18" fill="#111318" stroke="#5b6270" stroke-width="2"/>
    <circle cx="176" cy="200" r="102" fill="url(#oLpMet)"/>
    <circle cx="176" cy="200" r="84" fill="#181b22" stroke="#d1d5db" stroke-width="3"/>
    <circle cx="176" cy="200" r="64" fill="url(#oLpGlass)" stroke="#60a5fa" stroke-width="2"/>
    <path d="M138 172 A46 46 0 0 1 196 150" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" opacity=".55"/>
    <circle cx="198" cy="222" r="8" fill="#93c5fd" opacity=".45"/>
  </svg>`;
}

function oledToolPhoneArt() {
  return `<svg viewBox="0 0 400 400" style="width:100%;height:100%;display:block;background:#101217">
    <defs>
      <radialGradient id="oPhBg" cx=".5" cy=".5" r=".6"><stop offset="0" stop-color="#1e222d"/><stop offset="1" stop-color="#0b0d12"/></radialGradient>
      <linearGradient id="oPhR" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ff5a4a"/><stop offset="1" stop-color="#991b1b"/></linearGradient>
      <linearGradient id="oPhG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4ade80"/><stop offset="1" stop-color="#166534"/></linearGradient>
      <linearGradient id="oPhB" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5aa9ff"/><stop offset="1" stop-color="#1e3a8a"/></linearGradient>
    </defs>
    <rect width="400" height="400" fill="url(#oPhBg)"/>
    <ellipse cx="200" cy="348" rx="92" ry="16" fill="#000" opacity=".6"/>
    <rect x="116" y="48" width="168" height="296" rx="26" fill="#1f232c" stroke="#5b6270" stroke-width="3"/>
    <rect x="128" y="62" width="144" height="268" rx="18" fill="#050608"/>
    <rect x="148" y="96" width="26" height="200" rx="13" fill="url(#oPhR)" style="filter:drop-shadow(0 0 14px rgba(255,90,74,.45))"/>
    <rect x="187" y="96" width="26" height="200" rx="13" fill="url(#oPhG)" style="filter:drop-shadow(0 0 14px rgba(74,222,128,.45))"/>
    <rect x="226" y="96" width="26" height="200" rx="13" fill="url(#oPhB)" style="filter:drop-shadow(0 0 14px rgba(90,169,255,.55))"/>
    <rect x="176" y="72" width="48" height="8" rx="4" fill="#1f232c"/>
  </svg>`;
}

function oledSafetyClipArt() {
  return `<svg viewBox="0 0 480 360" style="width:100%;height:100%;display:block;background:#101217">
    <defs>
      <linearGradient id="oScPh" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#262c38"/><stop offset="1" stop-color="#12151c"/></linearGradient>
    </defs>
    <rect width="480" height="360" fill="#0d0f14"/>
    <rect x="44" y="138" width="392" height="126" rx="18" fill="url(#oScPh)" stroke="#5b6270" stroke-width="2.5"/>
    <rect x="64" y="150" width="352" height="102" rx="10" fill="#07090e"/>
    <rect x="224" y="88" width="144" height="58" rx="12" fill="#2b303c" stroke="#9ca3af" stroke-width="2.5"/>
    <rect x="224" y="138" width="144" height="14" rx="4" fill="#e2bd72"/>
    <circle cx="296" cy="117" r="24" fill="#101522" stroke="#5aa9ff" stroke-width="3"/>
    <path class="m-draw" style="--len:80;--d:.4s" d="M296 152 V214" stroke="#e2bd72" stroke-width="2.5" stroke-dasharray="6 5"/>
    <text class="m-step-fade" style="--d:.5s" x="296" y="242" font-size="22" font-weight="800" fill="#e2bd72" text-anchor="middle">클립 보호 패드 밀착</text>
  </svg>`;
}

function oledSafetyRecordArt() {
  return `<svg viewBox="0 0 480 360" style="width:100%;height:100%;display:block;background:#0e1015">
    <rect width="480" height="360" fill="#0e1015"/>
    <rect x="76" y="40" width="290" height="280" rx="10" fill="#f4f1ea"/>
    <rect x="102" y="72" width="238" height="28" rx="4" fill="#1e293b"/>
    <rect x="102" y="118" width="238" height="44" rx="4" fill="#e2e8f0"/>
    <rect x="102" y="174" width="238" height="44" rx="4" fill="#e2e8f0"/>
    <rect x="102" y="230" width="238" height="44" rx="4" fill="#e2e8f0"/>
    <rect class="m-bar-grow" style="--d:.35s" x="116" y="134" width="124" height="12" rx="6" fill="#9b6bff"/>
    <rect class="m-bar-grow" style="--d:.55s" x="116" y="190" width="156" height="12" rx="6" fill="#ff7a52"/>
    <rect class="m-bar-grow" style="--d:.75s" x="116" y="246" width="174" height="12" rx="6" fill="#3b82f6"/>
    <g transform="rotate(-32 355 215)">
      <rect x="342" y="96" width="24" height="180" rx="6" fill="#181c24" stroke="#e2bd72" stroke-width="2"/>
      <polygon points="342,276 366,276 354,308" fill="#e2bd72"/>
    </g>
  </svg>`;
}

function oledToolPensArt() {
  return `<svg viewBox="0 0 400 400" style="width:100%;height:100%;display:block;background:#101217">
    <defs><radialGradient id="oPnBg" cx=".5" cy=".5" r=".6"><stop offset="0" stop-color="#20242e"/><stop offset="1" stop-color="#0b0d12"/></radialGradient></defs>
    <rect width="400" height="400" fill="url(#oPnBg)"/>
    <g transform="rotate(-38 200 200)">
      <rect x="150" y="64" width="24" height="236" rx="10" fill="#1b1f29" stroke="#9ca3af" stroke-width="2.5"/>
      <rect x="150" y="114" width="24" height="18" fill="#e2bd72"/>
      <polygon points="150,300 174,300 162,334" fill="#e5e7eb"/>
      <rect x="210" y="76" width="22" height="224" rx="4" fill="#c99c57"/>
      <rect x="210" y="76" width="22" height="28" rx="4" fill="#e5e7eb"/>
      <polygon points="210,300 232,300 221,334" fill="#f3dfb8"/>
      <polygon points="217,322 225,322 221,334" fill="#1f2937"/>
    </g>
  </svg>`;
}

function oledHeatImpactArt() {
  const rows = [
    ['발열 증가', '#ff6a52', 238, '.25s'],
    ['배터리 소모', '#ffb347', 216, '.45s'],
    ['화면 잔상', '#ff5a4a', 194, '.65s']
  ];
  return `<svg viewBox="0 0 400 300" style="width:100%;height:100%;display:block;background:#0b0d12">
    <text x="28" y="48" font-size="24" font-weight="800" fill="#ff8a6a">열에너지 75%의 영향</text>
    ${rows.map(([label, c, w, d], i) => {
      const y = 78 + i * 68;
      return `<text x="28" y="${y + 30}" font-size="22" font-weight="700" fill="#f4f1ea">${label}</text>
        <rect x="148" y="${y + 8}" width="224" height="30" rx="4" fill="rgba(244,241,234,.08)"/>
        <rect class="m-bar-grow" style="--d:${d}" x="148" y="${y + 8}" width="${w - 20}" height="30" rx="4" fill="${c}"/>`;
    }).join('')}
  </svg>`;
}

window.presentationModalData.oled = {
    // -----------------------------------------------------------------------
    // OLED 1차시: 자외선과 형광
    // -----------------------------------------------------------------------
    1: {
      lessonTitle: '[1차시] 어둠 속을 밝히는 형광빛의 원리',
      badge: 'OLED 1차시 · 자외선과 형광',
      design: 'stage',
      slides: [
        // 1. 이번 시간에는?
        {
          title: '이번 시간에는?',
          layout: 'cover',
          content: `
            <div class="ps-cover-bg"><img src="${getToolAsset('v2/oled1_cover_uv_glow.jpg')}" alt="자외선 아래에서 형광빛을 내는 실험 용액"></div>
            <div class="ps-cover-txt">
              <div class="ps-kicker">OLED 1차시 · 자외선과 형광</div>
              <div class="ps-ask">이번 시간에는?</div>
              <h1>어둠 속을 밝히는<br>형광빛의 원리</h1>
            </div>
          `
        },

        // 2. UV-A(블랙라이트)를 쬐었더니?
        {
          title: 'UV-A(블랙라이트)를 쬐었더니?',
          content: `
            <h2>UV-A(블랙라이트)를 쬐었더니?</h2>
            <div class="ps-body">
              <div class="ps-trio">
                <figure><img src="${getToolAsset('uv_demo_shoes.jpg')}" alt="흰 운동화 끈과 옷"><figcaption>흰 운동화 끈 & 옷</figcaption></figure>
                <figure><img src="${getToolAsset('uv_demo_notes.jpg')}" alt="형광펜 메모와 종이"><figcaption>형광펜 메모 & 종이</figcaption></figure>
                <figure><img src="${getToolAsset('uv_demo_gloves.jpg')}" alt="흰색 면장갑"><figcaption>흰색 면장갑</figcaption></figure>
              </div>
              <p class="ps-question">“블랙라이트는 어두운 <span class="uv">보랏빛</span>인데, 왜 물체들은 눈부신 <span class="glow">형광빛</span>을 뿜어낼까?”</p>
            </div>
          `
        },

        // 3. 학습 목표
        {
          title: '학습 목표',
          layout: 'goal-slide',
          content: `
            <div class="ps-goal-grid">
              <div class="ps-goal-left"><h2>학습 목표</h2><span class="ps-goal-badge">OLED 1차시 · 자외선과 형광</span><div class="ps-goal-rule"></div></div>
              <p class="ps-goal"><u>자외선과 가시광선</u>의 파장 및 에너지 차이를 비교하고, 일상 속 <u>형광 물질</u>을 관찰하여 빛 방출 현상을 탐구할 수 있다.</p>
            </div>
          `
        },

        // 4. 실험 준비물
        {
          title: '실험 준비물',
          content: `
            <h2>실험 준비물</h2>
            <div class="ps-body">
              <div class="ps-tools4">
                <figure><div class="ps-ph"><img src="${getToolAsset('v2/oled1_prep_goggles_uv.jpg')}" alt="보안경 & UV-A 램프"></div><h3><span class="n">1</span>보안경 & UV-A 램프</h3></figure>
                <figure><div class="ps-ph"><img src="${getToolAsset('v2/oled1_prep_reagents.jpg')}" alt="토닉워터, 비타민음료, 올리브유"></div><h3><span class="n">2</span>토닉워터, 비타민음료, 올리브유</h3></figure>
                <figure><div class="ps-ph"><img src="${getToolAsset('v2/oled1_prep_pen_note.jpg')}" alt="형광펜 & 메모지·천원권"></div><h3><span class="n">3</span>형광펜 & 천원권</h3></figure>
                <figure><div class="ps-ph"><img src="${getToolAsset('v2/oled1_prep_darkbox.jpg')}" alt="암실 상자 & 검은 종이"></div><h3><span class="n">4</span>암실 상자 & 검은 종이</h3></figure>
              </div>
            </div>
          `
        },

        // 5. 탐구활동 시 주의 사항
        {
          title: '탐구활동 시 주의 사항',
          content: `
            <h2>탐구활동 시 주의 사항</h2>
            <div class="ps-body ps-cols3">
              <figure><div class="ps-ph"><img src="${getToolAsset('safety_goggles.jpg')}" alt="실험실 보안경"></div>
                <h3><span class="n">1</span>보안경 상시 착용</h3>
                <p>자외선(UV-A) 램프를 얼굴이나 눈에 직접 비추지 마세요. <strong>실험 종료 시까지 보안경을 상시 착용</strong>합니다.</p></figure>
              <figure><div class="ps-ph"><img src="${getToolAsset('safety_no_drink.jpg')}" alt="실험용 관찰 시약 비커"></div>
                <h3><span class="n">2</span>시약 음용 절대 금지</h3>
                <p>토닉워터, 비타민 음료, 올리브유는 <strong>실험용 관찰 시약</strong>입니다. 어떠한 경우에도 맛보거나 마시지 않습니다.</p></figure>
              <figure><div class="ps-ph"><img src="${getToolAsset('safety_darkbox_waste.jpg')}" alt="암실 상자 및 폐액 수거"></div>
                <h3><span class="n">3</span>암실 상자 & 폐액 분리</h3>
                <p>암실 상자 덮개를 밀착하고 <strong>45도 각도로 조사</strong>하며, 실험 후 시약은 <strong>지정 폐액통에 분리 수거</strong>합니다.</p></figure>
            </div>
          `
        },

        // 6. 형광 물질 관찰 순서
        {
          title: '형광 물질 관찰 순서',
          content: `
            <h2>형광 물질 관찰 순서</h2>
            <div class="ps-body">
              <div class="ps-rail"><span>1단계</span><span>2단계</span><span>3단계</span></div>
              <div class="ps-cols3 ps-steps">
                <figure><div class="ps-ph"><img src="${getToolAsset('v2/oled1_step1_beakers_box.jpg')}" alt="암실 상자 앞에 준비한 시약과 재료"></div>
                  <h3>시약 및 재료 준비</h3>
                  <p>3개 비커에 토닉워터, 비타민 음료, 올리브유를 <strong>각 30mL씩 담아 암실 상자에 배치</strong>하고 지폐와 메모지를 준비합니다.</p></figure>
                <figure><div class="ps-ph"><img src="${getToolAsset('v2/oled1_step2_daylight_color.jpg')}" alt="실내 형광등 아래 3종 시약의 기본 색상"></div>
                  <h3>형광등 아래 기본 색상 기록</h3>
                  <p>일반 실내 조명 아래에서 4가지 관찰 대상의 <strong>본래 기본 색상을 관찰표에 객관적으로 기록</strong>합니다.</p></figure>
                <figure><div class="ps-ph"><img src="${getToolAsset('v2/oled1_step3_uv_beakers.jpg')}" alt="자외선 아래 파랑·연두·빨강 형광빛을 내는 3종 시약"></div>
                  <h3>UV-A 램프 조사 & 형광빛 기록</h3>
                  <p>보안경을 쓰고 암실 상자 안으로 UV-A 램프를 비추며 <strong>새롭게 뿜어져 나오는 형광 발광 색상을 기록</strong>합니다.</p></figure>
              </div>
            </div>
          `
        },

        // 7. 형광 물질 관찰 결과
        {
          title: '형광 물질 관찰 결과',
          content: `
            <h2>형광 물질 관찰 결과</h2>
            <div class="ps-body">
              <table class="ps-table">
                <thead><tr><th style="width:18%">실험 물질</th><th style="width:20%">포함된 핵심 분자</th><th style="width:32%">형광등 아래 기본 색상</th><th>자외선 조사 시 관찰 결과</th></tr></thead>
                <tbody>
                  <tr><td>토닉워터</td><td>퀴닌 분자</td><td><span class="ps-sw" style="border:2px solid rgba(244,241,234,.6)"></span>무색투명</td>
                    <td><div class="ps-reveal" style="--c:#5aa9ff" onclick="this.classList.toggle('revealed')"><button type="button">결과 확인</button><span class="res"><i></i>파란색 형광 발광</span></div></td></tr>
                  <tr><td>비타민 음료</td><td>리보플라빈<small>비타민 B2</small></td><td><span class="ps-sw" style="background:#f2d64b"></span>맑은 노란색</td>
                    <td><div class="ps-reveal" style="--c:#b8ef3c" onclick="this.classList.toggle('revealed')"><button type="button">결과 확인</button><span class="res"><i></i>연두색 형광 발광</span></div></td></tr>
                  <tr><td>올리브유</td><td>엽록소 분자</td><td><span class="ps-sw" style="background:#b7c26a"></span>연초록색</td>
                    <td><div class="ps-reveal" style="--c:#ff5a4a" onclick="this.classList.toggle('revealed')"><button type="button">결과 확인</button><span class="res"><i></i>붉은색 형광 발광</span></div></td></tr>
                  <tr><td>지폐 & 형광펜</td><td>형광 염료<small>위조방지</small></td><td><span class="ps-sw" style="background:#d9cfb6"></span>일반 종이색 / 기본 잉크색</td>
                    <td><div class="ps-reveal" style="--c:#ffb347" onclick="this.classList.toggle('revealed')"><button type="button">결과 확인</button><span class="res"><i></i>숨겨진 형광 보안 섬유 발광</span></div></td></tr>
                </tbody>
              </table>
            </div>
          `
        },

        // 8. 빛의 파장과 에너지
        {
          title: '빛의 파장과 에너지',
          content: `
            <h2>빛의 파장과 에너지</h2>
            <div class="ps-body ps-spectrum">
              <svg viewBox="0 0 1696 560">
                <defs>
                  <linearGradient id="psVis" x1="0" x2="1"><stop offset="0" stop-color="#4c1d95"/><stop offset=".14" stop-color="#2563eb"/><stop offset=".3" stop-color="#06b6d4"/><stop offset=".48" stop-color="#10b981"/><stop offset=".65" stop-color="#eab308"/><stop offset=".82" stop-color="#f97316"/><stop offset="1" stop-color="#dc2626"/></linearGradient>
                  <linearGradient id="psIr" x1="0" x2="1"><stop offset="0" stop-color="#991b1b"/><stop offset="1" stop-color="#2a0707"/></linearGradient>
                  <linearGradient id="psWave" x1="0" x2="1"><stop offset="0" stop-color="#a78bfa"/><stop offset=".33" stop-color="#7e5cff"/><stop offset=".42" stop-color="#3b82f6"/><stop offset=".6" stop-color="#22c55e"/><stop offset=".72" stop-color="#eab308"/><stop offset=".8" stop-color="#ef4444"/><stop offset="1" stop-color="#7f1d1d"/></linearGradient>
                </defs>
                <path fill="none" stroke="url(#psWave)" stroke-width="5" stroke-linecap="round" opacity=".32" d="${oledChirpWavePath()}"/>
                <path class="m-wave-flow-fast" fill="none" stroke="url(#psWave)" stroke-width="5" stroke-linecap="round" d="${oledChirpWavePath()}"/>
                <g font-size="34" font-weight="800" fill="#f4f1ea" class="m-step-fade" style="--d:.22s">
                  <text x="294" y="196" text-anchor="middle" fill="#b794ff">자외선</text>
                  <text x="1011" y="196" text-anchor="middle">가시광선</text>
                  <text x="1471" y="196" text-anchor="middle" fill="#ff8a7a">적외선</text>
                </g>
                <g font-size="26" font-weight="800" text-anchor="middle">
                  <g class="m-step-fade" style="--d:.65s">
                    <text x="498" y="182" fill="#b794ff">흡수 365</text>
                    <path d="M498 196 V232" stroke="#b794ff" stroke-width="3"/><path d="M488 226 L498 240 L508 226 Z" fill="#b794ff"/>
                  </g>
                  <g class="m-step-fade" style="--d:1.0s">
                    <text x="727" y="182" fill="#5aa9ff">방출 450</text>
                    <path d="M727 196 V232" stroke="#5aa9ff" stroke-width="3"/><path d="M717 226 L727 240 L737 226 Z" fill="#5aa9ff"/>
                  </g>
                </g>
                <g stroke="rgba(244,241,234,.35)" stroke-width="2" fill="none">
                  <path d="M2 226 V214 H585 V226"/><path d="M587 226 V214 H1435 V226"/><path d="M1439 226 V214 H1694 V226"/>
                </g>
                <g transform="translate(0,240)">
                  <g class="m-bar-grow" style="--d:.2s">
                    <rect x="0" width="196" height="130" fill="#2e1065"/>
                    <rect x="198" width="174" height="130" fill="#581c87"/>
                    <rect x="374" width="209" height="130" fill="#7e22ce"/>
                    <rect x="587" width="848" height="130" fill="url(#psVis)"/>
                    <rect x="1439" width="257" height="130" fill="url(#psIr)"/>
                  </g>
                  <g class="m-step-fade" style="--d:.55s" font-size="30" font-weight="800" fill="#fff" text-anchor="middle">
                    <text x="98" y="76">UV-C</text><text x="285" y="76">UV-B</text><text x="478" y="76">UV-A</text>
                    <text x="1011" y="76" style="paint-order:stroke" stroke="rgba(0,0,0,.35)" stroke-width="6">무지개색 (보라 ~ 빨강)</text>
                    <text x="1567" y="76">적외선</text>
                  </g>
                </g>
                <g transform="translate(0,384)" font-size="28" font-weight="700" fill="#9d988d" text-anchor="middle">
                  <g stroke="rgba(244,241,234,.45)" stroke-width="2"><line x1="1" x2="1" y2="14"/><line x1="197" x2="197" y2="14"/><line x1="373" x2="373" y2="14"/><line x1="585" x2="585" y2="14"/><line x1="1437" x2="1437" y2="14"/></g>
                  <text x="1" y="50" text-anchor="start">100</text><text x="197" y="50">280</text><text x="373" y="50">315</text>
                  <text x="585" y="50" fill="#7aa9ff">400</text><text x="1437" y="50" fill="#ff7a6a">700</text>
                  <text x="1696" y="50" text-anchor="end" fill="#f4f1ea">파장 (nm)</text>
                </g>
                <g transform="translate(0,490)" font-size="30" font-weight="800">
                  <path class="m-draw" style="--len:810;--d:.45s" d="M830 0 H30" stroke="#b794ff" stroke-width="3"/><path class="m-step-fade" style="--d:.95s" d="M14 0 L40 -11 V11 Z" fill="#b794ff"/>
                  <text class="m-step-fade" style="--d:.55s" x="0" y="52" fill="#b794ff">에너지 큼 · 파장 짧음</text>
                  <path class="m-draw" style="--len:810;--d:.45s" d="M866 0 H1666" stroke="#ff7a6a" stroke-width="3"/><path class="m-step-fade" style="--d:.95s" d="M1682 0 L1656 -11 V11 Z" fill="#ff7a6a"/>
                  <text class="m-step-fade" style="--d:.55s" x="1696" y="52" fill="#ff7a6a" text-anchor="end">에너지 작음 · 파장 김</text>
                </g>
              </svg>
              <p class="ps-def"><b>형광이란?</b>물질 속 분자가 큰 에너지(자외선)를 흡수한 뒤, 에너지가 더 작은 가시광선으로 바꾸어 방출하는 현상</p>
            </div>
          `
        },

        // 9. 사라진 에너지는 어디로?
        {
          title: '사라진 에너지는 어디로?',
          content: `
            <h2>사라진 에너지는 어디로?</h2>
            <div class="ps-body">
              <p class="ps-q2">“흡수한 자외선 에너지가 100이라면, 방출된 형광빛의 에너지는 70~80입니다.<br>그렇다면 <em>나머지 20~30의 에너지</em>는 어디로 갔을까요?”</p>
              <div>
                <div class="ps-meter-top"><span>흡수한 자외선 에너지</span><span>100</span></div>
                <div class="ps-cells">${Array.from({ length: 100 }, (_, k) => '<i class="' + (k < 70 ? '' : k < 80 ? 'fade' : 'miss') + '"></i>').join('')}</div>
                <div class="ps-meter-scale"><span>방출된 형광빛 70~80</span><span>20~30 ?</span></div>
              </div>
            </div>
          `
        },

        // 10. 에너지 보존 법칙
        {
          title: '에너지 보존 법칙',
          content: `
            <h2>에너지 보존 법칙</h2>
            <div class="ps-body">
              <div class="ps-eq">
                <div class="ps-eq-row"><div class="ps-eq-bar" style="flex:1; background:#9b6bff">흡수한 자외선 에너지</div></div>
                <div class="ps-eq-op">=</div>
                <div class="ps-eq-row">
                  <div class="ps-eq-bar" style="flex:75; background:#5aa9ff">방출된 형광빛 에너지</div>
                  <div class="ps-eq-plus">+</div>
                  <div class="ps-eq-bar" style="flex:25; background:#ff6a52">열에너지</div>
                </div>
              </div>
              <div class="ps-two">
                <p>에너지는 사라진 것이 아니라 <strong>다른 형태의 에너지로 전환</strong>된 것입니다.</p>
                <p>분자가 자외선을 흡수한 후 미세하게 진동하면서 일부 에너지를 <strong>‘열(열에너지)’</strong> 형태로 방출합니다.</p>
              </div>
            </div>
          `
        },

        // 11. 일상 속 형광 기술 활용
        {
          title: '일상 속 형광 기술 활용',
          content: `
            <h2>일상 속 형광 기술 활용</h2>
            <div class="ps-body ps-cols3">
              <figure><div class="ps-ph"><img src="${getToolAsset('v2/fluo_app_money_clean.jpg')}" alt="위조지폐 및 신분증 감별" style="object-fit:contain;background:#04060b"></div>
                <h3>위조지폐 및 신분증 감별</h3>
                <p>지폐나 여권에 자외선(UV)을 비추면 숨겨진 <strong>형광 보안 섬유와 워터마크가 발광</strong>하여 위조 여부를 즉시 판별합니다.</p></figure>
              <figure><div class="ps-ph"><img src="${getToolAsset('fluo_app_pen.jpg')}" alt="형광펜 및 형광 염료"></div>
                <h3>형광펜 및 형광 염료</h3>
                <p>눈에 보이지 않는 자외선을 흡수한 뒤, 사람의 눈에 매우 잘 띄는 <strong>선명하고 밝은 가시광선으로 바꾸어 방출</strong>합니다.</p></figure>
              <figure><div class="ps-ph"><img src="${getToolAsset('v2/oled1_app_vest.jpg')}" alt="야간 안전 조끼 및 장비"></div>
                <h3>야간 안전 조끼 및 장비</h3>
                <p>어두운 환경에서 미세한 빛을 받아 <strong>강하게 형광빛을 방출하여 보행자와 작업자의 안전을 확보</strong>합니다.</p></figure>
            </div>
          `
        },

        // 12. 다음 시간에는?
        {
          title: '다음 시간에는?',
          content: `
            <div class="ps-next-bg"><img src="${getToolAsset('lab2_screen.jpg')}" alt="원자 속 전자의 에너지 전달 가상실험실"></div>
            <div class="ps-next-txt">
              <h2>다음 시간에는?</h2>
              <p class="ps-q3">“전자는 자외선 에너지를 어떻게 흡수하여 빛과 열로 전달할까?”</p>
              <p>눈에 보이지 않는 원자 속 전자의 에너지 전달을 가상실험실로 직접 관찰합니다.</p>
            </div>
          `
        }
      ]
    },

    // -----------------------------------------------------------------------
    // OLED 2차시: 전자의 에너지 전달
    // -----------------------------------------------------------------------
    2: {
      lessonTitle: '[2차시] 전자의 에너지 전달',
      badge: 'OLED 2차시 · 전자의 에너지 전달',
      design: 'stage',
      slides: [
        // 1. 이번 시간에는?
        {
          title: '이번 시간에는?',
          layout: 'cover',
          content: `
            <div class="ps-cover-bg"><img src="${getToolAsset('v2/oled2_cover_electron_jump.jpg')}" alt="자외선을 흡수하고 파란 형광빛을 내보내는 원자 속 전자"></div>
            <div class="ps-cover-txt">
              <div class="ps-kicker">OLED 2차시 · 전자의 에너지 전달</div>
              <div class="ps-ask">이번 시간에는?</div>
              <h1>원자 속 전자의<br>에너지 전달</h1>
            </div>
          `
        },

        // 2. 원자 속 전자가 에너지를 받으면?
        {
          title: '원자 속 전자가 에너지를 받으면?',
          content: `
            <h2>원자 속 전자가 에너지를 받으면?</h2>
            <div class="ps-body">
              <div class="ps-trio duo">
                <figure><img src="${getToolAsset('table_tennis_hit.jpg')}" alt="탁구채에 맞아 에너지를 받는 탁구공"><figcaption>탁구채의 강한 운동 에너지를 받아 튕겨 날아가는 탁구공</figcaption></figure>
                <figure><img src="${getToolAsset('electron_uv_absorb.jpg')}" alt="자외선 빛 에너지를 흡수하는 원자 속 전자"><figcaption>자외선 빛 에너지를 받은 전자는?</figcaption></figure>
              </div>
              <p class="ps-question">“탁구채로 공을 때리면 에너지를 받아 날아가듯, <span class="uv">원자 속 전자가 자외선 빛 에너지를 받으면 어떤 일이 일어날까?</span>”</p>
            </div>
          `
        },

        // 3. 학습 목표
        {
          title: '학습 목표',
          layout: 'goal-slide',
          content: `
            <div class="ps-goal-grid">
              <div class="ps-goal-left"><h2>학습 목표</h2><span class="ps-goal-badge">OLED 2차시 · 전자의 에너지 전달</span><div class="ps-goal-rule"></div></div>
              <p class="ps-goal"><u>전자의 에너지 전달 과정</u>을 <u>에너지 보존 법칙</u>으로 설명할 수 있다.</p>
            </div>
          `
        },

        // 4. 원자 속 전자의 에너지 변화
        {
          title: '원자 속 전자의 에너지 변화',
          content: `
            <h2>원자 속 전자의 에너지 변화</h2>
            <div class="ps-body">
              <div style="flex:1;min-height:0;display:grid;grid-template-columns:600px 1fr;gap:72px;align-items:center">
                <div style="height:100%;max-height:560px">${oledAtom()}</div>
                <svg viewBox="0 0 980 580" style="width:100%;height:auto;display:block">${oledLadder(false)}</svg>
              </div>
              <p class="ps-def"><b>원자 모형</b>원자는 원자핵(+)과 전자(−)로 이루어집니다. 전자는 빛 에너지를 받으면 에너지가 높은 상태가 되고, 에너지를 내보내며 원래 상태로 돌아옵니다.</p>
            </div>
          `
        },

        // 5. 실습 준비물
        {
          title: '실습 준비물',
          content: `
            <h2>실습 준비물</h2>
            <div class="ps-body">
              <div class="ps-tools4">
                <figure><div class="ps-ph"><img src="${getToolAsset('v2/shared_prep_tablet.jpg')}" alt="스마트 태블릿/노트북"></div><h3><span class="n">1</span>스마트 태블릿/노트북</h3><p>가상실험실 접속</p></figure>
                <figure><div class="ps-ph"><img src="${getToolAsset('lab2_screen.jpg')}" alt="가상실험실" style="object-fit:contain;background:#05060a"></div><h3><span class="n">2</span>가상실험실</h3><p>전자의 에너지 전달 탐구</p></figure>
                <figure><div class="ps-ph"><svg viewBox="0 0 400 300" style="width:100%;height:100%;display:block;background:#101217"><defs><linearGradient id="psRuler" x1="0" x2="1"><stop offset="0" stop-color="#7c3aed"/><stop offset=".18" stop-color="#2563eb"/><stop offset=".36" stop-color="#06b6d4"/><stop offset=".52" stop-color="#22c55e"/><stop offset=".68" stop-color="#eab308"/><stop offset=".84" stop-color="#f97316"/><stop offset="1" stop-color="#dc2626"/></linearGradient></defs><g transform="rotate(-8 200 150)"><rect x="40" y="95" width="320" height="110" rx="8" fill="#f4f1ea"/><rect class="m-bar-grow" style="--d:.35s" x="58" y="112" width="284" height="40" fill="url(#psRuler)"/><g stroke="#333" stroke-width="1.5">${Array.from({length:31},(_,k)=>'<line x1="'+(58+k*284/30).toFixed(1)+'" x2="'+(58+k*284/30).toFixed(1)+'" y1="152" y2="'+(k%5?160:168)+'"/>').join('')}</g><g font-size="13" font-weight="700" fill="#333" text-anchor="middle">${[400,450,500,550,600,650,700].map((v,k)=>'<text x="'+(58+k*284/6).toFixed(1)+'" y="186">'+v+'</text>').join('')}</g></g></svg></div><h3><span class="n">3</span>컬러 스펙트럼 자</h3><p>파장과 빛 에너지 비교</p></figure>
                <figure><div class="ps-ph"><img src="${getToolAsset('v2/oled_ws2.jpg')}" alt="2차시 탐구 활동지" style="object-position:top"></div><h3><span class="n">4</span>탐구 활동지</h3><p>전자의 에너지 전달 기록</p></figure>
              </div>
            </div>
          `
        },

        // 6. 탐구활동 시 주의 사항
        {
          title: '탐구활동 시 주의 사항',
          content: `
            <h2>탐구활동 시 주의 사항</h2>
            <div class="ps-body ps-cols3">
              <figure><div class="ps-ph"><img src="${getToolAsset('v2/oled2_safety_tablet_desk.jpg')}" alt="책상 위에 안정적으로 둔 태블릿"></div>
                <h3><span class="n">1</span>기기 바르게 두기</h3>
                <p>태블릿을 책상 위에 안정적으로 두고, <strong>화면 밝기를 알맞게</strong> 맞춰 눈의 피로를 줄입니다.</p></figure>
              <figure><div class="ps-ph"><img src="${getToolAsset('v2/oled2_safety_step_tap.jpg')}" alt="단계 단추를 눌러 관찰하는 학생"></div>
                <h3><span class="n">2</span>한 단계씩 관찰</h3>
                <p>단계 단추를 하나씩 눌러 <strong>전자의 변화를 차근차근</strong> 관찰합니다.</p></figure>
              <figure><div class="ps-ph">${oledSafetyRecordArt()}</div>
                <h3><span class="n">3</span>보고 바로 기록</h3>
                <p>단계마다 본 변화를 <strong>활동지 표에 바로</strong> 적습니다.</p></figure>
            </div>
          `
        },

        // 7. 가상실험실: 전자의 에너지 전달 3단계
        {
          title: '가상실험실: 전자의 에너지 전달 3단계',
          content: `
            <h2>가상실험실: 전자의 에너지 전달 3단계</h2>
            <div class="ps-body">
              <div class="ps-rail"><span style="--rc:#b794ff">1단계</span><span style="--rc:#ff8a6a">2단계</span><span style="--rc:#5aa9ff">3단계</span></div>
              <div class="ps-cols3 ps-steps">
                <figure><div class="ps-ph"><img src="${getToolAsset('lab2_step1.jpg')}" alt="자외선을 흡수해 보라색으로 퍼진 전자 분포"></div>
                  <p>가상실험실에서 전자가 <strong>자외선 빛 에너지</strong>를 흡수하는 모습을 관찰합니다.</p></figure>
                <figure><div class="ps-ph"><img src="${getToolAsset('lab2_step2.jpg')}" alt="분자가 떨며 붉은 열을 내는 모습"></div>
                  <p>전자가 에너지를 전달하는 과정에서 일부 에너지가 <strong>열(열에너지)</strong> 형태로 방출되는 모습을 확인합니다.</p></figure>
                <figure><div class="ps-ph"><img src="${getToolAsset('lab2_step3.jpg')}" alt="파란 형광빛이 퍼져 나오는 모습"></div>
                  <p>남은 에너지가 눈에 보이는 선명한 <strong>파란 형광빛(가시광선)</strong>으로 방출되는 모습을 기록합니다.</p></figure>
              </div>
              <div class="ps-ask-row">
                <p><b>직접 해 보기</b>자외선을 쬐어 세 단계를 가상실험실에서 확인해 봅시다.</p>
                <button type="button" class="ps-cta" onclick="openVirtualLabModal(2)">2차시 형광빛 가상실험실 열기</button>
              </div>
            </div>
          `
        },

        // 8. 가상실험실 관찰 결과
        {
          title: '가상실험실 관찰 결과',
          content: `
            <h2>가상실험실 관찰 결과</h2>
            <div class="ps-body">
              <table class="ps-table">
                <thead><tr><th style="width:30%">단계</th><th style="width:44%">전자의 변화</th><th>에너지의 형태</th></tr></thead>
                <tbody>
                  <tr><td><img class="ps-thumb" src="${getToolAsset('lab2_step1.jpg')}" alt="">1단계</td><td class="note">(　?　) 에너지를 흡수해 에너지가 높은 상태가 됨</td>
                    <td><div class="ps-reveal" style="--c:#b794ff" onclick="this.classList.toggle('revealed')"><button type="button">결과 확인</button><span class="res"><i></i>자외선</span></div></td></tr>
                  <tr><td><img class="ps-thumb" src="${getToolAsset('lab2_step2.jpg')}" alt="">2단계</td><td class="note">주변 원자와 부딪히고 진동하며 일부를 (　?　) 형태로 내보냄</td>
                    <td><div class="ps-reveal" style="--c:#ff7a52" onclick="this.classList.toggle('revealed')"><button type="button">결과 확인</button><span class="res"><i></i>열</span></div></td></tr>
                  <tr><td><img class="ps-thumb" src="${getToolAsset('lab2_step3.jpg')}" alt="">3단계</td><td class="note">남은 에너지를 (　?　)으로 내보내며 원래 상태로 돌아옴</td>
                    <td><div class="ps-reveal" style="--c:#5aa9ff" onclick="this.classList.toggle('revealed')"><button type="button">결과 확인</button><span class="res"><i></i>형광빛</span></div></td></tr>
                </tbody>
              </table>
            </div>
          `
        },

        // 9. 빛의 파장과 에너지의 관계
        {
          title: '빛의 파장과 에너지의 관계',
          content: `
            <h2>빛의 파장과 에너지의 관계</h2>
            <div class="ps-body">
              <div style="margin:auto 0">${oledWaveShift()}</div>
              <p class="ps-def"><b>에너지와 파장</b>흡수한 자외선 에너지의 일부가 열로 먼저 나가므로, 남은 에너지로 나오는 형광빛은 에너지가 더 작고 파장이 더 긴 파란빛이 됩니다.</p>
            </div>
          `
        },

        // 10. 사라진 에너지는 어디로?
        {
          title: '사라진 에너지는 어디로?',
          content: `
            <h2>사라진 에너지는 어디로?</h2>
            <div class="ps-body">
              <p class="ps-q2">전자가 흡수한 자외선 에너지가 100인데, 방출된 형광빛 에너지는 75에 불과합니다.<br>그렇다면 <em>나머지 에너지</em>는 어디로 갔을까요?</p>
              <div>
                <div class="ps-meter-top"><span>전자가 흡수한 자외선 에너지</span><span>100</span></div>
                <div class="ps-cells">${Array.from({ length: 100 }, (_, k) => '<i class="' + (k < 75 ? '' : 'miss') + '"></i>').join('')}</div>
                <div class="ps-meter-scale"><span>방출된 형광빛 75</span><span>?</span></div>
              </div>
            </div>
          `
        },

        // 11. 에너지 보존 법칙
        {
          title: '에너지 보존 법칙',
          content: `
            <h2>에너지 보존 법칙</h2>
            <div class="ps-body">
              <div class="ps-eq">
                <div class="ps-eq-row"><div class="ps-eq-bar" style="flex:1; background:#9b6bff">흡수한 자외선 에너지<span class="v">100</span></div></div>
                <div class="ps-eq-op">=</div>
                <div class="ps-eq-row">
                  <div class="ps-eq-bar" style="flex:75; background:#5aa9ff">방출된 형광빛 에너지<span class="v">75</span></div>
                  <div class="ps-eq-plus">+</div>
                  <div class="ps-eq-bar" style="flex:25; background:#ff6a52; padding:0 32px; font-size:38px; white-space:nowrap">방출된 열에너지<span class="v">25</span></div>
                </div>
              </div>
              <div class="ps-two">
                <p>에너지는 사라진 것이 아니라 <strong>'열' 형태로 방출</strong>된 것입니다.</p>
                <p>에너지는 사라지지 않고 형태만 바뀌며, <strong>전체 에너지의 총합은 항상 일정하게 보존</strong>됩니다.</p>
              </div>
            </div>
          `
        },

        // 12. 2차시 핵심 배움 정리
        {
          title: '2차시 핵심 배움 정리',
          content: `
            <h2>2차시 핵심 배움 정리</h2>
            <div class="ps-body ps-cols3">
              <figure><div class="ps-ph" style="background:#0b0d12;padding:12px 0">${oledAtom()}</div>
                <h3><span class="n">1</span>원자 속 전자</h3>
                <p>전자는 빛 에너지를 받아 <strong>에너지가 높은 상태</strong>가 됩니다.</p></figure>
              <figure><div class="ps-ph" style="background:#0b0d12;padding:12px"><svg viewBox="0 0 920 580" style="width:100%;height:100%;display:block">${oledLadder(true, false)}</svg></div>
                <h3><span class="n">2</span>흡수 → 열 → 형광빛</h3>
                <p>받은 에너지의 일부는 <strong>열</strong>로, 나머지는 <strong>형광빛</strong>으로 나갑니다.</p></figure>
              <figure><div class="ps-ph">${oledMiniEq(['자외선 100', '#9b6bff'], [[75, '#5aa9ff', '형광빛 75'], [25, '#ff6a52', '열 25']])}</div>
                <h3><span class="n">3</span>에너지 보존</h3>
                <p>흡수한 에너지 = 형광빛 에너지 + 열에너지</p></figure>
            </div>
          `
        },

        // 13. 다음 시간에는?
        {
          title: '다음 시간에는?',
          content: `
            <div class="ps-next-bg"><img src="${getToolAsset('oled_evolution_battery.jpg')}" alt="발열과 함께 빠르게 소모되는 스마트폰 배터리"></div>
            <div class="ps-next-txt">
              <h2>다음 시간에는?</h2>
              <p class="ps-q3">“스마트폰은 얼마나 에너지를 낭비하고 있을까?”</p>
              <p>영상이나 게임을 할 때 화면이 뜨거워지고 배터리가 빨리 닳는 까닭을 에너지 전환으로 알아봅니다.</p>
            </div>
          `
        }
      ]
    },

    // -----------------------------------------------------------------------
    // OLED 3차시: 스마트폰의 에너지 낭비 (전자의 에너지 방출)
    // -----------------------------------------------------------------------
    3: {
      lessonTitle: '[3차시] 스마트폰의 에너지 낭비',
      badge: 'OLED 3차시 · 전자의 에너지 방출 & 발열 문제',
      design: 'stage',
      slides: [
        // 1. 이번 시간에는?
        {
          title: '이번 시간에는?',
          layout: 'cover',
          content: `
            <div class="ps-cover-bg"><img src="${getToolAsset('../home_oled.jpg')}" alt="루페로 스마트폰 OLED 화소를 관찰하는 한국 학생"></div>
            <div class="ps-cover-txt">
              <div class="ps-kicker">OLED 3차시 · 전자의 에너지 방출 & 발열 문제</div>
              <div class="ps-ask">이번 시간에는?</div>
              <h1>스마트폰의<br>에너지 낭비</h1>
            </div>
          `
        },

        // 2. 스마트폰을 쓰면 왜 뜨거워질까?
        {
          title: '스마트폰을 쓰면 왜 뜨거워질까?',
          content: `
            <h2>스마트폰을 쓰면 왜 뜨거워질까?</h2>
            <div class="ps-body">
              <div class="ps-trio duo">
                <figure><img src="${getToolAsset('smartphone_heat_demo.jpg')}" alt="장시간 사용 시 뜨거워지는 스마트폰"><figcaption>영상이나 게임을 오래 하면 뜨거워지는 스마트폰</figcaption></figure>
                <figure><img src="${getToolAsset('smartphone_battery_drain.jpg')}" alt="발열과 함께 빠르게 소모되는 배터리"><figcaption>발열과 함께 순식간에 닳아버리는 배터리</figcaption></figure>
              </div>
              <p class="ps-question">“화면을 켜기 위해 배터리 전기를 100 넣었는데, <span style="color:#ff6a52">왜 화면은 점점 뜨거워지고 배터리는 순식간에 사라질까?</span>”</p>
            </div>
          `
        },

        // 3. 학습 목표
        {
          title: '학습 목표',
          layout: 'goal-slide',
          content: `
            <div class="ps-goal-grid">
              <div class="ps-goal-left"><h2>학습 목표</h2><span class="ps-goal-badge">OLED 3차시 · 전자의 에너지 방출 & 발열 문제</span><div class="ps-goal-rule"></div></div>
              <p class="ps-goal">스마트폰 화면(OLED)에 전류가 흐를 때 일어나는 <u>에너지 전환</u>을 탐구하고, <u>75%의 전기가 열로 낭비</u>되는 원인을 설명할 수 있다.</p>
            </div>
          `
        },

        // 4. 탐구 준비물
        {
          title: '탐구 준비물',
          content: `
            <h2>탐구 준비물</h2>
            <div class="ps-body">
              <div class="ps-tools4">
                <figure><div class="ps-ph">${oledToolLoupeArt()}</div><h3><span class="n">1</span>마이크로 루페 (60배)</h3></figure>
                <figure><div class="ps-ph">${oledToolPhoneArt()}</div><h3><span class="n">2</span>스마트폰 디스플레이</h3></figure>
                <figure><div class="ps-ph"><img src="${getToolAsset('v2/shared_prep_tablet.jpg')}" alt="가상실험실 접속 기기"></div><h3><span class="n">3</span>가상실험실</h3></figure>
                <figure><div class="ps-ph"><img src="${getToolAsset('v2/oled_ws3.jpg')}" alt="3차시 탐구 활동지" style="object-position:top"></div><h3><span class="n">4</span>탐구 활동지</h3></figure>
              </div>
            </div>
          `
        },

        // 5. 탐구활동 시 주의 사항
        {
          title: '탐구활동 시 주의 사항',
          content: `
            <h2>탐구활동 시 주의 사항</h2>
            <div class="ps-body ps-cols3">
              <figure><div class="ps-ph">${oledSafetyClipArt()}</div>
                <h3><span class="n">1</span>화면 스크래치 방지</h3>
                <p>루페 렌즈의 금속 부위가 액정에 직접 닿지 않도록 <strong>클립 보호 패드를 반드시 확인</strong>합니다.</p></figure>
              <figure><div class="ps-ph"><img src="${getToolAsset('oled_kids_macro_explorer.jpg')}" alt="루페로 스마트폰 화면을 관찰하는 학생"></div>
                <h3><span class="n">2</span>카메라 화면으로 관찰</h3>
                <p>눈의 피로를 줄이기 위해 루페를 스마트폰 카메라 렌즈에 맞추고 <strong>화면을 보며 함께 관찰</strong>합니다.</p></figure>
              <figure><div class="ps-ph"><img src="${getToolAsset('oled_evolution_black.jpg')}" alt="어둡게 휴식 중인 OLED 화면"></div>
                <h3><span class="n">3</span>화면 발열 및 전원 관리</h3>
                <p>화면을 장시간 최대 밝기로 켜두면 과열되므로 <strong>관찰 후 스마트폰 화면을 잠시 꺼둡니다</strong>.</p></figure>
            </div>
          `
        },

        // 6. 스마트폰 화면 초근접 관찰
        {
          title: '스마트폰 화면 초근접 관찰',
          content: `
            <h2>스마트폰 화면 초근접 관찰</h2>
            <div class="ps-body ps-split">
              <figure><img class="contain" src="${getToolAsset('oled_subpixel_macro.jpg')}" alt="루페 60배로 본 스마트폰 화면 화소"></figure>
              <div class="txt">
                <div><h3>빨강 · 초록 · 파랑 화소의 빛 합성</h3>
                  <p>눈에는 하얗게 보이지만, 루페로 초근접 확대하면 <strong>빨강(R), 초록(G), 파랑(B)</strong> 화소가 빛을 합성하여 흰색을 만듭니다.</p></div>
                <div><h3>스스로 빛을 내는 분자 (OLED)</h3>
                  <p>화면의 작은 화소 하나하나는 배터리 전기를 받아 <strong>스스로 빛을 내는 분자</strong>들로 이루어져 있습니다.</p></div>
              </div>
            </div>
          `
        },

        // 7. 배터리에서 공급된 전기 에너지의 전환 결과
        {
          title: '배터리에서 공급된 전기 에너지의 전환 결과',
          content: `
            <h2>배터리에서 공급된 전기 에너지의 전환 결과</h2>
            <div class="ps-body">
              <div class="ps-wide"><img src="${getToolAsset('oled_energy_conversion.jpg')}" alt="전기 공급 시 빛 방출과 열 손실"></div>
              <p class="ps-def">스마트폰 화면에 전기를 공급하면, 분자 내 전자의 활동으로 <strong style="color:#5aa9ff">25%의 에너지만 빛으로 방출</strong>되고 나머지 <strong style="color:#ff6a52">75%의 에너지는 열로 손실</strong>되어 화면을 뜨겁게 달굽니다.</p>
            </div>
          `
        },

        // 8. 에너지 보존 법칙
        {
          title: '에너지 보존 법칙',
          content: `
            <h2>에너지 보존 법칙</h2>
            <div class="ps-body">
              <div class="ps-eq">
                <div class="ps-eq-row"><div class="ps-eq-bar" style="flex:1; background:#e2bd72">공급된 배터리 전기<span class="v">100</span></div></div>
                <div class="ps-eq-op">=</div>
                <div class="ps-eq-row">
                  <div class="ps-eq-bar" style="flex:25; background:#5aa9ff; padding:0 32px">유용한 화면 빛<span class="v">25</span></div>
                  <div class="ps-eq-plus">+</div>
                  <div class="ps-eq-bar" style="flex:75; background:#ff6a52">버려지는 열에너지<span class="v">75</span></div>
                </div>
              </div>
              <div class="ps-two">
                <p>전기를 공급했을 때 <strong>공급된 에너지의 75%는 빛을 내지 못하고</strong> 분자의 진동으로 바뀌어 열을 방출합니다.</p>
                <p>에너지는 사라진 것이 아니라 열로 바뀐 것이며, <strong>전체 에너지의 총합은 항상 보존</strong>됩니다.</p>
              </div>
            </div>
          `
        },

        // 9. 75% 열 손실이 스마트폰에 주는 영향
        {
          title: '75% 열 손실이 스마트폰에 주는 영향',
          content: `
            <h2>75% 열 손실이 스마트폰에 주는 영향</h2>
            <div class="ps-body ps-cols3">
              <figure><div class="ps-ph"><img src="${getToolAsset('reader_oled_1_heat.jpg')}" alt="뜨겁게 달아오른 스마트폰"></div>
                <h3 style="color:#ff8a6a">기기 과열 (발열)</h3>
                <p>버려진 75%의 열이 스마트폰 내부 온도를 높여 기기를 뜨겁게 달굽니다.</p></figure>
              <figure><div class="ps-ph"><img src="${getToolAsset('oled_evolution_battery.jpg')}" alt="빠르게 닳는 배터리"></div>
                <h3 style="color:#ff8a6a">배터리 조기 방전</h3>
                <p>전기의 75%가 열로 버려지기 때문에 배터리가 순식간에 닳아 사용 시간이 줄어듭니다.</p></figure>
              <figure><div class="ps-ph"><img src="${getToolAsset('oled_burnin_phone.jpg')}" alt="화면에 남은 잔상"></div>
                <h3 style="color:#ff8a6a">화면 잔상 (번인)</h3>
                <p>지속적인 열에 노출된 분자가 손상되어 화면에 영구적인 얼룩 잔상이 남습니다.</p></figure>
            </div>
          `
        },

        // 10. 3차시 핵심 배움 정리
        {
          title: '3차시 핵심 배움 정리',
          content: `
            <h2>3차시 핵심 배움 정리</h2>
            <div class="ps-body ps-cols3">
              <figure><div class="ps-ph"><img src="${getToolAsset('oled_3d_cutaway_clean.png')}" alt="스스로 빛을 내는 OLED RGB 화소 층" style="object-fit:contain;background:#0b0d12"></div>
                <h3><span class="n">1</span>화소와 빛의 합성</h3>
                <p>빨강·초록·파랑 화소의 빛이 합성되어 여러 색을 만듭니다.</p></figure>
              <figure><div class="ps-ph">${oledMiniEq(['전기 100', '#e2bd72'], [[25, '#5aa9ff', '빛 25'], [75, '#ff6a52', '열 75']])}</div>
                <h3><span class="n">2</span>빛 25 · 열 75</h3>
                <p>공급된 전기의 <strong>25%만 빛</strong>이 되고 <strong>75%는 열</strong>로 손실됩니다.</p></figure>
              <figure><div class="ps-ph">${oledHeatImpactArt()}</div>
                <h3><span class="n">3</span>75% 에너지 낭비</h3>
                <p>버려진 열이 발열, 배터리 조기 방전, 화면 잔상을 일으킵니다.</p></figure>
            </div>
          `
        },

        // 11. 다음 시간에는?
        {
          title: '다음 시간에는?',
          content: `
            <div class="ps-next-bg"><img src="${getToolAsset('../lh2_clean.jpg')}" alt="초고속 에너지 전환을 연구하는 분자 구조 모형"></div>
            <div class="ps-next-txt">
              <h2>다음 시간에는?</h2>
              <p class="ps-q3">“열로 빠져나가는 75%의 에너지를 빛으로 구출할 방법은 없을까?”</p>
              <p>에너지가 열로 빠져나가기 전에 빛으로 바꾸는 KAIST의 초고속 에너지 전환 기술을 알아봅니다.</p>
            </div>
          `
        }
      ]
    },

    // -----------------------------------------------------------------------
    // OLED 4차시: KAIST 초고속 에너지 전환 & 미래 분자 디자이너
    // -----------------------------------------------------------------------
    4: {
      lessonTitle: '[4차시] KAIST의 분자 연구',
      badge: 'OLED 4차시 · 초고속 에너지 전환 & 미래 기술',
      design: 'stage',
      slides: [
        // 1. 이번 시간에는?
        {
          title: '이번 시간에는?',
          layout: 'cover',
          content: `
            <div class="ps-cover-bg"><img src="${getToolAsset('reader_oled_3_simulation.jpg')}" alt="분자 모형을 연구하는 한국인 연구자들"></div>
            <div class="ps-cover-txt">
              <div class="ps-kicker">OLED 4차시 · 초고속 에너지 전환 & 미래 기술</div>
              <div class="ps-ask">이번 시간에는?</div>
              <h1 style="font-size:104px">버려지는 열을<br>빛으로 바꾸는<br>KAIST 첨단 기술</h1>
            </div>
          `
        },

        // 2. 왜 항상 파란색 화소가 먼저 고장 날까?
        {
          title: '왜 항상 파란색 화소가 먼저 고장 날까?',
          content: `
            <h2>왜 항상 파란색 화소가 먼저 고장 날까?</h2>
            <div class="ps-body ps-split portrait">
              <figure><img src="${getToolAsset('real_burnin_display.jpg')}" alt="실제 스마트폰 화면 번인 현상 사진"></figure>
              <div class="txt" style="gap:48px">
                <p class="ps-q2">“스마트폰 화면을 오래 쓰면 왜 항상 <em>파란색 화소가 먼저 타서</em> 누런 잔상이 남을까?”</p>
                ${oledColorEnergy()}
                <p style="margin:0;font-size:38px;font-weight:700;color:var(--ink);line-height:1.45">에너지가 가장 큰 파란빛을 내는 분자가 가장 먼저 망가집니다. 화면이 오래 버티게 하려면?</p>
              </div>
            </div>
          `
        },

        // 3. 학습 목표
        {
          title: '학습 목표',
          layout: 'goal-slide',
          content: `
            <div class="ps-goal-grid">
              <div class="ps-goal-left"><h2>학습 목표</h2><span class="ps-goal-badge">OLED 4차시 · 초고속 에너지 전환 & 미래 기술</span><div class="ps-goal-rule"></div></div>
              <p class="ps-goal">버려지는 열을 빛으로 바꾸는 <u>KAIST 첨단 기술</u>을 탐구하고, 첨단 디스플레이 기술이 가져올 <u>미래 사회의 변화와 진로</u>를 탐구할 수 있다.</p>
            </div>
          `
        },

        // 4. OLED 기술 세대별 발광 효율 비교
        {
          title: 'OLED 기술 세대별 발광 효율 비교',
          content: `
            <h2>OLED 기술 세대별 발광 효율 비교</h2>
            <div class="ps-body">
              <table class="ps-table">
                <thead><tr><th style="width:18%">기술 구분</th><th style="width:44%">빛을 내는 방식</th><th>특징</th></tr></thead>
                <tbody>
                  <tr><td>1세대</td>
                    <td><div style="margin-bottom:16px">전기의 25%만 빛으로 전환</div><div class="ps-pct" style="--c:#ff8a6a"><span><i style="width:25%"></i></span><b>25%</b></div></td>
                    <td class="note" style="color:#ff8a6a">75%가 열로 낭비되어 기기 발열 및 배터리 소모</td></tr>
                  <tr><td>2세대</td>
                    <td><div style="margin-bottom:16px">금속(이리듐)을 섞어 100% 빛 전환</div><div class="ps-pct" style="--c:#e2bd72"><span><i style="width:100%"></i></span><b>100%</b></div></td>
                    <td class="note" style="color:#e2bd72">비싼 금속 필요, 파란색 화면 수명이 너무 짧음(번인)</td></tr>
                  <tr><td>차세대<small>KAIST</small></td>
                    <td><div style="margin-bottom:16px">열로 빠져나가기 전에 100% 빛으로 초고속 전환</div><div class="ps-pct" style="--c:#5aa9ff"><span><i style="width:100%"></i></span><b>100%</b></div></td>
                    <td class="note" style="color:#5aa9ff">비싼 금속 없이 100% 빛 전환과 긴 수명 동시 달성!</td></tr>
                </tbody>
              </table>
            </div>
          `
        },

        // 5. KAIST 초고속 에너지 전환 원리
        {
          title: 'KAIST 초고속 에너지 전환 원리',
          content: `
            <h2>KAIST 초고속 에너지 전환 원리</h2>
            <div class="ps-body">
              <div class="ps-compare">
                <figure><div class="ps-ph"><img src="${getToolAsset('reader_oled_2_vibration.jpg')}" alt="뼈대가 흔들리며 열을 내는 분자" style="object-fit:cover"></div>
                  <figcaption style="color:#ff8a6a">기존 분자 · 흔들리는 뼈대<span>에너지가 분자의 열 진동으로 빠져나갑니다 · 빛 25 + 열 75</span></figcaption></figure>
                <figure><div class="ps-ph"><img src="${getToolAsset('oled_fast_energy_transfer.jpg')}" alt="단단한 뼈대로 열 진동을 막고 파란빛을 내는 분자" style="object-fit:cover"></div>
                  <figcaption style="color:#5aa9ff">KAIST 설계 분자 · 단단한 뼈대<span>열 진동을 줄이고 진동수를 조절해, 열로 빠져나가기 전에 빛으로 · 빛 100</span></figcaption></figure>
              </div>
              <p class="ps-def"><b>달라지는 점</b>발열 감소 · 분자 수명 연장(번인 늦춤) · 배터리 사용 시간 최대 2배</p>
            </div>
          `
        },

        // 6. 탐구 준비물
        {
          title: '탐구 준비물',
          content: `
            <h2>탐구 준비물</h2>
            <div class="ps-body">
              <div class="ps-tools4">
                <figure><div class="ps-ph"><img src="${getToolAsset('v2/shared_prep_tablet.jpg')}" alt="태블릿 (분자 시뮬레이터)"></div><h3><span class="n">1</span>태블릿 (분자 시뮬레이터)</h3></figure>
                <figure><div class="ps-ph"><img src="${getToolAsset('v2/oled_ws4.jpg')}" alt="4차시 탐구 활동지" style="object-position:top"></div><h3><span class="n">2</span>4차시 탐구 활동지</h3></figure>
                <figure><div class="ps-ph"><img src="${getToolAsset('v2/oled_storybook_real.jpg')}" alt="스토리북 읽기 자료"></div><h3><span class="n">3</span>스토리북 읽기 자료</h3></figure>
                <figure><div class="ps-ph">${oledToolPensArt()}</div><h3><span class="n">4</span>필기도구</h3></figure>
              </div>
            </div>
          `
        },

        // 7. 분자 시뮬레이터 탐구
        {
          title: '분자 시뮬레이터 탐구',
          content: `
            <h2>분자 시뮬레이터 탐구</h2>
            <div class="ps-body">
              <div class="ps-rail"><span>1</span><span>2</span><span>3</span></div>
              <div class="ps-cols3 ps-steps">
                <figure><div class="ps-ph"><img src="${getToolAsset('lab4_quake.jpg')}" alt="같은 진동판 위 두 건물 모형" style="object-fit:contain;background:#05060a"></div>
                  <h3>건물 뼈대 흔들림 비교</h3>
                  <p>같은 진동대 위 두 건물의 흔들림을 비교하고, 대각선 연결이 움직임에 미치는 영향을 봅니다.</p></figure>
                <figure><div class="ps-ph"><img src="${getToolAsset('lab4_inject.jpg')}" alt="분자에 전기를 공급하는 화면" style="object-fit:contain;background:#05060a"></div>
                  <h3>분자 실험 두 번</h3>
                  <p>기본 상태에 전기 100을 넣고, 움직임을 조절한 뒤 새 전기 100을 다시 넣습니다.</p></figure>
                <figure><div class="ps-ph">${oledSafetyRecordArt()}</div>
                  <h3>활동지 기록</h3>
                  <p>두 상태의 발광 효율과 열 손실을 비교하고 분자 수명에 미치는 영향을 설명합니다.</p></figure>
              </div>
              <div class="ps-ask-row">
                <p><b>관찰 질문</b>열로 손실되던 에너지가 빛으로 전환되면 발열과 분자 수명은 어떻게 달라질까요?</p>
                <button type="button" class="ps-cta" onclick="openVirtualLabModal(4)">4차시 분자 시뮬레이션 열기</button>
              </div>
            </div>
          `
        },

        // 8. 시뮬레이터 결과 비교
        {
          title: '시뮬레이터 결과 비교',
          content: `
            <h2>시뮬레이터 결과 비교</h2>
            <div class="ps-body">
              <div class="ps-compare">
                <figure><div class="ps-ph"><img src="${getToolAsset('lab4_basic.jpg')}" alt="기본 분자구조 실험 결과: 빛 25%, 열 75%"></div>
                  <figcaption>기본 상태<span>발광 효율 약 25% · 열 손실 약 75% · 발열과 분자 손상 증가</span></figcaption></figure>
                <figure><div class="ps-ph"><img src="${getToolAsset('lab4_kaist.jpg')}" alt="고정된 분자구조 실험 결과: 빛 100%, 열 0%"></div>
                  <figcaption style="color:#5aa9ff">KAIST 기술 적용<span>발광 효율 100% · 열 손실 0% · 발열 감소와 분자 수명 향상</span></figcaption></figure>
              </div>
              <p class="ps-foot">시뮬레이터의 수업용 모형 수치를 활동지에 기록하고, 두 상태의 차이가 생긴 까닭을 설명합니다.</p>
            </div>
          `
        },

        // 9. 미래 디스플레이와 생활의 변화
        {
          title: '미래 디스플레이와 생활의 변화',
          content: `
            <h2>미래 디스플레이와 생활의 변화</h2>
            <div class="ps-body">
              <p class="ps-question" style="margin:0 0 40px">KAIST 기술이 적용되면 미래의 스마트폰과 우리 생활은 어떻게 달라질까요?</p>
              <div class="ps-cols3">
                <figure><div class="ps-ph" style="aspect-ratio:16/10"><img src="${getToolAsset('oled_evolution_thinness.jpg')}" alt="얇고 가벼운 화면 패널"></div>
                  <h3>더 가벼운 스마트폰</h3>
                  <p>전력 소모와 발열이 줄어 배터리와 방열 부품의 무게를 줄일 수 있습니다.</p></figure>
                <figure><div class="ps-ph" style="aspect-ratio:16/10"><img src="${getToolAsset('oled_single_pixel_macro.jpg')}" alt="빨강·초록·파랑 빛을 내는 화소"></div>
                  <h3>오래 쓰는 화면</h3>
                  <p>열로 인한 분자 손상이 줄어 화면 잔상과 번인 발생을 늦출 수 있습니다.</p></figure>
                <figure><div class="ps-ph" style="aspect-ratio:16/10"><img src="${getToolAsset('oled_evolution_foldable.jpg')}" alt="휘어지는 얇은 화면"></div>
                  <h3>얇고 유연한 화면</h3>
                  <p>열 관리 부담이 줄어 접거나 말 수 있는 화면을 더 얇게 만들 수 있습니다.</p></figure>
              </div>
              <p class="ps-foot" style="margin-top:auto">활동지에 가장 기대되는 변화 한 가지와 그 까닭을 기록합니다.</p>
            </div>
          `
        },

        // 10. 이 기술을 만드는 사람들: 진로 탐색
        {
          title: '이 기술을 만드는 사람들: 진로 탐색',
          content: `
            <h2>이 기술을 만드는 사람들: 진로 탐색</h2>
            <div class="ps-body">
              <div class="ps-compare">
                <figure><div class="ps-ph"><img src="${getToolAsset('../oled_quantum_simulation_main.jpg')}" alt="컴퓨터 화면 속 분자 모형" style="object-fit:cover"></div>
                  <figcaption style="color:#5aa9ff">계산화학자<span>컴퓨터로 분자를 설계하고 에너지의 흐름을 계산합니다</span></figcaption></figure>
                <figure><div class="ps-ph"><img src="${getToolAsset('reader_oled_4_pure_blue.jpg')}" alt="휘어지는 파란 화면 패널을 든 연구자의 손" style="object-fit:cover"></div>
                  <figcaption style="color:#e2bd72">신소재 나노공학자<span>접히고 말리는 차세대 디스플레이 소재를 실제로 만듭니다</span></figcaption></figure>
              </div>
            </div>
          `
        },

        // 11. OLED 탐구 여정 총정리
        {
          title: 'OLED 탐구 여정 총정리',
          content: `
            <h2>OLED 탐구 여정 총정리</h2>
            <div class="ps-body ps-cols3 ps-cols4">
              <figure><div class="ps-ph"><img src="${getToolAsset('v2/oled1_step3_uv_beakers.jpg')}" alt="자외선 아래 파랑·연두·빨강 형광빛을 내는 3종 시약"></div>
                <h3><span class="n">1</span>자외선 → 형광빛</h3><p>에너지가 큰 자외선을 받아 가시광선으로 내보냅니다.</p></figure>
              <figure><div class="ps-ph">${oledMiniEq(['자외선 100', '#9b6bff'], [[75, '#5aa9ff', '빛 75'], [25, '#ff6a52', '열 25']])}</div>
                <h3><span class="n">2</span>흡수 → 열 → 빛</h3><p>전자가 받은 에너지 = 빛 + 열 (에너지 보존)</p></figure>
              <figure><div class="ps-ph">${oledMiniEq(['전기 100', '#e2bd72'], [[25, '#5aa9ff', '빛 25'], [75, '#ff6a52', '열 75']])}</div>
                <h3><span class="n">3</span>빛 25 · 열 75</h3><p>스마트폰 화면은 전기의 75%를 열로 버립니다.</p></figure>
              <figure><div class="ps-ph">${oledMiniEq(['전기 100', '#e2bd72'], [[100, '#5aa9ff', '빛 100 · 열 0']])}</div>
                <h3 style="color:#5aa9ff"><span class="n">4</span>빛 100</h3><p>KAIST 기술은 열로 빠져나가기 전에 빛으로 바꿉니다.</p></figure>
            </div>
          `
        }
      ]
    }
  };
