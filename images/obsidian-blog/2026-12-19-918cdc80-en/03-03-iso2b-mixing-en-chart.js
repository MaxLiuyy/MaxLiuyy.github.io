// RUA v4.1. Task-transfer loss in nats per signed action token.
// Normalized trapezoidal average over adaptation steps 25, 50 and 100.
var f = C.figure(760, 324, "At 2B tokens, the share of teleoperation varies. UMI and Ego split the remaining tokens equally.");
function text(x,y,s,size,anchor,style,color) {
  return f.text(x,y,s,{size:size||14,anchor:anchor||"start",font:style||"serif",color:color||"ink"});
}
function mark(x,y,shape,shade) {
  var r=5, n;
  if(shape==="square") n=f.rect(x-r,y-r,2*r,2*r);
  else if(shape==="triangle") n=f.el("path",{d:"M"+x+" "+(y-r-1)+" l6 11 h-12 Z"});
  else n=f.el("circle",{cx:x,cy:y,r:r});
  n.style.fill="var(--bc-"+(shape==="dot"?shade:"bg")+")";
  n.style.stroke="var(--bc-"+(shape==="dot"?"bg":shade)+")";
  n.style.strokeWidth=shape==="dot"?1:2;
  return n;
}
function point(x,y,shape,shade,t,title,loss,rows) {
  var n=mark(x,y,shape,shade);
  f.pop(n,t);
  f.tip(n,title,[["Action prediction loss",loss.toFixed(4)]].concat(rows||[]));
}
function trace(x1,y1,x2,y2,shade,t,d) {
  var a=f.line(x1,y1,x2,y2,{color:shade,width:2.1});
  a.style.pointerEvents="none";
  f.draw(a,t,d);
}

f.text(17,148,"Action prediction loss ↓",{rotate:-90,size:15,anchor:"middle"});
function panel(i,lo,hi,step) {
  var x0=76+373*i,x1=x0+294;
  function y(v){return 252-(v-lo)/(hi-lo)*206;}
  text((x0+x1)/2,23,i?"Galaxea R1 Lite":"HABIT Dual-FR3",17,"middle","bold");
  for(var v=Math.ceil((lo-1e-9)/step)*step;v<=hi+1e-8;v+=step){
    f.line(x0,y(v),x1,y(v));
    text(x0-7,y(v)+4,v.toFixed(step===.01?2:3),13,"end","mono","muted");
  }
  f.line(x0,252,x1,252,{color:"ink"});
  return {l:x0,r:x1,mid:(x0+x1)/2,y:y};
}
var data=[[[0.5320592,0.5297435,0.5273787,0.5255624,0.5258436,0.5250326],[0.5350574,0.5383948]],[[0.5791962,0.5737401,0.5719394,0.5696163,0.5693673,0.567407],[0.5816181,0.5887421]]];
var mixes=["0 / 1 / 1","0.22 / 0.89 / 0.89","0.50 / 0.75 / 0.75","Equal thirds","1 / 0.50 / 0.50","2 / 0 / 0"];
data.forEach(function(series,i) {
  var p=i?panel(i,.560,.595,.01):panel(i,.520,.555,.01);
  function X(j){return p.l+13+266*[0,1/9,.25,1/3,.5,1][j];}
  series[1].forEach(function(v,j){
    var y=p.y(v);
    f.fade(f.line(p.l,y,p.r,y,{color:"g3",dash:"4 3"}),.25,.28);
    f.fade(text(p.r-2,y-6,j?"Ego only":"UMI only",13,"end"),.25);
  });
  var row=series[0];
  row.forEach(function(v,j){
    var x=X(j),y=p.y(v),t=.87+j*.45,pct=["0%","11%","25%","33%","50%","100%"][j];
    if(j!==1&&j!==2) text(x,277,pct,14,"middle","mono");
    if(j) trace(X(j-1),p.y(row[j-1]),x,y,"ink",t-.44,.44);
    var detail=[["Teleop / UMI / Ego (B)",mixes[j]]];
    if(!i&&j===3) detail.push(["Additive prediction","0.5292"]);
    point(x,y,"dot","ink",t,"Teleop share "+pct,v,detail);
  });
});
text(405,310,"Teleop share",15,"middle");
