/* Party light for the "Arma tu fiesta" scene. Pure function of time, so the page and the exported video match.
   draw(ctx, w, h, t, o): t = seconds since the party started; o = {x,y} light source, s = scale, cones = [[x,y,r]...] */
(()=>{const TAU=Math.PI*2,C=['#FF2E93','#FF7A1A','#FFC233','#FFF3DC','#FF4B3A','#7C5CFF'];
const rnd=i=>{const x=Math.sin(i*127.1+311.7)*43758.5453;return x-Math.floor(x)},cl=v=>Math.max(0,Math.min(1,v));
const BPM=120,beat=t=>{const p=(t*BPM/60)%1;return Math.exp(-p*5)};
// light is painted small and scaled up: the browser's smoothing turns it into haze, and it costs very little
let lo,md;function back(C2,W,H,t,O){if(t<0)return;lo=lo||document.createElement('canvas');const z=Math.min(1,400/Math.max(W,H)),w=lo.width=Math.round(W*z),h=lo.height=Math.round(H*z),c=lo.getContext('2d'),o={x:O.x*z,y:O.y*z,s:O.s*z};wash(c,w,h,t,o);// shrink first: that averages away the grain browsers add to gradients, which enlarging would turn into dots
 md=md||[document.createElement('canvas'),document.createElement('canvas')];let src=lo;md.forEach((d,i)=>{d.width=Math.round(w/(2<<i));d.height=Math.round(h/(2<<i));const g=d.getContext('2d');g.imageSmoothingQuality='high';g.drawImage(src,0,0,d.width,d.height);src=d});C2.imageSmoothingEnabled=true;C2.imageSmoothingQuality='high';C2.drawImage(src,0,0,W,H)}
function wash(c,w,h,t,o){const on=cl(t/.5),b=beat(t);c.save();c.globalCompositeOperation='screen';
 // colour washes drifting across the wall
 [[.18,.25,'255,46,147',.5],[.9,.15,'70,60,255',.75],[.42,.95,'190,20,200',.5]].forEach(([x,y,k,a],i)=>{const cx=w*(x+.12*Math.sin(t*.785+i*2)),cy=h*(y+.1*Math.cos(t*.785+i)),r=Math.max(w,h)*(.5+.05*b),g=c.createRadialGradient(cx,cy,0,cx,cy,r);g.addColorStop(0,`rgba(${k},${a*on*(.75+.25*b)})`);g.addColorStop(1,`rgba(${k},0)`);c.fillStyle=g;c.fillRect(0,0,w,h)});
 // sweeping beams from behind the tower: nested wedges, so the edges fall off like light in haze
 const L=Math.hypot(w,h);for(let i=0;i<8;i++){const a=-Math.PI/2+(i-3.5)*.42+Math.sin(t*.785+i*1.3)*.3,wd=.13+.04*Math.sin(i*3),k=['255,120,40','255,40,150','255,200,110','150,90,255'][i%4],g=c.createRadialGradient(o.x,o.y,0,o.x,o.y,L*.92),pw=on*(.75+.45*b);g.addColorStop(0,`rgba(${k},${.14*pw})`);g.addColorStop(.45,`rgba(${k},${.064*pw})`);g.addColorStop(1,`rgba(${k},0)`);c.fillStyle=g;for(let n=1;n<=10;n++){const q=wd*Math.pow(n/10,1.4);c.beginPath();c.moveTo(o.x,o.y);c.arc(o.x,o.y,L,a-q,a+q);c.closePath();c.fill()}}
 // the hot spot behind the screen breathes with the bass
 {const r=h*(.42+.1*b),g=c.createRadialGradient(o.x,o.y,0,o.x,o.y,r);g.addColorStop(0,`rgba(255,120,60,${.75*on})`);g.addColorStop(.4,`rgba(255,40,140,${.36*on})`);g.addColorStop(1,'rgba(120,40,255,0)');c.fillStyle=g;c.fillRect(0,0,w,h)}
 // sound rings, one per beat
 for(let i=0;i<5;i++){const p=((t*BPM/60)+i)/5%1,r=p*Math.max(w,h)*.75;if(t*BPM/60<5*p-.001)continue;const lw=(26+50*(1-p))*o.s,g=c.createRadialGradient(o.x,o.y,Math.max(0,r-lw),o.x,o.y,r+lw),k=['255,122,26','255,46,147','255,194,51'][i%3];g.addColorStop(0,`rgba(${k},0)`);g.addColorStop(.5,`rgba(${k},${(1-p)*.6*on})`);g.addColorStop(1,`rgba(${k},0)`);c.fillStyle=g;c.fillRect(0,0,w,h)}
 c.restore()}
function front(c,w,h,t,o){if(t<0)return;
 // speaker cones thump
 c.save();c.globalCompositeOperation='lighter';const b=beat(t);o.cones.forEach(([x,y,r])=>{const g=c.createRadialGradient(x,y,0,x,y,r*1.9);g.addColorStop(0,`rgba(255,120,20,${.55*b})`);g.addColorStop(.5,`rgba(255,30,110,${.3*b})`);g.addColorStop(1,'rgba(255,70,130,0)');c.fillStyle=g;c.fillRect(x-r*2,y-r*2,r*4,r*4)});c.restore();
 // confetti: a burst, then a steady fall that loops every 4 s
 for(let i=0;i<130;i++){const R=n=>rnd(i*7+n),sz=(7+13*R(1))*o.s*(i%9?1:1.9);let x,y,al=1;
  if(i<60){const u=t-.02*R(2);if(u<0||u>2.6)continue;const a=-Math.PI/2+(R(3)-.5)*2.6,v=(.7+.9*R(4))*h*1.25;x=o.x+Math.cos(a)*v*(1-Math.exp(-u*1.7))/1.2;y=o.y+Math.sin(a)*v*(1-Math.exp(-u*1.7))/1.2+h*.34*u*u*.6;al=cl((2.6-u)/.5)}
  else{const p=(t/4+R(2))%1;if(t<p*4-.0)continue;x=w*R(3)+Math.sin(t*1.57+i)*22*o.s;y=-30+(h+60)*p}
  const sp=(R(5)>.5?1:-1)*(1+Math.floor(R(6)*2))*TAU/4,f=Math.cos(t*sp*2+i);c.save();c.globalAlpha=al;c.translate(x,y);c.rotate(t*sp+i);c.scale(1,Math.abs(f)*.85+.15);c.fillStyle=C[i%6];if(i%5==0){c.beginPath();c.arc(0,0,sz*.5,0,TAU);c.fill()}else c.fillRect(-sz/2,-sz*.3,sz,sz*.6);c.restore()}}
window.Party={back,front,beat,BPM}})();
