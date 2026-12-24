/* "Arma tu fiesta", 2026. The tower falls into place, the balloon letters rise, then the party starts.
   Everything is a function of time, so the page and the exported video are the same scene.
   Without JS, or with reduced motion, the finished poster is shown and nothing moves. */
(()=>{const ev=document.querySelector('[data-build]');if(!ev||!window.Party)return;
const P=[...ev.querySelectorAll('.ev__p')],L=[...ev.querySelectorAll('.ev__l')],glow=ev.querySelector('.ev__glow'),dim=ev.querySelector('.ev__dim'),[cb,cf]=ev.querySelectorAll('canvas'),again=document.querySelector('.ev__again'),hold=document.querySelector('.ev__hold');
const still=matchMedia('(prefers-reduced-motion: reduce)').matches,T0=[.2,.45,.85,1.25,1.65,2.05],GO=2.5;
const CONES=[[562,1310,85],[319,1250,36],[304,1345,36],[405,1080,50],[554,1075,60],[447,718,33],[545,703,35],[552,585,38]];
const cl=v=>Math.max(0,Math.min(1,v)),out=v=>1-Math.pow(1-v,4);let U=1,W=1750,H=1125,ax=750,ay=-368,k=1,kb=1;
function size(){const s=getComputedStyle(ev),r=ev.getBoundingClientRect();W=+s.getPropertyValue('--W');H=+s.getPropertyValue('--H');ax=+s.getPropertyValue('--ax');ay=+s.getPropertyValue('--ay');U=r.width/W;const dpr=Math.min(devicePixelRatio||1,window.__evDpr||1.5);k=U*dpr;kb=Math.min(k,560/Math.max(W,H));/* haze needs few pixels: the browser enlarges it for free */[[cb,kb/U],[cf,dpr]].forEach(([c,q])=>{c.width=Math.round(r.width*q);c.height=Math.round(r.height*q)})}
function seek(t){const p=t-GO,b=p>0?Party.beat(p):0;
 P.forEach((e,i)=>{const f=cl((t-T0[i])/.42),s=t-T0[i]-.42;let y=f<1?-(1-f*f)*1300:0,r=s>0&&s<1.2?Math.sin(s*26)*Math.exp(-s*8)*.9:0;
  if(p>0){const lag=Party.beat(Math.max(0,p-i*.018));y-=(i<2?0:(i-1)*5)*lag;r+=Math.sin(p*Math.PI+i)*.5*(i<2?0:1)*cl(p)}
  e.style.transform=`translate3d(0,${y*U}px,0) rotate(${r}deg)`});
 L.forEach((e,i)=>{const s=out(cl((t-1.35-i*.085)/1.15)),y=(1-s)*(H+200),o=cl((t-2.2)/.8),hop=p>0?Party.beat(Math.max(0,p-(i%4)*.03))*(i%2?1:.55):0;
  const fy=Math.sin(t*Math.PI/2+i*.9)*9*o-hop*24,fx=Math.cos(t*Math.PI/2+i*1.7)*5*o,r=+e.dataset.r+(1-s)*30*(i%2?1:-1)+Math.sin(t*Math.PI/2+i*1.3)*3.5*o,q=1+hop*.045;
  e.style.transform=`translate3d(${fx*U}px,${(y+fy)*U}px,0) rotate(${r}deg) scale(${q},${q+hop*.03})`});
 glow.style.opacity=cl((t-.86)/.25);dim.style.opacity=cl(p/.35)*.62;
 const O=k=>({x:(ax+515)*k,y:(ay+860)*k,s:k*1.25,cones:CONES.map(([x,y,r])=>[(ax+x)*k,(ay+y)*k,r*k])});
 [[cb,Party.back,O(kb)],[cf,Party.front,O(k)]].forEach(([c,f,o])=>{const g=c.getContext('2d');g.clearRect(0,0,c.width,c.height);f(g,c.width,c.height,p,o)})}
size();window.__ev={seek,size};
if(still||!('IntersectionObserver'in window)){const d=()=>{size();seek(8.62)};d();addEventListener('resize',d);return}
document.documentElement.classList.add('ev-live');
let t=0,last=0,raf=0,seen=false,paused=false,ready=false;
const run=n=>{t+=Math.min(.05,(n-last)/1000);last=n;seek(t);raf=requestAnimationFrame(run)};
const sync=()=>{const go=seen&&!paused&&ready&&!document.hidden;if(go&&!raf){last=performance.now();raf=requestAnimationFrame(run)}else if(!go&&raf){cancelAnimationFrame(raf);raf=0}};
seek(0);Promise.all([...ev.querySelectorAll('img')].map(i=>i.decode().catch(()=>{}))).then(()=>{ready=true;sync()});
new IntersectionObserver(e=>{seen=e[e.length-1].isIntersecting;sync()},{threshold:.2}).observe(ev);
document.addEventListener('visibilitychange',sync);addEventListener('resize',()=>{size();seek(t)});
again.addEventListener('click',()=>{t=0;paused=false;hold.textContent='Pause the party';sync()});
hold.addEventListener('click',()=>{paused=!paused;hold.textContent=paused?'Play the party':'Pause the party';sync()})})();
