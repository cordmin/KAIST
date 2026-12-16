// 한 반의 학생들. 각 인물의 색은 그 학생이 맡은 논리 게이트를 나타낸다.
    function pupil(body, arm, shirt, variant) {
      const hair=['#211b1a','#2c1d19','#19171c','#38251e'][variant], gloss=['#473932','#593e30','#37323d','#604134'][variant];
      const bob=variant===1, pony=variant===3, specs=variant===2;
      const face='#ffd1a6', shade='#ce805f';
      const path=(g,d,c,s,w)=>el('path',{d,fill:c,...(s?{stroke:s,'stroke-width':w,'stroke-linecap':'round','stroke-linejoin':'round'}:{})},g);
      const oval=(g,x,y,rx,ry,fill)=>el('ellipse',{cx:x,cy:y,rx,ry,fill},g);
      const group=(g,t)=>el('g',{transform:t},g);
      const line=(g,d,c,w)=>path(g,d,'none',c,w);
      if(bob)path(body,'M-21 -146 Q-29 -125 -26 -111 Q-12 -101 0 -107 Q18 -102 26 -111 L23 -142Z',hair,gloss,1.5);
      if(pony){
        path(body,'M-17 -150 Q-37 -158 -33 -132 Q-31 -114 -41 -114 Q-24 -104 -22 -121 L-17 -138Z',hair,gloss,1.3);
        line(body,'M-25 -148 L-23 -138','#df6f52',4);
      }
      // 단화와 양말은 바짓단 뒤로 들어간다.
      for(const sign of [-1,1]){
        const shoe=group(body,'scale('+sign+' 1)');
        path(shoe,'M6 -17 H17 L17 -6 H6Z','#e9e6de');
        path(shoe,'M5 -10 Q9 -8 13 -11 Q16 -12 18 -9 L21 -7 Q26 -6 25 -2 Q24 1 5 0 Q3 -4 5 -10Z','#f5f3ec','#222636',1);
        path(shoe,'M5 -8 L9 -7 L13 -4 H5Z','#75859a');
        line(shoe,'M5 -3 Q14 -1 24 -3','#b2b5b5',1.1);
        line(shoe,'M13 -8 L16 -9 M15 -6 L18 -7','#999da2',1);
      }
      // 허리에서 양쪽 밑단까지 하나의 외곽선으로 이어지는 교복 바지
      path(body,'M-18 -69 Q-20 -55 -18.5 -37 L-18.8 -11 Q-12 -9 -4 -11 L-2.9 -34 Q-2 -47 0 -49 Q2 -47 2.9 -34 L4 -11 Q12 -9 18.8 -11 L18.5 -37 Q20 -55 18 -69Z','#424956','#222732',1.2);
      for(const sign of [-1,1]){
        const leg=group(body,'scale('+sign+' 1)');
        path(leg,'M0 -49 Q1 -48 2.9 -34 L4 -11 L6 -11 C5 -23 4 -39 0 -49Z','#373e4b');
        path(leg,'M15 -61 L18 -65 Q19 -52 18 -12 L16 -11Z','#363d4b');
        path(leg,'M10 -58 Q12 -45 11.8 -36 L11 -33 Q12 -29 10 -14 Q10 -30 9.8 -35Z','#4e5563');
        line(leg,'M5 -13 Q11 -12 18 -13','#2f3541',.85);
      }
      path(body,'M-18 -66 Q0 -64 18 -66 L18 -63 Q0 -60 -18 -63Z','#2e3340');
      line(body,'M0 -61 L0 -53','#373d49',.8);
      const sleeve=g=>{
        const restingHand=group(g,'scale(-1 1)');
        path(restingHand,'M-4.5 39 L4 39 L4.4 42 C6 44 7 48 5 48 L3.6 46 Q4 53 2.3 53 Q1 55 -.3 53.6 Q-2.1 54 -3.1 52.5 Q-5 52 -5.4 49 Q-6 45 -4.5 39Z',face,shade,.9);
        line(restingHand,'M3.6 46 L2.6 44 M-3.1 52.2 L-3.3 49.3 M-.3 53.4 L-.5 50 M2.1 52.5 L2 49.6','#df976d',.7);
        path(g,'M-5 37 Q0 39 5 37 L4.7 41 Q0 42 -5 41Z','#fffaf0','#8e8d8d',.6);
        path(g,'M-8 2 Q-7 -8 1 -8 Q8 -8 9 1 L8 16 L7 21 L8 24 L6 38 Q0 41 -6 38 L-8 22 L-7 17Z',shirt,'#22181355',1);
        path(g,'M-7 1 Q-3 8 -3 16 L3 23 L-3 22 L-2 38 L-6 38 L-8 22Z','#201a292f');
        line(g,'M-6 34 Q0 36 6 34','#ffffffab',1.7);
      };
      sleeve(group(body,'translate(-17 -99) rotate(15)'));
      path(body,'M-8 -119 L8 -119 L8 -102 L-8 -102Z',shade);
      path(body,'M-20 -106 L-8 -110 L0 -105 L8 -110 L20 -106 Q18 -92 19 -81 L21 -72 L19 -65 Q2 -62 -19 -65 L-20 -72 L-18 -89Z',shirt,'#21243555',1);
      path(body,'M-18 -103 Q-14 -99 -14 -87 L-10 -76 L-17 -78 L-15 -72 Q-7 -69 17 -72 L20 -65 Q4 -61 -19 -65Z','#14131e32');
      path(body,'M-12 -107 L0 -88 L12 -107Z','#fffaf0');
      path(body,'M-3 -104 H3 L2 -100 L4 -94 L0 -88 L-4 -94 L-2 -100Z','#3e495d');
      path(body,'M-8 -112 L0 -105 L-6 -99 L-12 -108 M8 -112 L0 -105 L6 -99 L12 -108','#fffef5','#939198',.65);
      line(body,'M-13 -106 L0 -86 L13 -106 M-18 -68 Q0 -65 18 -68','#ffffffb8',1.6);
      path(body,'M8 -85 H15 V-80 Q12 -76 8 -80Z','#293549');
      path(body,'M9 -84 H14 V-81 L11.5 -79 L9 -81Z','#f1c368');
      const head=group(body,'translate(0 -131) rotate(' + [0,-4,2,-3][variant] + ')');
      for(const d of [-1,1]){
        oval(head,d*21,2,4.7,6.3,face);oval(head,d*22,2,2.3,3.4,'#ee9c78');
      }
      path(head,'M-22 -6 Q-22 -23 0 -23 Q23 -23 22 -4 L21 7 C21 17 10 22 0 22 C-11 22 -21 16 -21 7Z',face,shade,1.1);
      path(head,'M-21 -4 Q-21 18 4 21 Q-17 23 -21 9Z','#e79977');
      for(const d of [-1,1]){
        const side=group(head,'scale('+d+' 1)');
        line(side,'M6 -4 Q10 -6 14 -4','#563728',1.8);
        oval(side,10,3,2.35,3.4,'#261c1a');oval(side,9.5,1.7,.84,1,'#fff');
        oval(side,14,9,4.4,2.15,'#f4a087');
        if(specs){el('rect',{x:2.9,y:-2.3,width:15.1,height:11.8,rx:5.2,fill:'#ffffff18',stroke:'#494145','stroke-width':1.7},side);line(side,'M18 1 L22 -1 M0 2 L3 2','#494145',1.6)}
      }
      line(head,'M-1 7 L0 8 H1','#d58a69',1.1);
      if(bob||variant===0)path(head,'M-5 12 Q0 14 5 12 Q1 20 -5 12Z','#a74f45','#934234',1);
      else line(head,'M-4 12 Q0 16 5 12','#894336',1.7);
      const cuts=[
        'M-22 2 Q-31 -17 -15 -24 L-18 -27 Q-6 -26 -3 -29 Q16 -31 22 -18 Q27 -10 21 3 L18 -7 Q10 -8 5 -16 Q-1 -8 -14 -6 L-10 -11 L-19 -7Z',
        'M-22 4 Q-30 -11 -18 -23 Q-4 -35 14 -25 Q26 -20 24 3 L19 7 L17 -10 L8 -8 L5 -15 L5 -8 Q-7 -6 -17 -9 L-19 7Z',
        'M-22 1 L-25 -12 L-22 -12 L-24 -18 L-19 -17 Q-14 -29 -3 -27 L-4 -30 Q5 -29 12 -24 L15 -26 Q28 -17 22 1 L17 -8 L7 -11 L9 -7 Q-2 -7 -8 -13 L-17 -8Z',
        'M-22 4 Q-30 -17 -13 -25 Q0 -32 16 -23 Q26 -16 22 3 L17 -3 Q13 -10 13 -16 Q7 -6 -16 -5 L-12 -10 L-19 -6Z'
      ];
      path(head,cuts[variant],hair,gloss,1.4);
      path(head,'M-19 -15 Q-11 -27 2 -25 Q-6 -24 -12 -16 L-11 -20Z',gloss);
      line(head,'M10 -22 Q17 -19 19 -14',gloss,2.6);
      // 어깨는 몸통 뒤에 두고 팔꿈치와 손목을 각각 연결한다.
      path(arm,'M-7.7 1 C-8 -8 5 -10 8 -2 Q10 4 7 16 L7.5 23 C7 32 -6 32 -7.2 24 Z',shirt,'#22181347',.9);
      path(arm,'M-7.3 0 Q-3 10 -3 18 L-6 24 L-7.1 20Z','#1713262b');
      const elbow=group(arm,'translate(0 23)');
      path(elbow,'M-7 0 Q-7 -6 0 -6.5 Q7 -6 7.2 0 L7.5 6 Q6.6 16 5.4 21 Q0 23 -5.4 21 L-7.6 6 Z',shirt);
      path(elbow,'M-7 0 Q-4 6 1 7 L-3 7 L-2 18 L-5.5 20 L-7.5 6Z','#1713262b');
      line(elbow,'M-7 2 L-5.5 20 M7.1 2 L5.4 20','#191e2a45',.9);
      line(elbow,'M-5.7 17 Q0 19 5.8 17','#ffffffbe',1.7);
      path(elbow,'M-5.1 20 Q0 22 5.1 20 L5 24 H-5Z','#f6f2e9','#75675a',.55);
      const hand=group(elbow,'translate(0 26)');
      const palm=group(hand,'scale(-1 1)');
      path(palm,'M-4 -5 Q-9 -1 -6 4 Q-1 8 5 5 Q9 1 4 -5Z',face,shade,.85);
      line(hand,'M0 -5 L0 48','#806142',4.1);
      line(hand,'M.7 -5 L.7 48','#f2d59d',1.8);
      oval(hand,0,48,3.25,3.25,'#eac576');
      path(hand,'M-1 12 C-16 8 -28 17 -43 11 L-43 42 C-28 48 -16 38 -1 45Z','url(#cloth)','#a26423',.8);
      line(hand,'M-4 15 Q-13 13 -22 16 T-40 15','#fff3ad',1.2);
      // 깃대 앞뒤의 손가락과 손바닥만 손목 축에 맞춰 반전한다.
      const grip=group(hand,'scale(-1 1)');
      path(grip,'M4.8 -4 Q7 -3.8 6.8 -1 Q7.8 1 6.6 2.5 Q7.1 5.7 4 6.3 L-.4 6.2 Q-3 6 -2 3.5 Q-3.4 2 -2.1 .7 Q-3 -1 -1.7 -2 Q-2 -4 .5 -4.4Z',face,shade,.8);
      line(grip,'M-1.8 3.4 Q1 3.2 4.1 3.6 M-2 .65 L3.5 .9 M-1.6 -2 L2.9 -1.8','#df976d',.8);
      path(grip,'M-6.6 -.4 Q-7 4.7 -3.5 5.1 L.7 2.6 Q2.3 1.5 1 .2 Q0 -.7 -2.8 .5 L-3.7 -1',face,shade,.9);
      let last=-1;
      return t=>{
        if(Math.abs(t-last)<.0001)return;
        last=t;
        const shoulder=-30-91*t, bend=-15-19*t, wrist=10-12*t;
        arm.setAttribute('transform','translate(17 -99) rotate('+shoulder+')');
        elbow.setAttribute('transform','translate(0 23) rotate('+bend+')');
        hand.setAttribute('transform','translate(0 26) rotate('+wrist+')');
      };
    }
    grad('cloth',[[0,'#e59728'],[.17,'#ffcf4a'],[.52,'#fff09a'],[.73,'#ffca39'],[1,'#f0a322']]);
    const ARM={up:1,down:0};
