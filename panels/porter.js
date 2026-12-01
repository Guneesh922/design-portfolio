/* Porter panel (unofficial concept): pick one of four kinds of move and the street responds. */
(function(){
  window.PANELS=window.PANELS||{};
  var state=null;
  var MOVES=[
    {k:'send',n:'Send something',short:'SEND',s:'A few items, across the city',end:'DELIVERED'},
    {k:'home',n:'Move a home',short:'MOVE A HOME',s:'Packing, labour, a whole flat',end:'MOVED IN'},
    {k:'biz',n:'Ship for my business',short:'BUSINESS',s:'The same runs, every day',end:'AGAIN TOMORROW'},
    {k:'city',n:'Send to another city',short:'ANOTHER CITY',s:'Parcels, city to city',end:'ANOTHER CITY'}
  ];
  var ART={
    send:'<rect x="-16" y="-22" width="32" height="22" fill="#d9c7a3" stroke="#1A1A1A" stroke-width="2"/><path d="M-16 -22 L0 -12 L16 -22" fill="none" stroke="#1A1A1A" stroke-width="2"/>',
    home:'<rect x="-22" y="-26" width="44" height="26" fill="#e6dccb" stroke="#1A1A1A" stroke-width="2"/><path d="M-26 -26 L0 -46 L26 -26 Z" fill="#c9b79a" stroke="#1A1A1A" stroke-width="2"/><rect x="-5" y="-14" width="10" height="14" fill="#1A1A1A"/>',
    biz:'<rect x="-20" y="-16" width="26" height="16" fill="#d9c7a3" stroke="#1A1A1A" stroke-width="2"/><rect x="-6" y="-32" width="26" height="16" fill="#e6dccb" stroke="#1A1A1A" stroke-width="2"/><rect x="2" y="-16" width="20" height="16" fill="#d9c7a3" stroke="#1A1A1A" stroke-width="2"/>',
    city:'<path d="M-24 -14 L22 -22 L-6 -10 L-10 -2 L-14 -10 Z" fill="#fff" stroke="#1A1A1A" stroke-width="2" stroke-linejoin="round"/><path d="M-6 -10 L22 -22" stroke="#1A1A1A" stroke-width="2"/>'
  };
  window.PANELS.porter={
    mount:function(host,project){
      PK.css('porter',
      '.pk-p{background:#EFEAE1;color:#1A1A1A;border-radius:8px;padding:12px;font:400 14px/1.4 "Inter",system-ui,sans-serif}'+
      '.pk-p svg{display:block;width:100%;height:auto;border-radius:6px;background:linear-gradient(#EFEAE1,#FFFDF8)}'+
      '.pk-p .g{transition:opacity .35s}'+
      '.pk-p .lbl{font:600 10px "IBM Plex Mono",ui-monospace,monospace;letter-spacing:.1em;text-transform:uppercase;fill:#1A1A1A;transition:fill .25s}'+
      '.pk-p .on .lbl{fill:#1B4DE4}'+
      '.pk-p .opts{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:10px}'+
      '@media (max-width:420px){.pk-p .opts{grid-template-columns:1fr}}'+
      '.pk-p button{font:inherit;text-align:left;background:#fff;border:1.5px solid #1A1A1A;border-radius:8px;padding:10px 12px;min-height:48px;cursor:pointer;display:block}'+
      '.pk-p button b{display:block;font-weight:600}.pk-p button span{display:block;font-size:12px;color:#555}'+
      '.pk-p button[aria-pressed="true"]{border-color:#1B4DE4;box-shadow:inset 0 0 0 1px #1B4DE4;color:#1B4DE4}'+
      '.pk-p .st{margin-top:8px;font:600 11px "IBM Plex Mono",monospace;letter-spacing:.1em;text-transform:uppercase;color:#1B4DE4;min-height:16px}'+
      '.pk-p .tag{float:right;font:500 10px Inter,sans-serif;letter-spacing:.12em;text-transform:uppercase;color:#777}'+
      '@media (prefers-reduced-motion:reduce){.pk-p .g,.pk-p .lbl{transition:none}}');
      var root=PK.el('div','pk-p');
      var xs=[60,160,260,360];
      var svg='<svg viewBox="0 0 420 170" role="img" aria-label="A street with four kinds of move">'+
        '<rect x="0" y="118" width="420" height="52" fill="#d9d2c2"/><line x1="0" y1="118" x2="420" y2="118" stroke="#1A1A1A" stroke-width="2"/>'+
        '<path id="pkp-route" d="M30 150 H390" stroke="#1B4DE4" stroke-width="3" stroke-dasharray="6 6" fill="none" opacity="0"/>';
      for(var s=0;s<12;s++){svg+='<rect x="'+(s*37+4)+'" y="'+(60-((s*17)%34))+'" width="30" height="'+(58+((s*17)%34))+'" fill="#e3dccd" stroke="#bdb5a3"/>'}
      MOVES.forEach(function(m,i){svg+='<g class="g" data-k="'+m.k+'" transform="translate('+xs[i]+' 116)">'+ART[m.k]+'<text class="lbl" y="30" text-anchor="middle">'+m.short+'</text></g>'});
      svg+='</svg>';
      root.innerHTML='<span class="tag">Unofficial concept · Sample</span>'+svg+'<div class="opts"></div><div class="st" aria-live="polite"></div>';
      host.appendChild(root);
      var opts=root.querySelector('.opts'),st=root.querySelector('.st'),route=root.querySelector('#pkp-route');
      var groups=[].slice.call(root.querySelectorAll('.g')),btns=[];
      MOVES.forEach(function(m){var b=PK.el('button',null,'<b>'+m.n+'</b><span>'+m.s+'</span>');b.setAttribute('aria-pressed','false');b.onclick=function(){pick(m.k)};opts.appendChild(b);btns.push(b)});
      var cur=null;
      function pick(k){
        cur=k;
        groups.forEach(function(g){var on=g.dataset.k===k;g.style.opacity=on?'1':'.22';g.classList.toggle('on',on)});
        btns.forEach(function(b,i){b.setAttribute('aria-pressed',String(MOVES[i].k===k))});
        route.setAttribute('opacity','1');route.style.strokeDashoffset=PK.reduced?0:40;if(!PK.reduced){route.animate([{strokeDashoffset:40},{strokeDashoffset:0}],{duration:600,fill:'forwards'})}
        st.textContent=MOVES.filter(function(m){return m.k===k})[0].end;
      }
      state={root:root};
    },
    unmount:function(){if(state){state.root.remove();PK.uncss('porter');state=null}}
  };
})();
