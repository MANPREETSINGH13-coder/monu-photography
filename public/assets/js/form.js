/* form */
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const FUNC="Engagement,Haldi,Mehendi,Sangeet,Baraat,Wedding,Reception".split(","),SVCS=["Photography","Cinematography","Pre-wedding shoot","Highlight film","Wedding album","Complete package"],CM=["WhatsApp","Phone call","Email"],PKN=["Essential","Signature","Premium","Custom"];
const chk=(id,l,n,t="checkbox")=>$("#"+id).innerHTML=l.map((v,i)=>`<label><input type="${t}" name="${n}" value="${v}"${t=="radio"&&!i?" checked":""}> ${v}</label>`).join("");
chk("fnc",FUNC,"f2");chk("svc",SVCS,"sv");chk("cmth",CM,"cm","radio");
$("#dy").innerHTML=[1,2,3,4,5,"6+"].map(n=>`<option>${n}</option>`).join("");$("#pkg").innerHTML=["Not sure yet",...PKN].map(n=>`<option>${n}</option>`).join("");const today=()=>{const d=new Date();return new Date(d-d.getTimezoneOffset()*6e4).toISOString().slice(0,10)};$("#dt").min=today();
const fsx=$$(".fs"),TT=["Your details","Wedding details","Service requirements","Budget & notes"];let fst=0;
const show=n=>{fst=n;fsx.forEach((f,i)=>f.hidden=i!=n);$("#bar").style.width=(n+1)*25+"%";$("#stl").textContent=`Step ${n+1} of 4 · ${TT[n]}`;$("#bk").hidden=!n;$("#nx").hidden=n==3;$("#sd").hidden=n!=3;$("#er").textContent=""};show(0);
const G=n=>$$(`[name=${n}]:checked`).map(i=>i.value);
const isMobile=v=>/^(?:\+91|91|0)?[6-9]\d{9}$/.test(v.replace(/[\s()-]/g,""));
const CHK=[()=>$("#fn").value.trim().length<2?"Please enter your full name.":!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test($("#em").value.trim())?"Please enter a valid email address.":!isMobile($("#ph").value)?"Please enter a valid 10-digit Indian mobile number.":"",()=>!$("#dt").value?"Please choose your wedding date.":$("#dt").value<today()?"Please choose today or a future date.":$("#vn").value.trim().length<2?"Please enter the city and venue.":"",()=>G("sv").length?"":"Please select at least one service.",()=>$("#cs").checked?"":"Please agree to be contacted to continue."];
const stepOk=n=>{const m=CHK[n]();$("#er").textContent=m;return!m};
$("#nx").onclick=()=>{if(stepOk(fst)){show(fst+1);$("#stl").scrollIntoView({block:"center",behavior:"smooth"})}};$("#bk").onclick=()=>show(fst-1);
document.addEventListener("click",e=>{const a=e.target.closest("[data-s]");if(!a)return;const v=a.dataset.s;if(v.endsWith("package")){const o=PKN.find(p=>v.startsWith(p));if(o)$("#pkg").value=o}else{const c=$$("#svc input").find(i=>i.value===v);if(c)c.checked=true}});
let FD={};
const dfmt=s=>new Date(s+"T00:00").toLocaleDateString("en-IN",{day:"numeric",month:"long",year:"numeric"});
const rows=()=>[["Name",FD.name],["Phone / WhatsApp",FD.phone],["Email",FD.email],["Wedding date",dfmt(FD.date)],["City & venue",FD.venue],["Functions",FD.fn.join(", ")||"—"],["Event days",FD.days],["Services",FD.sv.join(", ")],["Package",FD.pkg],["Budget",FD.bd||"To discuss"],["Preferred contact",FD.cm],["Notes",FD.nt||"—"]];
const txt=()=>`*Wedding enquiry — Monu Photography*\nRef: ${FD.ref}\n\n`+rows().map(r=>`*${r[0]}:* ${r[1]}`).join("\n");
async function shareImg(){await document.fonts.ready;const W=1080,r=rows(),c=document.createElement("canvas");c.width=W;const x=c.getContext("2d"),sans="500 34px Jost,sans-serif";x.font=sans;
 const wrap=(t,w)=>{const o=[];let l="";for(const wd of String(t).split(" ")){const n=l?l+" "+wd:wd;if(x.measureText(n).width>w&&l){o.push(l);l=wd}else l=n}o.push(l);return o};
 let H=440;r.forEach(q=>{q.l=wrap(q[1],W-200);H+=50+q.l.length*46+22});H+=150;c.height=H;x.font=sans;
 const g=x.createLinearGradient(0,0,W,H);g.addColorStop(0,"#4a0c18");g.addColorStop(1,"#1c0709");x.fillStyle=g;x.fillRect(0,0,W,H);x.strokeStyle="#d9b25f";x.lineWidth=3;x.strokeRect(28,28,W-56,H-56);x.lineWidth=1;x.strokeRect(44,44,W-88,H-88);
 const im=new Image();im.src=$("#lg").src;await im.decode().catch(()=>{});x.save();x.beginPath();x.arc(W/2,150,62,0,7);x.clip();x.drawImage(im,W/2-62,88,124,124);x.restore();
 x.textAlign="center";x.fillStyle="#d9b25f";x.font="italic 500 84px 'Cormorant Garamond',serif";x.fillText("Wedding Enquiry",W/2,320);x.font="500 24px Jost,sans-serif";x.fillStyle="#d8c0b0";x.fillText("MONU PHOTOGRAPHY  ·  REF "+FD.ref,W/2,372);
 let y=450;x.textAlign="left";r.forEach(q=>{x.font="500 22px Jost,sans-serif";x.fillStyle="#d9b25f";x.fillText(q[0].toUpperCase(),100,y);x.font=sans;x.fillStyle="#fbf4e6";q.l.forEach((t,i)=>x.fillText(t,100,y+44+i*46));y+=50+q.l.length*46+22});
 x.textAlign="center";x.font="500 24px Jost,sans-serif";x.fillStyle="#d8c0b0";x.fillText("Enquiry only — not a confirmed booking",W/2,H-96);x.fillText("Monu Photography & Event · Shahjahanpur · 09793518065",W/2,H-60);
 c.toBlob(async b=>{const f=new File([b],`enquiry-${FD.ref}.png`,{type:"image/png"});if(navigator.canShare&&navigator.canShare({files:[f]})){try{await navigator.share({files:[f],text:txt().replace(/\*/g,"")});return}catch(e){}}const a=document.createElement("a");a.href=URL.createObjectURL(b);a.download=f.name;a.click()},"image/png")}
$("#form").addEventListener("submit",e=>{e.preventDefault();if(fst<3){$("#nx").click();return}if(!stepOk(3))return;
 FD={name:$("#fn").value.trim(),email:$("#em").value.trim(),phone:$("#ph").value.trim(),date:$("#dt").value,venue:$("#vn").value.trim(),fn:G("f2"),days:$("#dy").value,sv:G("sv"),pkg:$("#pkg").value,bd:$("#bd").value,nt:$("#nt").value.trim(),cm:G("cm")[0],ref:"MP-"+$("#dt").value.replace(/-/g,"").slice(2)+"-"+Math.floor(100+Math.random()*900)};
 const full=["Functions","Services","Notes","City & venue"];
 $("#sum").innerHTML=`<div class="sh"><img src="${$("#lg").src}" alt=""><small>MONU PHOTOGRAPHY</small><h3>Wedding Enquiry</h3><small>REF ${FD.ref}</small></div><div class="sg2">${rows().map(r=>`<div class="${full.includes(r[0])?"full":""}"><span>${esc(r[0])}</span><b>${esc(r[1])}</b></div>`).join("")}</div><p style="font-size:.8rem;opacity:.7;margin:18px 0 0">This is an enquiry, not a confirmed booking. The studio will check your date and reply with a quote.</p><div class="cta"><button class="btn" id="s1">Send on WhatsApp</button><button class="btn o" id="s2">Share as image</button><button class="btn o" id="s3">Send by email</button><button class="btn o" id="s4">Edit details</button></div>`;
 $("#form").hidden=true;$("#sum").hidden=false;$("#sum").scrollIntoView({block:"start",behavior:"smooth"});
 $("#s1").onclick=()=>window.open(wa(txt()),"_blank","noopener");$("#s3").onclick=()=>location.href=`mailto:${MAIL}?subject=${encodeURIComponent("Wedding enquiry "+FD.ref)}&body=${encodeURIComponent(txt().replace(/\*/g,""))}`;$("#s4").onclick=()=>{$("#sum").hidden=true;$("#form").hidden=false;show(0)};$("#s2").onclick=shareImg});

