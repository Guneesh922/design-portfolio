/* Sublevo panel: a 3D stack of papers fans out by subject. */
(function(){
  window.PANELS=window.PANELS||{};
  var state=null;
  var SUB=[{k:'Physics',c:'#3B4CA8',a:-34},{k:'Chemistry',c:'#9F531F',a:0},{k:'Maths',c:'#1D6355',a:34}];
  window.PANELS.sublevo={
    mount:function(host,project){
      PK.css('sublevo',
      '.pk-s{background:#F3F3F3;color:#171C22;border-radius:8px;padding:12px;font:400 14px/1.4 "Inter",system-ui,sans-serif;position:relative}'+
      '.pk-s .stage{height:250px;perspective:900px;display:flex;align-items:flex-end;justify-content:center;overflow:hidden}'+
      '.pk-s .desk{position:relative;width:150px;height:200px;transform-style:preserve-3d;transform:rotateX(54deg) translateY(-8px)}'+
      '.pk-s .sheet{position:absolute;left:0;top:0;width:150px;height:200px;background:#FBFCFA;border:1px solid #c9cdc8;border-radius:2px;transform-origin:50% 100%;transition:transform .7s cubic-bezier(.2,.8,.2,1),opacity .35s,filter .35s;box-shadow:0 1px 0 rgba(0,0,0,.05)}'+
      '.pk-s .sheet i{position:absolute;left:14px;right:14px;height:2px;background:#d9dcd8;border-radius:1px}'+
      '.pk-s .sheet b{position:absolute;left:0;top:0;bottom:0;width:6px}'+
      '.pk-s .sheet em{position:absolute;left:16px;top:14px;font:600 15px "Fraunces",Georgia,serif;font-style:normal;color:#171C22}'+
      '.pk-s .rw{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin-top:10px}'+
      '.pk-s button{font:inherit;font-weight:500;border-radius:999px;border:1.5px solid #171C22;background:transparent;color:#171C22;padding:8px 14px;min-height:40px;cursor:pointer}'+
      '.pk-s button[aria-pressed="true"]{background:#171C22;color:#F3F3F3}'+
      '.pk-s .chip{display:inline-flex;align-items:center;gap:8px}'+
      '.pk-s .chip i{width:10px;height:10px;border-radius:50%;display:inline-block}'+
      '.pk-s .tag{margin-left:auto;font:500 10px "Inter",sans-serif;letter-spacing:.12em;text-transform:uppercase;color:#4A555F}'+
      '@media (prefers-reduced-motion:reduce){.pk-s .sheet{transition:none}}');
      var root=PK.el('div','pk-s');
      var stage=PK.el('div','stage'),desk=PK.el('div','desk');stage.appendChild(desk);
      var sheets=[];
      SUB.forEach(function(s,si){for(var i=0;i<6;i++){
        var d=PK.el('div','sheet','<b style="background:'+s.c+'"></b>'+(i===5?'<em>'+s.k+'</em>':'')+'<i style="top:'+(i===5?50:34)+'px"></i><i style="top:'+(i===5?66:52)+'px;right:40px"></i><i style="top:'+(i===5?82:70)+'px"></i><i style="top:'+(i===5?98:88)+'px;right:60px"></i>');
        d.dataset.g=si;d.dataset.i=i;desk.appendChild(d);sheets.push(d)}});
      var row=PK.el('div','rw');
      var fan=PK.el('button',null,'Fan out');fan.setAttribute('aria-pressed','false');row.appendChild(fan);
      var chips=SUB.map(function(s,si){var b=PK.el('button','chip','<i style="background:'+s.c+'"></i>'+s.k);b.setAttribute('aria-pressed','false');b.dataset.g=si;row.appendChild(b);return b});
      row.appendChild(PK.el('span','tag','Sample sheets'));
      root.appendChild(stage);root.appendChild(row);host.appendChild(root);
      var fanned=false,focusG=-1;
      function paint(){
        sheets.forEach(function(d){
          var g=+d.dataset.g,i=+d.dataset.i,s=SUB[g];
          var z=(g*6+i)*2.2;
          var ang=fanned?s.a+(i-2.5)*2.2:((g*6+i)%3-1)*0.6;
          var tx=fanned?(g-1)*34:0;
          d.style.transform='translate3d('+tx+'px,0,'+z+'px) rotateZ('+ang+'deg)';
          d.style.opacity=(focusG>=0&&g!==focusG)?'.28':'1';
        });
        fan.textContent=fanned?'Stack':'Fan out';fan.setAttribute('aria-pressed',String(fanned));
        chips.forEach(function(b,i){b.setAttribute('aria-pressed',String(focusG===i))});
      }
      fan.onclick=function(){fanned=!fanned;if(!fanned)focusG=-1;paint()};
      chips.forEach(function(b){b.onclick=function(){var g=+b.dataset.g;if(!fanned)fanned=true;focusG=(focusG===g)?-1:g;paint()}});
      paint();
      state={root:root};
    },
    unmount:function(){if(state){state.root.remove();PK.uncss('sublevo');state=null}}
  };
})();
