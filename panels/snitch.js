/* Snitch panel (unofficial concept): pull the zipper to open the jacket front onto the story. */
(function(){
  window.PANELS=window.PANELS||{};
  var state=null;
  window.PANELS.snitch={
    mount:function(host,project){
      PK.css('snitch',
      '.pk-z{position:relative;background:#000;border-radius:8px;overflow:hidden;touch-action:none;user-select:none;outline-offset:3px;cursor:grab}'+
      '.pk-z:active{cursor:grabbing}'+
      '.pk-z svg{display:block;width:100%;height:auto}'+
      '.pk-z .big{font:900 24px Inter,system-ui,sans-serif;fill:#fff;letter-spacing:-.02em}'+
      '.pk-z .it{font:italic 400 24px "Instrument Serif",Georgia,serif;fill:#E16E50}'+
      '.pk-z .tag{position:absolute;left:10px;top:8px;max-width:calc(50% - 24px);font:500 10px/1.5 Inter,sans-serif;letter-spacing:.14em;text-transform:uppercase;color:#aaa}'+
      '.pk-z .rst{position:absolute;right:10px;bottom:10px;background:transparent;color:#ddd;border:1px solid #666;border-radius:999px;padding:6px 12px;font:500 12px Inter,sans-serif;cursor:pointer}');
      var W=460,H=300,cx=W/2;
      var root=PK.el('div','pk-z');
      root.tabIndex=0;root.setAttribute('role','slider');root.setAttribute('aria-label','Pull the zipper');root.setAttribute('aria-valuemin','0');root.setAttribute('aria-valuemax','100');root.setAttribute('aria-valuenow','0');
      root.innerHTML='<svg viewBox="0 0 '+W+' '+H+'" aria-hidden="true">'+
        '<defs><radialGradient id="pkzg" cx="50%" cy="38%" r="75%"><stop offset="0" stop-color="#F4EEEE"/><stop offset=".22" stop-color="#E16E50"/><stop offset="1" stop-color="#5a1c10"/></radialGradient>'+
        '<pattern id="pkzw" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="6" height="6" fill="#0b0b0c"/><rect width="2" height="6" fill="#1c1c1f"/></pattern>'+
        '<linearGradient id="pkzt" x1="0" x2="1"><stop offset="0" stop-color="#E16E50"/><stop offset="1" stop-color="#F4EEEE"/></linearGradient></defs>'+
        '<rect width="'+W+'" height="'+H+'" fill="url(#pkzg)"/>'+
        '<g id="pkz-txt"><text class="big" x="'+cx+'" y="68" text-anchor="middle">No middleman.</text><text class="it" x="'+cx+'" y="98" text-anchor="middle">Straight to you.</text></g>'+
        '<polygon id="pkz-l" fill="url(#pkzw)"/><polygon id="pkz-r" fill="url(#pkzw)"/>'+
        '<g id="pkz-edge" stroke="#2b2b2e" stroke-width="2" fill="none"></g>'+
        '<g id="pkz-teeth"></g>'+
        '<g id="pkz-pull"><rect x="-9" y="-6" width="18" height="30" rx="5" fill="url(#pkzt)" stroke="#2b2b2e"/><text x="0" y="14" text-anchor="middle" font-family="Instrument Serif,Georgia,serif" font-style="italic" font-size="18" fill="#17140d">S</text></g>'+
        '</svg><span class="tag">Unofficial concept · Sample</span><button class="rst" type="button">Zip up</button>';
      host.appendChild(root);
      var L=root.querySelector('#pkz-l'),R=root.querySelector('#pkz-r'),teeth=root.querySelector('#pkz-teeth'),edge=root.querySelector('#pkz-edge'),pull=root.querySelector('#pkz-pull'),txt=root.querySelector('#pkz-txt');
      var t=0,target=0,raf=0;
      function paint(){
        var yp=Math.max(0.0001,t*H),k=1.5;
        var w0=yp*k/2;
        L.setAttribute('points','0,0 '+(cx-w0)+',0 '+cx+','+yp+' '+cx+','+H+' 0,'+H);
        R.setAttribute('points',W+',0 '+(cx+w0)+',0 '+cx+','+yp+' '+cx+','+H+' '+W+','+H);
        edge.innerHTML='<path d="M'+(cx-w0)+' 0 L'+cx+' '+yp+' L'+cx+' '+H+'"/><path d="M'+(cx+w0)+' 0 L'+cx+' '+yp+'"/>';
        /* teeth: closed part (centre, below the pull) and the two open edges (above) */
        var s='';
        var step=7;
        for(var y=yp;y<H;y+=step){var j=((y/step)|0)%2;s+='<rect x="'+(cx-(j?5:1))+'" y="'+y+'" width="6" height="3.4" rx="1" fill="'+(j?'#E16E50':'#F4EEEE')+'"/>'}
        /* open edges drawn as dashed strokes (cheap and crisp) */
        s+='<path d="M'+(cx-w0)+' 0 L'+cx+' '+yp+'" stroke="#E16E50" stroke-width="6" stroke-dasharray="5 3" fill="none"/>'+
           '<path d="M'+(cx+w0)+' 0 L'+cx+' '+yp+'" stroke="#F4EEEE" stroke-width="6" stroke-dasharray="5 3" fill="none"/>';
        teeth.innerHTML=s;
        var sw=Math.sin(t*Math.PI*6)*9*(1-t);
        pull.setAttribute('transform','translate('+cx+' '+(yp+6)+') rotate('+sw.toFixed(2)+')');
        txt.style.opacity=Math.min(1,Math.max(0,(t-0.55)/0.35)).toFixed(3);
        root.setAttribute('aria-valuenow',Math.round(t*100));
        root.setAttribute('aria-valuetext',t>0.85?'Open: No middleman. Straight to you.':Math.round(t*100)+' percent open');
      }
      function loop(){var d=target-t;if(Math.abs(d)<0.002||PK.reduced){t=target;paint();raf=0;return}t+=d*0.22;paint();raf=requestAnimationFrame(loop)}
      function go(v){target=Math.max(0,Math.min(1,v));if(!raf)raf=requestAnimationFrame(loop)}
      var drag=false;
      function fromPointer(e){var r=root.getBoundingClientRect();go((e.clientY-r.top)/r.height)}
      root.addEventListener('pointerdown',function(e){if(e.target.closest('.rst'))return;drag=true;root.setPointerCapture&&root.setPointerCapture(e.pointerId);fromPointer(e)});
      root.addEventListener('pointermove',function(e){if(drag)fromPointer(e)});
      var up=function(){drag=false};root.addEventListener('pointerup',up);root.addEventListener('pointercancel',up);
      root.addEventListener('keydown',function(e){var d=0;if(e.key==='ArrowDown'||e.key==='ArrowRight')d=0.1;if(e.key==='ArrowUp'||e.key==='ArrowLeft')d=-0.1;if(e.key==='End'){e.preventDefault();go(1);return}if(e.key==='Home'){e.preventDefault();go(0);return}if(d){e.preventDefault();go(target+d)}});
      root.querySelector('.rst').onclick=function(){go(0);root.focus()};
      paint();
      state={root:root,stop:function(){cancelAnimationFrame(raf)}};
    },
    unmount:function(){if(state){state.stop();state.root.remove();PK.uncss('snitch');state=null}}
  };
})();
