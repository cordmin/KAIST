    function sceneTransistor(view='calc'){
      const iframe=document.createElement('iframe');
      iframe.className='lab5';iframe.title='계산기부터 트랜지스터까지';
      const listener=e=>{
        if(e.source===iframe.contentWindow&&e.data==='tapped')sfx.tick();
      };
      addEventListener('message',listener);
      iframe.srcdoc=hardwarePage.replace('data-entry="0"','data-entry="'+(view==='N'?4:view==='P'?5:0)+'"');
      stage.append(iframe);extras.push(iframe,{remove:()=>removeEventListener('message',listener)});
    }

