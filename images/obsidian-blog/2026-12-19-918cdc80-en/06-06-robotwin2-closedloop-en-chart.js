// RoboTwin 2.0, aloha-agilex. 16 tasks × 15 paired seeds per condition.
function text(x,y,s,size,anchor,font,color){
  return f.text(x,y,s,{size:size,anchor:anchor||"middle",font:font||"serif",color:color||"ink"});
}
function rate(wins,n){
  return (100*wins/n).toFixed(1)+"%";
}
function outcome(row){
  return [["Clean",rate(row[1],240)+"  ("+row[1]+"/240)"],["OOD",rate(row[2],240)+"  ("+row[2]+"/240)"]];
}
var f=C.figure(760,405,"RoboTwin 2.0 success rates for each pretraining mix, with 240 trials per model in each condition.");
// Model, Clean wins, OOD wins
var runs=[
  ["Base",7,4],
  ["Ego 2B",26,10],
  ["UMI 0.5B",25,3],
  ["UMI 0.5B × 4 epochs",27,11],
  ["UMI 2B",50,14],
  ["Teleop 0.5B",30,14],
  ["Teleop 0.5B × 4 epochs",56,18],
  ["Teleop 2B",41,21],
  ["UMI + Ego 2B",59,17],
  ["Three-way 2B",75,13],
  ["Three-way 6B",84,27]
];
var l=205,w=506;
function X(p){return l+p*w/40;}
[0,10,20,30,40].forEach(function(v){
  f.line(X(v),41,X(v),354,v===0?{color:"ink"}:{});
  text(X(v),376,v+"%",13,"middle","mono","muted");
});
["Clean","OOD"].forEach(function(name,i){
  var x=l+i*103;
  f.rect(x,13,22,9,{fill:i?"ink":"g2"});
  text(x+30,23,name,15,"start");
});
text(l+w/2,399,"Success rate ↑",15);
runs.forEach(function(r,k){
  var y=52+26*k+(k>=2?9:0)+(k>=5?9:0)+(k>=8?9:0);
  text(l-13,y+5,r[0],15,"end",k>=9?"bold":"serif");
  [0,1].forEach(function(i){
    var bar=f.rect(l,y+(i?1:-9),X(100*r[1+i]/240)-l,8,{fill:i?"ink":"g2"});
    f.grow(bar,0,1.1,false);
    f.tip(bar,r[0],outcome(r));
  });
});
