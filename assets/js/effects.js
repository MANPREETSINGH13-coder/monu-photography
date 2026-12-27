/* nav */
const bg=$("#bg"),lk=$("#lk"),setM=o=>{lk.classList.toggle("open",o);bg.setAttribute("aria-expanded",o);bg.setAttribute("aria-label",o?"Close menu":"Open menu");bg.textContent=o?"✕":"☰";document.body.style.overflow=o?"hidden":""};bg.onclick=()=>setM(!lk.classList.contains("open"));lk.onclick=e=>{if(e.target.closest("a"))setM(false)};
/* gate */
{const g=$("#gate");$("#gn").innerHTML=[..."MONU PHOTOGRAPHY"].map((c,i)=>`<span style="--i:${i}">${c==" "?"&nbsp;":c}</span>`).join("");document.body.style.overflow="hidden";setTimeout(()=>g.classList.add("open"),RM?0:3400);setTimeout(()=>document.body.classList.add("go"),RM?0:3700);setTimeout(()=>{g.remove();document.body.style.overflow=""},RM?100:5600)}
/* mandala */
{let s='<svg viewBox="-200 -200 400 400" fill="none" stroke="currentColor" stroke-width="1.1">';for(const[r,n,l]of[[190,24,16],[160,16,30],[120,12,44],[78,8,38]])for(let i=0;i<n;i++)s+=`<g transform="rotate(${i*360/n}) translate(0 ${-r})"><path d="M0 0C${l*.45} ${l*.35} ${l*.45} ${l*.9} 0 ${l}C${-l*.45} ${l*.9} ${-l*.45} ${l*.35} 0 0Z"/></g>`;$("#m1").innerHTML=s+'<circle r="196"/><circle r="130" stroke-dasharray="2 6"/><circle r="40"/></svg>'}
/* scroll fx */
const hero=$("#hero"),stk=$("#stk"),m1=$("#m1");let tick=0,lastY=scrollY,sv=0;
function fx(){tick=0;const vh=innerHeight,y=scrollY;sv=sv*.8+(y-lastY)*.2;lastY=y;$("#prog").style.transform=`scaleX(${Math.min(1,y/Math.max(1,document.documentElement.scrollHeight-vh))})`;$("#nav").classList.toggle("s",y>50);$("#fab").classList.toggle("on",y>520);
 if(!RM){m1.style.transform=`rotate(${y*.06}deg)`;if(y<vh)stk.style.transform=`translate3d(0,${y*-.06}px,0)`}
}
addEventListener("scroll",()=>{if(!tick){tick=1;requestAnimationFrame(fx)}},{passive:true});fx();
if(FINE&&!RM){let q=0,px=0,py=0;hero.addEventListener("pointermove",e=>{px=e.clientX;py=e.clientY;if(q)return;q=requestAnimationFrame(()=>{q=0;const r=hero.getBoundingClientRect();stk.style.setProperty("--mx",((px-r.left)/r.width*2-1).toFixed(3));stk.style.setProperty("--my",((py-r.top)/r.height*2-1).toFixed(3))})});
 let lt=0;addEventListener("pointermove",e=>{const n=performance.now();if(n-lt<45)return;lt=n;const s=document.createElement("i");s.className="spk";s.style.cssText=`left:${e.clientX}px;top:${e.clientY}px;--x:${(Math.random()-.5)*40}px;--y:${Math.random()*40}px`;document.body.appendChild(s);setTimeout(()=>s.remove(),900)})}
/* petals */
(()=>{const c=$("#pc");if(RM)return;const x=c.getContext("2d"),COL=["#f5a623","#ffcf5a","#e8731a","#d9b25f","#c2185b"];let w,h,ps=[],vis=1;const mk=i=>({x:Math.random()*w,y:i?Math.random()*h:-20,s:Math.random()*7+5,r:Math.random()*6,vr:(Math.random()-.5)*.03,f:Math.random()*6,vf:Math.random()*.03+.01,v:Math.random()*.7+.4,sw:Math.random()+.3,c:COL[Math.random()*5|0],a:Math.random()*.3+.6});
const size=()=>{w=c.width=c.offsetWidth;h=c.height=c.offsetHeight;ps=Array.from({length:Math.min(34,w/22|0)},()=>mk(1))};size();addEventListener("resize",size);
const loop=()=>{if(!vis||document.hidden){setTimeout(()=>requestAnimationFrame(loop),400);return}x.clearRect(0,0,w,h);const k=1+Math.min(Math.abs(sv),10)*.12;for(const p of ps){p.y+=p.v*k*1.8;p.x+=Math.sin(p.y/60+p.f)*p.sw*2;p.r+=p.vr*2;p.f+=p.vf*2;if(p.y>h+20)Object.assign(p,mk(0));x.save();x.translate(p.x,p.y);x.rotate(p.r);x.scale(1,Math.cos(p.f));x.globalAlpha=p.a;x.fillStyle=p.c;x.beginPath();x.moveTo(0,-p.s);x.bezierCurveTo(p.s*.9,-p.s*.5,p.s*.7,p.s*.8,0,p.s);x.bezierCurveTo(-p.s*.7,p.s*.8,-p.s*.9,-p.s*.5,0,-p.s);x.fill();x.restore()}requestAnimationFrame(loop)};
new IntersectionObserver(e=>vis=e[0].isIntersecting).observe(c);requestAnimationFrame(loop)})();
/* reveal */
const io=new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting){x.target.classList.add("in");io.unobserve(x.target)}}),{threshold:.12});$$(".up,.rev").forEach(n=>io.observe(n));$$(".sv").forEach(n=>{const i=[...n.parentNode.children].indexOf(n);n.style.transitionDelay=i*90+"ms"});
