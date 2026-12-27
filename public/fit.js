// Where the light sits behind the stone, drawn from the front, side, above and below. Sizes in mm.
// Bulb and holder sizes are typical ones, not a particular brand.
const BULB={g:{name:'G9 capsule bulb',r:8.5,len:50,hw:22,hl:18,all:68},e:{name:'E14 candle bulb',r:17.5,len:88,hw:28,hl:36,all:124},s:{name:'GU10 spotlight, 35 mm wide',r:17.5,len:56,hw:26,hl:22,all:78}};
const PLATE_T=3;
// Shape of the stone round the light. plan: chains of outside corners [x, distance from wall], and flat slabs [x0, z0, x1, z1].
// side: the same through the middle, as [z, y]. open: what you see from above and below.
const boxy=(o={})=>g=>({plan:{chains:[{p:[[0,0],[0,g.D],[g.W,g.D],[g.W,0]],end:'z'}],gap:o.gap?o.gap(g):null},side:{rects:[[g.D-20,0,g.D,g.H]],pale:[[0,0,g.D,g.H]],holes:o.holes?o.holes.map(([a,b])=>[a*g.ky,b*g.ky]):[]}});
const tiled=(a,b,y,h)=>g=>({plan:{slabs:[[a*g.kx,0,a*g.kx+20,g.D-20],[b*g.kx-20,0,b*g.kx,g.D-20],[0,g.D-20,g.W,g.D]]},side:{rects:[[g.D-20,0,g.D,g.H]],pale:[[0,y*g.ky,g.D-20,(y+h)*g.ky]]}});
const six=[[0,0],[47.5,82.27],[142.5,82.27],[190,0]];
const FIT={
 2:{shape:boxy(),open:['open','open']},8:{shape:boxy(),open:['open','open']},
 19:{shape:boxy({holes:[[58,343]]}),open:['open','open']},28:{shape:boxy({holes:[[110,310]]}),open:['open','open']},
 5:{shape:boxy({gap:g=>[70*g.kx,84*g.kx]}),open:['open','open'],at:'through one of the bulbs'},
 3:{shape:g=>({front:[[0,0,20,270*g.ky],[g.W-20,0,g.W,270*g.ky]],plan:{chains:[{p:[[0,0],[0,g.D],[g.W,g.D],[g.W,0]],end:'z'}],slabs:[[21,0,g.W-21,20]]},side:{rects:[[0,0,20,g.H-22],[g.D-20,270*g.ky,g.D,g.H],[0,g.H-20,g.D,g.H]],pale:[[0,0,g.D,g.H]]}}),open:['closed','open'],z0:20},
 4:{shape:g=>({plan:{slabs:[[0,0,g.W,20]],chains:[{p:[[35*g.kx,20],[35*g.kx,g.D],[165*g.kx,g.D],[165*g.kx,20]],end:'z'}]},side:{rects:[[0,0,20,g.H],[g.D-20,50*g.ky,g.D,350*g.ky]],pale:[[20,50*g.ky,g.D-20,350*g.ky-65*g.kx]]}}),open:['open','open'],z0:20},
 9:{shape:g=>{const p=[[0,0],[23.43*g.kx,56.57*g.kz],[g.W/2,g.D],[136.57*g.kx,56.57*g.kz],[g.W,0]],a=Math.atan2(g.D-p[1][1],g.W/2-p[1][0]);return {plan:{chains:[{p,end:'z'}]},side:{rects:[[g.D-20/Math.cos(a),0,g.D,g.H]],pale:[[0,0,g.D,g.H]]}}},open:['open','open']},
 16:{shape:g=>({plan:{chains:[{p:[[0,0],[0,52*g.kz],[48*g.kx,g.D],[g.W,52*g.kz],[g.W,0]],end:'z'}]},side:{chains:[{p:[[52*g.kz,0],[g.D,265*g.ky],[52*g.kz,g.H]],end:'y'}],pale:[[0,0,52*g.kz,g.H]]}}),open:['open','open'],at:'through the peak'},
 23:{shape:g=>({plan:{chains:[{p:six.map(([x,z])=>[x*g.kx,z*g.kz]),end:'z'}],ghost:[[65,0],[80,25.98],[110,25.98],[125,0]].map(([x,z])=>[x*g.kx,z*g.kz])},side:{chains:[{p:[[25.98*g.kz,0],[82.27*g.kz,90*g.ky],[82.27*g.kz,350*g.ky],[25.98*g.kz,g.H]],end:'y'}],holes:[[135*g.ky,320*g.ky]]}}),open:['narrow','narrow']},
 31:{shape:g=>({plan:{chains:[{p:six.map(([x,z])=>[x*g.kx,z*g.kz]),end:'z'}]},side:{rects:[[82.27*g.kz-20,0,82.27*g.kz,g.H]],pale:[[0,90*g.ky,82.27*g.kz-20,310*g.ky]]}}),open:['open','open']},
 21:{shape:g=>({front:[[0,g.H-89*g.kz,g.W,g.H]],plan:{slabs:[[0,0,g.W,20]],chains:[{p:[[0,20],[0,g.D],[g.W,g.D],[g.W,20]],end:'z'}]},side:{rects:[[0,0,20,g.H]],chains:[{p:[[20,g.H],[62*g.kz,g.H],[g.D,g.H-32*g.kz],[g.D,g.H-89*g.kz]],end:'n'}]}}),open:['closed','open'],z0:20},
 22:{shape:g=>{const f=(a,b,z)=>[[a*g.kx,z,(a+30)*g.kx,z+20],[(b-30)*g.kx,z,b*g.kx,z+20]],h=[[0,0,30],[20,20,50],[40,40,70]];return {plan:{slabs:[...f(0,260,0),...f(20,240,20),...f(40,220,40),[55*g.kx,66,205*g.kx,86]]},side:{rects:h.flatMap(([y,z,b])=>[[z,y*g.kx,z+20,b*g.kx],[z,g.H-b*g.kx,z+20,g.H-y*g.kx]]).concat([[66,55*g.kx,86,g.H-55*g.kx]]),pale:[]}}},open:['closed','closed']},
 15:{shape:g=>({plan:{slabs:[[0,0,75*g.kx,20],[105*g.kx,0,g.W,20],[25*g.kx,20,75*g.kx,40],[105*g.kx,20,155*g.kx,40],[50*g.kx,40,130*g.kx,60]]},side:{rects:[[40,0,60,g.H]],pale:[[0,g.H/2-(210-65*1)*g.ky,20,g.H/2+(210-65*1)*g.ky],[20,35*g.ky,40,g.H-35*g.ky]]}}),open:['open','open']},
 24:{shape:g=>{const D=g.D-15*g.kz,y=v=>v*g.ky;return {front:[[0,y(60),g.W,y(60)+20],[0,y(380)-20,g.W,y(380)],[38*g.kx,0,38*g.kx+20,y(60)],[g.W-38*g.kx-20,0,g.W-38*g.kx,y(60)]],plan:{chains:[{p:[[20*g.kx,0],[20*g.kx,D],[250*g.kx,D],[250*g.kx,0]],end:'z'}],ghost:[[0,0],[0,g.D],[g.W,g.D],[g.W,0]]},side:{rects:[[D-20,y(60)+20,D,y(380)-20],[0,y(60),g.D,y(60)+20],[0,y(380)-20,g.D,y(380)],[D-20,y(380),D,g.H],[0,y(178)-30,110*g.kz-25,y(178)-20]],pale:[[0,y(60)+20,D-20,y(380)-20],[0,0,88*g.kz,y(60)]],holes:[[y(180)-20,y(352)-20,D-20,D]]}}},open:['closed','closed']},
 25:{shape:tiled(65,175,68,164),open:['open','open']},26:{shape:tiled(65,165,76,160),open:['open','open']},29:{shape:tiled(79.3,189.3,62.3,144),open:['open','open']},
 27:{shape:g=>({plan:{chains:[{p:[[0,0],[0,g.D],[g.W,g.D],[g.W,0]],end:'z'}],gap:[71.4*g.kx,g.W-71.4*g.kx],slabs:[[23*g.kx,g.D-40,g.W-23*g.kx,g.D-20,'green']]},side:{rects:[[g.D-40,0,g.D-20,g.H,'green']],pale:[[0,65*g.ky,g.D,365*g.ky]]}}),open:['open','open']},
 32:{shape:g=>{const d=v=>domeZ({D:70},v,g.kx,g.kz),m=[[18.6,39.7],[57.1,60],[95.6,65],[150,70],[204.4,65],[242.9,60],[281.4,39.7]];return {plan:{chains:[{p:[[0,0],...m.map(([x,z])=>[x*g.kx,d(z)]),[g.W,0]],end:'z',t:10}]},side:{chains:[{p:m.map(([y,z])=>[d(z),y*g.ky]),end:'y',t:10}]}}},open:['open','open']},
 33:{shape:g=>{const c=g.W/2,p=[0,1,2,3,4,5].map(i=>{const a=Math.PI*(1-i/5);return [c+145*Math.cos(a)*g.kx,145*.42*Math.sin(a)*g.kz]});return {front:[[c-45*g.kx,0,c+45*g.kx,20*g.ky]],plan:{chains:[{p,end:'z'}],ghost:[0,1,2,3,4,5].map(i=>{const a=Math.PI*(1-i/5);return [c+g.W/2*Math.cos(a),126*g.kz*Math.sin(a)]})},side:{also:['E'],chains:[{p:[[18*g.kz,20*g.ky],[83.2*g.kz,g.H]],end:'y'}],rects:[[0,0,25.7*g.kz,20*g.ky]]}}},open:['open','closed']},
 34:{shape:g=>{const c=g.W/2,p=[0,1,2,3,4,5].map(i=>{const a=Math.PI*(1-i/5);return [c+84*Math.cos(a)*g.kx,84*Math.sin(a)*g.kz]});return {plan:{chains:[{p,end:'z'}]},side:{chains:[{p:[[34*.951*g.kz,0],[83.69*g.kz,55*g.ky],[69.8*g.kz,g.H]],end:'y'}]}}},open:['narrow','closed']},
};
// which side piece holds the hook pocket, and how high its bottom edge sits
const HOOK={2:['B',0],8:['B',0],19:['B',0],28:['B',0],5:['B',0],3:['A',0],9:['A',0],16:['E',0],23:['A',90],31:['A',0],4:['C',50],24:['B',60,20],25:['B',68],26:['B',76],29:['B',62.3],27:['C',65]};
// small hooks or screws where there is no bar: [x, y], [kind]
const PEGS={32:['Hook',[58,242],[242,242]],33:['Hook',[90.5,100],[286.5,100]],34:['Hook',[26,110],[150,110]],15:['Screw',[66,320],[114,320],[66,110],[114,110]],21:['Screw',[50,225],[190,225]],3:['Screw',[41,340],[99,340]]};

// the inside line of a chain of stone faces
function inside(c,ref){const t=c.t||20,p=c.p,L=[];for(let i=0;i<p.length-1;i++){const [a,b]=[p[i],p[i+1]],m=Math.hypot(b[0]-a[0],b[1]-a[1]),d=[(b[0]-a[0])/m,(b[1]-a[1])/m];let n=[-d[1],d[0]];if((ref[0]-a[0])*n[0]+(ref[1]-a[1])*n[1]<0)n=[-n[0],-n[1]];L.push([[a[0]+n[0]*t,a[1]+n[1]*t],d,n])}
 const meet=(A,B)=>{const D=A[1][0]*B[1][1]-A[1][1]*B[1][0];if(Math.abs(D)<1e-6)return B[0];const k=((B[0][0]-A[0][0])*B[1][1]-(B[0][1]-A[0][1])*B[1][0])/D;return [A[0][0]+A[1][0]*k,A[0][1]+A[1][1]*k]};
 const end=(q,l)=>meet(l,[q,c.end=='n'?l[2]:[1,0]]);
 return [end(p[0],L[0]),...L.slice(1).map((l,i)=>meet(L[i],l)),end(p[p.length-1],L[L.length-1])]}

function fitting(L,z){
 z=full(L,z);const s=scales(L,z),g={W:z.w,H:z.h,D:z.d,kx:s[0],ky:s[1],kz:s[2]},F=FIT[L.n],S=F.shape(g),tall=L.n==3;
 const plates=L.fit.plates.map(([x,y,w,h])=>({x:x*g.kx,y:tall?z.h-60:y*g.ky,w,h,z:F.z0||0}));
 if(L.n==21)plates[0].y=g.H-(L.H-L.fit.plates[0][1])*g.kz;
 const bulbs=L.fit.bulbs.map(([k,dx,dy,d,a,i])=>{const P=plates[i];const near=L.n==5||L.n==28?Math.min(1,g.kx):1;return {k,x:P.x+dx*near,y:tall?z.h-32:P.y+dy,z:tall?d*Math.min(1,g.kz):d,a}});
 for(const c of S.plan.chains||[])c.in=inside(c,[g.W/2,F.z0||0]);
 for(const c of S.side.chains||[])c.in=inside(c,[0,g.H/2]);
 const H=HOOK[L.n],bars=H?cut(L,L.pieces.find(p=>p.id==H[0]),s).pk.map(q=>H[1]*g.ky+(H[2]||0)+q[5][1]):L.n==22?[g.H-150*g.kx]:[];
 // smallest space between the glass and the stone or the hook bar
 let gap=1e9,near='stone';const seg=(p,a,b)=>{const x=b[0]-a[0],y=b[1]-a[1],t=Math.max(0,Math.min(1,((p[0]-a[0])*x+(p[1]-a[1])*y)/(x*x+y*y||1)));return Math.hypot(a[0]+t*x-p[0],a[1]+t*y-p[1])};
 const lines=[],up=[],pipe=[],z0=F.z0||0,rect=(o,a,b,c,d)=>o.push([[a,b],[c,b]],[[a,d],[c,d]],[[a,b],[a,d]],[[c,b],[c,d]]);
 for(const c of S.plan.chains||[])c.in.forEach((p,i)=>i&&lines.push([c.in[i-1],p]));for(const r of S.plan.slabs||[])rect(lines,...r);
 for(const c of S.side.chains||[])c.in.forEach((p,i)=>i&&up.push([c.in[i-1],p]));
 for(const y of bars)rect(pipe,z0,y-7,z0+15,y+9);
 const hit=(d,w)=>{if(d<gap){gap=d;near=w}};
 for(const b of bulbs){const B=BULB[b.k],flat=Math.abs(b.a)==90,m=b.a==0||b.a==90?1:-1,pts=B.r==17.5?[[B.hl+B.len*.45,B.r],[B.hl+B.len*.75,B.r*.55],[B.all-1,1]]:[[B.hl+B.r,B.r],[B.hl+B.len/2,B.r],[B.all-B.r,B.r]];
  for(const [d,r] of pts){const x=b.x+(flat?m*d:0),y=b.y+(flat?0:m*d);for(const l of lines)hit(seg([x,b.z],...l)-r,'stone');for(const l of up)hit(seg([b.z,y],...l)-r,'stone');for(const l of pipe)hit(seg([b.z,y],...l)-r,'hook bar')}}
 return {g,S,F,plates,bulbs,bars,pegs:PEGS[L.n]?{kind:PEGS[L.n][0],at:PEGS[L.n].slice(1).map(([x,y])=>tall?[x<70?28*g.kx+13:g.W-28*g.kx-13,g.H-100]:[x*g.kx,L.n==21?g.H-(L.H-y)*g.kz:y*g.ky])}:null,gap,near};
}
if(typeof module!='undefined')module.exports={FIT,BULB,fitting};
