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
var f=C.figure(760,326,"Offline action prediction loss on two real robots versus success rate in RoboTwin 2.0. Dark points show equal three-way mixes.");
// Model, Clean wins, OOD wins, HABIT loss, Galaxea loss
var runs=[
  ["Base",7,4,0.5598727,0.6006267],
  ["Ego 2B",26,10,0.5383948,0.5887421],
  ["UMI 0.5B",25,3,0.5425621,0.5842529],
  ["UMI 0.5B × 4 epochs",27,11,0.5355429,0.5817235],
  ["UMI 2B",50,14,0.5350574,0.5816181],
  ["Teleop 0.5B",30,14,0.5355909,0.5767587],
  ["Teleop 0.5B × 4 epochs",56,18,0.5285162,0.5750897],
  ["Teleop 2B",41,21,0.5250326,0.567407],
  ["UMI + Ego 2B",59,17,0.5320592,0.5791962],
  ["Three-way 2B",75,13,0.5255624,0.5696163],
  ["Three-way 6B",84,27,0.5218835,0.5628037]
];
var platforms=["HABIT Dual-FR3","Galaxea R1 Lite"];
f.text(17,148,"Success rate ↑",{rotate:-90,size:15,anchor:"middle"});
text(405,310,"Action prediction loss ↓",15);
platforms.forEach(function(name,i){
  var l=76+373*i,w=294,lo=i ? .56 : .52;
  function X(v){return l+12+(v-lo)*6000;}
  function Y(v){return 252-v*206/25;}
  text(l+w/2,23,name,17,"middle","bold");
  [0,5,10,15,20,25].forEach(function(v){
    f.line(l,Y(v),l+w,Y(v),v===0?{color:"ink"}:{});
    text(l-8,Y(v)+4,v+"%",13,"end","mono","muted");
  });
  for(var j=0;j<=4;j++){
    var v=lo+j*.01;
    text(X(v),277,v.toFixed(2),13,"middle","mono");
  }
  runs.forEach(function(r,k){
    var focus=k>=9,loss=r[3+i],wins=r[1]+r[2];
    var x=X(loss),y=Y(100*wins/480),time=focus?(k===9?2.44:3.22):.23+.18*k;
    var dot=f.el("circle",{cx:x,cy:y,r:focus?5.5:4.8});
    dot.style.fill="var(--bc-"+(focus?"ink":"g2")+")";
    dot.style.stroke="var(--bc-bg)";
    f.pop(dot,time);
    f.tip(dot,r[0],[[name,loss.toFixed(4)],["Success rate",rate(wins,480)]].concat(outcome(r)));
    if(focus) f.fade(text(x+12,y+5,k===9?"2B":"6B",15,"start","bold"),time+.15);
  });
});
