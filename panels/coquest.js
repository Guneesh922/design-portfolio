/* CoQuest One Flight panel (concept): steer the paper plane; vague answers streak past. */
(function(){
  window.PANELS=window.PANELS||{};
  var state=null;
  var ANSWERS=["You have plenty of time!","Most schools want the SAT.","Just be yourself in the essay.","Rankings are what matter.","Apply everywhere, just in case.","Your grades will speak for you.","Good luck with your application!"];
  window.PANELS.coquest={
    mount:function(host,project){
      PK.css('coquest',
      '.pk-q{position:relative;background:#090909;border-radius:8px;overflow:hidden;touch-action:none;outline-offset:3px;cursor:crosshair}'+
      '.pk-q canvas{display:block;width:100%;height:240px}'+
      '.pk-q .tag{position:absolute;left:10px;top:8px;font:500 10px "DM Mono",ui-monospace,monospace;letter-spacing:.14em;text-transform:uppercase;color:#A5B4FC}'+
      '.pk-q .help{position:absolute;right:10px;bottom:8px;font:400 11px "DM Sans",system-ui,sans-serif;color:#9a9a9a}');
      var root=PK.el('div','pk-q');root.tabIndex=0;root.setAttribute('role','application');root.setAttribute('aria-label','Steer the paper plane with the pointer or the arrow keys');
      var cv=PK.el('canvas');root.appendChild(cv);root.appendChild(PK.el('span','tag','Concept · Sample'));root.appendChild(PK.el('span','help',matchMedia('(pointer:coarse)').matches?'Drag to steer the plane':'Move the pointer or use the arrow keys'));
      host.appendChild(root);
      var ctx=cv.getContext('2d'),W=0,H=240,dpr=1;
      function size(){dpr=Math.min(2,devicePixelRatio||1);W=root.clientWidth;cv.width=W*dpr;cv.height=H*dpr;ctx.setTransform(dpr,0,0,dpr,0,0)}
      size();var ro=new ResizeObserver(function(){size();if(PK.reduced)frame(0)});ro.observe(root);
      var px=0.5,py=0.55,tx=0.5,ty=0.55,vx=0,keys={};
      var stars=[];for(var i=0;i<70;i++)stars.push({x:Math.random()-0.5,y:Math.random()-0.5,z:Math.random()});
      var bubs=ANSWERS.map(function(t,i){return {t:t,x:(i%2?1:-1)*(0.25+((i*37)%50)/100),y:-0.3+((i*53)%60)/100,z:1+i*0.5}});
      function plane(x,y,bank){
        ctx.save();ctx.translate(x,y);ctx.rotate(bank*0.5);
        ctx.fillStyle='#6366F1';ctx.strokeStyle='#C7D2FE';ctx.lineWidth=1.5;
        ctx.beginPath();ctx.moveTo(0,-26);ctx.lineTo(-30,18);ctx.lineTo(0,8);ctx.closePath();ctx.fill();ctx.stroke();
        ctx.fillStyle='#3730A3';ctx.beginPath();ctx.moveTo(0,-26);ctx.lineTo(30,18);ctx.lineTo(0,8);ctx.closePath();ctx.fill();ctx.stroke();
        ctx.fillStyle='#818CF8';ctx.beginPath();ctx.moveTo(0,-26);ctx.lineTo(0,8);ctx.lineTo(-6,12);ctx.closePath();ctx.fill();
        ctx.restore();
      }
      function bubble(b,cx,cy){
        var s=Math.min(1.8,1/b.z);if(b.z<0.15)return;
        var x=cx+b.x*W*0.55*s,y=cy+b.y*H*0.55*s;
        ctx.save();ctx.translate(x,y);ctx.scale(s,s);
        ctx.font='500 12px "DM Sans",system-ui,sans-serif';var w=ctx.measureText(b.t).width+22;
        var a=Math.min(1,(1.6-b.z)*1.2+0.15);ctx.globalAlpha=Math.max(0.15,Math.min(0.95,a));
        ctx.fillStyle='#1b1b1f';ctx.strokeStyle='#A5B4FC';ctx.lineWidth=1.2;
        var r=12;ctx.beginPath();ctx.roundRect?ctx.roundRect(-w/2,-14,w,28,r):ctx.rect(-w/2,-14,w,28);ctx.fill();ctx.stroke();
        ctx.fillStyle='#d4d4d8';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(b.t,0,1);
        ctx.restore();
      }
      function frame(dt){
        var cx=W/2,cy=H/2;
        ctx.fillStyle='#090909';ctx.fillRect(0,0,W,H);
        stars.forEach(function(s){
          s.z-=dt*0.35;if(s.z<=0.02){s.z=1;s.x=Math.random()-0.5;s.y=Math.random()-0.5}
          var k=1/s.z,x=cx+s.x*W*k*0.6,y=cy+s.y*H*k*0.6,l=Math.min(14,(1/s.z-1)*3);
          ctx.strokeStyle='rgba(165,180,252,'+Math.min(.8,.15+ (1-s.z)).toFixed(2)+')';ctx.lineWidth=1;
          ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x+(x-cx)*0.02*l,y+(y-cy)*0.02*l);ctx.stroke();
        });
        bubs.forEach(function(b){
          b.z-=dt*0.28;
          if(b.z<0.12){/* streak past: leave as dashed trail, then respawn far */
            b.z=2.8;b.x=(Math.random()<0.5?-1:1)*(0.25+Math.random()*0.5);b.y=-0.3+Math.random()*0.6}
          bubble(b,cx,cy);
        });
        ctx.setLineDash([5,6]);ctx.strokeStyle='rgba(165,180,252,.55)';ctx.lineWidth=1.5;ctx.beginPath();
        ctx.moveTo(px*W,py*H+22);ctx.lineTo(px*W-vx*120,py*H+90);ctx.stroke();ctx.setLineDash([]);
        plane(px*W,py*H,vx*4);
      }
      var last=0,raf=0;
      function loop(t){
        var dt=Math.min(0.05,(t-last)/1000||0.016);last=t;
        if(keys.ArrowLeft)tx-=dt*0.9;if(keys.ArrowRight)tx+=dt*0.9;if(keys.ArrowUp)ty-=dt*0.9;if(keys.ArrowDown)ty+=dt*0.9;
        tx=Math.max(0.1,Math.min(0.9,tx));ty=Math.max(0.2,Math.min(0.85,ty));
        var nx=px+(tx-px)*Math.min(1,dt*6);vx=nx-px;px=nx;py+=(ty-py)*Math.min(1,dt*6);
        frame(dt);raf=requestAnimationFrame(loop);
      }
      function pt(e){var r=root.getBoundingClientRect();tx=(e.clientX-r.left)/r.width;ty=(e.clientY-r.top)/r.height}
      var onMove=function(e){pt(e)};root.addEventListener('pointermove',onMove);root.addEventListener('pointerdown',onMove);
      var kd=function(e){if(e.key.indexOf('Arrow')===0){e.preventDefault();keys[e.key]=true;if(PK.reduced){var d=0.1;if(e.key==='ArrowLeft')tx-=d;if(e.key==='ArrowRight')tx+=d;if(e.key==='ArrowUp')ty-=d;if(e.key==='ArrowDown')ty+=d;tx=Math.max(.1,Math.min(.9,tx));ty=Math.max(.2,Math.min(.85,ty));px=tx;py=ty;frame(0)}}};
      var ku=function(e){delete keys[e.key]};
      root.addEventListener('keydown',kd);root.addEventListener('keyup',ku);
      if(PK.reduced){bubs.forEach(function(b,i){b.z=0.6+i*0.25});frame(0)}else{raf=requestAnimationFrame(loop)}
      state={root:root,stop:function(){cancelAnimationFrame(raf);ro.disconnect()}};
    },
    unmount:function(){if(state){state.stop();state.root.remove();PK.uncss('coquest');state=null}}
  };
})();
