/* Alumni Connect panel (concept): filter sample alumni cards. Names are invented samples. */
(function(){
  window.PANELS=window.PANELS||{};
  var state=null;
  var ALUMS=[
    {n:'Asha M.',y:'14',f:'Design'},{n:'Ravi K.',y:'12',f:'Engineering'},{n:'Meera S.',y:'16',f:'Business'},{n:'Dev P.',y:'15',f:'Design'},
    {n:'Isha T.',y:'11',f:'Engineering'},{n:'Kabir N.',y:'17',f:'Business'},{n:'Naina R.',y:'13',f:'Design'},{n:'Arjun V.',y:'18',f:'Engineering'}
  ];
  var FIELDS=['All','Design','Engineering','Business'];
  window.PANELS.alumni={
    mount:function(host,project){
      PK.css('alumni',
      '.pk-a{background:#FFFCEF;color:#0A0A0A;border-radius:8px;padding:14px;font:500 14px/1.35 "Inter Tight",Inter,system-ui,sans-serif}'+
      '.pk-a .top{display:flex;flex-wrap:wrap;gap:8px;align-items:center}'+
      '.pk-a .chip{font:600 13px "Inter Tight",Inter,sans-serif;background:#FFFCEF;color:#0A0A0A;border:1.5px solid #0A0A0A;border-radius:999px;padding:8px 14px;min-height:40px;cursor:pointer;box-shadow:3px 3px 0 #0A0A0A;transition:transform .12s,box-shadow .12s}'+
      '.pk-a .chip:active{transform:translate(2px,2px);box-shadow:1px 1px 0 #0A0A0A}'+
      '.pk-a .chip[aria-pressed="true"]{background:#ffc602}'+
      '.pk-a .count{margin:12px 0 10px;font:500 12px "Inter Tight",sans-serif;letter-spacing:.06em;text-transform:uppercase;color:#4A4A4A}'+
      '.pk-a .grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}'+
      '.pk-a .card{display:flex;gap:10px;align-items:center;background:#FFFCEF;border:1.5px solid #0A0A0A;border-radius:10px;padding:10px;box-shadow:4px 4px 0 #0A0A0A;transition:opacity .25s,transform .25s}'+
      '.pk-a .card.off{display:none}'+
      '.pk-a .av{width:38px;height:38px;flex:none;background:#ffc602;border:1.5px solid #0A0A0A;display:flex;align-items:center;justify-content:center;font:700 15px "Newsreader","Fraunces",Georgia,serif}'+
      '.pk-a .nm{font:700 15px "Newsreader","Fraunces",Georgia,serif;line-height:1.1}'+
      '.pk-a .mt{font-size:12px;color:#4A4A4A}.pk-a .yr{display:inline-block;border:1.5px solid #0A0A0A;border-radius:999px;padding:0 7px;margin-right:6px;font-weight:700;color:#0A0A0A}'+
      '.pk-a .fine{margin-top:12px;font:500 10.5px "Inter Tight",sans-serif;letter-spacing:.1em;text-transform:uppercase;color:#4A4A4A}'+
      '@media (max-width:420px){.pk-a .grid{grid-template-columns:1fr}}'+
      '@media (prefers-reduced-motion:reduce){.pk-a .chip,.pk-a .card{transition:none}}');
      var root=PK.el('div','pk-a');
      root.innerHTML='<div class="top" role="group" aria-label="Filter sample alumni by field"></div><div class="count" aria-live="polite"></div><div class="grid"></div><div class="fine">Concept · sample profiles, invented names</div>';
      host.appendChild(root);
      var top=root.querySelector('.top'),count=root.querySelector('.count'),grid=root.querySelector('.grid');
      var cur='All';
      var chips=FIELDS.map(function(f){var b=PK.el('button','chip',f);b.type='button';b.onclick=function(){cur=f;paint()};top.appendChild(b);return b});
      var cards=ALUMS.map(function(a){var c=PK.el('div','card','<div class="av" aria-hidden="true">'+a.n.charAt(0)+'</div><div><div class="nm">'+a.n+'</div><div class="mt"><span class="yr">\''+a.y+'</span>'+a.f+'</div></div>');grid.appendChild(c);return c});
      function paint(){
        var shown=0;
        ALUMS.forEach(function(a,i){var on=cur==='All'||a.f===cur;cards[i].classList.toggle('off',!on);if(on)shown++});
        chips.forEach(function(b,i){b.setAttribute('aria-pressed',String(FIELDS[i]===cur))});
        count.textContent='Showing '+shown+' of '+ALUMS.length+' sample alumni';
      }
      paint();
      state={root:root};
    },
    unmount:function(){if(state){state.root.remove();PK.uncss('alumni');state=null}}
  };
})();
