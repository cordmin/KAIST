/**
 * KAIST CPRL - 양자컴퓨터 수업 지도안 모듈 데이터 (개요 + 1~4차시)
 * assets/data/lesson-plan-data-quantum.js
 */
window.quantumLessonPlanHtml = `<div class="chrome-window" id="quantum-lesson-plan-chrome-window">
          <!-- [탭 0]: 수업 지도안 개요 (개요 표 + 2022 성취수준 연계표) -->
          <div class="chrome-tab-panel active" role="tabpanel">
            <div style="margin-bottom:1rem; display:flex; justify-content:space-between; align-items:center;">
              <h3 style="margin:0; font-size:1.2rem; font-weight:700; color:var(--color-charcoal);">1. 수업 지도안 개요</h3>
            </div>

            <!-- 기본 개요 정보 표 -->
            <table class="data-table">
              <tr>
                <th style="width:100px; white-space:nowrap; text-align:center;">프로그램명</th>
                <td colspan="3"><strong>양자 컴퓨터와 계산 화학의 미래</strong></td>
              </tr>
              <tr>
                <th style="width:100px; white-space:nowrap; text-align:center;">관련 단원</th>
                <td>중학교 과학 &lt;물질의 구성&gt;, &lt;화학 반응의 규칙성&gt;, &lt;과학과 사회&gt; & 정보과 &lt;데이터와 알고리즘&gt; 융합 심화</td>
                <th style="width:100px; white-space:nowrap; text-align:center;">차시</th>
                <td><strong>총 4차시</strong> (90분 블록타임 2회 운영 가능)</td>
              </tr>
              <tr>
                <th style="text-align:center;">성취기준</th>
                <td colspan="3">
                  <strong>[9과01-02]</strong> 과학의 발전이 인류 문명에 미친 영향을 이해하고, 인공지능 등 첨단 과학기술이 가져올 미래 사회의 변화를 조사하여 발표할 수 있다.<br>
                  <strong>[9과11-01]</strong> 원소와 화합물의 정의를 알고, 원소와 화합물을 화학식으로 표현할 수 있다.<br>
                  <strong>[9과11-02]</strong> 원소를 구성하는 입자인 원자는 양성자, 중성자, 전자로 구성되며, 양성자의 수에 따라 원소의 종류가 달라짐을 입자 모형을 활용하여 설명할 수 있다.<br>
                  <strong>[9과16-01]</strong> 물리 변화와 화학 변화의 의미를 알고, 화학 변화에서 새로운 물질이 생성됨을 관찰할 수 있다.<br>
                  <strong>[9과16-03]</strong> 화학 반응에서 질량이 보존됨을 실험을 통해 추론할 수 있다.<br>
                  <strong>[9과16-06]</strong> 화학 반응에서 열에너지가 출입함을 알고, 생활 속 사례를 조사하여 발표할 수 있다.<br>
                  <strong>[9과23-01]</strong> 과학과 관련된 직업의 종류와 하는 일을 조사하고, 과학기술의 발달로 생기는 미래 사회의 직업 변화를 예상할 수 있다.<br>
                  <strong>[정보과 연계]</strong> [9정01-03] 2진수 데이터 표현 / [9정02-02] 문제 해결 알고리즘과 시뮬레이션 모델링
                </td>
              </tr>
              <tr>
                <th style="text-align:center;">학습 목표</th>
                <td colspan="3">
                  <strong>[지식·이해]</strong> 전자가 많은 분자일수록 계산해야 할 경우의 수가 2배씩 불어나는 까닭과, 비트와 큐비트(중첩)의 차이를 설명할 수 있다.<br>
                  <strong>[과정·기능]</strong> 동전·큐비트 비교와 깃발 계산기를 조작하고, 이온트랩에서 레이저로 1+1의 받아올림과 자리 답을 만드는 과정을 설명할 수 있다.<br>
                  <strong>[가치·태도]</strong> 양자 컴퓨터를 이용한 분자 계산이 기후 위기와 질병 극복에 기여할 수 있음을 알고, 과학·정보 융합 진로를 주도적으로 탐색한다.
                </td>
              </tr>
              <tr>
                <th style="text-align:center;">탐구방법</th>
                <td>동전·큐비트 비교, 깃발 계산 규칙 탐구, 이온 상태 조작과 계산 순서 비교</td>
                <th style="text-align:center;">준비물</th>
                <td>인터넷 연결 기기, 동전(학생당 1개), 활동지, 필기도구</td>
              </tr>
            </table>

            <!-- 2022 개정 교육과정 성취수준 연계표 -->
            <div style="margin:2.25rem 0 0.85rem 0;">
              <h3 style="margin:0; font-size:1.2rem; font-weight:700; color:var(--color-charcoal);">2. 교육과정 성취수준 연계</h3>
            </div>

            <table class="data-table">
              <thead>
                <tr>
                  <th style="width:17%; min-width:155px; text-align:center;">영역</th>
                  <th style="width:29%; text-align:center;">성취기준</th>
                  <th style="width:23%; text-align:center;">본 프로그램 탐구 연계 요소</th>
                  <th style="width:31%; text-align:center;">프로그램 연계 성취수준</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td style="text-align:center;"><strong>물질의 구성</strong></td>
                  <td>
                    <strong>[9과11-01]</strong> 원소와 화합물의 정의를 알고, 원소와 화합물을 화학식으로 표현할 수 있다.<br>
                    <strong>[9과11-02]</strong> 원소를 구성하는 입자인 원자는 양성자, 중성자, 전자로 구성되며, 양성자의 수에 따라 원소의 종류가 달라짐을 입자 모형을 활용하여 설명할 수 있다.
                  </td>
                  <td>
                    • 분자를 이루는 원자와 전자의 수<br>
                    • 전자 수에 따라 2배씩 늘어나는 경우의 수(지수 폭발, $2^N$)
                  </td>
                  <td>
                    <strong>[A]</strong> 분자를 화학식으로 표현하고, 전자가 늘어날수록 계산해야 할 경우의 수가 2배씩 불어남을 거듭제곱으로 설명함.<br>
                    <strong>[B]</strong> 분자가 원자와 전자로 이루어져 있음을 이해함.<br>
                    <strong>[C]</strong> 원자 속에 전자가 있음을 안다.
                  </td>
                </tr>
                <tr>
                  <td style="text-align:center;"><strong>화학 반응의 규칙성</strong></td>
                  <td>
                    <strong>[9과16-01]</strong> 물리 변화와 화학 변화의 의미를 알고, 화학 변화에서 새로운 물질이 생성됨을 관찰할 수 있다.<br>
                    <strong>[9과16-03]</strong> 화학 반응에서 질량이 보존됨을 실험을 통해 추론할 수 있다.<br>
                    <strong>[9과16-06]</strong> 화학 반응에서 열에너지가 출입함을 알고, 생활 속 사례를 조사하여 발표할 수 있다.
                  </td>
                  <td>
                    • 원자 재배열과 가장 안정한 결합(바닥 상태)<br>
                    • 적은 에너지로 비료를 만드는 촉매 아이디어
                  </td>
                  <td>
                    <strong>[A]</strong> 화학 반응에서 원자 배열이 변할 때 에너지가 출입함을 이해하고, 양자 컴퓨터를 이용한 분자 계산이 안정한 상태 탐색에 쓰일 수 있음을 읽기 자료와 연결하여 서술함.<br>
                    <strong>[B]</strong> 화학 반응 시 에너지가 출입함을 설명함.<br>
                    <strong>[C]</strong> 화학 반응으로 물질이 변함을 안다.
                  </td>
                </tr>
                <tr>
                  <td style="text-align:center;"><strong>데이터·알고리즘</strong></td>
                  <td>
                    <strong>[9정01-03]</strong> 2진수 데이터 표현<br>
                    <strong>[9정02-02]</strong> 문제 해결 알고리즘과 시뮬레이션 모델링
                  </td>
                  <td>
                    • 0 또는 1인 비트 vs 도는 동전에 비유한 큐비트(중첩)<br>
                    • 깃발 계산기의 AND·XOR 규칙과 이온트랩의 단계별 상태 조작
                  </td>
                  <td>
                    <strong>[A]</strong> 비트와 큐비트의 차이(중첩)를 비교하고, 양자 컴퓨터가 모든 계산이 아니라 분자 속 전자 계산처럼 양자역학 원리를 활용하는 특정 문제에서 강함을 설명하며 이온트랩 계산의 준비·조작·측정 과정을 분석함.<br>
                    <strong>[B]</strong> 큐비트가 중첩 상태임을 동전 비유로 설명함.<br>
                    <strong>[C]</strong> 컴퓨터가 0과 1을 씀을 안다.
                  </td>
                </tr>
                <tr>
                  <td style="text-align:center; line-height:1.55;">
                    <strong>과학과 인류의 지속가능한 삶</strong><br>
                    <span style="display:inline-block; margin-top:0.35rem;"><strong>과학과 나의 미래</strong></span>
                  </td>
                  <td>
                    <strong>[9과01-02]</strong> 과학의 발전이 인류 문명에 미친 영향을 이해하고, 인공지능 등 첨단 과학기술이 가져올 미래 사회의 변화를 조사하여 발표할 수 있다.<br>
                    <strong>[9과23-01]</strong> 과학과 관련된 직업의 종류와 하는 일을 조사하고, 과학기술의 발달로 생기는 미래 사회의 직업 변화를 예상할 수 있다.
                  </td>
                  <td>
                    • 3대 지구 과제(비료, 배터리, 신약) 해결<br>
                    • 양자 계산 장치의 역할과 기술적 한계 탐구
                  </td>
                  <td>
                    <strong>[A]</strong> 양자 컴퓨터를 이용한 분자 계산의 활용 가능성과 현재 장치의 한계를 구별하여 설명하고 관련 직업을 탐색함.<br>
                    <strong>[B]</strong> 양자 컴퓨터가 신소재 개발에 미치는 영향을 설명함.<br>
                    <strong>[C]</strong> 첨단 과학기술의 유용성을 인식함.
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <!-- [탭 2]: 1차시 -->
          <div class="chrome-tab-panel" role="tabpanel">
            <div style="margin-bottom:0.75rem;">
              <h3 style="color:#1e293b; font-size:1.2rem; margin:0;">[1차시] 슈퍼컴퓨터도 멈춰버린 분자의 세계: 원자 레고 퍼즐과 지수 폭발</h3>
            </div>
            
            <!-- [1차시] 통합 수업 지도안 표 -->
            <table class="data-table" style="font-size:0.88rem; margin:0.5rem 0 1.25rem 0;">
              <colgroup>
                <col style="width: 7%;">
                <col style="width: 41%;">
                <col style="width: 8%;">
                <col style="width: 23%;">
                <col style="width: 21%;">
              </colgroup>
              <tbody>
                <tr>
                  <th style="text-align:center; white-space:nowrap;">성취기준</th>
                  <td colspan="4">
                    <strong>[9과11-01]</strong> 원소와 화합물의 화학식 표현<br>
                    <strong>[9과11-02]</strong> 원자 구성 입자 모형과 전자 상호작용<br>
                    <strong>[9과01-02]</strong> 첨단 과학기술이 가져올 미래 사회의 변화
                  </td>
                </tr>
                <tr>
                  <th style="text-align:center; white-space:nowrap;">학습 목표</th>
                  <td colspan="4">분자 속 전자가 늘어날수록 계산해야 할 경우의 수가 2의 거듭제곱(2ᴺ)으로 불어나는 '지수 폭발'을 계산해 보고, 슈퍼컴퓨터로도 분자를 정확히 계산하기 어려운 까닭을 설명할 수 있다.</td>
                </tr>
                <tr>
                  <th style="text-align:center; white-space:nowrap;">탐구방법</th>
                  <td>사고 실험, 거듭제곱 수치 계산 체험, 모둠 데이터 분석 및 토의</td>
                  <th style="text-align:center; white-space:nowrap;">준비물</th>
                  <td colspan="2">스마트기기(계산기 기능), 바둑알 또는 쌀알 모형, 지수 폭발 체험 활동지</td>
                </tr>
                <tr>
                  <th style="text-align:center; white-space:nowrap;">주의사항</th>
                  <td>카페인(약 10³⁰가지)과 페니실린(약 10⁵³가지)의 경우의 수가 지구의 모래알 수(약 10¹⁹개)와 지구 전체 원자 수(약 10⁵⁰개)보다 많다는 대비를 체감하도록 지도하고, 2ᴺ은 실제 계산을 아주 단순하게 줄인 모형임을 함께 안내</td>
                  <th style="text-align:center; white-space:nowrap;">수업자료</th>
                  <td colspan="2">
                    <div style="display:inline-flex; gap:0.45rem; flex-wrap:wrap; align-items:center;">
                      <button type="button" class="plan-material-btn primary" onclick="openWorksheetModal('quantum', 1, 'student')">
                        <i data-lucide="file-text"></i> <span>활동지</span>
                      </button>
                      <button type="button" class="plan-material-btn btn-presentation" onclick="openPresentationModal('quantum', 1)">
                        <i data-lucide="presentation"></i> <span>슬라이드</span>
                      </button>
                    </div>
                  </td>
                </tr>
                <tr style="background-color:#f1f5f9;">
                  <th style="text-align:center; white-space:nowrap;">단계</th>
                  <th colspan="3" style="text-align:center;">교수·학습 활동</th>
                  <th style="text-align:center;">지도상 유의점 및 평가</th>
                </tr>

                <!-- 도입 -->
                <tr>
                  <td style="text-align:center; vertical-align:middle; white-space:nowrap; background-color:#f1f5f9;"><strong>도입</strong></td>
                  <td colspan="3">
                    <!-- 카드 1: 동기 유발 3분 -->
                    <div class="plan-card">
                      <div class="plan-card-header">
                        <span class="plan-card-badge"><b>동기 유발</b><i>3분</i></span>
                      </div>
                      <p style="margin:0 0 0.35rem 0; color:#334155;">
                        • 체스판과 쌀알 퀴즈 시연 (1번째 칸 1톨, 2번째 칸 2톨, 3번째 칸 4톨... 64칸을 모두 합하면 약 1,800경 톨로 전 세계가 수백 년 동안 거두는 쌀보다 많음)<br>
                        • 거듭제곱(2ⁿ)의 가파른 증가 속도를 시각적으로 체감
                      </p>
                      <div style="background:#ffffff; border:1px solid #e2e8f0; border-radius:4px; padding:0.4rem 0.65rem; font-size:0.84rem; margin-top:0.35rem; color:#334155;">
                        <strong>[교사 발문]</strong> "1칸에 1톨씩 두 배로 늘려가면 64칸엔 얼마나 될까요?"<br>
                        <strong>[학생 반응]</strong> "한 가마니?", "트럭 한 대 분량?", 전 세계가 수백 년 동안 거두는 쌀보다 많다는 사실에 놀람
                      </div>
                    </div>

                    <!-- 카드 2: 학습 목표 안내 2분 -->
                    <div class="plan-card">
                      <div class="plan-card-header">
                        <span class="plan-card-badge"><b>학습 목표 안내</b><i>2분</i></span>
                      </div>
                      <div style="background:#ffffff; border:1px solid #e2e8f0; border-radius:4px; padding:0.45rem 0.65rem; font-size:0.83rem; color:#334155; line-height:1.5;">
                        <div style="margin-bottom:0.35rem;">
                          <strong>[문제 인식]</strong> "왜 1초에 100경 번 계산하는 슈퍼컴퓨터도 커피 한 잔 속 카페인 분자 하나를 정확히 계산하지 못할까?"
                        </div>
                        <div>
                          <strong>[학습 목표]</strong> 분자 속 전자가 늘어날수록 계산해야 할 경우의 수가 2의 거듭제곱(2ᴺ)으로 불어나는 '지수 폭발'을 계산해 보고, 슈퍼컴퓨터로도 분자를 정확히 계산하기 어려운 까닭을 설명할 수 있다.
                        </div>
                      </div>
                    </div>
                  </td>
                  <td>
                    <div class="plan-note-card">
                      <i data-lucide="alert-triangle"></i>
                      <span>단순 수학 공식 암기가 아닌, 실생활 분자(카페인)와 슈퍼컴퓨터의 한계를 연결하여 호기심 유발.</span>
                    </div>
                    <div class="plan-note-card">
                      <i data-lucide="alert-triangle"></i>
                      <span>숫자가 너무 커지므로 지수 표기법($10^{30}$ = 1 뒤에 0이 30개)을 알기 쉽게 짚어줌.</span>
                    </div>
                  </td>
                </tr>

                <!-- 전개 -->
                <tr>
                  <td style="text-align:center; vertical-align:middle; white-space:nowrap; background-color:#f1f5f9;"><strong>전개</strong></td>
                  <td colspan="3">
                    <!-- 카드 1: 미시세계와 전자 상호작용 10분 -->
                    <div class="plan-card">
                      <div class="plan-card-header">
                        <span class="plan-card-badge"><b>개념 탐구</b><i>10분</i></span>
                      </div>
                      <p style="margin:0 0 0.35rem 0; color:#334155;">
                        • <strong>서로 영향을 주고받는 전자:</strong> 음(-)전하를 띤 전자들은 서로 밀어내고, 양(+)전하를 띤 원자핵에는 끌려가며 끊임없이 영향을 주고받으므로 전자 하나씩 따로 계산할 수 없음<br>
                        • <strong>경우의 수 2배:</strong> 전자 하나가 두 가지 상태 중 하나를 가진다고 아주 단순하게 생각해도, 전자가 N개이면 $2^N$가지 경우를 함께 따져야 함
                      </p>
                      <div style="background:#ffffff; border:1px solid #e2e8f0; border-radius:4px; padding:0.4rem 0.65rem; font-size:0.84rem; color:#334155;">
                        <strong>[교사 발문]</strong> "친구 2명이 서 있을 때 거리 계산과, 100명이 좁은 방에서 부딪히지 않게 움직이는 계산 중 어느 것이 어려울까요?"<br>
                        <strong>[학생 반응]</strong> "사람이 많아지면 서로 피해야 하므로 경우의 수가 셀 수 없이 많아집니다!"
                      </div>
                    </div>

                    <!-- 카드 2: 지수 폭발 수치 체험 활동 12분 -->
                    <div class="plan-card">
                      <div class="plan-card-header">
                        <span class="plan-card-badge"><b>체험 활동</b><i>12분</i></span>
                      </div>
                      <p style="margin:0 0 0.35rem 0; color:#334155;">
                        • <strong>활동지 지수 폭발 계산표 작성:</strong><br>
                        - 수소 분자($\\mathrm{H_2}$, 전자 2개): $2^2 = 4$가지 (순식간에 계산)<br>
                        - 물 분자($\\mathrm{H_2O}$, 전자 10개): $2^{10} = 1{,}024$가지 (순식간에 계산)<br>
                        - 카페인 분자($\\mathrm{C_8H_{10}N_4O_2}$, 전자 102개): $2^{102} \\approx 5 \\times 10^{30}$가지 (지구 모든 모래알 약 $7.5 \\times 10^{18}$개보다 많음!)<br>
                        - 페니실린 분자($\\mathrm{C_{16}H_{18}N_2O_4S}$, 전자 176개): $2^{176} \\approx 10^{53}$가지 (지구 전체 원자 수 약 $10^{50}$개보다 많음!)
                      </p>
                      <div style="background:#ffffff; border:1px solid #e2e8f0; border-radius:4px; padding:0.4rem 0.65rem; font-size:0.84rem; color:#0f172a;">
                        <strong>[지수 폭발의 결론]</strong> "지구의 모든 원자를 컴퓨터 메모리로 써도 페니실린 분자의 경우의 수를 다 적어 둘 수 없다!"
                      </div>
                    </div>

                    <!-- 카드 3: 화학 발전의 병목과 파인만의 제안 10분 -->
                    <div class="plan-card">
                      <div class="plan-card-header">
                        <span class="plan-card-badge"><b>심화 토의</b><i>10분</i></span>
                      </div>
                      <p style="margin:0 0 0.35rem 0; color:#334155;">
                        • <strong>화학자의 시행착오:</strong> 분자를 정확히 계산할 수 없기 때문에 화학자들은 수많은 물질을 직접 만들고 시험하며 실패를 거듭함 (신약 하나 개발에 보통 10년 이상, 수조 원 소요)<br>
                        • <strong>리처드 파인만의 제안(1981년):</strong> "자연은 양자역학을 따르므로, 자연을 흉내 내려면 컴퓨터도 양자역학의 원리로 만들어야 한다!" ➔ 양자 컴퓨터 연구의 출발점
                      </p>
                    </div>
                  </td>
                  <td>
                    <div class="plan-note-card">
                      <i data-lucide="pencil"></i>
                      <span>활동지 지수 폭발 수치표를 바르게 채우고 모래알 수·지구 원자 수와 비교하여 한계를 서술하는지 관찰 평가.</span>
                    </div>
                    <div class="plan-note-card">
                      <i data-lucide="alert-triangle"></i>
                      <span>스마트폰 공학용 계산기 앱을 활용하여 $2^{10}, 2^{20}$을 직접 입력해보도록 유도.</span>
                    </div>
                  </td>
                </tr>

                <!-- 정리 -->
                <tr>
                  <td style="text-align:center; vertical-align:middle; white-space:nowrap; background-color:#f1f5f9;"><strong>정리</strong></td>
                  <td colspan="3">
                    <!-- 카드 1: 핵심 배움 정리 5분 -->
                    <div class="plan-card">
                      <div class="plan-card-header">
                        <span class="plan-card-badge"><b>핵심 정리</b><i>5분</i></span>
                      </div>
                      <p style="margin:0 0 0.35rem 0; color:#334155;">
                        • $2^N$ 지수 폭발 원리와 슈퍼컴퓨터의 한계 요약<br>
                        • 분자의 전자 수가 늘어날수록 왜 일반 컴퓨터로 정확한 계산이 어려워지는지 활동지 확인 질문 점검
                      </p>
                    </div>

                    <!-- 카드 2: 차시 예고 3분 -->
                    <div class="plan-card">
                      <div class="plan-card-header">
                        <span class="plan-card-badge"><b>차시 예고</b><i>3분</i></span>
                      </div>
                      <p style="margin:0; color:#334155;">
                        • <strong>[2차시 예고]</strong> 0과 1이 동시에 춤추는 마법: 동전 팽이와 양자 큐비트<br>
                        • "컴퓨터의 비트가 0과 1을 동시에 품을 수 있다면 무엇이 달라질까?" 호기심 질문 제시
                      </p>
                    </div>
                  </td>
                  <td>
                    <div class="plan-note-card">
                      <i data-lucide="pencil"></i>
                      <span>활동지 1차시 탐구 정리 서술형 1~2번 모둠 상호 확인 후 제출 지도.</span>
                    </div>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <!-- [탭 3]: 2차시 -->
          <div class="chrome-tab-panel" role="tabpanel">
            <div style="margin-bottom:0.75rem;">
              <h3 style="color:#1e293b; font-size:1.2rem; margin:0;">[2차시] 0과 1이 동시에 춤추는 마법: 동전 팽이와 양자 큐비트</h3>
            </div>

            <!-- [2차시] 통합 수업 지도안 표 -->
            <table class="data-table" style="font-size:0.88rem; margin:0.5rem 0 1.25rem 0;">
              <colgroup>
                <col style="width: 7%;">
                <col style="width: 41%;">
                <col style="width: 8%;">
                <col style="width: 23%;">
                <col style="width: 21%;">
              </colgroup>
              <tbody>
                <tr>
                  <th style="text-align:center; white-space:nowrap;">성취기준</th>
                  <td colspan="4">
                    <strong>[9정01-03]</strong> 2진수 데이터 표현<br>
                    <strong>[9정02-02]</strong> 문제 해결 알고리즘과 모델링<br>
                    <strong>[9과01-02]</strong> 첨단 과학기술과 미래 사회 변화
                  </td>
                </tr>
                <tr>
                  <th style="text-align:center; white-space:nowrap;">학습 목표</th>
                  <td colspan="4">바닥에 놓인 동전(비트: 0 또는 1)과 회전하는 동전(큐비트: 0과 1의 '중첩')을 비교하여 비트와 큐비트의 차이를 설명하고, 양자 컴퓨터가 문제를 푸는 방식을 이해할 수 있다.</td>
                </tr>
                <tr>
                  <th style="text-align:center; white-space:nowrap;">탐구방법</th>
                  <td>동전 회전 조작 실험, 가상실험실 [큐비트 시뮬레이터] 조작, 미로 찾기 비교 토의</td>
                  <th style="text-align:center; white-space:nowrap;">준비물</th>
                  <td colspan="2">동전(학생 1인당 1개), 스마트기기, 가상실험실, 활동지</td>
                </tr>
                <tr>
                  <th style="text-align:center; white-space:nowrap;">주의사항</th>
                  <td>동전 회전 실험 시 트레이를 활용하고, 도는 동전은 큐비트를 이해하기 위한 비유일 뿐 실제 동전이 양자 상태인 것은 아님을 함께 안내</td>
                  <th style="text-align:center; white-space:nowrap;">수업자료</th>
                  <td colspan="2">
                    <div style="display:inline-flex; gap:0.45rem; flex-wrap:wrap; align-items:center;">
                      <button type="button" class="plan-material-btn primary" onclick="openWorksheetModal('quantum', 2, 'student')">
                        <i data-lucide="file-text"></i> <span>활동지</span>
                      </button>
                      <button type="button" class="plan-material-btn btn-presentation" onclick="openPresentationModal('quantum', 2)">
                        <i data-lucide="presentation"></i> <span>슬라이드</span>
                      </button>
                      <button type="button" class="plan-material-btn btn-virtual-lab" onclick="switchPackageView('quantum', 'lab')">
                        <i data-lucide="flask-conical"></i> <span>가상실험실</span>
                      </button>
                    </div>
                  </td>
                </tr>
                <tr style="background-color:#f1f5f9;">
                  <th style="text-align:center; white-space:nowrap;">단계</th>
                  <th colspan="3" style="text-align:center;">교수·학습 활동</th>
                  <th style="text-align:center;">지도상 유의점 및 평가</th>
                </tr>

                <!-- 도입 -->
                <tr>
                  <td style="text-align:center; vertical-align:middle; white-space:nowrap; background-color:#f1f5f9;"><strong>도입</strong></td>
                  <td colspan="3">
                    <!-- 카드 1: 동기 유발 3분 -->
                    <div class="plan-card">
                      <div class="plan-card-header">
                        <span class="plan-card-badge"><b>동기 유발</b><i>3분</i></span>
                      </div>
                      <p style="margin:0 0 0.35rem 0; color:#334155;">
                        • 전등 스위치 켜기/끄기 조작 vs 책상 위 팽이처럼 빠르게 도는 동전 비교 시연
                      </p>
                      <div style="background:#ffffff; border:1px solid #e2e8f0; border-radius:4px; padding:0.4rem 0.65rem; font-size:0.84rem; margin-top:0.35rem; color:#334155;">
                        <strong>[교사 발문]</strong> "책상에 누운 동전은 앞면인가요 뒷면인가요? 팽이처럼 쌩쌩 도는 동전은 앞면인가요 뒷면인가요?"<br>
                        <strong>[학생 반응]</strong> "누운 동전은 앞면 아니면 뒷면 중 딱 하나지만, 도는 동전은 앞뒤가 섞여 보여서 아직 정해지지 않은 것 같아요!"
                      </div>
                    </div>

                    <!-- 카드 2: 학습 목표 안내 2분 -->
                    <div class="plan-card">
                      <div class="plan-card-header">
                        <span class="plan-card-badge"><b>학습 목표 안내</b><i>2분</i></span>
                      </div>
                      <div style="background:#ffffff; border:1px solid #e2e8f0; border-radius:4px; padding:0.45rem 0.65rem; font-size:0.83rem; color:#334155; line-height:1.5;">
                        <div style="margin-bottom:0.35rem;">
                          <strong>[문제 인식]</strong> "0과 1이 함께 섞인 '중첩'을 이용하는 양자 컴퓨터는 일반 컴퓨터와 무엇이 다를까?"
                        </div>
                        <div>
                          <strong>[학습 목표]</strong> 바닥에 놓인 동전과 회전하는 동전을 비교하여 비트와 큐비트의 차이를 설명하고, 양자 컴퓨터가 문제를 푸는 방식을 이해할 수 있다.
                        </div>
                      </div>
                    </div>
                  </td>
                  <td>
                    <div class="plan-note-card">
                      <i data-lucide="alert-triangle"></i>
                      <span>학생 1인당 동전 1개씩을 배부하여 직접 팽이처럼 돌리는 촉각적 조작 활동 참여 유도.</span>
                    </div>
                  </td>
                </tr>

                <!-- 전개 -->
                <tr>
                  <td style="text-align:center; vertical-align:middle; white-space:nowrap; background-color:#f1f5f9;"><strong>전개</strong></td>
                  <td colspan="3">
                    <!-- 카드 1: 조작 실험 10분 -->
                    <div class="plan-card">
                      <div class="plan-card-header">
                        <span class="plan-card-badge"><b>조작 실험</b><i>10분</i></span>
                      </div>
                      <p style="margin:0 0 0.35rem 0; color:#334155;">
                        • <strong>[조작 실험] 도는 동전과 중첩:</strong> 학생들이 책상 트레이 위에서 동전을 돌리고 관찰<br>
                        • <strong>측정:</strong> 도는 동전을 손바닥으로 '탁' 덮는 순간 앞면(0) 또는 뒷면(1) 중 하나로 정해짐! 큐비트도 측정하기 전에는 0과 1이 일정한 비율로 섞인 <strong>'중첩'</strong> 상태이고, 측정하면 0 또는 1 하나로 정해짐
                      </p>
                      <div style="background:#ffffff; border:1px solid #e2e8f0; border-radius:4px; padding:0.4rem 0.65rem; font-size:0.84rem; color:#334155;">
                        <strong>[교사 발문]</strong> "손바닥으로 덮는 행위는 양자 컴퓨터에서 무엇에 해당할까요?"<br>
                        <strong>[학생 반응]</strong> "양자 상태를 관측하거나 측정하는 행위입니다!"
                      </div>
                    </div>

                    <!-- 카드 2: 블로흐 구면과 큐비트 12분 -->
                    <div class="plan-card">
                      <div class="plan-card-header">
                        <span class="plan-card-badge"><b>시뮬레이션 탐구</b><i>12분</i></span>
                      </div>
                      <p style="margin:0 0 0.35rem 0; color:#334155;">
                        • <strong>비트 vs 큐비트 비교:</strong><br>
                        - 비트: 스위치처럼 0 또는 1 중 딱 하나 (바닥의 동전)<br>
                        - 큐비트: 지구본 모양 모형에서 북극은 0, 남극은 1이고, 화살표가 그 사이 어디든 가리킬 수 있음. 적도를 가리키면 0과 1이 반반으로 섞인 중첩<br>
                        • <strong>가상실험실 조작:</strong> 태블릿에서 큐비트 화살표의 각도를 바꾸며 100번 측정했을 때 0과 1이 나오는 비율 변화 관찰
                      </p>
                    </div>

                    <!-- 카드 3: 미로 찾기와 동시 병렬 처리 10분 -->
                    <div class="plan-card">
                      <div class="plan-card-header">
                        <span class="plan-card-badge"><b>개념 응용</b><i>10분</i></span>
                      </div>
                      <p style="margin:0 0 0.35rem 0; color:#334155;">
                        • <strong>미로 찾기 비유로 보는 차이:</strong><br>
                        - 일반 컴퓨터: 1,024개 길을 하나씩 확인하므로 운이 나쁘면 1,024번 가 봐야 함<br>
                        - 양자 컴퓨터: 10개 큐비트의 중첩으로 1,024개 길을 한꺼번에 담은 뒤, <strong>틀린 길이 나올 확률은 줄이고 맞는 길이 나올 확률은 키우는 과정</strong>을 약 25번 반복하면 측정했을 때 정답 길이 나올 확률이 매우 높아짐<br>
                        - 주의: 측정하면 답은 하나만 나오므로 "모든 길을 동시에 가 보고 답을 한 번에 꺼낸다"는 것은 오해. 양자 컴퓨터는 모든 계산에서 빠른 것이 아니라, 분자 속 전자 계산처럼 양자역학의 원리를 활용할 수 있는 특정 문제에서 특히 강함
                      </p>
                    </div>
                  </td>
                  <td>
                    <div class="plan-note-card">
                      <i data-lucide="pencil"></i>
                      <span>비트와 큐비트의 차이를 '동전 비유'와 '미로 찾기'를 활용하여 자기 언어로 구술 설명할 수 있는지 확인.</span>
                    </div>
                    <div class="plan-note-card">
                      <i data-lucide="alert-triangle"></i>
                      <span>복잡한 수식이나 기호(|0⟩ 등)는 쓰지 않고, 지구본 모형과 회전 동전 비유에 집중.</span>
                    </div>
                  </td>
                </tr>

                <!-- 정리 -->
                <tr>
                  <td style="text-align:center; vertical-align:middle; white-space:nowrap; background-color:#f1f5f9;"><strong>정리</strong></td>
                  <td colspan="3">
                    <!-- 카드 1: 핵심 정리 5분 -->
                    <div class="plan-card">
                      <div class="plan-card-header">
                        <span class="plan-card-badge"><b>핵심 정리</b><i>5분</i></span>
                      </div>
                      <p style="margin:0 0 0.35rem 0; color:#334155;">
                        • 활동지 1번 [비트 vs 큐비트 비교표] 및 2번 [미로 찾기 서술] 모범 답안 점검<br>
                        • 중첩과 측정, 양자 컴퓨터가 잘하는 문제의 핵심 개념 확인
                      </p>
                    </div>

                    <!-- 카드 2: 차시 예고 3분 -->
                    <div class="plan-card">
                      <div class="plan-card-header">
                        <span class="plan-card-badge"><b>차시 예고</b><i>3분</i></span>
                      </div>
                      <p style="margin:0; color:#334155;">
                        • <strong>[3차시 예고]</strong> 깃발 사람 계산기: 깃발은 어떻게 계산이 될까?<br>
                        • 깃발로 수를 나타내고, 계산 규칙을 연결해 받아올림을 만드는 과정 예고
                      </p>
                    </div>
                  </td>
                  <td>
                    <div class="plan-note-card">
                      <i data-lucide="pencil"></i>
                      <span>활동지 2차시 표 작성 확인 및 동전 수거.</span>
                    </div>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

<div class="chrome-tab-panel" role="tabpanel">
<div style="margin-bottom:.75rem">
<h3 style="color:#1e293b;font-size:1.2rem;margin:0">[3차시] 깃발 사람 계산기: 깃발은 어떻게 계산이 될까?</h3>
</div>
<table class="data-table" style="font-size:.88rem;margin:.5rem 0 1.25rem;background:#fff;color:#111827">
<colgroup>
<col style="width:7%">
<col style="width:41%">
<col style="width:8%">
<col style="width:23%">
<col style="width:21%">
</colgroup>
<tbody>
<tr>
<th style="white-space:nowrap;text-align:center">성취기준</th>
<td colspan="4">
<strong>[9정01-03]</strong> 2진수 데이터 표현<br>
<strong>[9정02-02]</strong> 문제 해결 알고리즘과 시뮬레이션 모델링</td>
</tr>
<tr>
<th style="white-space:nowrap;text-align:center">학습 목표</th>
<td colspan="4">깃발의 두 상태로 수를 표현하고, AND와 XOR를 연결해 덧셈의 자리 답과 받아올림을 설명할 수 있다.</td>
</tr>
<tr>
<th style="white-space:nowrap;text-align:center">탐구방법</th>
<td>깃발 상태 조작, 입력·출력 비교, 덧셈 회로의 신호 경로 추적</td>
<th style="white-space:nowrap;text-align:center">준비물</th>
<td colspan="2">인터넷 연결 기기(개인 또는 2인 1대), 활동지, 필기도구</td>
</tr>
<tr>
<th style="white-space:nowrap;text-align:center">주의사항</th>
<td>입력의 이진수와 우리가 읽는 십진수를 구별한다. 덧셈 탐구에 집중하며 사칙연산 전체의 회로 해설은 확장 활동으로 둔다.</td>
<th style="white-space:nowrap;text-align:center">수업자료</th>
<td colspan="2">
<div style="display:flex;gap:.45rem;flex-wrap:wrap">
<button class="plan-material-btn primary" onclick="openWorksheetModal('quantum',3,'student')">활동지</button>
<button class="plan-material-btn btn-presentation" onclick="openPresentationModal('quantum',3)">슬라이드</button>
<button class="plan-material-btn btn-virtual-lab" onclick="openVirtualLabModal('q3')">가상실험실</button>
</div>
</td>
</tr>
<tr>
<th style="white-space:nowrap;text-align:center">단계</th>
<th colspan="3">교수·학습 활동</th>
<th style="white-space:nowrap;text-align:center">지도상 유의점 및 평가</th>
</tr>
<tr>
<td style="text-align:center;vertical-align:middle">
<strong>도입</strong>
</td>
<td colspan="3">
<div class="plan-card">
<div class="plan-card-header">
<span class="plan-card-badge">
<b>동기 유발</b>
<i>3분</i>
</span>
</div>
<p style="margin:0 0 .4rem;line-height:1.75;color:#111827">시뮬레이션의 첫 장면에서 깃발 하나를 올리고 내린다. 깃발 네 개로 나타낸 수가 어떻게 달라지는지 먼저 예상한 뒤 확인한다.</p>
<div style="background:#fff;border:1px solid #e2e8f0;border-radius:4px;padding:.5rem .65rem;line-height:1.65;color:#111827">
<strong>[교사 발문]</strong> “깃발에는 올림과 내림 두 가지 상태만 있는데, 3이나 4도 나타낼 수 있을까요?”<br>
<strong>[예상 학생 반응]</strong> “깃발을 여러 개 사용하고, 위치마다 다른 값을 정하면 됩니다.”</div>
</div>
<div class="plan-card">
<div class="plan-card-header">
<span class="plan-card-badge">
<b>학습 목표 안내</b>
<i>2분</i>
</span>
</div>
<p style="margin:0 0 .4rem;line-height:1.75;color:#111827">오늘의 탐구 질문을 제시한다. 깃발로 수를 나타내기 → 계산 규칙 비교하기 → 받아올림 경로 찾기 순서로 활동한다.</p>
<div style="background:#fff;border:1px solid #e2e8f0;border-radius:4px;padding:.5rem .65rem;line-height:1.65;color:#111827">
<strong>[교사 발문]</strong> “계산기의 덧셈을 사람의 깃발 동작으로 설명할 수 있을까요?”<br>
<strong>[예상 학생 반응]</strong> “각 사람이 정해진 규칙에 따라 깃발을 바꾸면 될 것 같습니다.”</div>
</div>
</td>
<td>
<div class="plan-note-card">
<span>학생의 예상은 먼저 듣고, 실행 결과로 확인한다.</span>
</div>
</td>
</tr>
<tr>
<td style="text-align:center;vertical-align:middle">
<strong>전개</strong>
</td>
<td colspan="3">
<div class="plan-card">
<div class="plan-card-header">
<span class="plan-card-badge">
<b>깃발로 수 나타내기</b>
<i>10분</i>
</span>
</div>
<p style="margin:0 0 .4rem;line-height:1.75;color:#111827">① 「깃발로 숫자」에서 오른쪽부터 1·2·4·8의 자리를 확인한다.<br>② 3을 만들고(0011), 4를 만들 때(0100) 어떤 깃발을 바꾸는지 기록한다.<br>③ 0011을 십진수 3으로 읽고, 왼쪽으로 갈수록 자리 값이 두 배가 되는 규칙을 설명한다.</p>
<div style="background:#fff;border:1px solid #e2e8f0;border-radius:4px;padding:.5rem .65rem;line-height:1.65;color:#111827">
<strong>[교사 발문]</strong> “0011에서 맨 오른쪽 깃발만 내리면 수는 얼마가 될까요?”<br>
<strong>[예상 학생 반응]</strong> “0010이 되므로 2입니다. 오른쪽 끝은 1의 자리입니다.”</div>
</div>
<div class="plan-card">
<div class="plan-card-header">
<span class="plan-card-badge">
<b>게이트와 받아올림</b>
<i>15분</i>
</span>
</div>
<p style="margin:0 0 .4rem;line-height:1.75;color:#111827">① 「게이트」에서 AND와 XOR의 입력을 00·01·10·11로 바꿔 활동지 표를 완성한다.<br>② 「사람 계산기」에서 기본 입력 3+1을 실행하고, 1의 자리 답과 받아올림을 구별한다.<br>③ 입력 깃발을 눌러 1+1로 바꿔 실행한다. 두 입력이 모두 1일 때 XOR의 출력 0과 AND의 출력 1이 각각 어디에 쓰이는지 신호 경로로 짚는다.</p>
<div style="background:#fff;border:1px solid #e2e8f0;border-radius:4px;padding:.5rem .65rem;line-height:1.65;color:#111827">
<strong>[교사 발문]</strong> “1+1에서 XOR는 0인데, 왜 계산 결과가 0으로 끝나지 않을까요?”<br>
<strong>[예상 학생 반응]</strong> “AND가 받아올림 1을 다음 자리로 보내므로 이진수 10, 즉 2가 됩니다.”</div>
</div>
<div class="plan-card">
<div class="plan-card-header">
<span class="plan-card-badge">
<b>계산 규칙에서 실제 장치로</b>
<i>10분</i>
</span>
</div>
<p style="margin:0 0 .4rem;line-height:1.75;color:#111827">① 3+1을 다시 실행해 1의 자리에서 2의 자리, 4의 자리까지 받아올림이 이어지는 경로를 추적한다.<br>② 「버튼 계산기」에서 3+1=4를 확인하고 같은 계산 규칙이 연결되는지 살핀다.<br>③ 「트랜지스터」에서 입력을 바꾸며 전류가 통과하거나 막히는 모습을 관찰한다. 깃발의 두 상태와 대응시켜 설명한다.</p>
<div style="background:#fff;border:1px solid #e2e8f0;border-radius:4px;padding:.5rem .65rem;line-height:1.65;color:#111827">
<strong>[교사 발문]</strong> “실제 컴퓨터 안에서 작은 사람들이 깃발을 들고 있을까요?”<br>
<strong>[예상 학생 반응]</strong> “사람과 깃발은 비유입니다. 실제 회로는 전압과 전류로 구별되는 상태를 사용합니다.”</div>
</div>
</td>
<td>
<div class="plan-note-card">
<span>자리 값이 어려운 학생에게 오른쪽부터 1·2·4·8을 적은 보조표를 제공한다. 입력을 바꾸기 전에 값을 말하게 한다.</span>
</div>
<div class="plan-note-card">
<span>AND는 둘 다 1일 때 1, XOR는 둘이 다를 때 1이다. 11 입력에서 두 출력의 역할을 말로 구별하는지 확인한다.</span>
</div>
<div class="plan-note-card">
<span>3+1의 결과는 100이다. 1의 자리 출력 0만 보고 답을 판단하지 않도록 세 자리 답을 함께 읽게 한다.</span>
</div>
</td>
</tr>
<tr>
<td style="text-align:center;vertical-align:middle">
<strong>정리</strong>
</td>
<td colspan="3">
<div class="plan-card">
<div class="plan-card-header">
<span class="plan-card-badge">
<b>핵심 정리와 확인</b>
<i>3분</i>
</span>
</div>
<p style="margin:0 0 .4rem;line-height:1.75;color:#111827">활동지의 AND·XOR 표와 1+1·3+1의 이진수 결과를 확인한다. 학생이 받아올림 신호 한 경로를 짚으며 설명하도록 한다.</p>
<div style="background:#fff;border:1px solid #e2e8f0;border-radius:4px;padding:.5rem .65rem;line-height:1.65;color:#111827">
<strong>[교사 발문]</strong> “1+1의 자리 답과 받아올림은 각각 무엇인가요?”<br>
<strong>[예상 학생 반응]</strong> “자리 답은 0이고 받아올림은 1입니다. 답은 10=2입니다.”</div>
</div>
<div class="plan-card">
<div class="plan-card-header">
<span class="plan-card-badge">
<b>다음 차시 연결</b>
<i>2분</i>
</span>
</div>
<p style="margin:0 0 .4rem;line-height:1.75;color:#111827">다음 시간에는 깃발 대신 이온의 두 상태를 쓰고, 손 대신 레이저로 상태를 바꾼다는 탐구 문제를 제시한다.</p>
<div style="background:#fff;border:1px solid #e2e8f0;border-radius:4px;padding:.5rem .65rem;line-height:1.65;color:#111827">
<strong>[교사 발문]</strong> “원자를 손으로 건드리지 않고 상태를 바꾸려면 무엇을 이용할까요?”<br>
<strong>[예상 학생 반응]</strong> “빛으로 원자의 상태를 바꿀 수 있는지 알아보고 싶습니다.”</div>
</div>
</td>
<td>
<div class="plan-note-card">
<span>설명 확인: 조작 결과를 나열하는 데서 그치지 않고 계산 규칙과 연결하는지 살핀다.</span>
</div>
</td>
</tr>
</tbody>
</table>
</div>
<div class="chrome-tab-panel" role="tabpanel">
<div style="margin-bottom:.75rem">
<h3 style="color:#1e293b;font-size:1.2rem;margin:0">[4차시] 이온트랩 양자 프로세서 해부: 레이저는 어떻게 답을 남길까?</h3>
</div>
<table class="data-table" style="font-size:.88rem;margin:.5rem 0 1.25rem;background:#fff;color:#111827">
<colgroup>
<col style="width:7%">
<col style="width:41%">
<col style="width:8%">
<col style="width:23%">
<col style="width:21%">
</colgroup>
<tbody>
<tr>
<th style="white-space:nowrap;text-align:center">성취기준</th>
<td colspan="4">
<strong>[9과11-02]</strong> 원자를 구성하는 입자와 원자 모형 탐구 연계<br>
<strong>[9정01-03]</strong> 2진수 데이터 표현<br>
<strong>[9정02-02]</strong> 문제 해결 알고리즘과 시뮬레이션 모델링</td>
</tr>
<tr>
<th style="white-space:nowrap;text-align:center">학습 목표</th>
<td colspan="4">이온의 준비·조작·측정을 구별하고, 원자 세 개로 1+1을 계산하며 받아올림과 자리 답을 만드는 순서가 중요한 까닭을 설명할 수 있다.</td>
</tr>
<tr>
<th style="white-space:nowrap;text-align:center">탐구방법</th>
<td>3차원 장치 관찰, 단계별 상태 기록, 연산 순서 비교, 선택한 원자에 빛 쏘기</td>
<th style="white-space:nowrap;text-align:center">준비물</th>
<td colspan="2">인터넷 연결 기기(개인 또는 2인 1대), 활동지, 필기도구</td>
</tr>
<tr>
<th style="white-space:nowrap;text-align:center">주의사항</th>
<td>이터븀 이온의 두 초미세 상태를 0·1로 쓰는 모형이다. 둘 다 전자 바닥 상태에 속한다. 구슬 높이는 에너지 차이를 나타내며 실제 위치가 아니다. 빛의 표시색과 시간은 설명용이다. 1+1의 성공이 양자 컴퓨터의 속도 우위를 뜻하지 않음을 구별한다.</td>
<th style="white-space:nowrap;text-align:center">수업자료</th>
<td colspan="2">
<div style="display:flex;gap:.45rem;flex-wrap:wrap">
<button class="plan-material-btn primary" onclick="openWorksheetModal('quantum',4,'student')">활동지</button>
<button class="plan-material-btn btn-presentation" onclick="openPresentationModal('quantum',4)">슬라이드</button>
<button class="plan-material-btn btn-virtual-lab" onclick="openVirtualLabModal('q4')">가상실험실</button>
</div>
</td>
</tr>
<tr>
<th style="white-space:nowrap;text-align:center">단계</th>
<th colspan="3">교수·학습 활동</th>
<th style="white-space:nowrap;text-align:center">지도상 유의점 및 평가</th>
</tr>
<tr>
<td style="text-align:center;vertical-align:middle">
<strong>도입</strong>
</td>
<td colspan="3">
<div class="plan-card">
<div class="plan-card-header">
<span class="plan-card-badge">
<b>전 차시 연결</b>
<i>3분</i>
</span>
</div>
<p style="margin:0 0 .4rem;line-height:1.75;color:#111827">전 시간의 1+1에서 자리 답 0과 받아올림 1을 확인한다. 사람의 동작과 이온 장치의 동작을 연결해 오늘의 문제를 제시한다.</p>
<div style="background:#fff;border:1px solid #e2e8f0;border-radius:4px;padding:.5rem .65rem;line-height:1.65;color:#111827">
<strong>[교사 발문]</strong> “깃발을 바꾸던 손을 레이저가 대신한다면, 답은 어디에 남을까요?”<br>
<strong>[예상 학생 반응]</strong> “원자의 0·1 상태에 남을 것 같습니다.”</div>
</div>
<div class="plan-card">
<div class="plan-card-header">
<span class="plan-card-badge">
<b>학습 목표 안내</b>
<i>2분</i>
</span>
</div>
<p style="margin:0 0 .4rem;line-height:1.75;color:#111827">탐구 순서를 안내한다. 장치 관찰 → 1+1 따라 하기 → 순서 비교 → 원자 하나에 빛 쏘기. 세부 파장과 진동 전달은 선택 심화로 둔다.</p>
<div style="background:#fff;border:1px solid #e2e8f0;border-radius:4px;padding:.5rem .65rem;line-height:1.65;color:#111827">
<strong>[교사 발문]</strong> “무엇을 준비하고, 무엇을 바꾸고, 마지막에 무엇을 읽을까요?”<br>
<strong>[예상 학생 반응]</strong> “원자를 준비하고 빛으로 상태를 바꾼 뒤 0과 1을 읽습니다.”</div>
</div>
</td>
<td>
<div class="plan-note-card">
<span>학생의 예상은 먼저 듣고, 실행 결과로 확인한다.</span>
</div>
</td>
</tr>
<tr>
<td style="text-align:center;vertical-align:middle">
<strong>전개</strong>
</td>
<td colspan="3">
<div class="plan-card">
<div class="plan-card-header">
<span class="plan-card-badge">
<b>원자와 레이저 관찰</b>
<i>8분</i>
</span>
</div>
<p style="margin:0 0 .4rem;line-height:1.75;color:#111827">① 첫 번째 탭 「원자와 레이저」에서 진공 통·전극·원자 줄·카메라를 찾아본다.<br>② 「원자 식히기」를 눌러 큰 떨림이 작아지는 모습을 관찰한다. 이어 「상태 준비하기」를 눌러 0으로 맞추는 일과 구별한다.<br>③ 레이저로 상태를 바꾼 뒤 「확인용 빛 비추기」를 눌러 카메라가 결과를 읽는 과정을 살핀다.</p>
<div style="background:#fff;border:1px solid #e2e8f0;border-radius:4px;padding:.5rem .65rem;line-height:1.65;color:#111827">
<strong>[교사 발문]</strong> “식히기만 하면 원자의 상태도 모두 0이 될까요?”<br>
<strong>[예상 학생 반응]</strong> “아닙니다. 떨림을 줄이는 일과 0으로 맞추는 일은 다릅니다.”</div>
</div>
<div class="plan-card">
<div class="plan-card-header">
<span class="plan-card-badge">
<b>원자 세 개로 1+1</b>
<i>15분</i>
</span>
</div>
<p style="margin:0 0 .4rem;line-height:1.75;color:#111827">① 두 번째 탭 「레이저로 1+1 계산하기」에서 첫째 수·둘째 수(나중의 자리 답)·받아올림 역할을 확인한다.<br>② 하단에서 원자 식히기 → 상태 준비하기 → 계산 넣기 순서로 실행한다. 계산이 진행되는 동안 000 → 입력 110 → 받아올림 111 → 자리 답 101의 변화를 기록한다. 이 숫자는 첫째·둘째·받아올림 순서이다.<br>③ 마지막에는 입력을 보관한 첫째 원자를 제외한다. 받아올림을 왼쪽, 자리 답을 오른쪽으로 읽어 10=2를 확인한다.</p>
<div style="background:#fff;border:1px solid #e2e8f0;border-radius:4px;padding:.5rem .65rem;line-height:1.65;color:#111827">
<strong>[교사 발문]</strong> “원자에 101이 남았는데 답을 5라고 읽으면 왜 안 될까요?”<br>
<strong>[예상 학생 반응]</strong> “첫째 원자는 입력 1을 보관합니다. 답은 받아올림 원자와 자리 답 원자만 읽으므로 10=2입니다.”</div>
</div>
<div class="plan-card">
<div class="plan-card-header">
<span class="plan-card-badge">
<b>순서와 조사 시간 비교</b>
<i>10분</i>
</span>
</div>
<p style="margin:0 0 .4rem;line-height:1.75;color:#111827">① 하단 계산 선택에서 「순서 바꾸기」를 고른 뒤 「계산 넣기」를 누른다. 자리 답을 먼저 만들 때 110 → 100 → 100이 되는 이유를 예측하고 확인한다.<br>② 두 입력이 모두 1이라는 정보가 사라져 받아올림을 만들지 못함을 설명한다.<br>③ 상태 준비 뒤 그림의 원자를 눌러 선택한다. 0에서 10μs를 쏜 결과와, 다시 0으로 준비해 5μs를 쏜 결과를 비교한다. 여유가 있으면 5μs를 두 번 연속 쏜다.</p>
<div style="background:#fff;border:1px solid #e2e8f0;border-radius:4px;padding:.5rem .65rem;line-height:1.65;color:#111827">
<strong>[교사 발문]</strong> “다른 규칙을 쓴 것이 아닌데, 순서만 바꿔도 답이 달라진 까닭은 무엇인가요?”<br>
<strong>[예상 학생 반응]</strong> “자리 답을 먼저 바꾸면 둘째 입력이 0이 됩니다. 받아올림 규칙이 두 입력 1·1을 확인할 수 없습니다.”</div>
</div>
</td>
<td>
<div class="plan-note-card">
<span>장치를 회전할 때 화면 속 부품 명칭을 찾는 데 집중한다. 기존 첫 탭의 비밀번호 찾기는 선택 탐구이며 필수 수업 시간에는 실행하지 않아도 된다.</span>
</div>
<div class="plan-note-card">
<span>세 원자의 상태 기록 순서와 답의 자리 순서를 구별하도록 지도한다. 답을 읽는 두 원자를 손가락으로 먼저 짚게 한다.</span>
</div>
<div class="plan-note-card">
<span>5μs 후의 중첩은 측정 전 상태이다. 측정 결과는 0 또는 1 하나이다. 이 화면의 두 5μs 펄스는 같은 위상으로 연속 적용한다.</span>
</div>
</td>
</tr>
<tr>
<td style="text-align:center;vertical-align:middle">
<strong>정리</strong>
</td>
<td colspan="3">
<div class="plan-card">
<div class="plan-card-header">
<span class="plan-card-badge">
<b>설명으로 확인</b>
<i>5분</i>
</span>
</div>
<p style="margin:0 0 .4rem;line-height:1.75;color:#111827">준비·조작·측정의 역할을 한 문장씩 쓰게 한다. 1+1의 정순·역순 결과를 나란히 놓고, 받아올림을 먼저 남겨야 하는 까닭을 확인한다.</p>
<div style="background:#fff;border:1px solid #e2e8f0;border-radius:4px;padding:.5rem .65rem;line-height:1.65;color:#111827">
<strong>[교사 발문]</strong> “이 작은 덧셈이 성공하면 양자 컴퓨터가 모든 계산에서 더 빠르다고 할 수 있나요?”<br>
<strong>[예상 학생 반응]</strong> “아닙니다. 이 예는 상태를 바꾸고 읽는 방법을 보여줍니다. 속도 이점을 증명한 것은 아닙니다.”</div>
</div>
<div class="plan-card">
<div class="plan-card-header">
<span class="plan-card-badge">
<b>확장 탐구 안내</b>
<i>2분</i>
</span>
</div>
<p style="margin:0 0 .4rem;line-height:1.75;color:#111827">빠르게 마친 학생은 하단 계산 선택에서 「진동 전달」을 골라 진동 0칸·1칸을 비교한다. 기본 수업에서는 줄의 공동 진동이 전달자가 될 수 있다는 수준으로 정리한다.</p>
<div style="background:#fff;border:1px solid #e2e8f0;border-radius:4px;padding:.5rem .65rem;line-height:1.65;color:#111827">
<strong>[교사 발문]</strong> “실제 줄이 원자들을 연결하고 있나요?”<br>
<strong>[예상 학생 반응]</strong> “실제 끈은 없습니다. 전기를 띤 이온들의 상호작용으로 함께 움직일 수 있습니다.”</div>
</div>
</td>
<td>
<div class="plan-note-card">
<span>설명 확인: 조작 결과를 나열하는 데서 그치지 않고 계산 규칙과 연결하는지 살핀다.</span>
</div>
</td>
</tr>
</tbody>
</table>
</div>
</div>`;
