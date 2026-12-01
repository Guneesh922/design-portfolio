/* Blue Patch Initiative panel: the animation in a designed player with chapter marks. Animation only, not a website. */
(function(){
  window.PANELS=window.PANELS||{};
  var state=null;
  var CH=[
    {n:'Natural basin',a:0,b:0.06},{n:'Filled in',a:0.06,b:0.2245},{n:'Runoff',a:0.2245,b:0.3812},{n:'Survey',a:0.3812,b:0.5378},
    {n:'Excavation',a:0.5378,b:0.7023},{n:'Planting',a:0.7023,b:0.8512,planned:true},{n:'First monsoon',a:0.8512,b:1,planned:true}
  ];
  var LEN=25200;
  /* drawn icons: the text symbols turn into emoji on some touch devices */
  var svg=function(d){return '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+d+'"/></svg>'};
  var ICON={play:svg('M8.5 5.9c0-.8.9-1.3 1.6-.9l9.2 5.9c.7.4.7 1.4 0 1.8l-9.2 5.9c-.7.4-1.6-.1-1.6-.9z'),pause:svg('M6.5 5h3.4v14H6.5zM14.1 5h3.4v14h-3.4z')};
  window.PANELS.bluepatch={
    mount:function(host,project){
      PK.css('bluepatch',
      '.pk-b{background:#1B263B;color:#E0E1DD;border-radius:8px;overflow:hidden;font:400 13px/1.4 "Hanken Grotesk","Inter",system-ui,sans-serif}'+
      '.pk-b .scr{position:relative;aspect-ratio:16/10;overflow:hidden;background:#E0E1DD}'+
      '.pk-b iframe{position:absolute;left:0;top:0;width:1440px;height:900px;border:0;transform-origin:0 0;pointer-events:none}'+
      '.pk-b .bar{display:flex;align-items:center;gap:10px;padding:10px 12px}'+
      '.pk-b button.pp{width:40px;height:40px;border-radius:50%;border:1.5px solid #E0E1DD;background:transparent;color:#E0E1DD;cursor:pointer;flex:none;padding:0;display:grid;place-items:center;-webkit-tap-highlight-color:transparent}'+
      '.pk-b button.pp svg{width:18px;height:18px;fill:currentColor}'+
      '.pk-b .tr{position:relative;flex:1;height:36px;cursor:pointer;touch-action:none}'+
      '.pk-b .tr::before{content:"";position:absolute;left:0;right:0;top:50%;height:4px;margin-top:-2px;background:rgba(224,225,221,.25);border-radius:2px}'+
      '.pk-b .fl{position:absolute;left:0;top:50%;height:4px;margin-top:-2px;background:#E0E1DD;border-radius:2px;width:0}'+
      '.pk-b .mk{position:absolute;top:50%;width:14px;height:28px;margin:-14px 0 0 -7px;border:0;background:none;padding:0;cursor:pointer;display:flex;justify-content:center;align-items:center}'+
      '.pk-b .mk::after{content:"";width:3px;height:14px;background:#E0E1DD;border-radius:2px;opacity:.8}'+
      '.pk-b .mk.pl::after{background:repeating-linear-gradient(#E0E1DD 0 3px,transparent 3px 5px)}'+
      '.pk-b .mk.on::after{background:#fff;height:20px;opacity:1}'+
      '.pk-b .now{padding:0 12px 12px;display:flex;justify-content:space-between;gap:12px;font-weight:500}'+
      '.pk-b .now span:last-child{opacity:.7;font-size:11px;letter-spacing:.1em;text-transform:uppercase}');
      var root=PK.el('div','pk-b');
      root.innerHTML='<div class="scr"><iframe title="Blue Patch animation" tabindex="-1"></iframe></div><div class="bar"><button class="pp" aria-label="Play">'+ICON.play+'</button><div class="tr" role="slider" tabindex="0" aria-label="Animation position" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0"><div class="fl"></div></div></div><div class="now"><span class="cn"></span><span>Animation only</span></div>';
      host.appendChild(root);
      var scr=root.querySelector('.scr'),f=root.querySelector('iframe'),pp=root.querySelector('.pp'),tr=root.querySelector('.tr'),fl=root.querySelector('.fl'),cn=root.querySelector('.cn');
      function fit(){f.style.transform='scale('+(scr.clientWidth/1440)+')'}fit();var ro=new ResizeObserver(fit);ro.observe(scr);
      var sc=null,p=0,playing=false,last=0,raf=0;
      CH.forEach(function(c){var b=PK.el('button','mk'+(c.planned?' pl':''));b.style.left=(c.a*100)+'%';b.setAttribute('aria-label',c.n+(c.planned?' (planned)':''));b.onclick=function(e){e.stopPropagation();set(c.a+0.001)};tr.appendChild(b)});
      var mks=[].slice.call(tr.querySelectorAll('.mk'));
      function paint(){
        if(sc)try{sc.seek(p)}catch(e){}
        fl.style.width=(p*100)+'%';tr.setAttribute('aria-valuenow',Math.round(p*100));
        var idx=0;CH.forEach(function(c,i){if(p>=c.a)idx=i});
        cn.textContent=CH[idx].n+(CH[idx].planned?' · Planned':'');
        mks.forEach(function(m,i){m.classList.toggle('on',i===idx)});
      }
      function set(v){p=Math.max(0,Math.min(1,v));paint()}
      function tick(t){if(!playing)return;p+=Math.max(0,t-last)/LEN;last=t;if(p>=1){p=1;stop();paint();return}var r=scr.getBoundingClientRect();if(r.bottom>0&&r.top<innerHeight)paint();raf=requestAnimationFrame(tick)}
      function play(){if(p>=1)p=0;playing=true;pp.innerHTML=ICON.pause;pp.setAttribute('aria-label','Pause');last=performance.now();raf=requestAnimationFrame(tick)}
      function stop(){playing=false;cancelAnimationFrame(raf);pp.innerHTML=ICON.play;pp.setAttribute('aria-label','Play')}
      pp.onclick=function(){playing?stop():play()};
      function fromPtr(e){var r=tr.getBoundingClientRect();set((e.clientX-r.left)/r.width)}
      var drag=false;tr.addEventListener('pointerdown',function(e){drag=true;tr.setPointerCapture&&tr.setPointerCapture(e.pointerId);stop();fromPtr(e)});
      tr.addEventListener('pointermove',function(e){if(drag)fromPtr(e)});tr.addEventListener('pointerup',function(){drag=false});
      tr.addEventListener('keydown',function(e){var d=e.key==='ArrowRight'?0.02:e.key==='ArrowLeft'?-0.02:0;if(d){e.preventDefault();stop();set(p+d)}if(e.key===' '){e.preventDefault();pp.click()}});
      f.onload=function(){var s=f.contentWindow.scene;Promise.resolve(s&&s.ready).then(function(){if(!state||state.root!==root)return;sc=s;fit();set(PK.reduced?0.2:0.07);if(!PK.reduced)play()})};
      f.src='scenes/scene-06.html';
      state={root:root,stop:function(){stop();ro.disconnect()}};
    },
    unmount:function(){if(state){state.stop();state.root.remove();PK.uncss('bluepatch');state=null}}
  };
})();
