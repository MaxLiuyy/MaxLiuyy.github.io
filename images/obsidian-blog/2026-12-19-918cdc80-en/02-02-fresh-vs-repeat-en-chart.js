// RUA v4.1. Task-transfer loss in nats per signed action token.
// Normalized trapezoidal average over adaptation steps 25, 50 and 100.
var f = C.figure(760, 295, "Four passes over the same trajectories versus one pass over four times as many trajectories.");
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
var data=[[[0.5355909,0.5285161,0.5250326],[0.5425621,0.5355429,0.5350574]],[[0.5767587,0.5750897,0.567407],[0.5842529,0.5817235,0.5816181]]];
data.forEach(function(series,i){
  var p=i?panel(i,.560,.590,.01):panel(i,.520,.550,.01);
  var x=[p.l+32,p.l+135,p.r-57];
  ["0.5B","0.5B × 4 epochs","2B"].forEach(function(label,j){
    text(x[j],277,label,14,"middle","mono");
  });
  series.forEach(function(row,k){
    var shade=k?"g3":"ink";
    row.forEach(function(v,j) {
      var y=p.y(v),t=[.3,1.55,3.05][j];
      if(j)trace(x[j-1],p.y(row[j-1]),x[j],y,shade,t-.94,.94);
      point(x[j],y,k?"square":"dot",shade,t,(k?"UMI":"Teleop")+" · "+["Baseline","0.5B × 4 epochs","2B, one epoch"][j],v);
      if(j===2) f.fade(text(x[j]+10,y+5,k?"UMI":"Teleop",14,"start","bold"),t+.12);
    });
  });
});
