// RUA v4.1. Task-transfer loss in nats per signed action token.
// Normalized trapezoidal average over adaptation steps 25, 50 and 100.
var f = C.figure(760, 324, "Action prediction loss on HABIT and Galaxea after pretraining on a single data source.");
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
var data=[[[[0.25,0.5425974,51.7],[0.5,0.5355909,103.3],[1,0.5293551,206.4],[1.5,0.526115,309.5],[2,0.5250326,412.7]],[[0.25,0.5439962,50],[0.5,0.5425621,99.8],[1,0.5393068,199.3],[1.5,0.5355698,298.9],[2,0.5350574,398.6]],[[0.25,0.5495875,70.7],[0.5,0.5422648,141.3],[1,0.5419861,282.2],[1.5,0.5392908,423.1],[2,0.5383948,563.6]]],[[[0.25,0.5838564,51.7],[0.5,0.5767587,103.3],[1,0.5734126,206.4],[1.5,0.5697376,309.5],[2,0.567407,412.7]],[[0.25,0.5895973,50],[0.5,0.5842529,99.8],[1,0.5841542,199.3],[1.5,0.5818185,298.9],[2,0.5816181,398.6]],[[0.25,0.5942014,70.7],[0.5,0.5940109,141.3],[1,0.5916016,282.2],[1.5,0.589073,423.1],[2,0.5887421,563.6]]]];
var names=["Teleop","UMI","Ego"],shapes=["dot","square","triangle"];
data.forEach(function(series,i) {
  var p=i?panel(i,.560,.595,.01):panel(i,.520,.555,.01);
  function X(v){return p.l+13+Math.log2(v/.25)*76;}
  [.25,.5,1,1.5,2].forEach(function(v){
    text(X(v),277,v+"B",13,"middle","mono");
  });
  series.forEach(function(s,k) {
    var shade=k?"g3":"ink", start=.25+k*1.12;
    s.forEach(function(r,j){
      var x=X(r[0]),y=p.y(r[1]),t=start+j*.23;
      if(j) {
        var line=f.line(X(s[j-1][0]),p.y(s[j-1][1]),x,y,{width:k?1.7:2.6,color:shade,dash:k===2?"5 3":null});
        line.style.pointerEvents="none";
        if(k===2) f.fade(line,t-.23,.22); else f.draw(line,t-.23,.23);
      }
      var m=mark(x,y,shapes[k],shade);
      if(k===2&&j===1&&!i) m.style.fill="transparent";
      f.pop(m,t);
      if(!i&&j===1&&k) f.tip(m,"HABIT · 0.5B",[["UMI Action prediction loss","0.5426"],["Ego Action prediction loss","0.5423"],["UMI / Ego Video duration","99.8 / 141.3 h"]]);
      else f.tip(m,names[k]+" · "+r[0]+"B",[["Action prediction loss",r[1].toFixed(4)],["Video duration",r[2]+" h"]]);
      if(j===4) f.fade(text(x+9,y+4,names[k],14,"start","bold"),t+.2);
    });
  });
});
text(405,310,"Pretraining tokens",15,"middle");
