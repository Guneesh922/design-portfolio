/* Loom panel (early access): switch between Manual + Assist and Generate. Sample content only. */
(function(){
  window.PANELS=window.PANELS||{};
  var state=null;
  var COL=['#ff7a45','#5aa3ff','#4ade80','#b39bff'];
  window.PANELS.loom={
    mount:function(host,project){
      PK.css('loom',
      '.pk-l{background:#0a0a0b;color:#ECEBE7;border-radius:8px;padding:12px;font:400 13px/1.4 Geist,Inter,system-ui,sans-serif}'+
      '.pk-l .sw{display:inline-flex;background:#17171a;border:1px solid #2a2a30;border-radius:999px;padding:3px;gap:2px}'+
      '.pk-l .sw button{font:500 12px Geist,Inter,sans-serif;white-space:nowrap;background:transparent;color:#9b9ba3;border:0;border-radius:999px;padding:8px 14px;min-height:36px;cursor:pointer;display:inline-flex;align-items:center;gap:6px}'+
      '.pk-l .sw button[aria-selected="true"]{background:#1f1f24;color:#ECEBE7}'+
      '.pk-l .sw button[aria-selected="true"] i{background:#ff7a45}.pk-l .sw i{width:7px;height:7px;border-radius:50%;background:#555;display:inline-block}'+
      '.pk-l .view{margin-top:12px;border:1px solid #232328;border-radius:8px;overflow:hidden;background:#0a0a0b}'+
      '.pk-l svg{display:block;width:100%;height:auto}'+
      '.pk-l .tools{display:flex;gap:6px;padding:8px;border-top:1px solid #232328;flex-wrap:wrap;align-items:center}'+
      '.pk-l .tool{font:500 12px Geist,Inter,sans-serif;background:#17171a;color:#ECEBE7;border:1px solid #2a2a30;border-radius:6px;padding:6px 10px;white-space:nowrap}'+
      '.pk-l .hnt{margin-left:auto;color:#ff7a45;font-size:12px;white-space:nowrap}'+
      '.pk-l .prompt{margin:10px;border:1px solid #2a2a30;border-radius:8px;padding:10px 12px;background:#111114;color:#cfcfd4}'+
      '.pk-l .prompt small{display:block;color:#7b7b84;font:500 10px Geist,sans-serif;letter-spacing:.1em;text-transform:uppercase;margin-bottom:4px}'+
      '.pk-l .vars{display:grid;grid-template-columns:repeat(4,1fr);gap:8px;padding:0 10px 10px}'+
      '.pk-l .vars svg{background:#0e0e11;border:1px solid #232328;border-radius:6px}'+
      '.pk-l .weft{stroke-dasharray:60;animation:pkl-w 2.4s ease-in-out infinite alternate}'+
      '@keyframes pkl-w{from{stroke-dashoffset:60}to{stroke-dashoffset:0}}'+
      '.pk-l .fine{margin-top:10px;font:500 10px Geist,sans-serif;letter-spacing:.12em;text-transform:uppercase;color:#7b7b84}'+
      '@media (prefers-reduced-motion:reduce){.pk-l .weft{animation:none;stroke-dashoffset:0}}');
      var root=PK.el('div','pk-l');
      root.innerHTML='<div class="sw" role="tablist" aria-label="Mode"><button role="tab" id="pkl-t1" aria-selected="true"><i></i>Manual + Assist</button><button role="tab" id="pkl-t2" aria-selected="false"><i></i>Generate</button></div><div class="view" role="tabpanel" aria-live="polite"></div><div class="fine">Early access · sample workspace</div>';
      host.appendChild(root);
      var view=root.querySelector('.view'),t1=root.querySelector('#pkl-t1'),t2=root.querySelector('#pkl-t2');
      function grid(){var s='';for(var i=-6;i<=6;i++){s+='<line x1="'+(230+i*38)+'" y1="110" x2="'+(230+i*88)+'" y2="210" stroke="#26262c" stroke-width="1"/>'}for(var j=0;j<6;j++){var y=110+j*j*3.6+j*8;s+='<line x1="0" x2="460" y1="'+y+'" y2="'+y+'" stroke="#26262c" stroke-width="1"/>'}return s}
      function manual(){
        view.innerHTML='<svg viewBox="0 0 460 210" role="img" aria-label="A cube on a grid with axes"><defs><radialGradient id="pklg" cx="50%" cy="80%" r="50%"><stop offset="0" stop-color="#ff7a45" stop-opacity=".35"/><stop offset="1" stop-color="#ff7a45" stop-opacity="0"/></radialGradient></defs><rect width="460" height="210" fill="#0a0a0b"/><rect y="90" width="460" height="120" fill="url(#pklg)"/>'+grid()+
          '<line x1="230" y1="165" x2="330" y2="190" stroke="#ef4444" stroke-width="2"/><line x1="230" y1="165" x2="140" y2="190" stroke="#3b82f6" stroke-width="2"/>'+
          '<polygon points="230,70 280,92 230,114 180,92" fill="#2a2a30" stroke="#ECEBE7" stroke-width="1.5"/><polygon points="180,92 230,114 230,170 180,148" fill="#1d1d22" stroke="#ECEBE7" stroke-width="1.5"/><polygon points="280,92 230,114 230,170 280,148" fill="#17171a" stroke="#ECEBE7" stroke-width="1.5"/></svg>'+
          '<div class="tools"><span class="tool">Sketch</span><span class="tool">Extrude</span><span class="tool">Fillet</span><span class="hnt">Assist: try a fillet on this edge</span></div>';
      }
      function generate(){
        var v='';COL.forEach(function(c){var w='';for(var i=0;i<7;i++)w+='<line x1="'+(12+i*11)+'" x2="'+(12+i*11)+'" y1="6" y2="64" stroke="#3a3a42" stroke-width="1.4"/>';
          v+='<svg viewBox="0 0 90 70" aria-hidden="true">'+w+'<path class="weft" d="M8 '+(26+Math.random()*0)+' H82" stroke="'+c+'" stroke-width="3" fill="none"/><path class="weft" style="animation-delay:.5s" d="M8 42 H82" stroke="'+c+'" stroke-width="3" fill="none"/><circle cx="46" cy="34" r="5" fill="'+c+'"/></svg>'});
        view.innerHTML='<div class="prompt"><small>Describe the part</small>a bracket with two mounting holes</div><div class="vars">'+v+'</div>';
      }
      function sel(m){var a=m==='manual';t1.setAttribute('aria-selected',String(a));t2.setAttribute('aria-selected',String(!a));view.setAttribute('aria-labelledby',a?'pkl-t1':'pkl-t2');a?manual():generate()}
      t1.onclick=function(){sel('manual')};t2.onclick=function(){sel('gen')};
      root.querySelector('.sw').addEventListener('keydown',function(e){if(e.key==='ArrowRight'){t2.focus();sel('gen')}if(e.key==='ArrowLeft'){t1.focus();sel('manual')}});
      sel('manual');
      state={root:root};
    },
    unmount:function(){if(state){state.root.remove();PK.uncss('loom');state=null}}
  };
})();
