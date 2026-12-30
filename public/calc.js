// Sizes, angles, stone and cost for one lamp at any height, width and depth. No page code here, so it can be reused elsewhere.
const SQFT=10.7639104, DENSITY=2.7e-6; // sq ft in a square metre; kg per cubic mm, the figure used for the weights in the design file
const area=q=>Math.abs(q.reduce((s,[x,y],i)=>{const [a,b]=q[(i+1)%q.length];return s+x*b-a*y},0))/2;
const box=q=>{const x=q.map(p=>p[0]),y=q.map(p=>p[1]);return [Math.max(...x)-Math.min(...x),Math.max(...y)-Math.min(...y)]};
const sub3=(a,b)=>a.map((v,i)=>v-b[i]),dot3=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2],cross3=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],unit3=a=>{const m=Math.sqrt(dot3(a,a));return a.map(v=>v/m)};
const deg=c=>Math.acos(Math.max(-1,Math.min(1,c)))*180/Math.PI,shown=v=>String(+v.toFixed(1));
// how much each lamp size has grown: [width, height, depth]
const scales=(L,z)=>[z.w/L.W,z.h/L.H,L.fixD?1:z.d/L.D];
// a size left out keeps its original. A lamp marked round keeps its height and width equal.
const full=(L,z={})=>({h:z.h??L.H,w:L.round?z.h??L.H:z.w??L.W,d:L.fixD?L.D:z.d??L.D});

// the longest flat triangle in a face, which gives its direction
function facing(q,c){let best=[0];const a=q[0];for(let i=1;i<q.length-1;i++){const n=cross3(sub3(q[i],a),sub3(q[i+1],a)),m=dot3(n,n);if(m>best[0])best=[m,n]}
 const n=unit3(best[1]),mid=[0,1,2].map(i=>q.reduce((s,p)=>s+p[i],0)/q.length-c[i]);return dot3(n,mid)<0?n.map(v=>-v):n}

// one piece at the new size, in flat mm: outline, holes, pockets, grooves, edge angles and measurements
// the star dome's top keeps its gentle lean at any depth, and only the slopes below it stretch
const domeZ=(L,z,kx,kz)=>{const top=60,D=L.D*kz;return z>top-.01?D-(L.D-z)*kx:z*(D-(L.D-top)*kx)/top};
function cut(L,p,[kx,ky,kz]){
 const K={x:kx,y:ky,z:kz};
 if(!p.p3){
  const ax=p.ax||'xy',a=K[ax[0]],b=K[ax[1]],X=(v,f=0)=>a*(v-f)+f;
  const Y=(v,f=0)=>{const t=v-f;
   if(p.top)return t<=.01?f:L.H*b-kz*(L.H-t)+f; // measured down from the top
   if(p.arc){const [H,spring,bot,inset]=p.arc,top=(H+inset)*b-inset*kx,lo=bot*kx,hi=top-(H-spring)*kx;return f+(t<=bot?t*kx:t>=spring?top-(H-t)*kx:lo+(t-bot)/(spring-bot)*(hi-lo))}
   return b*t+f};
  const at=q=>[X(q[0],q[2]),Y(q[1],q[3])],line=q=>q.map(at);
  return {rc:(p.rc||[]).map(([q,d])=>[line(q),d]),step:p.step?[line(p.step[0]),p.step[1]]:null,out:line(p.out),holes:p.holes.map(line),pk:p.pk.map(line),rd:p.rd.map(r=>[...at(r),r[4],r[5]]),gr:p.gr.map(line),bv:p.bv.map(([A,B,t,to])=>[at(A),at(B),t,{deg:parseFloat(t),side:1,to}]),
   dims:p.dims.map(([k,A,B,l])=>/h/i.test(k)?[k,X(...A),X(...B),l]:[k,Y(...A),Y(...B),l]),
   text:p.tx.map(([,,t])=>{let i=0;const r=/Radius/i.test(t);return t.replace(/\{(.+?)\}/g,(_,v)=>r?shown(v*kx):p.arc?shown(v*kx):shown(v*(i++?b:a)))}),note:p.note};
 }
 const sc=q=>[q[0]*kx,q[1]*ky,L.shallow?domeZ(L,q[2],kx,kz):q[2]*kz],q3=p.p3.map(sc),[F,mode,sx,sy]=p.fr,[f0,f1,f2]=F.map(sc),c=sc(p.c);
 const e=unit3(sub3(f1,f0)),w=sub3(f2,f0),along=dot3(w,e),m=unit3(w.map((v,i)=>v-along*e[i])),U=(mode=='h'?e:m).map(v=>v*sx),V=(mode=='h'?m:e).map(v=>v*sy);
 const flat=q=>{const r=sub3(q,f0);return [dot3(r,U),dot3(r,V)]},raw=q3.map(flat),x0=Math.min(...raw.map(q=>q[0])),y0=Math.min(...raw.map(q=>q[1])),at=q=>{const [x,y]=flat(sc(q));return [x-x0+(q[3]||0),y-y0+(q[4]||0)]};
 const out=raw.map(([x,y])=>[x-x0,y-y0]),n=facing(q3,c);
 return {out,holes:p.holes.map(h=>h.map(at)),pk:p.pk.map(h=>h.map(at)),rd:p.rd.map(r=>[...at(r.slice(0,3)),r[3],r[4]]),gr:p.gr.map(h=>h.map(at)),
  // side is 1 when the inside face ends up shorter than the outside, and -1 when it is longer
  bv:p.bv.map(([i,j,o,to])=>{const f=deg(Math.abs(n[2]));let a,side;
   if(o=='wall'){a=90-f;side=n[2]>=0?1:-1}else if(o=='flat'){a=f;side=-1}
   else{const O=o.map(sc);a=deg(dot3(n,facing(O,c)))/2;const far=O.map(v=>dot3(n,sub3(v,q3[i]))).sort((x,y)=>Math.abs(y)-Math.abs(x))[0];side=far<=0?1:-1}
   return [out[i],out[j],shown(a)+'°',{deg:a,side,to}]}),
  dims:p.dims.map(([k,A,B,l])=>{const i=/h/i.test(k)?0:1;return [k,at(A)[i],at(B)[i],l]}),text:[],
  note:p.note.replace(/\{(.+?)\}/g,(_,v)=>{const N=q3.length;for(let i=0;i<N;i++)if(Math.abs(Math.sqrt(dot3(...Array(2).fill(sub3(p.p3[i],p.p3[(i+1)%N]))))-v)<.6){const s=sub3(q3[i],q3[(i+1)%N]);return shown(Math.sqrt(dot3(s,s)))}return v})};
}
// the outside of the lamp unfolded flat, so pieces that meet can be cut next to each other
function unfold(L,z){
 const s=scales(L,full(L,z)),cs=Object.fromEntries(L.pieces.map(p=>[p.id,cut(L,p,s)])),mid=q=>[0,1].map(i=>q.reduce((a,p)=>a+p[i],0)/q.length);
 return (L.net||[]).map(list=>{const done=[],folds=[];
  for(const [id,to,te,oe,gap=0] of list){const c=cs[id],edge=(d,e)=>Array.isArray(e)?e.map(i=>d.out[i]):[d.bv[e][0],d.bv[e][1]];let M=q=>q;
   if(to!=null){const P=done[to],[a,b]=edge(cs[P.id],te).map(P.M),[c0,c1]=edge(c,oe),m=Math.hypot(b[0]-a[0],b[1]-a[1]),d=[(b[0]-a[0])/m,(b[1]-a[1])/m],n=[-d[1],d[0]],w=Math.hypot(c1[0]-c0[0],c1[1]-c0[1]),e=[(c1[0]-c0[0])/w,(c1[1]-c0[1])/w];
    const pc=mid(P.out),out=(pc[0]-a[0])*n[0]+(pc[1]-a[1])*n[1]>0?-1:1,oc=mid(c.out),own=(oc[0]-c0[0])*-e[1]+(oc[1]-c0[1])*e[0]>0?1:-1;
    M=q=>{const x=(q[0]-c0[0])*e[0]+(q[1]-c0[1])*e[1],y=((q[0]-c0[0])*-e[1]+(q[1]-c0[1])*e[0])*own*out+gap*s[0]*out;return [a[0]+d[0]*x+n[0]*y,a[1]+d[1]*x+n[1]*y]};
    if(!gap)folds.push([a,b,Math.abs(m-w)])}
   done.push({id,M,out:c.out.map(M),holes:c.holes.map(h=>h.map(M))})}
  return {items:done,folds}});
}
function blanks(L,s){const o={};for(const p of L.pieces){const q=cut(L,p,s).out,[w,h]=box(q);o[p.s]=(o[p.s]||0)+p.q*(p.blank=='box'?w*h:p.blank=='area'?area(q):0)}return o}
const first=new Map();
function sizeLamp(L,z){
 z=full(L,z);const s=scales(L,z);if(!first.has(L))first.set(L,blanks(L,[1,1,1]));
 const b1=first.get(L),b=blanks(L,s),stone={};
 for(const k in b)stone[k]=b[k]/b1[k]*L.base[k]/1e6; // m² for one lamp, before the extra
 let kg=0;for(const p of L.pieces)if(!p.plate){const c=cut(L,p,s);kg+=p.q*p.t*DENSITY*(area(c.out)-c.holes.reduce((a,x)=>a+area(x),0)-c.bv.reduce((a,[A,B,,x])=>a+x.side*p.t/2*Math.tan(x.deg*Math.PI/180)*Math.hypot(A[0]-B[0],A[1]-B[1]),0))} // angled edges take a wedge off
 if(L.cat)for(const p of L.pieces)if(!p.plate){const c=cut(L,p,s);kg-=DENSITY*(10*c.pk.reduce((a,x)=>a+area(x),0)+10*c.rd.reduce((a,r)=>a+Math.PI*r[2]*r[2],0)+(c.rc||[]).reduce((a,[q,d])=>a+d*area(q),0)+(c.step?c.step[1]*(area(c.out)-area(c.step[0])):0))} // the back pocket, knob holes and carving
 return {...z,s,kg,stone};
}
// what is too small for the light: [[which size, smallest mm that works with the other sizes as they are]]
function tooSmall(L,z){
 z=full(L,z);const s=scales(L,z),I={width:0,height:1,depth:2},size=[L.W,L.H,L.D],bad={};
 for(const [k,x,y,d,n,min] of L.need){const a=[x,y,d],v=a[0]*s[0]+a[1]*s[1]+a[2]*s[2]+n;if(v<min-1e-6){const i=I[k];bad[k]=Math.max(bad[k]||0,Math.ceil((s[i]+(min-v)/a[i])*size[i]-1e-6))}}
 return Object.entries(bad);
}
function order(L,z,count,waste){const r=sizeLamp(L,z),o={};for(const s in r.stone){const m2=+(Math.round(r.stone[s]*(1+waste/100)*1000)/1000*count).toFixed(3);o[s]={net:r.stone[s]*count,m2,ft:m2*SQFT}}return o} // m² is rounded to 3 places per lamp, so units x m² x price always matches the total
if(typeof module!='undefined')module.exports={domeZ,area,box,unfold,full,scales,cut,sizeLamp,tooSmall,order,SQFT};
