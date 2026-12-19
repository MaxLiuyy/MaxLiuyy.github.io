// RUA v4.1. Task-transfer loss in nats per signed action token.
// Normalized trapezoidal average over adaptation steps 25, 50 and 100.
var f = C.figure(760, 324, "Scaling up pretraining. Ratios give the shares of teleoperation, UMI and Ego, in that order.");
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
var data=[[[0.5425974,0.5355909,0.5293551,0.526115,0.5250326],[0.5297435,0.5268539],[0.5255624,0.5230527,0.5218835]],[[0.5838564,0.5767587,0.5734126,0.5697376,0.567407],[0.5737401,0.5700864],[0.5696163,0.5661454,0.5628037]]];
var doses=[[.25,.5,1,1.5,2],[2,4.5],[2,4,6]];
data.forEach(function(series,i){
  var p=i?panel(i,.555,.590,.01):panel(i,.515,.550,.01);
  function X(v){return p.l+v*40;}
  [1,2,4,6].forEach(function(b){
    text(X(b),277,b+"B",13,"middle","mono");
  });
  var yRef=p.y(series[0][4]);
  f.fade(f.line(X(2),yRef,p.r-53,yRef,{dash:"5 3",color:"g3",width:1.4}),1.28,.3);
  series.forEach(function(row,k){
    var shade=k===2?"ink":"g3";
    row.forEach(function(v,j){
      var b=doses[k][j],x=X(b),y=p.y(v),dt=[.2,.65,.56][k],t=[.3,1.6,2.64][k]+j*dt;
      if(j){
        var x0=X(doses[k][j-1]),y0=p.y(row[j-1]);
        if(k===1)f.fade(f.line(x0,y0,x,y,{color:shade,width:1.8,dash:"4 3"}),t-dt,dt);
        else trace(x0,y0,x,y,shade,t-dt,dt);
      }
      if(!k&&j===4) {
        var ring=f.el("circle",{cx:x,cy:y,r:7,stroke:"var(--bc-g3)",fill:"var(--bc-bg)","stroke-width":1.6});
        f.pop(ring,t);
        f.tip(ring,"Teleop only · 2B",[["Action prediction loss",v.toFixed(4)]]);
      } else point(x,y,k===1?"square":"dot",shade,t,["Teleop only","1:4:4","1:1:1"][k]+" · "+b+"B",v,[["Teleop tokens",(b/[1,9,3][k]).toFixed(2)+"B"]]);
      if(j===row.length-1) {
        var lx=k?x+11:p.l+4, ly=k?y+5:y+16;
        f.fade(text(lx,ly,["Teleop","1:4:4","1:1:1"][k],14,"start","bold",shade),t+.16);
      }
    });
  });
});
text(405,310,"Pretraining tokens",15,"middle");
