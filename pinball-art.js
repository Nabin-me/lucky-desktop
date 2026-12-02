/* Star Patrol: original chrome rails, top glass, space artwork and ball sprites. */
'use strict';
window.PinArt=(()=>{
 const W=416,H=582;
 const border=[[22,424],[20,344],[20,152],[22,123],[27,100],[37,79],[53,59],[75,45],[103,35],[146,28],[208,25],[260,28],[300,38],[329,54],[348,77],[357,105],[357,253],[357,414],[346,460],[311,487],[279,500]];
 const leftReturn=[[22,423],[29,455],[53,479],[105,500]];
 const rightReturn=[[357,416],[354,453],[342,467],[278,502]];
 const slings=[[[65,373],[72,431],[116,465]],[[304,373],[297,431],[252,465]]];
 const inner=[[[52,322],[52,397],[56,439],[65,453],[102,480]],[[324,322],[324,402],[321,440],[314,453],[283,478]],[[44,205],[65,220],[79,251],[85,272]],[[308,161],[286,184],[278,204]],[[319,224],[313,264],[291,288]]];
 const bumpers=[{x:126,y:123,r:22,color:'#f56a48',letter:'I'},{x:218,y:111,r:21,color:'#ffc251',letter:'II'},{x:177,y:182,r:22,color:'#55bce8',letter:'III'}];
 const posts=[[51,322,5],[325,321,5],[65,373,6],[72,431,5],[116,465,5],[304,373,6],[297,431,5],[252,465,5],[94,77,3],[268,81,3],[90,276,4],[282,211,5],[292,290,5],[106,251,3],[267,252,3]];
 const target=[[29,248,43,264],[44,268,58,284],[59,289,73,305]];
 const path=(c,pts,close=false)=>{c.beginPath();pts.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));if(close)c.closePath()};
 const line=(c,p,color,w,closed=false)=>{path(c,p,closed);c.strokeStyle=color;c.lineWidth=w;c.lineCap='round';c.lineJoin='round';c.stroke()};
 const poly=(c,p,col)=>{path(c,p,true);c.fillStyle=col;c.fill()};
 const ring=(c,x,y,rx,ry,col,w=1)=>{c.beginPath();c.ellipse(x,y,rx,ry,0,0,Math.PI*2);c.strokeStyle=col;c.lineWidth=w;c.stroke()};
 const disk=(c,x,y,rx,ry,col)=>{c.beginPath();c.ellipse(x,y,rx,ry,0,0,Math.PI*2);c.fillStyle=col;c.fill()};
 const grad=(c,x,y,X,Y,stops)=>{let g=c.createLinearGradient(x,y,X,Y);stops.forEach((col,i)=>g.addColorStop(i/(stops.length-1),col));return g};
 const rect=(c,x,y,w,h,f)=>{c.fillStyle=f;c.fillRect(x,y,w,h)};
 const label=(c,str,x,y,size=7,color='#dde0c5',font='Arial',angle=0)=>{c.save();c.translate(x,y);c.rotate(angle);c.textAlign='center';c.textBaseline='middle';c.fillStyle=color;c.font='bold '+size+'px '+font;c.fillText(str,0,0);c.restore()};
 function lamp(c,x,y,r,color,on=false){disk(c,x,y+1,r+2,r+1.8,'#111321');disk(c,x,y,r+1,r*.77+1,'#b5a799');disk(c,x,y,r,r*.76,'#251c2b');c.save();if(on){c.shadowBlur=r*1.4;c.shadowColor=color}disk(c,x,y-.2,r*.78,r*.56,color);c.restore();disk(c,x-r*.24,y-r*.19,r*.30,r*.13,'#ffffd8b8')}
 function rail(c,p,w=5,metal=true){line(c,p.map(([x,y])=>[x+1,y+4]),'#060814b8',w+4);line(c,p,'#17192a',w+2);line(c,p,'#6d707e',w);line(c,p.map(([x,y])=>[x-.4,y-1]),metal?'#c8d5d9':'#efadc1',Math.max(1,w*.52));line(c,p.map(([x,y])=>[x-.6,y-1.7]),'#fff9e3',Math.max(.65,w*.15))}
 function post(c,x,y,r){disk(c,x+1.8,y+3,r+1.2,r+1.6,'#030714bc');disk(c,x,y+1,r+1,r*1.3,'#58536b');disk(c,x,y-1,r,r*.78,grad(c,x-r,y-r,x+r,y+r,['#f4efd6','#778ab1','#1b1d35','#b2a4a2']));ring(c,x,y-1,r*.58,r*.40,'#36354a',1);line(c,[[x-1,y],[x+1.1,y-1.9]],'#454354',1)}
 function shuttle(c,x,y,scale=1,angle=-.30){
 c.save();c.translate(x,y);c.rotate(angle);c.scale(scale,scale);
 // Original central ship silkscreen; foreshortened rear thrusters and twin delta wings.
 poly(c,[[-2,-45],[-11,-10],[-38,15],[-38,22],[-12,14],[-7,28],[8,28],[14,12],[37,20],[39,15],[15,-6],[6,-34]],'#292039');
 poly(c,[[-3,-43],[-10,-6],[-36,17],[-13,10],[-2,0],[4,-13]],grad(c,-24,0,4,-17,['#785a7c','#d9cad3','#94c2db','#33466e']));
 poly(c,[[2,-40],[12,-2],[35,16],[15,10],[7,4],[6,22],[-6,25],[-10,2]],grad(c,-11,-1,13,0,['#31486e','#8dafcf','#e4d7d8','#8492b6','#425a8a']));
 poly(c,[[-6,-4],[-4,-21],[0,-34],[4,-18],[5,-7],[1,3]],grad(c,-5,-20,5,-10,['#d3f4fb','#5dabc6','#132447']));
 line(c,[[-35,16],[-13,6],[-8,-1]],'#f4cc9d',1.5);line(c,[[11,-1],[18,8],[34,15]],'#f2a881',1.4);
 poly(c,[[-8,20],[-12,29],[-7,27],[-5,32],[0,20]],'#ba615b');poly(c,[[2,21],[4,33],[9,27],[13,28],[8,19]],'#dc7b50');line(c,[[-4,25],[-6,40],[0,31],[6,40],[4,26]],'#dd994a',1.3);
 c.restore()}
 function makeBoard(c){
 rect(c,0,0,W,H,'#0f1320');
 const outerMetal=grad(c,0,0,W,H,['#46546d','#9292a1','#252c42','#565267','#241d35']);
 c.fillStyle=outerMetal;c.beginPath();c.roundRect(4,4,408,574,[22,22,18,18]);c.fill();c.strokeStyle='#858896';c.lineWidth=2;c.stroke();
 // Main wooden print and its dark frame.
 const deck=[[12,462],[12,146],[18,105],[35,75],[59,48],[104,29],[155,19],[237,17],[297,26],[348,47],[380,74],[395,110],[402,142],[402,540],[377,556],[271,560],[239,539],[197,554],[160,543],[132,559],[39,553],[14,533]];
 poly(c,deck,grad(c,0,30,381,551,['#101b41','#273666','#1c2852','#25364d','#111830']));
 c.save();path(c,deck,true);c.clip();
 let seed=704221;const rnd=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
 // Printed stars and offset periwinkle nebulas; one-time painted on backglass.
 [[105,148,116,'#793c965e'],[258,79,70,'#59579473'],[188,355,118,'#4f658064'],[66,368,82,'#40378b88'],[308,289,80,'#7f3d6255']].forEach(([x,y,r,col])=>{let g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,col);g.addColorStop(1,'#29334c00');disk(c,x,y,r,r,g)});
 for(let i=0;i<900;i++){let x=16+rnd()*383,y=20+rnd()*522,s=rnd(),a=.16+rnd()*.73;rect(c,x,y,s>.96?1.5:.75,s>.96?1.5:.75,'rgba(211,225,250,'+a+')');if(s>.991){line(c,[[x-2,y],[x+3,y]],'#a3c0d494',.8);line(c,[[x,y-2],[x,y+3]],'#a3c0d494',.8)}}
 for(let i=0;i<6;i++){c.save();c.translate(181,278);c.rotate(-.44);ring(c,0,0,65+i*11,133+i*7,i%2?'#9186a333':'#c8917969',i%2?.65:1.1);c.restore()}
 const ribbons=[[[42,111],[62,84],[92,67],[154,55],[206,53]],[[40,120],[65,89],[99,71],[155,61],[219,61]],[[307,90],[298,100],[286,136],[274,154],[259,163]],[[42,314],[74,310],[103,291],[113,256]],[[240,267],[258,294],[290,313],[323,315]]];
 ribbons.forEach((p,i)=>{line(c,p,i%2?'#d68462':'#887aab',i%2?2:3);line(c,p.map(([x,y])=>[x,y+3]),'#1a2136',1)});
 // Saturn, back side and front side of rings bracket the body.
 c.save();c.translate(275,100);c.rotate(-.36);
 c.beginPath();c.ellipse(0,0,28,6,0,Math.PI,Math.PI*2);c.strokeStyle='#dca18b';c.lineWidth=3;c.stroke();
 let planet=c.createRadialGradient(-6,-8,0,0,0,16);planet.addColorStop(0,'#f4b88f');planet.addColorStop(.45,'#ce887c');planet.addColorStop(1,'#684d69');disk(c,0,0,15,14,planet);
 c.beginPath();c.ellipse(0,0,28,6,0,0,Math.PI);c.strokeStyle='#edc99d';c.lineWidth=3;c.stroke();c.restore();
 // Orbit flight path ink and central illustration.
 for(let i=0;i<4;i++){c.beginPath();c.moveTo(104+i*3,345);c.bezierCurveTo(125+i*6,334,143+i*5,300,169+i*4,279);c.strokeStyle=['#856692','#bd7383','#a9a8c2','#637ca5'][i];c.lineWidth=1.8;c.stroke()}
 shuttle(c,186,293,1.36,.47);
 c.save();c.translate(187,356);c.transform(1,0,-.20,1,0,0);label(c,'STAR',0,-8,22,'#302b4d','Georgia');label(c,'STAR',0,-10,22,'#e4c48f','Georgia');label(c,'P A T R O L',0,7,12,'#dcd7bf');line(c,[[-66,2],[-42,2]],'#d69d7b',2);line(c,[[42,2],[66,2]],'#d69d7b',2);c.restore();
 // Launch tunnel, wire chute, outer guard.
 const launchOuter=[[378,535],[394,528],[395,146],[392,108],[380,79],[357,54],[329,33],[287,18],[229,12],[156,14],[93,26]];
 line(c,launchOuter,'#0a1025',21);line(c,launchOuter,'#586687',18);line(c,launchOuter,'#273550',14);line(c,launchOuter,'#394560',9);
 rail(c,[[402,529],[403,140],[399,104],[387,73],[367,49],[334,27],[289,12],[235,7],[152,9],[94,20]],4);
 rail(c,[[366,521],[366,137],[361,110],[355,94],[343,75],[323,57],[298,47]],5);
 // Mission paths and banks of inserts.
 [[154,252],[141,273],[129,293]].forEach(([x,y],i)=>{poly(c,[[x,y-6],[x+6,y+7],[x+1,y+4],[x-6,y+8]],['#cdac65','#cd8a61','#a27b90'][i]);line(c,[[x-7,y+9],[x+7,y+9]],'#393f65',1)});
 [[248,291],[257,308],[271,323]].forEach(([x,y],i)=>{lamp(c,x,y,3.7,['#b88c55','#87a1ab','#ae8d78'][i])});
 label(c,'RELAY',60,289,6,'#ecd9b0','Arial',.84);label(c,'ORBIT',159,75,7,'#d1d9cf','Arial',-.05);
 label(c,'B O N U S   M U L T I P L I E R',187,387,6,'#efc7a6');
 for(let i=0;i<5;i++){let x=153+i*17;lamp(c,x,403,5,['#ba675d','#d6935b','#b8a76b','#6b9891','#709bad'][i]);label(c,['2x','3x','4x','5x','6x'][i],x,416,6,'#d7d2bc')}
 // Guide posts and lane chevrons.
 [[41,349],[38,371],[339,348],[337,370]].forEach(([x,y])=>{line(c,[[x-3,y-1],[x,y+3],[x+3,y-1]],'#9ab5bd',1.2)});

 // Lifting hardware attached to the guide assemblies. Alternating stepped
 // bases, bevels, light ducts and perforated guard plates give the deck depth.
 function modulePoly(p,base,top,h=4){poly(c,p.map(([x,y])=>[x+2,y+h+2]),'#080c1cae');poly(c,p.map(([x,y])=>[x,y+h]),base);poly(c,p,top);line(c,p,'#91a2b9',.95,true)}
 modulePoly([[28,158],[43,134],[54,143],[54,188],[63,211],[49,214],[33,193]],'#323451',grad(c,26,154,58,193,['#607b99','#393d65','#65577b']),5);
 modulePoly([[29,162],[43,140],[49,146],[48,183],[55,204],[48,206],[37,188]],'#322b50',grad(c,32,146,50,200,['#627192','#355571','#4a375c']),3);
 line(c,[[35,168],[41,152],[43,173],[42,184]],'#c4c8b7',2);
 for(let i=0;i<4;i++){let y=174+5*i;line(c,[[35+i*1.2,y],[42+i*1.2,y+2]],i%2?'#866376':'#e1a374',2)}
 modulePoly([[303,145],[319,119],[340,120],[344,150],[334,176],[312,194],[292,193],[299,177],[315,160]],'#333a52',grad(c,300,125,344,182,['#606886','#b1a4a6','#4f516b','#7b8199']),6);
 modulePoly([[317,133],[324,125],[333,126],[339,135],[335,147],[327,153],[318,148],[314,141]],'#343c58',grad(c,319,125,333,148,['#d2cac2','#68778d','#3f4a64']),4);
 ring(c,326,137,8,5.7,'#25283c',2);lamp(c,326,135,4.5,'#74a9cb');
 for(let i=0;i<4;i++){let x=318-i*4,y=160+i*5;line(c,[[x,y],[x+7,y+1]],i%2?'#f5a767':'#624e5e',2.1)}
 label(c,'COMMS',322,178,5.6,'#e2d9c0','Arial',-.63);
 // Three strips of printed lane indicators, carried into the rubber banks.
 for(let i=0;i<3;i++){let x=50+i*8,y=233+i*11;line(c,[[x-4,y-1],[x+1,y-3],[x,y+2]],'#b6a1b1',1);lamp(c,x-6,y+6,2.3,'#769aac')}
 modulePoly([[308,223],[324,204],[342,212],[339,242],[322,273],[304,285],[300,275],[311,253]],'#343751',grad(c,301,220,340,268,['#718ba1','#425271','#706582','#424968']),4);
 for(let i=0;i<6;i++){let x=319-i*1.1,y=229+i*5.4;line(c,[[x,y],[x+12,y-4]],i===1||i===4?'#e3ab7b':'#37354a',2.2)}
 lamp(c,329,217,3.2,'#cd7285'); 
 // Polar route diagram and platinum inlay in the lower approach.
 c.save();c.translate(190,448);c.scale(1,.7);ring(c,0,0,28,28,'#8398b050',1);ring(c,0,0,21,21,'#8798a752',1);
 for(let i=0;i<16;i++){let a=i*Math.PI/8,rr=i%4===0?23:26;line(c,[[Math.cos(a)*rr,Math.sin(a)*rr],[Math.cos(a)*29,Math.sin(a)*29]],'#9fb4bf77',1)}
 line(c,[[-37,0],[37,0]],'#a0adbb46',1);line(c,[[0,-33],[0,33]],'#a0adbb46',1);c.restore();
 label(c,'P • 07',191,448,7,'#b3b6bf');
 for(let i=0;i<4;i++){let x=60+i*7;line(c,[[x,466+i*3],[x+2,470+i*3]],'#c9a983',1.2);x=324-i*7;line(c,[[x,466+i*3],[x-2,470+i*3]],'#c9a983',1.2)}
 // Metallized return lanes and triangular slings.
 inner.forEach(p=>rail(c,p,4));
 slings.forEach((p,i)=>{const q=p.map(([x,y])=>[x,y+5]);poly(c,q,'#080914');poly(c,p,grad(c,p[0][0],370,p[2][0],468,['#8e768e','#d5b294','#53446b','#5b7992']));line(c,p,'#303144',5,true);line(c,p,'#c4c5c0',2,true);let cx=i?291:79;line(c,[[cx+(i?8:-8),397],[cx+(i?4:-4),425],[cx+(i?-19:19),447]],'#d96383',2);lamp(c,cx,416,4,'#cf6169')});
 rail(c,border,6);rail(c,leftReturn,6);rail(c,rightReturn,5);
 // Vertical target bank.
 target.forEach(([x,y,X,Y],i)=>{line(c,[[x+1,y+3],[X+1,Y+3]],'#0a1022',6);line(c,[[x,y],[X,Y]],'#c8ada1',5);line(c,[[x,y-1],[X,Y-1]],'#e26b62',3);lamp(c,X+12,Y-7,3,'#926866')});
 posts.forEach(([x,y,r])=>post(c,x,y,r));
 // Exposed front apron with trim, drain arch and instruction plates.
 poly(c,[[12,475],[41,491],[100,510],[134,514],[154,546],[207,557],[244,544],[263,515],[280,513],[338,493],[359,475],[365,541],[334,556],[256,558],[225,549],[188,552],[148,549],[123,558],[36,551],[13,533]],grad(c,0,475,0,558,['#101a2b','#526079','#303a57','#161d31']));
 line(c,[[18,486],[43,499],[106,519],[133,521],[145,543]],'#b4bcc4',2);line(c,[[355,486],[335,502],[277,519],[259,522],[246,540]],'#9da9b4',2);
 [[73,529,-.02],[308,529,.02]].forEach(([x,y,a],i)=>{c.save();c.translate(x,y);c.rotate(a);rect(c,-31,-8,62,17,'#9f9482');rect(c,-30,-7,60,15,'#e1d7b9');label(c,i?'RELAY MISSION':'PILOT BRIEFING',0,-3,5.5,'#383342');for(let k=0;k<2;k++)rect(c,-23+k*3,2+k*3,46-7*k,.7,'#77656c');c.restore()});
 c.restore(); // end deck clip
 for(let i=0;i<4;i++)post(c,[10,404,11,402][i],[18,18,548,549][i],3.2);
 // Front cabinet lip and fascia.
 poly(c,[[14,539],[38,554],[121,560],[150,553],[188,557],[226,554],[259,561],[339,555],[402,540],[401,560],[377,572],[38,573],[14,561]],grad(c,0,540,0,575,['#c4cbd0','#34394b','#858491','#282d41','#111825']));
 line(c,[[17,557],[39,566],[121,570],[152,563],[188,566],[225,563],[258,570],[338,564],[399,554]],'#d0c7bc',1.25);
 label(c,'O R B I T A L   A M U S E M E N T S',191,574,5.3,'#a3a7b9');
 }
 function bumper(c,b,t,hit,lit){
 const {x,y,r,color,letter}=b,l=hit>0?Math.min(1,hit):0;
 disk(c,x+2,y+6,r+3,r*.9+3,'#010413a0');
 disk(c,x,y+3,r+2,r*.91,grad(c,x,y-r,x,y+r,['#11192c','#496280','#253249','#a8a6a8','#45435a']));ring(c,x,y+2,r+1,r*.82,'#cbbabe',1);
 disk(c,x,y-2,r-2,r*.71,grad(c,x,y-r,x,y+r,['#e2d6b5','#82949e','#27253e','#3c435e']));ring(c,x,y-3,r-1,r*.70,'#e7bd89',1);for(let i=0;i<10;i++){let a=Math.PI*2*i/10,xx=x+(r-2.1)*Math.cos(a),yy=y-2+(r*.62)*Math.sin(a);disk(c,xx,yy,.9,.65,l?color:'#efe2b6')}
 if(l>0){c.save();c.shadowBlur=10*l;c.shadowColor=color;ring(c,x,y-2,r-1,r*.68,color,1.4+l*2);c.restore()}
 disk(c,x,y-8+(l?2:0),r*.72,r*.56,grad(c,x-r/2,y-r,x+r/2,y+5,['#fdf5c9',color,'#514055']));ring(c,x,y-8,r*.70,r*.53,'#eecca2',1);
 disk(c,x-4,y-12,r*.27,r*.10,'#ffffd0a0');label(c,letter,x,y-7,8,'#4b4354','Georgia');lamp(c,x,y+14,2.5,lit?'#a8efb5':'#8e6b4f',lit);
 }
 function flipper(c,fx,fy,ang,len,held){
 c.save();c.translate(fx,fy);c.rotate(ang);
 const body=(shift,fill)=>{c.save();c.translate(0,shift);c.beginPath();c.arc(0,0,8,Math.PI/2,Math.PI*1.5);c.lineTo(len,-5);c.arc(len,0,5,-Math.PI/2,Math.PI/2);c.lineTo(0,8);c.fillStyle=fill;c.fill();c.restore()};
 body(4,'#060b179a');body(2,'#2e2536');body(0,grad(c,0,-8,0,8,['#fff0c8','#e4d5ad','#8c626c','#673d59']));
 line(c,[[2,-5],[len-1,-3.7]],'#fff2cd',1);line(c,[[9,0],[len-3,.5]],held?'#f8c0a6':'#bf6377',1.8);disk(c,0,0,4,4,'#c6b79c');c.restore();
 }
 function ball(c,x,y,r){disk(c,x+2.5,y+4,r+1.5,r*.9,'#02050c91');const g=c.createRadialGradient(x-r*.35,y-r*.44,0,x,y,r);g.addColorStop(0,'#fff');g.addColorStop(.17,'#fff');g.addColorStop(.40,'#c1dae2');g.addColorStop(.52,'#596577');g.addColorStop(.64,'#293150');g.addColorStop(.79,'#52647b');g.addColorStop(1,'#c8d5d8');disk(c,x,y,r,r,g);ring(c,x,y,r,r,'#a7b0c6',.6)}
 function spring(c,charge){const y=503+charge*17;rect(c,370,466,19,67,'#101829');const pts=[];for(let i=0;i<=15;i++){pts.push([i%2?388:373,y+i*(536-y)/15])}line(c,pts,'#737b8d',2);rect(c,371,y-6,17,5,grad(c,371,y-6,371,y-1,['#d3d9cf','#707a90','#223045']));}
 return {W,H,border,leftReturn,rightReturn,slings,inner,bumpers,posts,target,makeBoard,bumper,flipper,ball,spring,rail,lamp,line,label,ring,rect};
})();
