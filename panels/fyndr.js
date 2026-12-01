/* Fyndr panel: sort chips press down and re-sort five sample offers. All stores and prices are illustrative. */
(function(){
  window.PANELS=window.PANELS||{};
  var state=null;
  var OFFERS=[
    {s:'Store B',p:1149,m:1499},{s:'Store D',p:1299,m:1799},{s:'Store A',p:999,m:1999},{s:'Store E',p:1399,m:1599},{s:'Store C',p:1099,m:1399}
  ];
  function inr(n){return '₹'+n.toLocaleString('en-IN')}
  window.PANELS.fyndr={
    mount:function(host,project){
      PK.css('fyndr',
      '.pk-f{background:#FFF7E6;color:#111;border-radius:8px;padding:14px;font:500 14px/1.35 Inter,system-ui,sans-serif}'+
      '.pk-f .chips{display:flex;flex-wrap:wrap;gap:8px;margin-bottom:12px}'+
      '.pk-f .chip{font:700 13px "Space Grotesk",Inter,sans-serif;background:#FFF7E6;color:#111;border:2px solid #111;border-radius:999px;padding:8px 14px;min-height:40px;cursor:pointer;box-shadow:4px 4px 0 #111;transition:transform .12s,box-shadow .12s,background .12s;display:inline-flex;align-items:center;gap:6px}'+
      '.pk-f .chip:active{transform:translate(2px,2px);box-shadow:2px 2px 0 #111}'+
      '.pk-f .chip[aria-pressed="true"]{background:#7C3AED;color:#fff}'+
      '.pk-f .chip[aria-pressed="true"]::before{content:"✓"}'+
      '.pk-f .list{display:flex;flex-direction:column;gap:10px}'+
      '.pk-f .card{position:relative;display:grid;grid-template-columns:1fr auto;gap:2px 12px;align-items:center;background:#fff;border:2px solid #111;border-radius:12px;padding:10px 12px;box-shadow:4px 4px 0 #111}'+
      '.pk-f .card.best{box-shadow:4px 4px 0 #FF3DA1,6px 6px 0 #111}'+
      '.pk-f .card .st{font:700 12px "Space Grotesk",sans-serif;letter-spacing:.06em;text-transform:uppercase}'+
      '.pk-f .card .pr{font:700 24px "Space Grotesk",sans-serif;grid-row:1/3;grid-column:2;text-align:right}'+
      '.pk-f .card .mrp{font-size:12px;color:#555}.pk-f .card .mrp s{margin-right:6px}'+
      '.pk-f .off{display:inline-block;background:#B6F24A;border:1.5px solid #111;border-radius:999px;padding:0 8px;font:700 11px "Space Grotesk",sans-serif}'+
      '.pk-f .tab{position:absolute;right:12px;top:-12px;background:#FFD93D;border:2px solid #111;border-radius:6px;padding:0 8px;font:700 10px "Space Grotesk",sans-serif;letter-spacing:.08em}'+
      '.pk-f .fine{margin-top:12px;font:500 11px Inter,sans-serif;letter-spacing:.08em;text-transform:uppercase;color:#555}'+
      '@media (prefers-reduced-motion:reduce){.pk-f .chip{transition:none}}');
      var root=PK.el('div','pk-f');
      root.innerHTML='<div class="chips" role="group" aria-label="Sort sample offers"></div><div class="list"></div><div class="fine">Sample offers · illustrative prices</div>';
      host.appendChild(root);
      var chipsEl=root.querySelector('.chips'),list=root.querySelector('.list');
      var MODES=[{k:'low',n:'Price: low to high'},{k:'high',n:'Price: high to low'},{k:'rel',n:'Relevance'}];
      var mode='rel',cards={};
      OFFERS.forEach(function(o){var off=Math.round((1-o.p/o.m)*100);var c=PK.el('div','card','<div class="st">'+o.s+'</div><div class="mrp"><s>'+inr(o.m)+'</s><span class="off">'+off+'% OFF</span></div><div class="pr">'+inr(o.p)+'</div>');cards[o.s]=c});
      var cheapest=OFFERS.reduce(function(a,b){return a.p<=b.p?a:b});
      cards[cheapest.s].classList.add('best');cards[cheapest.s].appendChild(PK.el('span','tab','BEST PRICE'));
      var chipBtns=MODES.map(function(m){var b=PK.el('button','chip',m.n);b.type='button';b.setAttribute('aria-pressed',String(m.k===mode));b.onclick=function(){setMode(m.k,true)};chipsEl.appendChild(b);return b});
      function order(){var a=OFFERS.slice();if(mode==='low')a.sort(function(x,y){return x.p-y.p});if(mode==='high')a.sort(function(x,y){return y.p-x.p});return a}
      function render(animate){
        var before={};if(animate&&!PK.reduced)Object.keys(cards).forEach(function(k){before[k]=cards[k].getBoundingClientRect().top});
        order().forEach(function(o){list.appendChild(cards[o.s])});
        if(animate&&!PK.reduced)Object.keys(cards).forEach(function(k){var d=before[k]-cards[k].getBoundingClientRect().top;if(d)cards[k].animate([{transform:'translateY('+d+'px)'},{transform:'translateY(0)'}],{duration:260,easing:'cubic-bezier(.2,.8,.2,1)'})});
      }
      function setMode(k,animate){mode=k;chipBtns.forEach(function(b,i){b.setAttribute('aria-pressed',String(MODES[i].k===k))});render(animate)}
      render(false);
      state={root:root};
    },
    unmount:function(){if(state){state.root.remove();PK.uncss('fyndr');state=null}}
  };
})();
