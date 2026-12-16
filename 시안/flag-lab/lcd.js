      // 숫자만 일곱 획 액정으로 표시한다. 나눗셈과 오류 문구는 원문을 사용한다.
      const readout=calc.querySelector('#disp');
      const screen=el('svg',{viewBox:'0 0 248 58',width:248,height:58,'aria-hidden':'true'});
      const segments=Array.from({length:7},(_,i)=>{
        const group=el('g',{transform:'translate('+(i*35+7)+' 4) skewX(-5)'},screen);
        return [[2,2,0],[25,3,90],[25,26,90],[2,48,0],[2,26,90],[2,3,90],[2,25,0]].map(([x,y,r])=>
          el('path',{transform:'translate('+x+' '+y+') rotate('+r+')',d:'M0 0 L2.2 -2.15 H19 L21.2 0 L19 2.15 H2.2Z',fill:'#19231a'},group));
      });
      readout.after(screen);
      function paintLCD(){
        const s=readout.textContent,number=/^[0-9]+$/.test(s);
        readout.style.position=number?'absolute':'static';readout.style.opacity=number?'0':'1';
        screen.style.display=number?'block':'none';
        if(!number)return;
        segments.forEach((lines,i)=>{
          const lit=['012345','12','01643','01623','5612','05623','056432','012','0123456','012356'][s.padStart(7)[i]]||'';
          lines.forEach((line,n)=>line.setAttribute('opacity',lit.includes(n)?1:.042));
        });
      }
      const monitor=new MutationObserver(paintLCD);
      monitor.observe(readout,{childList:true,characterData:true,subtree:true});
      extras.push({remove:()=>monitor.disconnect()});

