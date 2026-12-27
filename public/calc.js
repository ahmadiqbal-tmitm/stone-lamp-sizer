// Sizes, stone and cost for one lamp at any height. No page code here, so it can be reused elsewhere.
const SQFT=10.7639104, DENSITY=2.7e-6; // sq ft in a square metre; kg per cubic mm, the figure used for the weights in the design file
const mv=(v,f,k)=>k*(v-(f||0))+(f||0);
const at=(p,k)=>[mv(p[0],p[2],k),mv(p[1],p[3],k)];
const line=(a,k)=>a.map(p=>at(p,k));
const area=q=>Math.abs(q.reduce((s,[x,y],i)=>{const [a,b]=q[(i+1)%q.length];return s+x*b-a*y},0))/2;
const box=q=>{const x=q.map(p=>p[0]),y=q.map(p=>p[1]);return [Math.max(...x)-Math.min(...x),Math.max(...y)-Math.min(...y)]};
function blanks(L,k){const o={};for(const p of L.pieces){const q=line(p.out,k),[w,h]=box(q);o[p.s]=(o[p.s]||0)+p.q*(p.blank=='box'?w*h:p.blank=='area'?area(q):0)}return o}
function sizeLamp(L,h){
  const k=h/L.H,b1=blanks(L,1),b=blanks(L,k),stone={};
  for(const s in b)stone[s]=b[s]/b1[s]*L.base[s]/1e6; // m² for one lamp, before the extra
  let kg=0;for(const p of L.pieces)kg+=p.q*p.t*DENSITY*(area(line(p.out,k))-p.holes.reduce((s,x)=>s+area(line(x,k)),0));
  return {k,w:L.W*k,h,d:L.fixD?L.D:L.D*k,kg,stone};
}
const smallest=L=>Math.ceil(Math.max(...L.need.map(([,a,b,n])=>(n-b)/a))*L.H-1e-6);
function order(L,h,count,waste){const z=sizeLamp(L,h),o={};for(const s in z.stone){const net=z.stone[s]*count,one=Math.round(z.stone[s]*(1+waste/100)*SQFT*100)/100;o[s]={net,m2:net*(1+waste/100),ft:+(one*count).toFixed(2)}}return o} // sq ft is rounded per lamp, so units x sq ft each always matches the total
if(typeof module!='undefined')module.exports={mv,at,line,area,box,sizeLamp,smallest,order,SQFT};
