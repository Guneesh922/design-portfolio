/* Coca-Cola: New Coke panel (unofficial): drop a coin and the glass counts up from 1886 to 1985, then the recipe changes. */
(function(){
  window.PANELS=window.PANELS||{};
  var state=null;
  function io(t){return t<.5?2*t*t:1-Math.pow(-2*t+2,2)/2}
  window.PANELS.coke={
    mount:function(host,project){
      PK.css('coke',
      '.pk-c{background:#1A0507;color:#FFF7E6;border-radius:8px;padding:14px;font:500 13px/1.4 Geist,"Inter",system-ui,sans-serif;display:grid;grid-template-columns:140px minmax(0,1fr);gap:14px;align-items:center;user-select:none}'+
      '@media (max-width:420px){.pk-c{grid-template-columns:1fr}}'+
      '.pk-c .mach{position:relative;height:210px;background:#B30F1F;border-radius:10px;border:2px solid #FFF7E6;touch-action:none}'+
      '.pk-c .slot{position:absolute;left:30px;right:30px;top:46px;height:10px;background:#1A0507;border-radius:5px;border:1.5px solid #FFF7E6}'+
      '.pk-c .coin{position:absolute;left:50%;bottom:16px;width:44px;height:44px;margin-left:-22px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#FFE9B5,#F0C27A 55%,#a8782f);border:2px solid #7a521c;cursor:grab;touch-action:none;box-shadow:0 3px 0 rgba(0,0,0,.35);display:flex;align-items:center;justify-content:center;font:800 11px Unbounded,Geist,sans-serif;color:#6b4814}'+
      '.pk-c .coin:active{cursor:grabbing}'+
      '.pk-c .mach small{position:absolute;left:0;right:0;top:14px;text-align:center;font:500 9px "Geist Mono",ui-monospace,monospace;letter-spacing:.14em;color:#FFF7E6}'+
      '.pk-c .gl{display:block;width:100%;max-width:230px;margin:0 auto}'+
      '.pk-c .yr{font:800 46px Unbounded,Geist,sans-serif;fill:#FFF3E4}'+
      '.pk-c .sb{font:500 9.5px "Geist Mono",ui-monospace,monospace;letter-spacing:.14em;fill:#FFF3E4;opacity:.8}'+
      '.pk-c .rw{display:flex;gap:10px;align-items:center;margin-top:8px;flex-wrap:wrap}'+
      '.pk-c button.drop{background:#F0C27A;color:#1A0507;border:0;border-radius:999px;padding:10px 16px;font:700 13px Geist,Inter,sans-serif;min-height:40px;cursor:pointer}'+
      '.pk-c .fine{font:500 9.5px "Geist Mono",ui-monospace,monospace;letter-spacing:.08em;text-transform:uppercase;color:#d8b9a8;margin-top:8px}');
      var root=PK.el('div','pk-c');
      var ticks='';for(var i=0;i<99;i++){var a=-Math.PI/2+i/99*Math.PI*2,r1=84,r2=(i%10===0)?97:92;ticks+='<line class="tk" x1="'+(100+Math.cos(a)*r1).toFixed(1)+'" y1="'+(100+Math.sin(a)*r1).toFixed(1)+'" x2="'+(100+Math.cos(a)*r2).toFixed(1)+'" y2="'+(100+Math.sin(a)*r2).toFixed(1)+'" stroke="rgba(255,243,228,.2)" stroke-width="2" stroke-linecap="round"/>'}
      root.innerHTML='<div class="mach"><small>COCA-COLA · NEW COKE</small><div class="slot"></div><div class="coin" role="button" tabindex="0" aria-label="Coin: drag it to the slot, or press Enter to drop it">5¢</div></div>'+
        '<div><svg class="gl" viewBox="0 0 200 200" role="img" aria-label="A glass seen from above, counting up from 1886"><circle cx="100" cy="100" r="76" fill="#2a0709" stroke="#FFF3E4" stroke-opacity=".5" stroke-width="2"/><g>'+ticks+'</g><text class="yr" x="100" y="108" text-anchor="middle">1886</text><text class="sb" x="100" y="128" text-anchor="middle">DROP A COIN</text><path class="ck" d="M52 70 L92 96 L84 118 L134 142" fill="none" stroke="#FFF3E4" stroke-width="3" stroke-linejoin="round" stroke-dasharray="140" stroke-dashoffset="140"/></svg>'+
        '<div class="rw"><button class="drop" type="button">Drop a coin</button><span class="fine">Sample piece</span></div><div class="fine">UNOFFICIAL · NOT AFFILIATED WITH THE COCA-COLA COMPANY</div></div>';
      host.appendChild(root);
      var coin=root.querySelector('.coin'),slot=root.querySelector('.slot'),btn=root.querySelector('.drop'),yr=root.querySelector('.yr'),sb=root.querySelector('.sb'),ck=root.querySelector('.ck'),tk=[].slice.call(root.querySelectorAll('.tk'));
      var running=false,raf=0;
      function paint(k,done){
        var n=Math.round(io(k)*99);
        tk.forEach(function(l,i){l.setAttribute('stroke',i<n?(done&&i===98?'#FF5A48':'#FFF3E4'):'rgba(255,243,228,.2)')});
        yr.textContent=done?'1985':String(1886+n);yr.setAttribute('fill',done?'#FF6A55':'#FFF3E4');
        sb.textContent=done?'THE RECIPE CHANGES':(n?n+' YEARS · SAME RECIPE':'DROP A COIN');
        ck.setAttribute('stroke-dashoffset',done?'0':'140');
      }
      function finish(){running=false;paint(1,true);coin.style.opacity='1'}
      function play(){
        if(running)return;running=true;coin.style.opacity='.35';
        if(PK.reduced){finish();return}
        var t0=performance.now(),LEN=2600;
        (function step(t){var k=Math.min(1,(t-t0)/LEN);paint(k,false);if(k<1){raf=requestAnimationFrame(step);return}
          var c0=performance.now();ck.style.transition='stroke-dashoffset .5s ease';finish();})(t0);
      }
      btn.onclick=play;
      coin.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();play()}});
      var drag=null;
      coin.addEventListener('pointerdown',function(e){if(running)return;drag={ox:e.clientX,oy:e.clientY};coin.setPointerCapture(e.pointerId)});
      coin.addEventListener('pointermove',function(e){if(!drag)return;coin.style.transform='translate('+(e.clientX-drag.ox)+'px,'+(e.clientY-drag.oy)+'px)'});
      coin.addEventListener('pointerup',function(e){
        if(!drag)return;var s=slot.getBoundingClientRect(),c=coin.getBoundingClientRect();drag=null;
        var cx=c.left+c.width/2,cy=c.top+c.height/2;coin.style.transform='';
        if(cx>s.left-10&&cx<s.right+10&&cy>s.top-24&&cy<s.bottom+24)play();
      });
      paint(0,false);
      state={root:root,stop:function(){cancelAnimationFrame(raf)}};
    },
    unmount:function(){if(state){state.stop();state.root.remove();PK.uncss('coke');state=null}}
  };
})();
