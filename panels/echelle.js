/* Échelle Ventures panel: climb the ladder. Drag, scroll or use arrow keys to move up the rungs and reveal each side. */
(function(){
  window.PANELS=window.PANELS||{};
  var state=null;
  window.PANELS.echelle={
    mount:function(host,project){
      var c=project.colours;
      PK.css('echelle',
      '.pk-e{position:relative;background:#e8e2d2;color:#17140d;border-radius:8px;overflow:hidden;touch-action:none;cursor:grab;user-select:none;outline-offset:3px}'+
      '.pk-e:active{cursor:grabbing}'+
      '.pk-e svg{display:block;width:100%;height:auto}'+
      '.pk-e .lb{font:300 18px "Fraunces",Georgia,serif;letter-spacing:-.02em}'+
      '.pk-e .cap{font:500 10.5px "Inter",system-ui,sans-serif;letter-spacing:.14em;text-transform:uppercase;fill:#655e4e}'+
      '.pk-e .sample{position:absolute;right:10px;bottom:8px;font:500 10px "Inter",system-ui,sans-serif;letter-spacing:.12em;text-transform:uppercase;color:#655e4e}');
      var root=PK.el('div','pk-e');
      root.tabIndex=0;root.setAttribute('role','slider');root.setAttribute('aria-label','Climb the ladder: from student talent up to business projects');
      root.setAttribute('aria-valuemin','0');root.setAttribute('aria-valuemax','100');root.setAttribute('aria-valuenow','0');
      var N=9,top=34,bot=266,lx=186,rx=254,rungs='';
      for(var i=0;i<N;i++){var y=bot-(bot-top)*i/(N-1);rungs+='<line class="rg" data-i="'+i+'" x1="'+lx+'" x2="'+rx+'" y1="'+y+'" y2="'+y+'" stroke="#17140d" stroke-width="2.2" stroke-linecap="round" opacity=".22"/>'}
      root.innerHTML='<svg viewBox="0 0 440 300" role="img" aria-hidden="true">'+
        '<g stroke="#17140d" stroke-width="3" stroke-linecap="round" fill="none"><line x1="'+lx+'" x2="'+lx+'" y1="'+(top-14)+'" y2="'+(bot+14)+'"/><line x1="'+rx+'" x2="'+rx+'" y1="'+(top-14)+'" y2="'+(bot+14)+'"/></g>'+
        rungs+
        '<circle id="pk-e-dot" r="8" fill="#17140d" cx="220" cy="'+bot+'"/>'+
        '<g id="pk-e-l" transform="translate(24 252)"><text class="cap" y="-26">Base</text><text class="lb" y="0">Student talent</text></g>'+
        '<g id="pk-e-r" transform="translate(424 52)" text-anchor="end"><text class="cap" y="-26">Top</text><text class="lb" y="0">Business projects</text></g>'+
        '<line x1="222" x2="222" y1="0" y2="0" stroke="none"/>'+
        '</svg><span class="sample">Sample</span>';
      host.appendChild(root);
      var dot=root.querySelector('#pk-e-dot'),L=root.querySelector('#pk-e-l'),R=root.querySelector('#pk-e-r'),rg=[].slice.call(root.querySelectorAll('.rg'));
      var t=0,target=0,raf=0,reduced=PK.reduced;
      function paint(){
        var y=bot-(bot-top)*t;dot.setAttribute('cy',y);
        rg.forEach(function(r,i){r.setAttribute('opacity',(i/(N-1))<=t+0.001?'1':'.22')});
        L.style.opacity=(1-0.72*Math.min(1,t*1.4)).toFixed(3);
        R.style.opacity=(0.28+0.72*Math.max(0,(t-0.45)/0.55)).toFixed(3);
        root.setAttribute('aria-valuenow',Math.round(t*100));
        root.setAttribute('aria-valuetext',t<0.2?'At the base: student talent':t>0.85?'At the top: business projects':Math.round(t*100)+' percent up');
      }
      function loop(){var d=target-t;if(Math.abs(d)<0.002||reduced){t=target;paint();raf=0;return}t+=d*0.18;paint();raf=requestAnimationFrame(loop)}
      function go(v){target=Math.max(0,Math.min(1,v));if(!raf)raf=requestAnimationFrame(loop)}
      function fromPointer(e){var r=root.getBoundingClientRect();var sy=(e.clientY-r.top)/r.height*300;go((bot-sy)/(bot-top))}
      var drag=false;
      function down(e){drag=true;root.setPointerCapture&&root.setPointerCapture(e.pointerId);fromPointer(e)}
      function move(e){if(drag)fromPointer(e)}
      function up(){drag=false}
      function wheel(e){var next=target-e.deltaY/700;if((e.deltaY<0&&target<1)||(e.deltaY>0&&target>0)){e.preventDefault();go(next)}}
      function key(e){
        var k=e.key,d=0;
        if(k==='ArrowUp'||k==='ArrowRight')d=0.1;else if(k==='ArrowDown'||k==='ArrowLeft')d=-0.1;
        else if(k==='Home'){e.preventDefault();go(0);return}else if(k==='End'){e.preventDefault();go(1);return}
        if(d){e.preventDefault();go(target+d)}
      }
      root.addEventListener('pointerdown',down);root.addEventListener('pointermove',move);root.addEventListener('pointerup',up);root.addEventListener('pointercancel',up);
      root.addEventListener('wheel',wheel,{passive:false});root.addEventListener('keydown',key);
      paint();
      state={root:root,raf:function(){cancelAnimationFrame(raf)}};
    },
    unmount:function(){if(!state)return;state.raf();state.root.remove();PK.uncss('echelle');state=null}
  };
})();
