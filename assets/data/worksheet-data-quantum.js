/**
 * KAIST 첨단과학 탐구 - 양자컴퓨터 모듈 1~4차시 활동지 및 모범답안 데이터
 * (Single Source of Truth: 디지털 입력칸 data-answer 및 교사용 팁 포함)
 */
window.worksheetModalData = window.worksheetModalData || {};

window.worksheetModalData.quantum = {
  1: {
    title: '[1차시] 분자 속 전자와 지수 폭발',
    badge: '양자컴퓨터 모듈 1차시 | 성취기준 [9과11-01] [9과11-02] [9과01-02]',
    student: `
      <div class="ws-student-meta">
        <span>제 3 학년 <input type="text" class="ws-mini-input" style="width:36px;"> 반</span>
        <span><input type="text" class="ws-mini-input" style="width:36px;"> 번</span>
        <span>이름: <input type="text" class="ws-mini-input" style="width:84px;"></span>
      </div>

      <p style="font-size:0.95rem; color:#1e293b; margin:1.25rem 0 0.8rem; font-weight:700;">1. 분자 속 전자 수에 따라 계산해야 할 경우의 수(2ᴺ)를 정리하고, 무엇보다 많은지 비교하시오.</p>
      <table class="data-table text-center" style="margin-bottom:2.25rem;">
        <thead>
          <tr>
            <th style="width:20%;">물질명</th>
            <th style="width:14%;">화학식</th>
            <th style="width:14%;">전자 수 (N)</th>
            <th style="width:26%;">계산해야 할 상태 수 (2ᴺ)</th>
            <th style="width:26%;">비교해 보기</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>수소 분자</td>
            <td>H₂</td>
            <td>2개</td>
            <td>2² = <input type="text" class="ws-mini-input" style="width:50px; text-align:center;" data-answer="4"> 가지</td>
            <td>순식간에 계산</td>
          </tr>
          <tr>
            <td>물 분자</td>
            <td>H₂O</td>
            <td>10개</td>
            <td>2¹⁰ = <input type="text" class="ws-mini-input" style="width:65px; text-align:center;" data-answer="1024"> 가지</td>
            <td>순식간에 계산</td>
          </tr>
          <tr>
            <td>카페인 분자</td>
            <td>C₈H₁₀N₄O₂</td>
            <td>102개</td>
            <td>2¹⁰² ≈ 5×10³⁰ 가지</td>
            <td><input type="text" class="ws-table-input" data-answer="지구의 모래알 수(약 7.5×10¹⁸개)보다 많음"></td>
          </tr>
          <tr>
            <td>페니실린</td>
            <td>C₁₆H₁₈N₂O₄S</td>
            <td>176개</td>
            <td>2¹⁷⁶ ≈ 10⁵³ 가지</td>
            <td><input type="text" class="ws-table-input" data-answer="지구 전체 원자 수(약 10⁵⁰개)보다 많음"></td>
          </tr>
        </tbody>
      </table>

      <p style="font-size:0.95rem; color:#1e293b; margin:2.25rem 0 0.8rem; font-weight:700;">2. 다음 설명이 맞으면 O, 틀리면 X를 선택하시오.</p>
      <div class="ws-ox-quiz" style="margin-bottom:2.25rem;">
        <div class="ws-ox-item">
          <span class="ws-ox-statement">(1) 전자 하나가 두 가지 상태를 가진다고 단순하게 생각하면, 분자 속 전자가 1개 늘어날 때마다 계산해야 할 경우의 수는 2배씩 늘어난다.</span>
          <div class="ws-ox-group" data-answer="O">
            <button type="button" class="ws-ox-btn" data-choice="O">O</button>
            <button type="button" class="ws-ox-btn" data-choice="X">X</button>
          </div>
        </div>
        <div class="ws-ox-item">
          <span class="ws-ox-statement">(2) 지구의 모든 원자를 메모리로 쓰면 페니실린 분자(약 10⁵³가지)의 경우의 수를 모두 적어 둘 수 있다.</span>
          <div class="ws-ox-group" data-answer="X">
            <button type="button" class="ws-ox-btn" data-choice="O">O</button>
            <button type="button" class="ws-ox-btn" data-choice="X">X</button>
          </div>
        </div>
        <div class="ws-ox-item">
          <span class="ws-ox-statement">(3) 작은 약품 분자 하나의 경우의 수가 지구 전체 원자 수(약 10⁵⁰개)보다 많을 수 있다.</span>
          <div class="ws-ox-group" data-answer="O">
            <button type="button" class="ws-ox-btn" data-choice="O">O</button>
            <button type="button" class="ws-ox-btn" data-choice="X">X</button>
          </div>
        </div>
      </div>

      <p style="font-size:0.95rem; color:#1e293b; margin:2.25rem 0 0.8rem; font-weight:700;">3. 지구의 모든 모래알 수는 약 7.5×10¹⁸개이고 지구 전체 원자 수는 약 10⁵⁰개이다. 최고 성능의 슈퍼컴퓨터로도 작은 약품 분자 하나를 정확히 계산하기 어려운 이유를 서술하시오.</p>
      <div class="answer-box" style="padding:0.85rem 1rem; margin-bottom:2rem;">
        <div style="display:flex; align-items:center; gap:0.25rem; margin-bottom:0.45rem; font-weight:600; color:#1e293b;">
          <i data-lucide="corner-down-right"></i> <span>서술:</span>
        </div>
        <textarea class="ws-textarea-input" rows="3" data-answer="분자 속 전자가 늘어날수록 계산해야 할 경우의 수가 2의 거듭제곱으로 불어나는 '지수 폭발(2ᴺ)'이 일어나기 때문입니다. 페니실린 같은 작은 분자도 경우의 수가 약 10⁵³가지로 지구 전체 원자 수(약 10⁵⁰개)보다 많아, 일반 컴퓨터로는 모두 적어 두거나 계산할 수 없습니다."></textarea>
      </div>
    `,
    teacher: `
      <h4 style="color:#7c3aed; margin:1.25rem 0 0.8rem;">1. 표 예시 답안</h4>
      <table class="data-table text-center" style="margin-bottom:2.25rem;">
        <thead>
          <tr>
            <th style="width:20%;">물질명</th>
            <th style="width:14%;">화학식</th>
            <th style="width:14%;">전자 수 (N)</th>
            <th style="width:26%;">계산해야 할 상태 수 (2ᴺ)</th>
            <th style="width:26%;">비교해 보기</th>
          </tr>
        </thead>
        <tbody>
          <tr><td><strong>수소 분자</strong></td><td>H₂</td><td>2개</td><td><strong class="model-answer">2² = 4 가지</strong></td><td>순식간에 계산</td></tr>
          <tr><td><strong>물 분자</strong></td><td>H₂O</td><td>10개</td><td><strong class="model-answer">2¹⁰ = 1,024 가지</strong></td><td>순식간에 계산</td></tr>
          <tr><td><strong>카페인 분자</strong></td><td>C₈H₁₀N₄O₂</td><td>102개</td><td><strong class="model-answer">2¹⁰² ≈ 5×10³⁰ 가지</strong></td><td><strong class="model-answer">지구의 모래알 수(약 7.5×10¹⁸개)보다 많음</strong></td></tr>
          <tr><td><strong>페니실린</strong></td><td>C₁₆H₁₈N₂O₄S</td><td>176개</td><td><strong class="model-answer">2¹⁷⁶ ≈ 10⁵³ 가지</strong></td><td><strong class="model-answer">지구 전체 원자 수(약 10⁵⁰개)보다 많음</strong></td></tr>
        </tbody>
      </table>

      <h4 style="color:#7c3aed; margin:2.25rem 0 0.8rem;">2. O / X 퀴즈 정답 및 해설</h4>
      <div class="callout-box" style="background:#fff1f2; border-left-color:#e11d48; font-size:0.9rem; line-height:1.75; margin-bottom:2.25rem;">
        (1) <strong>O</strong> : 전자 하나에 두 가지 경우가 있으면 전자가 1개 늘 때마다 경우의 수가 2배가 됩니다. (실제 계산을 아주 단순하게 줄인 모형입니다.)<br>
        (2) <strong>X</strong> : 페니실린의 경우의 수(약 10⁵³가지)가 지구 전체 원자 수(약 10⁵⁰개)보다 많아, 원자 하나에 하나씩 적어도 모자랍니다.<br>
        (3) <strong>O</strong> : 전자가 176개인 페니실린만 해도 경우의 수가 약 10⁵³가지로 지구 전체 원자 수보다 많습니다.
      </div>

      <h4 style="color:#7c3aed; margin:2.25rem 0 0.8rem;">3. 서술형 문항 모범 답안</h4>
      <div class="callout-box" style="background:#fff1f2; border-left-color:#e11d48; margin-bottom:2rem;">
        <span class="answer-arrow"><i data-lucide="corner-down-right"></i></span> <strong>모범 답안:</strong> 
        분자 속 전자가 늘어날수록 계산해야 할 경우의 수가 2의 거듭제곱으로 불어나는 '지수 폭발(2ᴺ)'이 일어나기 때문입니다. 페니실린 같은 작은 분자도 경우의 수가 약 10⁵³가지로 지구 전체 원자 수(약 10⁵⁰개)보다 많아, 일반 컴퓨터로는 모두 적어 두거나 계산할 수 없습니다.
      </div>
    `
  },
  2: {
    title: '[2차시] 고전 비트와 양자 큐비트의 비교',
    badge: '양자컴퓨터 모듈 2차시 | 성취기준 [9정01-03] [9정02-02] [9과01-02]',
    student: `
      <div class="ws-student-meta">
        <span>제 3 학년 <input type="text" class="ws-mini-input" style="width:36px;"> 반</span>
        <span><input type="text" class="ws-mini-input" style="width:36px;"> 번</span>
        <span>이름: <input type="text" class="ws-mini-input" style="width:84px;"></span>
      </div>

      <p style="font-size:0.95rem; color:#1e293b; margin:1.25rem 0 0.8rem; font-weight:700;">1. 회전하는 동전 실험을 바탕으로 고전 비트와 양자 큐비트의 차이를 비교하여 표의 빈칸을 채우시오.</p>
      <table class="data-table text-center" style="margin-bottom:2.25rem;">
        <thead>
          <tr>
            <th style="width:24%;">비교 항목</th>
            <th style="width:38%;">고전 비트 (Bit)</th>
            <th style="width:38%;">양자 큐비트 (Qubit)</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><strong>동전 비유</strong></td>
            <td>바닥에 멈춰 누워 있는 동전</td>
            <td>책상 위에서 팽이처럼 빠르게 도는 동전</td>
          </tr>
          <tr>
            <td><strong>정보의 표현</strong></td>
            <td><input type="text" class="ws-table-input" data-answer="0 또는 1 중 단 1개만"></td>
            <td><input type="text" class="ws-table-input" data-answer="0과 1이 섞인 중첩 (측정하면 하나로 정해짐)"></td>
          </tr>
          <tr>
            <td><strong>10개 사용 시 길 탐색</strong></td>
            <td><input type="text" class="ws-table-input" data-answer="1,024개 길을 하나씩 확인"></td>
            <td><input type="text" class="ws-table-input" data-answer="정답 길이 나올 확률을 키워 약 25번 만에 찾음"></td>
          </tr>
        </tbody>
      </table>

      <p style="font-size:0.95rem; color:#1e293b; margin:2.25rem 0 0.8rem; font-weight:700;">2. 다음 설명이 맞으면 O, 틀리면 X를 선택하시오.</p>
      <div class="ws-ox-quiz" style="margin-bottom:2.25rem;">
        <div class="ws-ox-item">
          <span class="ws-ox-statement">(1) 큐비트는 측정하기 전에는 0과 1이 섞인 중첩 상태이고, 측정하면 0 또는 1 하나로 정해진다.</span>
          <div class="ws-ox-group" data-answer="O">
            <button type="button" class="ws-ox-btn" data-choice="O">O</button>
            <button type="button" class="ws-ox-btn" data-choice="X">X</button>
          </div>
        </div>
        <div class="ws-ox-item">
          <span class="ws-ox-statement">(2) 일반 컴퓨터는 미로의 갈래 길을 하나씩 확인해야 한다.</span>
          <div class="ws-ox-group" data-answer="X">
            <button type="button" class="ws-ox-btn" data-choice="O">O</button>
            <button type="button" class="ws-ox-btn" data-choice="X">X</button>
          </div>
        </div>
        <div class="ws-ox-item">
          <span class="ws-ox-statement">(3) 양자 컴퓨터는 1,024개 길을 모두 동시에 가 본 뒤, 측정 한 번으로 모든 길의 결과를 한꺼번에 알 수 있다.</span>
          <div class="ws-ox-group" data-answer="X">
            <button type="button" class="ws-ox-btn" data-choice="O">O</button>
            <button type="button" class="ws-ox-btn" data-choice="X">X</button>
          </div>
        </div>
      </div>

      <p style="font-size:0.95rem; color:#1e293b; margin:2.25rem 0 0.8rem; font-weight:700;">3. 미로 찾기 비유를 바탕으로 일반 컴퓨터와 양자 컴퓨터의 정보 처리 방식 차이를 서술하시오.</p>
      <div class="answer-box" style="padding:0.85rem 1rem; margin-bottom:2rem;">
        <div style="display:flex; align-items:center; gap:0.25rem; margin-bottom:0.45rem; font-weight:600; color:#1e293b;">
          <i data-lucide="corner-down-right"></i> <span>서술:</span>
        </div>
        <textarea class="ws-textarea-input" rows="3" data-answer="일반 컴퓨터는 길을 하나씩 확인하므로 운이 나쁘면 1,024번을 가 봐야 합니다. 양자 컴퓨터는 중첩으로 1,024개 길을 한꺼번에 담은 뒤, 틀린 길이 나올 확률은 줄이고 맞는 길이 나올 확률은 키우는 과정을 약 25번 반복해 정답 길을 찾습니다. 측정하면 답은 하나만 나오므로 모든 길의 결과를 한 번에 꺼내는 것은 아닙니다."></textarea>
      </div>
    `,
    teacher: `
      <h4 style="color:#2563eb; margin:1.25rem 0 0.8rem;">1. 표 예시 답안</h4>
      <table class="data-table text-center" style="margin-bottom:2.25rem;">
        <thead>
          <tr>
            <th style="width:24%;">비교 항목</th>
            <th style="width:38%;">고전 비트 (Bit)</th>
            <th style="width:38%;">양자 큐비트 (Qubit)</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><strong>동전 비유</strong></td>
            <td>바닥에 가만히 누워 있는 동전</td>
            <td>책상 위에서 팽이처럼 빠르게 도는 동전</td>
          </tr>
          <tr>
            <td><strong>정보의 표현</strong></td>
            <td>0 또는 1 중 (<strong class="model-answer">&nbsp;단 1개만&nbsp;</strong>)</td>
            <td>0과 1이 (<strong class="model-answer">&nbsp;섞인 중첩, 측정하면 하나로 정해짐&nbsp;</strong>)</td>
          </tr>
          <tr>
            <td><strong>10개 사용 시 길 탐색</strong></td>
            <td>1,024개 길을 (<strong class="model-answer">&nbsp;하나씩 확인&nbsp;</strong>)</td>
            <td>1,024개 길 중 (<strong class="model-answer">&nbsp;정답 길이 나올 확률을 키워 약 25번 만에 찾음&nbsp;</strong>)</td>
          </tr>
        </tbody>
      </table>

      <h4 style="color:#2563eb; margin:2.25rem 0 0.8rem;">2. O / X 퀴즈 정답 및 해설</h4>
      <div class="callout-box" style="background:#fff1f2; border-left-color:#e11d48; font-size:0.9rem; line-height:1.75; margin-bottom:2.25rem;">
        (1) <strong>O</strong> : 큐비트는 측정 전에는 0과 1이 일정한 비율로 섞인 중첩 상태이고, 측정하면 그 비율(확률)에 따라 0 또는 1 하나로 정해집니다. 도는 동전은 이를 이해하기 위한 비유입니다.<br>
        (2) <strong>O</strong> : 일반 컴퓨터는 한 번에 한 길씩 확인하므로 갈래가 많아질수록 오래 걸립니다.<br>
        (3) <strong>X</strong> : 측정하면 결과는 하나만 나옵니다. 양자 컴퓨터는 정답이 나올 확률을 키우는 과정을 반복해 답을 찾으며(1,024개 길이면 약 25번), 모든 결과를 한 번에 꺼내는 것은 오해입니다.
      </div>

      <h4 style="color:#2563eb; margin:2.25rem 0 0.8rem;">3. 서술형 문항 모범 답안</h4>
      <div class="callout-box" style="background:#fff1f2; border-left-color:#e11d48; margin-bottom:2rem;">
        <span class="answer-arrow"><i data-lucide="corner-down-right"></i></span> <strong>모범 답안:</strong> 
        일반 컴퓨터는 길을 하나씩 확인하므로 운이 나쁘면 1,024번을 가 봐야 합니다. 양자 컴퓨터는 중첩으로 1,024개 길을 한꺼번에 담은 뒤, 틀린 길이 나올 확률은 줄이고 맞는 길이 나올 확률은 키우는 과정을 약 25번 반복해 정답 길을 찾습니다. 측정하면 답은 하나만 나오므로 모든 길의 결과를 한 번에 꺼내는 것은 아닙니다.
      </div>
    `
  },
  3: {title:"[3차시] 깃발 사람 계산기: 깃발은 어떻게 계산이 될까?",badge:'양자 3차시 · 관찰과 설명',student:`<div class="ws-student-meta">
<span><input class="ws-mini-input" style="width:36px" aria-label="학년"> 학년</span>
<span><input class="ws-mini-input" style="width:36px" aria-label="반"> 반</span>
<span>번호 <input class="ws-mini-input" style="width:36px" aria-label="번호"></span>
<span>이름 <input class="ws-mini-input" style="width:100px" aria-label="이름"></span>
</div>
<h3 style="margin:1.8rem 0 .7rem;font-size:1rem">1. 깃발의 자리 값을 확인하세요.</h3>
<table class="data-table text-center">
<thead>
<tr>
<th>관찰할 수</th>
<th>왼쪽부터 네 깃발</th>
<th>십진수로 바꾸기</th>
</tr>
</thead>
<tbody>
<tr>
<td>3</td>
<td>
<input class="ws-mini-input" style="width:90px;text-align:center" data-answer="0011" aria-label="관찰 결과 입력">
</td>
<td>0×8 + 0×4 + 1×2 + 1×1 = 3</td>
</tr>
<tr>
<td>4</td>
<td>
<input class="ws-mini-input" style="width:90px;text-align:center" data-answer="0100" aria-label="관찰 결과 입력">
</td>
<td>0×8 + 1×4 + 0×2 + 0×1 = 4</td>
</tr>
</tbody>
</table>
<h3 style="margin:1.8rem 0 .7rem;font-size:1rem">2. 시뮬레이션의 「2 게이트」에서 왼쪽 A·B 학생의 깃발을 바꾸고 결과를 기록하세요.</h3>
<table class="data-table text-center">
<thead>
<tr>
<th>A 학생의 깃발</th>
<th>B 학생의 깃발</th>
<th>AND · 둘 다 1</th>
<th>XOR · 서로 다름</th>
</tr>
</thead>
<tbody>
<tr>
<td>0 (내림)</td>
<td>0 (내림)</td>
<td>
<input class="ws-mini-input" style="width:90px;text-align:center" data-answer="0" aria-label="관찰 결과 입력">
</td>
<td>
<input class="ws-mini-input" style="width:90px;text-align:center" data-answer="0" aria-label="관찰 결과 입력">
</td>
</tr>
<tr>
<td>0 (내림)</td>
<td>1 (올림)</td>
<td>
<input class="ws-mini-input" style="width:90px;text-align:center" data-answer="0" aria-label="관찰 결과 입력">
</td>
<td>
<input class="ws-mini-input" style="width:90px;text-align:center" data-answer="1" aria-label="관찰 결과 입력">
</td>
</tr>
<tr>
<td>1 (올림)</td>
<td>0 (내림)</td>
<td>
<input class="ws-mini-input" style="width:90px;text-align:center" data-answer="0" aria-label="관찰 결과 입력">
</td>
<td>
<input class="ws-mini-input" style="width:90px;text-align:center" data-answer="1" aria-label="관찰 결과 입력">
</td>
</tr>
<tr>
<td>1 (올림)</td>
<td>1 (올림)</td>
<td>
<input class="ws-mini-input" style="width:90px;text-align:center" data-answer="1" aria-label="관찰 결과 입력">
</td>
<td>
<input class="ws-mini-input" style="width:90px;text-align:center" data-answer="0" aria-label="관찰 결과 입력">
</td>
</tr>
</tbody>
</table>
<h3 style="margin:1.8rem 0 .7rem;font-size:1rem">3. 덧셈의 자리 답과 받아올림을 추적하세요.</h3>
<table class="data-table text-center">
<thead>
<tr>
<th>계산</th>
<th>이진수 결과</th>
<th>우리가 읽는 수</th>
</tr>
</thead>
<tbody>
<tr>
<td>1+1</td>
<td>
<input class="ws-mini-input" style="width:90px;text-align:center" data-answer="10" aria-label="관찰 결과 입력">
</td>
<td>
<input class="ws-mini-input" style="width:90px;text-align:center" data-answer="2" aria-label="관찰 결과 입력">
</td>
</tr>
<tr>
<td>3+1</td>
<td>
<input class="ws-mini-input" style="width:90px;text-align:center" data-answer="100" aria-label="관찰 결과 입력">
</td>
<td>
<input class="ws-mini-input" style="width:90px;text-align:center" data-answer="4" aria-label="관찰 결과 입력">
</td>
</tr>
</tbody>
</table>
<h3 style="margin:1.8rem 0 .7rem;font-size:1rem">4. 1+1에서 AND의 출력 1과 XOR의 출력 0은 각각 어디에 쓰이나요?</h3>
<textarea class="ws-textarea" rows="3" style="width:100%" aria-label="받아올림과 자리 답 설명" data-answer="AND의 1은 다음 자리로 보내는 받아올림이고, XOR의 0은 현재 자리 답이다.">
</textarea>
<h3 style="margin:1.8rem 0 .7rem;font-size:1rem">5. 실제 회로에서는 무엇이 깃발의 두 상태를 대신하나요?</h3>
<textarea class="ws-textarea" rows="2" style="width:100%" aria-label="전기적 상태 설명" data-answer="실제 회로는 전압과 전류로 구별되는 두 상태를 사용한다.">
</textarea>`,teacher:`<h3>관찰 결과와 예시 답안</h3>
<p>1. 3=0011, 4=0100. 오른쪽부터 1·2·4·8의 자리이다.</p>
<p>2. 입력 00·01·10·11에 대한 AND 출력은 0·0·0·1, XOR 출력은 0·1·1·0이다.</p>
<p>3. 1+1=10(2), 3+1=100(4).</p>
<p>4. AND의 1은 다음 자리로 보내는 받아올림, XOR의 0은 현재 자리 답이다.</p>
<p>5. 전압과 전류로 구별되는 두 상태를 사용한다. 트랜지스터 화면의 통과·차단은 이를 이해하기 위한 모형이다.</p>
<h3>확인할 점</h3>
<p>학생이 입력 11에서 두 규칙의 출력을 구별하고, 받아올림이 윗자리로 전달되는 경로를 직접 짚는지 확인한다.</p>`},
  4: {title:"[4차시] 이온트랩 양자 프로세서 해부: 레이저는 어떻게 답을 남길까?",badge:'양자 4차시 · 관찰과 설명',student:`<div class="ws-student-meta">
<span><input class="ws-mini-input" style="width:36px" aria-label="학년"> 학년</span>
<span><input class="ws-mini-input" style="width:36px" aria-label="반"> 반</span>
<span>번호 <input class="ws-mini-input" style="width:36px" aria-label="번호"></span>
<span>이름 <input class="ws-mini-input" style="width:100px" aria-label="이름"></span>
</div>
<h3 style="margin:1.8rem 0 .7rem;font-size:1rem">1. 「1 원자와 레이저」에서 아래 버튼을 눌러 보고, 하는 일을 쓰세요.</h3>
<table class="data-table text-center">
<thead>
<tr>
<th>화면의 버튼</th>
<th>하는 일</th>
</tr>
</thead>
<tbody>
<tr>
<td>원자 식히기</td>
<td>
<input class="ws-mini-input" style="width:180px;max-width:100%;text-align:center" data-answer="떨림 줄이기" aria-label="관찰 결과 입력">
</td>
</tr>
<tr>
<td>상태 준비하기</td>
<td>
<input class="ws-mini-input" style="width:180px;max-width:100%;text-align:center" data-answer="0으로 맞추기" aria-label="관찰 결과 입력">
</td>
</tr>
<tr>
<td>레이저 5μs 쏘기 / 레이저 10μs 쏘기</td>
<td>
<input class="ws-mini-input" style="width:180px;max-width:100%;text-align:center" data-answer="상태 바꾸기" aria-label="관찰 결과 입력">
</td>
</tr>
<tr>
<td>확인용 빛 비추기</td>
<td>
<input class="ws-mini-input" style="width:180px;max-width:100%;text-align:center" data-answer="결과 읽기" aria-label="관찰 결과 입력">
</td>
</tr>
</tbody>
</table>
<h3 style="margin:1.8rem 0 .7rem;font-size:1rem">2. 「2 레이저로 1+1 계산하기」에서 계산 전후의 상태를 기록하세요.</h3>
<p>「원자 식히기」 → 「상태 준비하기」를 누르고 첫 행을 쓰세요. 계산 선택에서 「1+1」을 고른 뒤 「계산 넣기」를 누르고, 동작이 끝나면 둘째 행을 쓰세요.</p>
<table class="data-table text-center">
<thead>
<tr>
<th>단계</th>
<th>왼쪽 원자<br>첫째 수</th>
<th>가운데 원자<br>둘째 수 → 자리 답</th>
<th>오른쪽 원자<br>받아올림</th>
</tr>
</thead>
<tbody>
<tr>
<td>상태 준비하기 후</td>
<td>
<input class="ws-mini-input" style="width:90px;text-align:center" data-answer="0" aria-label="관찰 결과 입력">
</td>
<td>
<input class="ws-mini-input" style="width:90px;text-align:center" data-answer="0" aria-label="관찰 결과 입력">
</td>
<td>
<input class="ws-mini-input" style="width:90px;text-align:center" data-answer="0" aria-label="관찰 결과 입력">
</td>
</tr>


<tr>
<td>계산 넣기 후</td>
<td>
<input class="ws-mini-input" style="width:90px;text-align:center" data-answer="1" aria-label="관찰 결과 입력">
</td>
<td>
<input class="ws-mini-input" style="width:90px;text-align:center" data-answer="0" aria-label="관찰 결과 입력">
</td>
<td>
<input class="ws-mini-input" style="width:90px;text-align:center" data-answer="1" aria-label="관찰 결과 입력">
</td>
</tr>
</tbody>
</table>
<h3 style="margin:1.8rem 0 .7rem;font-size:1rem">3. 「확인용 빛 비추기」를 누르고 답을 읽으세요.</h3>
<p>오른쪽 원자의 받아올림 <input class="ws-mini-input" style="width:90px;text-align:center" data-answer="1" aria-label="관찰 결과 입력"> · 가운데 원자의 자리 답 <input class="ws-mini-input" style="width:90px;text-align:center" data-answer="0" aria-label="관찰 결과 입력"> → 이진수 <input class="ws-mini-input" style="width:90px;text-align:center" data-answer="10" aria-label="관찰 결과 입력"> = 십진수 <input class="ws-mini-input" style="width:90px;text-align:center" data-answer="2" aria-label="관찰 결과 입력">
</p>
<p>답은 오른쪽 원자(받아올림)를 앞자리, 가운데 원자(자리 답)를 뒷자리로 읽습니다. 왼쪽 원자의 1을 답에 포함하지 않는 까닭을 쓰세요.</p>
<textarea class="ws-textarea" rows="2" style="width:100%" aria-label="첫째 원자의 역할" data-answer="첫째 원자는 입력 1을 보관한다. 답은 받아올림과 자리 답 두 원자만 읽는다.">
</textarea>
<h3 style="margin:1.8rem 0 .7rem;font-size:1rem">4. 계산 선택을 「순서 바꾸기」로 바꾸면 답이 어떻게 달라지나요?</h3>
<p>「순서 바꾸기」를 고르고 「계산 넣기」 → 「확인용 빛 비추기」를 누르세요. 앞서 실행한 「1+1」과 비교하세요. 세 원자 상태는 화면의 왼쪽 → 가운데 → 오른쪽 순서로 적으세요.</p>
<table class="data-table text-center">
<thead>
<tr>
<th>순서</th>
<th>마지막 세 원자 상태</th>
<th>읽은 답</th>
</tr>
</thead>
<tbody>
<tr>
<td>1+1<br>받아올림 → 자리 답</td>
<td>
<input class="ws-mini-input" style="width:90px;text-align:center" data-answer="101" aria-label="관찰 결과 입력">
</td>
<td>
<input class="ws-mini-input" style="width:90px;text-align:center" data-answer="2" aria-label="관찰 결과 입력">
</td>
</tr>
<tr>
<td>순서 바꾸기<br>자리 답 → 받아올림</td>
<td>
<input class="ws-mini-input" style="width:90px;text-align:center" data-answer="100" aria-label="관찰 결과 입력">
</td>
<td>
<input class="ws-mini-input" style="width:90px;text-align:center" data-answer="0" aria-label="관찰 결과 입력">
</td>
</tr>
</tbody>
</table>
<p>가운데 원자가 0으로 바뀌기 전에 받아올림을 남겨야 하는 까닭을 설명하세요.</p>
<textarea class="ws-textarea" rows="3" style="width:100%" aria-label="순서가 중요한 까닭" data-answer="둘째 입력을 바꾸기 전에 두 입력이 모두 1이라는 정보를 받아올림에 남겨야 한다.">
</textarea>
<h3 style="margin:1.8rem 0 .7rem;font-size:1rem">5. 「1+1」로 돌아와 왼쪽 원자를 선택하고 레이저를 쏘세요.</h3>
<p>매 실험은 「상태 준비하기」로 모두 0으로 맞춘 뒤 시작하세요. 왼쪽 원자를 눌러 선택하고, 아래 시간의 레이저를 한 번 쏘세요. 왼쪽 원자의 상태만 기록하세요. 5μs는 100만분의 5초입니다.</p>
<table class="data-table text-center">
<thead>
<tr>
<th>쏜 시간</th>
<th>측정 전 상태</th>
</tr>
</thead>
<tbody>
<tr>
<td>10μs</td>
<td>
<input class="ws-mini-input" style="width:90px;text-align:center" data-answer="1" aria-label="관찰 결과 입력">
</td>
</tr>
<tr>
<td>5μs</td>
<td>
<input class="ws-mini-input" style="width:90px;text-align:center" data-answer="중첩" aria-label="관찰 결과 입력">
</td>
</tr>
</tbody>
</table>
<p>5μs 실험 뒤 「확인용 빛 비추기」를 눌렀을 때 왼쪽 원자에서 읽힌 값: <input class="ws-mini-input" style="width:70px" aria-label="측정 결과 0 또는 1"> (0 또는 1)</p>`,teacher:`<h3>관찰 결과와 예시 답안</h3>
<p>1. 식히기=큰 열 진동 줄이기, 준비=0으로 맞추기, 레이저=상태 조작, 확인용 빛=측정.</p>
<table class="data-table text-center">
<thead>
<tr>
<th>단계</th>
<th>왼쪽 원자 · 첫째 수</th>
<th>가운데 원자 · 둘째 수</th>
<th>오른쪽 원자<br>받아올림</th>
</tr>
</thead>
<tbody>
<tr>
<td>0으로 준비</td>
<td>0</td>
<td>0</td>
<td>0</td>
</tr>
<tr>
<td>1과 1 넣기</td>
<td>1</td>
<td>1</td>
<td>0</td>
</tr>
<tr>
<td>받아올림 만들기</td>
<td>1</td>
<td>1</td>
<td>1</td>
</tr>
<tr>
<td>자리 답 만들기</td>
<td>1</td>
<td>0</td>
<td>1</td>
</tr>
</tbody>
</table>
<p>2. 학생은 준비 후 000, 계산 완료 후 101을 기록한다. 110·111은 자동 진행 중의 상태이므로 별도 버튼으로 멈춰 기록하게 하지 않는다.</p>
<p>3. 왼쪽 원자는 입력을 보관한다. 답은 오른쪽 원자의 받아올림 1을 앞자리, 가운데 원자의 자리 답 0을 뒷자리로 읽으므로 10=2이다.</p>
<p>4. 정상 순서는 101을 남기고 답은 2이다. 역순은 100을 남기고 답은 0이다. 둘째를 바꾸기 전에 받아올림을 남겨야 한다.</p>
<p>5. 0에서 10μs 후에는 1, 5μs 후에는 중첩이다. 중첩을 측정하면 0 또는 1 하나가 나온다. 측정 전 중첩과 측정 결과를 구별한다.</p>
<h3>오개념 확인</h3>
<p>세 원자의 기록 101을 정답 5로 읽지 않는다. 1+1은 양자 속도 이점의 증거가 아니다. 진동 전달과 위상은 선택 심화이며 기본 평가에서는 요구하지 않는다.</p>`}
};
