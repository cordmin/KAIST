<!doctype html><html lang="ko"><meta charset="utf-8"><style>
:root{color-scheme:dark}*{box-sizing:border-box}
[hidden]{display:none!important}
html,body{height:100%;margin:0;background:transparent;overflow:hidden}
body{color:#f4f1ea;font-family:Pretendard,"Noto Sans KR",system-ui,sans-serif;--dim:#c7c1b4;--gold:#edc674;--line:rgba(244,241,234,.14)}
header{position:absolute;top:2.4%;width:100%;text-align:center;z-index:2;pointer-events:none;word-break:keep-all}
h1{font-size:clamp(21px,min(4.9vh,3.18vw),52px);font-weight:900;line-height:1.24;margin:0 auto;width:96%;letter-spacing:-.04em}
h1 strong{color:var(--gold);font-weight:inherit}
main{position:absolute;inset:max(64px,10.5%) 0 max(92px,14.2%);touch-action:none}
canvas{display:block;cursor:grab;touch-action:none}canvas:active{cursor:grabbing}
body.gate canvas{cursor:default;pointer-events:none}
#carriers{position:absolute;pointer-events:none;overflow:visible}
#carriers text{font-weight:850;stroke:#271609;stroke-width:3.1;stroke-linejoin:round;paint-order:stroke fill}
body:not(.gate) #carriers{display:none}
button{cursor:pointer;color:inherit;background:none;font:inherit;border:0}
footer{position:absolute;left:50%;bottom:3%;transform:translateX(-50%);display:flex;align-items:center;gap:clamp(6px,.85vw,16px);padding:10px 14px;border:1px solid var(--line);border-radius:999px;background:rgba(12,13,18,.83);box-shadow:0 20px 50px #0008;white-space:nowrap;z-index:3;font-weight:800;font-size:clamp(13px,1.05vw,17px)}
nav{display:flex;align-items:center;gap:inherit}
footer button{padding:.68em 1.03em;border:1px solid var(--line);border-radius:999px;color:var(--dim)}
footer button:hover,nav button[aria-current=true]{color:#fff;border-color:#deb464be}
#labels{position:absolute;inset:0;z-index:1;pointer-events:none;font-size:clamp(14px,min(2.54vh,2.15vw),27px);text-shadow:0 1px 6px #000}
#marker{position:absolute;inset:0;width:100%;height:100%;stroke:#ffcf58;stroke-width:2;fill:none;stroke-linejoin:round}
#marker circle{fill:#fff6ca;stroke-width:3}
#labels .part{position:absolute;transform:translateY(-50%);color:#ffdf94;line-height:1.3;text-align:left;white-space:nowrap;padding:0}
#labels .left{text-align:right;transform:translate(-100%,-50%)}
#labels b{font-weight:850}
#labels span{display:block;margin-top:.25em;font-weight:600;color:var(--dim);font-size:.79em}
#labels.inside :is(.part:not(#call),g:not(:first-child)){display:none}
#labels.inside #call{max-width:19vw;white-space:normal;word-break:keep-all}
#labels.inside #call span{line-height:1.5}
#call:hover b,#call:focus-visible b{color:white}
#state{position:absolute;bottom:max(99px,14.7%);left:0;width:100%;text-align:center;pointer-events:none;font-size:clamp(14px,2.2vh,24px);font-weight:750;display:flex;align-items:center;justify-content:center;gap:1.2em}
#signal{color:var(--gold);display:flex;align-items:center;gap:1.15em}
#signal span:first-child:before{content:'↓ '}
#signal span:last-child:before{content:'↑ '}
@media(max-width:720px){#state{flex-direction:column;gap:.2em;font-size:12px}}
button:focus-visible,[role=button]:focus-visible{outline:2px solid var(--gold);outline-offset:4px}
#students{position:absolute;inset:0;display:flex;align-items:center;justify-content:space-between;pointer-events:none}
.student{position:relative;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:.22em;flex:none;width:22%;height:100%;font-size:clamp(15px,2.5vh,27px);font-weight:800;padding:0}
.student svg{width:96%;height:min(67%,19vw);overflow:visible}
.student b{color:var(--gold)}
.student span{font-size:.78em;color:var(--dim);font-weight:600}
#gateInput{pointer-events:auto}
.student{max-height:88%}
.foot{fill:#fff;opacity:.08;transition:opacity .2s}
:is(#gateInput,.flag):is(:hover,:focus-visible) .foot{fill:var(--gold);opacity:.48}
#logic,#devices{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center}
#logic svg,#devices svg{display:block;width:100%;height:100%;min-height:0;overflow:visible;font-weight:750;fill:#f4f1ea}
#types{display:flex;justify-content:center;gap:clamp(8px,1.8vw,38px);margin:.44em 0 .5em;font-size:clamp(15px,2.35vh,24px);font-weight:850}
#types button{padding:.2em .35em .3em;color:var(--dim);border-bottom:2px solid transparent}
#types button:is(:hover,[aria-pressed=true]){color:var(--gold);border-color:currentColor}
.flag{cursor:pointer}
.flag:focus:not(:focus-visible){outline:none}
.flag .hit{fill:transparent}
#diagram path,#diagram line{stroke-linejoin:round;stroke-linecap:round}
@media(prefers-reduced-motion:no-preference){
 #diagram .blade{transition:transform .24s ease-out}
 #diagram :is(path,circle){transition:stroke .2s}
 #devices rect{transform-box:fill-box;transform-origin:left;animation:grow .78s cubic-bezier(.2,.75,.24,1) backwards}
 @keyframes grow{from{transform:scaleX(0)}}
}
body.gate main{bottom:max(132px,19.8%)}
output{position:absolute;clip-path:inset(100%)}@media(max-width:1070px){footer{gap:5px;font-size:12px;padding:8px}footer button{padding:.62em .75em}}
@media(max-width:810px){footer{width:98%;flex-wrap:wrap;justify-content:center;border-radius:22px}nav{order:1;width:100%;justify-content:center;flex-wrap:wrap}main{top:82px;bottom:125px}#state{bottom:118px}body.gate main{bottom:155px}h1{font-size:clamp(18px,3.2vw,21px)}#labels{font-size:clamp(11px,2vw,15px)}}
@media(prefers-reduced-motion:no-preference){body{animation:enter .32s ease-out}@keyframes enter{from{opacity:0}}}
</style><body><header><h1>계산기 불러오는 중</h1></header><output aria-live="polite"></output>
<main><div id="labels" hidden><svg id="marker" aria-hidden="true"></svg></div>
<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs><linearGradient id="cloth">
<stop stop-color="#e59728"/><stop offset=".17" stop-color="#ffcf4a"/><stop offset=".52" stop-color="#fff09a"/><stop offset=".73" stop-color="#ffca39"/><stop offset="1" stop-color="#f0a322"/>
</linearGradient></defs></svg>
<div id="students" hidden>
<button class="student" id="gateInput"><svg viewBox="-80 -204 202 216" aria-hidden="true"></svg><b></b><span></span></button>
<div class="student" id="gateResult" aria-live="polite"><svg viewBox="-80 -204 202 216" aria-hidden="true"></svg><b></b><span>통로 상태</span></div>
</div>
<section id="logic" hidden>
<div id="types" role="group" aria-label="논리 게이트 종류"></div>
<svg id="diagram" viewBox="0 0 1180 454" aria-label="트랜지스터 연결과 입력 및 출력 깃발"></svg>
</section>
<section id="devices" hidden><svg viewBox="10 0 1170 490" role="img" aria-label="회로와 기기별 트랜지스터 수 비교"></svg></section>
</main>
<div id="state" hidden><div id="signal"></div><div id="change"></div></div>
<footer><nav aria-label="관찰 단계"></nav></footer>
