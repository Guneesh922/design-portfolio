/* The welcome drawing: the ten portfolio projects as ink drawings around a ladder, one rung each.
   Names and design titles come from projects.json. All drawings are original, local box about -50..50 by -38..38. */
(function(){
'use strict';
var NS='http://www.w3.org/2000/svg';
/* paper and ink, matching the film's opening; one accent */
var INK='#17140d', PAPER='#f6f2e8', SAND='#d9cfb5', DEEP='#c3b696', ACC='#a8421f';
/* art is described with these slot names, then mapped to the palette above */
var CR='paper', B='deep', MAIN='main', X='accent';

/* shape helpers: each returns path data */
function rr(x,y,w,h,r){r=r||0;return 'M'+(x+r)+' '+y+'H'+(x+w-r)+(r?'Q'+(x+w)+' '+y+' '+(x+w)+' '+(y+r):'')+'V'+(y+h-r)+(r?'Q'+(x+w)+' '+(y+h)+' '+(x+w-r)+' '+(y+h):'')+'H'+(x+r)+(r?'Q'+x+' '+(y+h)+' '+x+' '+(y+h-r):'')+'V'+(y+r)+(r?'Q'+x+' '+y+' '+(x+r)+' '+y:'')+'Z'}
function el(cx,cy,rx,ry){ry=ry||rx;return 'M'+(cx-rx)+' '+cy+'a'+rx+' '+ry+' 0 1 0 '+(2*rx)+' 0a'+rx+' '+ry+' 0 1 0 '+(-2*rx)+' 0Z'}
function ln(){var a=arguments,d='M'+a[0]+' '+a[1],i;for(i=2;i<a.length;i+=2)d+='L'+a[i]+' '+a[i+1];return d}
function star(cx,cy,r){return 'M'+cx+' '+(cy-r)+'Q'+cx+' '+cy+' '+(cx+r)+' '+cy+'Q'+cx+' '+cy+' '+cx+' '+(cy+r)+'Q'+cx+' '+cy+' '+(cx-r)+' '+cy+'Q'+cx+' '+cy+' '+cx+' '+(cy-r)+'Z'}

/* [path, fill, strokeSlot] */
var ART={
 echelle:{tip:'A homepage built around the image of a ladder.',art:[
  [rr(-44,-32,88,64,6),CR],[ln(-44,-18,44,-18)],[el(-35,-25,2),INK],[el(-27,-25,2),INK],
  [ln(-22,28,-4,-12)],[ln(0,28,18,-12)],[ln(-18,19,4,19)],[ln(-13,8,9,8)],[ln(-8,-3,14,-3)],[star(29,3,9),X]]},
 sublevo:{tip:'ISC past papers, organised by chapter.',art:[
  ['M-30 -22L14 -34L34 28L-10 38Z',CR],['M-34 -30L16 -32L14 32L-36 34Z',MAIN],['M-24 -36H26V28H-24Z',CR],
  [ln(-15,-22,17,-22),'none',X],[ln(-15,-10,12,-10)],[ln(-15,0,17,0)],[ln(-15,10,5,10)],['M26 -28h10v14h-10',MAIN],['M26 -8h10v14h-10',X]]},
 snitch:{tip:'Unofficial concept: a menswear homepage that unzips.',art:[
  ['M-42 -32H-4Q-6 -2 0 10Q6 -2 4 -32H42V32H-42Z',MAIN],[ln(-9,-30,-4,-27)],[ln(-10,-20,-5,-18)],[ln(-8,-10,-3,-8)],[ln(9,-30,4,-27)],[ln(10,-20,5,-18)],[ln(8,-10,3,-8)],
  [ln(0,10,0,32)],[ln(-4,16,4,16)],[ln(-4,23,4,23)],[rr(-6,5,12,10,3),CR],[rr(-4,15,8,18,3),X]]},
 porter:{tip:'Unofficial concept: a city street that asks what you need to move.',art:[
  [rr(-44,-24,54,40,4),MAIN],['M10 -10H30L44 4V16H10Z',CR],[ln(18,-4,28,-4,35,4,18,4,18,-4)],[el(-24,21,10),INK],[el(-24,21,3),CR],[el(26,21,10),INK],[el(26,21,3),CR],
  [rr(-33,-14,22,20,2),X],[ln(-22,-14,-22,6)],[ln(-48,-12,-60,-12)],[ln(-48,0,-56,0)]]},
 coquest:{tip:'Concept: a paper plane flies past generic college advice.',art:[
  ['M-18 -4L44 -32L18 26L4 8Z',MAIN],[ln(4,8,44,-32)],['M4 8L-2 24L9 15',CR],['M-14 6Q-36 4 -34 20T-52 28','none',X],[star(-24,-22,8),CR]]},
 bluepatch:{tip:'An animation about bringing a buried pond back.',art:[
  [el(0,16,44,19),MAIN],[el(-3,16,28,11),B],[el(-3,16,12,4),'none'],['M4 -36Q18 -18 15 -10A11 11 0 0 1 -7 -10Q-10 -18 4 -36Z',X],
  ['M-34 12Q-36 -6 -30 -22'],[el(-30,-24,3.5,9),B],['M-26 12Q-22 0 -18 -6'],['M32 12Q36 -4 44 -12Q42 2 32 12Z',CR]]},
 coke:{tip:'Unofficial motion piece: the day Coke changed its recipe.',art:[
  ['M-10 -26H4V-16Q14 -8 14 4V32Q14 36 10 36H-16Q-20 36 -20 32V4Q-20 -8 -10 -16Z',CR],[rr(-12,-34,18,8,2),MAIN],[rr(-20,4,34,17),X],[star(-3,12,7),CR],
  [el(25,-8,5),'none'],[el(32,-23,3.5),'none'],[el(23,-32,2.5),'none'],['M-36 -8L-28 -4'],['M-38 8H-28']]},
 fyndr:{tip:'An AI shopping assistant comparing offers across Indian retailers.',art:[
  ['M-44 -6L-20 -30H4V-6L-20 18Z',MAIN],[el(-4,-21,3.5),CR],[el(8,0,22),CR],[el(8,0,15),B],['M24 15L42 33L35 38L18 21Z',X],['M0 -5Q4 -11 11 -10','none'],[star(34,-24,10),X]]},
 loom:{tip:'A 3D modelling studio in the browser.',art:[
  ['M-6 -26L24 -13L-6 0L-36 -13Z',CR],['M-36 -13L-6 0V32L-36 19Z',MAIN],['M24 -13L-6 0V32L24 19Z',B],
  [ln(24,19,46,28),'none',X],[ln(46,28,38,29),'none',X],[ln(-6,-26,-6,-42),'none',X],[ln(-11,-36,-6,-42,-1,-36),'none',X],[el(24,-13,3.5),X],[el(-36,19,3.5),X]]},
 alumni:{tip:'A concept for a school alumni network.',art:[
  ['M0 -34L40 -18L0 -2L-40 -18Z',MAIN],['M-22 -9V8Q0 22 22 8V-9L0 -2Z',CR],['M40 -18V8','none',X],[el(40,13,4.5),X],
  [ln(-30,28,0,34,30,26),'none'],[el(-30,28,5.5),CR],[el(0,34,5.5),X],[el(30,26,5.5),CR]]}
};
var FILL={paper:PAPER,deep:DEEP,main:SAND,accent:ACC};

/* a very slight, repeatable wobble so the lines read as drawn */
var seed=7;function rnd(){seed=(seed*16807)%2147483647;return seed/2147483647-.5}
var probe;
function sketch(d,amp){
  var out='';
  d.split(/(?=M)/).forEach(function(part){
    probe.setAttribute('d',part);var len=probe.getTotalLength();if(!len)return;
    var closed=/Z\s*$/i.test(part),n=Math.max(2,Math.ceil(len/4));if(closed)n=Math.max(n,16);
    for(var i=0;i<=n;i++){var q=probe.getPointAtLength(len*i/n);out+=(i?'L':'M')+(q.x+rnd()*amp).toFixed(1)+' '+(q.y+rnd()*amp).toFixed(1)}
    if(closed)out+='Z';
  });
  return out;
}
function S(tag,attrs,parent){var e=document.createElementNS(NS,tag);for(var k in attrs)e.setAttribute(k,attrs[k]);if(parent)parent.appendChild(e);return e}

function layout(narrow){
  var pos=[],i;
  if(!narrow){
    for(i=0;i<10;i++){var left=!(i%2);pos.push({x:left?282:578,y:70+Math.floor(i/2)*124,left:left})}
    return {w:860,h:632,pos:pos,lad:{x:430,top:38,h:560,w:126},s:1.04};
  }
  for(i=0;i<10;i++)pos.push({x:i%2?332:68,y:56+Math.floor(i/2)*110,left:!(i%2)});
  return {w:400,h:560,pos:pos,lad:{x:200,top:22,h:512,w:104},s:.98};
}

function build(host,caption,projects){
  var narrow=matchMedia('(max-width:860px)').matches,Lh=layout(narrow);
  var idle=narrow?'Tap a drawing to open the project.':'Select a drawing to open the project.';
  seed=7;host.innerHTML='';caption.textContent=idle;
  var svg=S('svg',{class:'doodle',viewBox:'0 0 '+Lh.w+' '+Lh.h,role:'group','aria-label':'Ten projects drawn around a ladder, one rung each'},host);
  probe=S('path',{d:'M0 0',fill:'none'},svg);
  var lines=S('g',{'aria-hidden':'true'},svg);
  function stroke(g,d,fill,col,sw,delay,amp){
    var p=S('path',{d:sketch(d,amp),fill:fill,stroke:col,'stroke-width':sw,'stroke-linecap':'round','stroke-linejoin':'round',pathLength:1,class:'dk'},g);
    p.style.setProperty('--d',delay.toFixed(2)+'s');return p;
  }

  /* the ladder */
  var ld=Lh.lad,x0=ld.x-ld.w/2,x1=ld.x+ld.w/2,step=ld.h/10,lad=S('g',{'aria-hidden':'true'},svg),rungs=[],rungY=[];
  [x0,x1].forEach(function(x){stroke(lad,rr(x-5,ld.top-20,10,ld.h+40,5),PAPER,INK,1.6,0,.5)});
  for(var i=0;i<10;i++){
    var y=ld.top+step*i+step*.22,h=step*.56;rungY.push(y+h/2);
    var g=S('g',{class:'rg'},lad);rungs.push(g);
    stroke(g,rr(x0+5,y,ld.w-10,h,3),PAPER,INK,1.6,.1+i*.05,.5);
    var t=S('text',{x:ld.x,y:y+h/2+4.5,'text-anchor':'middle',class:'num'},g);t.textContent=(i<9?'0':'')+(i+1);
  }

  projects.slice(0,10).forEach(function(pr,k){
    var item=ART[pr.id];if(!item)return;
    var pos=Lh.pos[k],delay=.45+k*.12,dir=pos.left?-1:1;
    /* dotted line from the drawing to its rung */
    var sx=pos.x-dir*58,ex=pos.left?x0-10:x1+10,ey=rungY[k],mx=(sx+ex)/2;
    var tether=S('path',{d:'M'+sx+' '+pos.y+'C'+mx+' '+pos.y+' '+mx+' '+ey+' '+ex+' '+ey,class:'tether'},lines);
    tether.style.setProperty('--d',(delay+.4)+'s');

    var name=pr.name,short={bluepatch:'Blue Patch',coquest:'CoQuest',coke:'New Coke'};
    var outer=S('g',{class:'it',transform:'translate('+pos.x+' '+pos.y+')',tabindex:0,role:'link','aria-label':pr.name+', '+pr.title+'. '+item.tip},svg);
    S('rect',narrow?{x:-62,y:-44,width:124,height:106,class:'hit'}:{x:pos.left?-280:-60,y:-54,width:340,height:112,class:'hit'},outer);
    var hv=S('g',{class:'hv'},outer),art=S('g',{transform:'scale('+Lh.s+')'},hv);
    item.art.forEach(function(a,j){
      var slot=a[1]||'none',fill=slot===INK?INK:(FILL[slot]||'none');
      stroke(art,a[0],fill,a[2]===X?ACC:INK,1.7/Lh.s,delay+j*.04,.45);
    });
    var tag=S('g',{class:'tag'},outer);tag.style.setProperty('--d',(delay+.3)+'s');
    if(narrow){
      var n=S('text',{x:0,y:54,'text-anchor':'middle',class:'lab'},tag);n.textContent=short[pr.id]||name;
    }else{
      var tx=dir*72,anchor=pos.left?'end':'start';
      var a1=S('text',{x:tx,y:-1,'text-anchor':anchor,class:'lab'},tag);a1.textContent=name;
      var a2=S('text',{x:tx,y:19,'text-anchor':anchor,class:'role'},tag);a2.textContent=pr.title;
    }
    function on(){caption.textContent=item.tip;rungs[k].classList.add('lit');tether.classList.add('lit')}
    function off(){caption.textContent=idle;rungs[k].classList.remove('lit');tether.classList.remove('lit')}
    function act(){
      if(location.hash!=='#'+pr.id){location.hash=pr.id;return}
      /* already open: just bring its row back into view */
      var row=document.getElementById('row-'+pr.id);
      if(row)row.scrollIntoView({block:'start',behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'});
    }
    outer.addEventListener('mouseenter',on);outer.addEventListener('focus',on);
    outer.addEventListener('mouseleave',off);outer.addEventListener('blur',off);
    outer.addEventListener('click',act);
    outer.addEventListener('keydown',function(ev){if(ev.key==='Enter'||ev.key===' '){ev.preventDefault();ev.stopPropagation();act()}});
  });
  probe.remove();
}

window.DOODLE={
  mount:function(host,caption,projects){
    build(host,caption,projects);
    var mq=matchMedia('(max-width:860px)'),again=function(){build(host,caption,projects)};
    if(mq.addEventListener)mq.addEventListener('change',again);
  }
};
})();
