      function padlock(x,y) {
        const base='translate('+x+' '+y+')', g=el('g',{transform:base},layer);
        const im=el('image',{x:-54,y:-90,width:108,height:162,href:lockFrames[0]},g);
        let revision=0,shown=0;
        function pose(i,angle=0){
          if(i!==shown){im.setAttribute('href',lockFrames[i]);shown=i}
          g.setAttribute('transform',base+' rotate('+angle+' 0 24)');
        }
        function move(twitch){
          const id=++revision, start=performance.now();
          if(twitch)(sfx.rattle||sfx.tick)();else(sfx.clack||sfx.click)();
          function tick(t){
            if(id!==revision||stale())return;
            const f=Math.min(1,Math.max(0,t-start)/(twitch?370:270));
            if(twitch)pose(Math.round(Math.sin(f*Math.PI)),Math.sin(f*6*Math.PI)*5*(1-f));
            else pose(Math.round(8*(1-(1-f)**2)));
            if(f<1)requestAnimationFrame(tick);
          }
          requestAnimationFrame(tick);
        }
        return {open:()=>move(false),close(){revision++;pose(0)},twitch:()=>move(true)};
      }

