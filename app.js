const PAGEF={"features":"features.html","download":"download.html","about":"about.html","contact":"contact.html","privacy-policy":"privacy.html","terms-and-conditions":"terms.html","community-guidelines":"guidelines.html"};
function legacy(){var h=location.hash.slice(1);if(!window.AU_PAGE&&h!=="features"&&h!=="download"&&PAGEF[h])location.replace(PAGEF[h])}legacy();addEventListener("hashchange",legacy);
document.addEventListener("click",function(e){var b=e.target.closest&&e.target.closest(".np-back,.np-x");if(!b)return;if(b.classList.contains("np-back")){var same=false;try{same=document.referrer&&new URL(document.referrer).origin===location.origin}catch(x){}if(same&&history.length>1)history.back();else location.href="/"}else location.href="/"});

const $=s=>document.querySelector(s);
$("#wt").innerHTML=[..."WELCOME TO"].map((c,i)=>`<span style="animation-delay:${.2+i*.05}s">${c==" "?"&nbsp;":c}</span>`).join("");
$("#sn").innerHTML=[..."AU ESPORTZ"].map((c,i)=>`<span style="animation-delay:${.5+i*.06}s">${c==" "?"&nbsp;":c}</span>`).join("");
if(window.AU_PAGE){const x=$("#sp");x&&x.remove();document.body.classList.remove("lock")}
const rm=matchMedia("(prefers-reduced-motion:reduce)").matches;
setTimeout(()=>{{const x=$("#sp");x&&x.classList.add("out")}document.body.classList.remove("lock");document.querySelectorAll("#top .hero .rv").forEach((e,i)=>setTimeout(()=>e.classList.add("in"),200+i*150))},(rm||window.AU_SKIP)?0:2600);setTimeout(()=>{const x=$("#sp");x&&x.remove()},3800);
function sc(){const m=document.documentElement.scrollHeight-innerHeight;$("#sb").style.width=(m>0?scrollY/m*100:0)+"%";$("#h").classList.toggle("s",scrollY>30)}addEventListener("scroll",sc,{passive:true});sc();
$("#mn").onclick=()=>{$("#mn").classList.toggle("x",$("#nv").classList.toggle("o"))};$("#nv").onclick=e=>{if(e.target.tagName=="A"){$("#nv").classList.remove("o");$("#mn").classList.remove("x")}};
(function(){const P=["Your Game.","Your Skill.","Your Legacy."],H=document.querySelector(".hv-hand"),B=document.querySelector(".hv-band"),ty=document.getElementById("ty2"),rm=matchMedia("(prefers-reduced-motion:reduce)").matches,sl=m=>new Promise(r=>setTimeout(r,m));
async function cycle(){await sl(window.AU_SKIP?400:2900);for(;;){[H,B].forEach(e=>{e.classList.remove("out");void e.offsetWidth;e.classList.add("go")});await sl(7000);[H,B].forEach(e=>{e.classList.remove("go");e.classList.add("out")});await sl(1000)}}
async function phr(){if(rm){ty.textContent=P.join(" ");return}await sl(window.AU_SKIP?600:3200);const C=["#0b57e8","#080b12","#0b57e8"];for(let k=0;;k=(k+1)%3){const p=P[k];ty.style.color=C[k];for(let c=1;c<=p.length;c++){ty.textContent=p.slice(0,c);await sl(95)}await sl(1400);for(let c=p.length-1;c>=0;c--){ty.textContent=p.slice(0,c);await sl(40)}await sl(250)}}
if(!rm)cycle();phr()})();
(function(){const $=s=>document.querySelector(s),h=$("#ty"),t=$("#ty2"),hand=$(".hv-hand"),img=hand.querySelector("img");
const TB=[[0,.466],[.1,.466],[.45,.443],[.5,.389],[.55,.372],[.6,.336],[.65,.305],[.7,.292],[.8,.25],[.9,.226],[1,.2]];
const edge=f=>{f=Math.max(0,Math.min(1,f));for(let i=1;i<TB.length;i++)if(f<=TB[i][0]){const a=TB[i-1],b=TB[i];return a[1]+(b[1]-a[1])*(f-a[0])/(b[0]-a[0])}return TB[TB.length-1][1]};
function em(el,txt){const m=document.createElement("span"),c=getComputedStyle(el);m.style.cssText="position:absolute;left:-9999px;top:0;visibility:hidden;white-space:nowrap;font-size:100px;font-family:"+c.fontFamily+";font-weight:"+c.fontWeight+";letter-spacing:"+c.letterSpacing;m.textContent=txt;document.body.appendChild(m);const w=m.getBoundingClientRect().width/100;m.remove();return w}
function fit(){if(innerWidth<10)return;const W=innerWidth,cap=Math.min(.076*W,64);h.style.fontSize=cap+"px";
for(let n=0;n<3;n++){const hr=hand.getBoundingClientRect(),iw=img.offsetWidth,ih=iw*820/760,il=hr.left+img.offsetLeft,hl=h.getBoundingClientRect().left;let fs=cap;
[...h.children].forEach(l=>{const r=l.getBoundingClientRect(),f=(r.bottom-hr.top)/ih,al=il+edge(f+.03)*iw-hl-10;fs=Math.min(fs,al/em(h,l.textContent))});
h.style.fontSize=Math.max(14,fs)+"px"}
const capT=Math.min(.056*W,32);t.style.fontSize=capT+"px";const hr=hand.getBoundingClientRect(),iw=img.offsetWidth,ih=iw*820/760,il=hr.left+img.offsetLeft,r=t.getBoundingClientRect(),f=(r.bottom-hr.top)/ih,al=il+edge(f+.03)*iw-r.left-10;
const e=Math.max(em(t,"Your Game."),em(t,"Your Skill."),em(t,"Your Legacy."))+.15;t.style.fontSize=Math.max(14,Math.min(capT,al/e))+"px"}
fit();addEventListener("resize",fit);if(document.fonts)document.fonts.ready.then(fit);addEventListener("load",fit)})();
(function(){const $=s=>document.querySelector(s),tk=$("#pvt"),card=$(".pv-card"),dots=$("#pvd");let rows=[...tk.children],n=rows.length,cur=-1;
function mkDots(){dots.innerHTML="";rows.forEach((_,i)=>{const e=document.createElement("i");e.onclick=()=>{go(i);last=Date.now()};dots.appendChild(e)})}mkDots();
window.__pvRebuild=()=>{rows=[...tk.children];n=rows.length;cur=-1;mkDots();tk.scrollTo({left:0,behavior:"auto"});upd()};
function go(i,hard){i=Math.max(0,Math.min(n-1,i));tk.scrollTo({left:i*tk.clientWidth,behavior:hard?"auto":"smooth"})}
function upd(){const x=tk.scrollLeft/tk.clientWidth;rows.forEach((r,k)=>{const d=Math.abs(x-k);if(d<.98&&vis)r.classList.add("in");else if(d>=1||!vis)r.classList.remove("in")});
const a=Math.max(0,Math.min(n-1,Math.round(x)));if(a!==cur){cur=a;[...dots.children].forEach((d,k)=>d.classList.toggle("on",k===a))}}
let vis=false,tick=0,pr=0,last=Date.now();
tk.addEventListener("scroll",()=>{if(!tick)tick=requestAnimationFrame(()=>{tick=0;upd()})},{passive:true});
tk.addEventListener("keydown",e=>{last=Date.now();if(e.key=="ArrowRight")go(cur+1);if(e.key=="ArrowLeft")go(cur-1)});
const hold=()=>{pr=1},rel=()=>{pr=0;last=Date.now()};
tk.addEventListener("touchstart",hold,{passive:true});tk.addEventListener("touchend",rel);tk.addEventListener("touchcancel",rel);tk.addEventListener("wheel",()=>{last=Date.now()},{passive:true});
let dn=0,sx=0,sl=0;tk.addEventListener("mousedown",e=>{hold();dn=1;sx=e.clientX;sl=tk.scrollLeft;tk.classList.add("drag")});
addEventListener("mousemove",e=>{if(dn)tk.scrollLeft=sl-(e.clientX-sx)});
addEventListener("mouseup",()=>{if(!pr&&!dn)return;const was=dn;dn=0;tk.classList.remove("drag");rel();if(was)go(Math.round(tk.scrollLeft/tk.clientWidth))});
/* replay the entrance every time the section comes into view */
if("IntersectionObserver" in window)new IntersectionObserver(e=>{const v=e[0].isIntersecting;if(v===vis)return;vis=v;if(v){last=Date.now();rows.forEach(r=>r.classList.remove("in"));requestAnimationFrame(()=>requestAnimationFrame(upd))}else upd()},{threshold:.3}).observe(card);else{vis=true;upd()}
const rm=matchMedia("(prefers-reduced-motion:reduce)").matches;
setInterval(()=>{if(pr||dn||!vis||document.hidden||Date.now()-last<2900)return;const nx=(cur+1)%n;if(nx){go(nx)}else{tk.style.transition="opacity .25s";tk.style.opacity="0";setTimeout(()=>{go(0,1);tk.style.opacity="1"},280)}},3000);
upd()})();
(function(){
/* ===== CONFIG: fill these with real details (empty = shown as "coming soon / to be provided") ===== */
let APP="AU ESPORTZ",D=null;
const C={address:"",email:"",version:"",size:"",sizeA:"",sizeI:"",android:"",ios:"",iosLink:"",released:"",apk:"",effective:"",company:"AERO UNITED",
social:{Instagram:"",WhatsApp:"",YouTube:"",Discord:""}};
/* ===================================================================================================== */
let LOGO="/images/logo-box.webp",LOGOT="/images/logo.webp",$=s=>document.querySelector(s),np=$("#np"),yr=new Date().getFullYear();
const P=t=>`<mark>[${t}]</mark>`,E={toString(){return C.email?`<a href="mailto:${esc(C.email)}"><b>${esc(C.email)}</b></a>`:P("Official support email – to be provided")}};
const IC={android:'<path d="M5 11a7 7 0 0114 0z"/><path d="M8.5 5L7 2.5M15.5 5L17 2.5"/><circle cx="9.5" cy="8" r=".7"/><circle cx="14.5" cy="8" r=".7"/><rect x="5" y="13" width="14" height="7.500" rx="2"/>',regular:'<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M8 3v4M16 3v4M3 10h18M9 15.500l2 2 4-4"/>',apple:'<path d="M16.500 12.500c0-2 1.600-3 1.700-3.100-1-1.400-2.400-1.600-2.900-1.600-1.200-.1-2.400.7-3 .7s-1.600-.7-2.600-.7C8 7.800 6.500 8.800 6 10.400c-1 2.400-.2 5.800 1.500 7.800.7 1 1.500 1.800 2.500 1.800s1.300-.6 2.500-.6 1.500.6 2.500.6 1.700-.9 2.400-1.900c.5-.7.8-1.400 1-2.100-1.600-.7-2.400-2.100-2.400-3.500zM14.500 6c.7-.8 1.100-1.800 1-2.800-.9.100-1.900.6-2.500 1.400-.6.700-1 1.700-.9 2.700 1 0 1.800-.5 2.400-1.300z"/>',dl:'<path d="M12 3v12m0 0l-4-4m4 4l4-4M4 20h16"/>',shield:'<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/><path d="M8.5 12l2.5 2.5 4.5-5"/>',bolt:'<path d="M13 2L4 14h7l-1 8 9-12h-7z"/>',phone:'<rect x="7" y="2" width="10" height="20" rx="2"/><path d="M11 18h2"/>',crown:'<path d="M3 8l4 4 5-7 5 7 4-4-2 11H5z"/>',cup:'<path d="M7 4h10v5a5 5 0 01-10 0zM7 6H4v2a3 3 0 003 3M17 6h3v2a3 3 0 01-3 3M12 14v4M8 21h8"/>',gift:'<rect x="3" y="8" width="18" height="4"/><path d="M5 12v9h14v-9M12 8v13M12 8c-3 0-4-4-1.5-4S12 8 12 8zm0 0c3 0 4-4 1.5-4S12 8 12 8z"/>',wallet:'<rect x="3" y="6" width="18" height="14" rx="3"/><path d="M16 13h2M3 10h14a4 4 0 004-4"/>',bell:'<path d="M6 16V11a6 6 0 0112 0v5l2 2H4zM10 21h4"/>',users:'<circle cx="9" cy="8" r="3.5"/><path d="M2 20c0-4 3-6 7-6s7 2 7 6M17 5a3 3 0 010 6M19 14c2 .6 3 2.5 3 5"/>',menu:'<path d="M4 6h16M4 12h16M4 18h16"/>',gear:'<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2"/>',folder:'<path d="M3 6h6l2 2h10v11H3z"/>',play:'<circle cx="12" cy="12" r="9"/><path d="M10 8.5l5 3.5-5 3.5z"/>',rank:'<path d="M5 20V12M12 20V4M19 20v-6"/>',user:'<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4.5 3.5-7 8-7s8 2.5 8 7"/>',mail:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>'};
const I=n=>`<svg viewBox="0 0 24 24" aria-hidden="true">${IC[n]}</svg>`;
/* full Android robot + Apple logos (brand icons) */
const ROBOT=(c,e)=>`<g fill="${c}"><path d="M6.2 9.5a5.8 5.8 0 0 1 11.6 0z"/><rect x="6.2" y="10.4" width="11.6" height="7.4" rx="1.3"/><rect x="3.1" y="10.4" width="2.3" height="6" rx="1.15"/><rect x="18.6" y="10.4" width="2.3" height="6" rx="1.15"/><rect x="8.4" y="16.8" width="2.3" height="4.6" rx="1.15"/><rect x="13.3" y="16.8" width="2.3" height="4.6" rx="1.15"/></g><circle cx="9.5" cy="7" r=".75" fill="${e}"/><circle cx="14.5" cy="7" r=".75" fill="${e}"/><path d="M8.3 3.2l1.4 2.2M15.7 3.2l-1.4 2.2" stroke="${c}" stroke-width="1.1" stroke-linecap="round" fill="none"/>`;
const APPLE_P="M12.152 6.896c-.948 0-2.415-1.078-3.96-1.04-2.04.027-3.91 1.183-4.961 3.014-2.117 3.675-.546 9.103 1.519 12.09 1.013 1.454 2.208 3.09 3.792 3.039 1.52-.065 2.09-.987 3.935-.987 1.831 0 2.35.987 3.96.948 1.637-.026 2.676-1.48 3.676-2.948 1.156-1.688 1.636-3.325 1.662-3.415-.039-.013-3.182-1.221-3.22-4.857-.026-3.04 2.48-4.494 2.597-4.559-1.429-2.09-3.623-2.324-4.39-2.376-2-.156-3.675 1.09-4.61 1.09zM15.53 3.83c.843-1.012 1.4-2.427 1.245-3.83-1.207.052-2.662.805-3.532 1.818-.78.896-1.454 2.338-1.273 3.714 1.338.104 2.715-.688 3.559-1.701";
/* small brand icon for the download buttons: off = grey (Coming Soon), live = original brand colours */
const BI=(n,off)=>{const c=off?"currentColor":(n=="android"?"#3DDC84":"#000000"),e=off?"#c9d6ea":"#ffffff";return `<svg viewBox="0 0 24 24" aria-hidden="true" style="width:22px;height:22px;fill:none;stroke:none;flex:none">${n=="android"?ROBOT(c,e):`<path d="${APPLE_P}" fill="${c}"/>`}</svg>`};
/* big icons for the "How to download & install" row, same look as the Safe & Secure / Fair Play / Regular icons */
const NI=n=>{const u="n"+(NI.c=(NI.c||0)+1);return `<svg class="ic" viewBox="0 0 48 48" aria-hidden="true"><defs><radialGradient id="nib${u}" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#f3f8ff"/><stop offset="1" stop-color="#d9e8fb"/></radialGradient><linearGradient id="nig${u}" gradientUnits="userSpaceOnUse" x1="3" y1="3" x2="21" y2="22"><stop offset="0" stop-color="#2f8cff"/><stop offset="1" stop-color="#0a4bd1"/></linearGradient></defs><circle cx="24" cy="24" r="24" fill="url(#nib${u})"/>${n=="android"?`<g transform="translate(10.2 10.1) scale(1.15)">${ROBOT("url(#nig"+u+")","#ffffff")}</g>`:`<g transform="translate(13.2 12.6) scale(.9)"><path d="${APPLE_P}" fill="url(#nig${u})"/></g>`}</svg>`};
const TI=k=>`<img src="${($(".hv-tr span:nth-child("+k+") img")||{}).src||""}" alt="">`;
const SOC={Instagram:'<path d="M7 2h10a5 5 0 015 5v10a5 5 0 01-5 5H7a5 5 0 01-5-5V7a5 5 0 015-5zm0 2a3 3 0 00-3 3v10a3 3 0 003 3h10a3 3 0 003-3V7a3 3 0 00-3-3zm5 3.5a4.5 4.5 0 110 9 4.5 4.5 0 010-9zm0 2a2.5 2.5 0 100 5 2.5 2.5 0 000-5zM17.5 6a1 1 0 110 2 1 1 0 010-2z"/>',WhatsApp:'<path d="M12 2a10 10 0 00-8.6 15L2 22l5.1-1.4A10 10 0 1012 2zm0 2a8 8 0 11-4.3 14.7l-.3-.2-3 .8.8-2.9-.2-.3A8 8 0 0112 4zm-3 3.5c-.3 0-.6.2-.8.5-.5.7-.7 1.6-.3 2.6.8 2 2.7 3.9 4.8 4.8 1.3.5 2.3.3 3-.5.3-.4.2-.9-.2-1.1l-1.7-.8c-.3-.1-.6 0-.8.2l-.5.6c-1-.4-2-1.4-2.4-2.4l.6-.5c.2-.2.3-.5.2-.8L9.100 7.700c-.1-.2-.1-.2-.1-.2z"/>',YouTube:'<path d="M22 8.500a3 3 0 00-2.100-2.100C18 6 12 6 12 6s-6 0-7.900.4A3 3 0 002 8.500 31 31 0 001.600 12 31 31 0 002 15.500a3 3 0 002.100 2.100C6 18 12 18 12 18s6 0 7.900-.4a3 3 0 002.100-2.100 31 31 0 00.4-3.500 31 31 0 00-.4-3.500zM10 15V9l5.200 3z"/>',Discord:'<path d="M5 5c2-1 4-1.600 5-1.800l.4.800h3.200l.4-.8c1 .2 3 .8 5 1.800 2 3 3 6.500 2.800 11-1.700 1.300-3.400 2-5 2.500l-1-1.600c.6-.2 1.200-.5 1.700-.9l-.3-.3c-3 1.400-6.300 1.400-9.300 0l-.3.3c.5.400 1.100.7 1.700.9l-1 1.600c-1.600-.5-3.300-1.200-5-2.500C2 11.500 3 8 5 5zm4.500 6.200a1.700 1.800 0 100 3.600 1.700 1.800 0 000-3.600zm5 0a1.700 1.800 0 100 3.600 1.700 1.800 0 000-3.600z"/>'};
const phone=(inner,cls="")=>`<div class="pvip"><div class="pvip-b"><div class="pvip-s ${cls}">${inner}</div></div></div>`;
const real=pos=>phone("").replace('class="pvip-s "',`class="pvip-s" style="background-position:center ${pos}" role="img" aria-label="AU ESPORTZ app screenshot"`);
const metaF=()=>[["Version",C.version],["Android size",C.sizeA],["iOS size",C.sizeI],["Last updated",C.released]].filter(x=>x[1]);
const dlBtn=()=>{const any=C.apk||C.iosLink;return `<div class="np-dd"><button type="button" class="np-b${any?"":" off2"}" aria-expanded="false">${I("dl")} ${any?"DOWNLOAD THE APP":"COMING SOON"} <span aria-hidden="true">▾</span></button><div class="np-dm" hidden>${C.apk?`<a class="np-b" href="${esc(C.apk)}" download>${BI("android")} DOWNLOAD ANDROID APP</a>`:`<span class="np-b off">${BI("android",1)} ANDROID · COMING SOON</span>`}${C.iosLink?`<a class="np-b" href="${esc(C.iosLink)}" target="_blank" rel="noopener">${BI("apple")} DOWNLOAD iOS APP</a>`:`<span class="np-b off">${BI("apple",1)} iOS · COMING SOON</span>`}</div></div>`};
const lines=a=>a.map(x=>`${x[0]}: ${esc(x[1])}`).join(" · ")||"Release details will be published with the official build.";
const row=(rev,t,p)=>`<div class="np-row sa ${rev?"rev":""} ${p?"":"solo"}"><div class="sa-t">${t}</div>${p?`<div class="sa-p np-ph">${p}</div>`:""}</div>`;
/* ---------- Features ---------- */
let FEAT=[["cup","Tournament System","Explore AU Master Cup, our flagship Free Fire esports tournament, and follow registration details in the app.",1],["gift","Weekly Free Match","A free match is available each week. Check the app for rules and rewards.",1],["wallet","Wallet & Alerts","Wallet and notification shortcuts sit right on the app home screen.",1],["bell","Live Updates","A live updates ticker keeps announcements visible on the home screen.",1],["users","Community Access","Reach the AU community on Discord, WhatsApp, YouTube and Instagram from the app.",1],["menu","Bottom Menu","Move around the app quickly using the bottom navigation menu.",1],["rank","Leaderboards","Rankings provided by the platform.",0],["user","Player Profiles","Your player profile inside the app.",0]];
let FAQ=[["What is AU ESPORTZ?","AU ESPORTZ is an esports platform by AERO UNITED. It is designed to help players explore the available competitive gaming features and tournaments."],["How can I download AU ESPORTZ?","Visit the official Download page and use the available download option for the current release."],["How can I participate in tournaments?","Open the application, explore the available tournaments, and follow the registration instructions provided for the tournament you want to join."],["Can I check my ranking?","If leaderboard functionality is available in your app version, open the Leaderboard section to view the rankings provided by the platform."],["How can I contact support?","Visit the Contact section of our website to find the official support email address."],["Where can I find AU ESPORTZ social links?","Visit the About Us page and find the Follow Us section for our official social media links."],["Where can I read the Privacy Policy?","Open the Privacy Policy link available in the website navigation or footer."],["Where can I find the Terms & Conditions?","Open the Terms & Conditions link available on the website."],["What should I do if the app does not install?","Check that your device meets the app's actual Android requirements and that the downloaded installation file is complete. If the problem continues, contact our support team."],["How can I report a problem?","Contact our official support team using the contact details published on the website."],["Is AU ESPORTZ free to use?","Check the current app information and the rules displayed for each feature or tournament. Any applicable fees must be disclosed clearly before a user commits to a paid activity."],["How can I receive updates?","Visit the official AU ESPORTZ website and follow our official social media channels for announcements."]];
const features=()=>`<div class="wr"><div class="np-s sa sa-t" style="padding-bottom:0"><h2 class="pv-h">${FH.tag}</h2>${FH.desc?`<p style="text-align:center;font-weight:600;max-width:560px;margin:14px auto 0">${FH.desc}</p>`:""}</div>
<div class="np-g sa">${FEAT.filter(f=>f[3]).map((f,i)=>`<div class="np-c" style="--i:${i}"><span class="np-i">${f[4]||I(f[0])}</span><h3>${f[1]}</h3><p>${f[2]}</p></div>`).join("")}</div>
<div class="np-s sa sa-t" style="padding-bottom:0;margin-top:34px"><h2 class="pv-h">FAQ<span class="pv-s2">FREQUENTLY ASKED QUESTIONS</span></h2><p style="text-align:center;margin-top:14px">Find answers to common questions about AU ESPORTZ.</p></div>
<div class="np-faq sa">${FAQ.map((q,i)=>`<details style="--i:${i}"><summary>${q[0]}</summary><p>${q[1]}</p></details>`).join("")}</div></div>`;
/* ---------- Download ---------- */
const IND_D=["AERO UNBOUND","App","App"];
const IND=[["@safe","Official","AERO UNBOUND"],["@android","Android","App"],["@apple","iOS","App"],["@reg","Regular","Tournaments"],["@fair","Fair","Play"]];
const dg=(h,b)=>`<div class="dg"><img${LOGOC} src="${LOGO}" alt="AU ESPORTZ logo">${h}${b}</div>`;
const stepsDef=()=>`${row(0,`<div class="np-st"><span class="np-i">${I("dl")}</span><b>STEP 01</b></div><h3>DOWNLOAD THE APP</h3><p>Tap the official Download button on this page to download the AU ESPORTZ APK file to your Android device.</p><span class="np-note">${lines(metaF().filter(x=>x[0]=="Version"||x[0]=="Android size"))}</span>`,shot("","AU ESPORTZ app screenshot"))}
${row(1,`<div class="np-st"><span class="np-i">${I("folder")}</span><b>STEP 02</b></div><h3>OPEN THE DOWNLOADED FILE</h3><p>After downloading, open the APK file from your device's Downloads folder (or your browser's download list) to start installation.</p><span class="np-note">Downloads › ${esc(APP)}.apk</span>`,shot("","AU ESPORTZ app screenshot"))}
${row(0,`<div class="np-st"><span class="np-i">${I("gear")}</span><b>STEP 03</b></div><h3>COMPLETE THE INSTALLATION PERMISSION</h3><p>Android may ask you to allow installing apps from your browser or file manager. Allow it only for the trusted source you intentionally used, in the prompt Android shows. Do not turn off Play Protect or other device security.</p>`,shot("","AU ESPORTZ app screenshot"))}
${row(1,`<div class="np-st"><span class="np-i">${I("play")}</span><b>STEP 04</b></div><h3>INSTALL &amp; OPEN</h3><p>Tap Install and wait for it to finish, then open AU ESPORTZ. Log in or register using the options shown in the app.</p>`,shot("","AU ESPORTZ app screenshot"))}`;
const download=()=>`<div class="wr"><div class="np-s sa sa-t" style="padding-bottom:6px;margin-top:20px"><h2 class="pv-h">HOW TO DOWNLOAD &amp; INSTALL<span class="pv-s2">AU ESPORTZ APP</span></h2><div class="np-ind" style="max-width:640px;margin:22px auto 0;grid-template-columns:repeat(5,1fr)">${IND.map(x=>`<div>${x[0]=="@safe"?TI(1):x[0]=="@fair"?TI(2):x[0]=="@reg"?TI(3):x[0]=="@android"?NI("android"):NI("apple")}${x[1]}<small>${x[2]}</small></div>`).join("")}</div></div></div>
<div class="np-s" style="padding-top:6px"><div class="wr">${STEPS()}</div></div>
<div class="np-s"><div class="wr sa"><div class="np-card sa-t"><img${LOGOC} src="${LOGO}" alt="AU ESPORTZ logo"><div><h2 style="font-size:1.4rem">${esc(APP)}</h2><div class="np-inf"><div><small>App name</small>${esc(APP)}</div>${[["Version",C.version],["Android size",C.sizeA],["iOS size",C.sizeI],["Android",C.android],["iOS",C.ios],["Release date",C.released]].map(x=>`<div><small>${x[0]}</small>${esc(x[1])||'<span style="color:#7a86a3;font-weight:600">Coming soon</span>'}</div>`).join("")}</div>${dlBtn()}</div></div></div></div>`;
/* ---------- About ---------- */
const ABOUT0={p:["AU ESPORTZ is an esports platform by AERO UNITED, focused on competitive gaming, tournaments, and community engagement.","Our goal is to provide players with an organized place to explore available competitions, discover platform features, and follow their esports journey."],tag:"PREPARE. COMPETE. ACHIEVE.",why:[["Easy-to-understand interface","A clear home screen with quick access to what matters."],["Accessible tournament information","Tournament details are presented inside the app."],["Organized player experience","Weekly free matches and flagship events in one place."],["Official community channels","Discord, WhatsApp, YouTube and Instagram."]]};
const about=()=>{const A=D&&D.about,nm=esc(String((D&&D.brand&&D.brand.name)||"AU ESPORTZ").toUpperCase()),ps=A?String(A.desc||"").split(/\n{2,}/).map(x=>x.trim()).filter(Boolean).map(x=>br(x)):ABOUT0.p,tag=A?esc(A.tagline||""):ABOUT0.tag,why=A&&Array.isArray(A.whyChoose)?A.whyChoose.map(x=>[esc(x.title),esc(x.desc)]):ABOUT0.why;
return `<div class="wr"><div class="np-s"><div class="sa"><div class="sa-t"><h1>ABOUT <em>${nm}</em></h1>${ps.map((p,i)=>`<p style="${i?"":"margin-top:14px;"}max-width:640px">${p}</p>`).join("")}${tag?`<p><b>${tag}</b></p>`:""}</div></div></div>
<div class="np-s np-alt sa sa-t" style="margin:0 -20px;padding:50px 20px"><h2>WHY CHOOSE <em>${nm}?</em></h2><div class="np-g">${why.map(x=>`<div class="np-c"><h3>${x[0]}</h3><p>${x[1]}</p></div>`).join("")}</div></div></div>`};
/* ---------- Contact ---------- */
/* ---------- Legal pages ---------- */
const LK={"PRIVACY POLICY":"privacy","TERMS & CONDITIONS":"terms","COMMUNITY GUIDELINES":"guidelines"};
const doc=(t,intro,secs)=>{const L=D&&D.legal&&D.legal[LK[t]];if(Array.isArray(L)&&L.length){secs=L.map(x=>[esc(x.title),br(x.text)]);intro=""}
const ed=C.effective?`Effective date: ${esc(C.effective)}`:P("Effective date: to be provided");
return `<div class="np-doc"><h1>${t}</h1><p style="margin-top:12px">${ed}</p>${intro?`<p>${intro}</p>`:""}${secs.map((s,i)=>`<h2>${i+1}. ${s[0]}</h2><p>${s[1]}</p>`).join("")}</div>`};
const CTg=()=>["Contact Information",`Questions can be sent to ${E}. Company address: ${C.address?esc(C.address):P("to be provided")}.`];
const privacy=()=>doc("PRIVACY POLICY","This draft explains how AU ESPORTZ by AERO UNITED may handle personal information. It must be reviewed and updated to match the app's actual data practices before publication.",[["Introduction","AU ESPORTZ is an esports platform operated by AERO UNITED."],["Information We Collect","Only information needed to provide the app and website. "+P("List the data actually collected")],["Account Information","Details you provide when registering, such as "+P("fields used in the app")+"."],["Authentication and Login","Login is handled through "+P("login method / provider actually used")+"."],["Tournament and Match Information","Information about tournaments you join, registrations and results."],["Wallet and Payment Information","Applicable only if the app offers wallet or payments. "+P("Describe the actual payment flow and provider")],["Device and Technical Information","Collected only if the app does so. "+P("Confirm")],["Cookies and Website Analytics","Applicable only if the website uses them. "+P("Confirm")],["How We Use Information","To operate the app, run tournaments, provide support and keep the platform fair."],["Data Sharing and Third-Party Services","Information may be processed by service providers we use. "+P("Name actual providers")],["Firebase Services","Applicable only if Firebase is used. "+P("Confirm and describe services")],["Data Storage and Security","We take reasonable steps to protect information. "+P("Storage location and measures to be verified")],["Data Retention","Information is kept as long as needed for the purposes above. "+P("Retention period")],["User Rights and Data Deletion","You may request access, correction or deletion of your data by contacting us. "+P("Confirm process")],["Children's Privacy","The platform is not intended for children below "+P("minimum age")+"."],["Third-Party Links","External sites and social platforms have their own policies."],["Policy Updates","We may update this policy; the effective date will change accordingly."],CTg()]);
const terms=()=>doc("TERMS & CONDITIONS","Draft terms for using AU ESPORTZ. Requires legal review before publication.",[["Introduction","These terms govern use of the AU ESPORTZ app and website by AERO UNITED."],["Acceptance of Terms","By using the platform you agree to these terms."],["Eligibility","You must meet the age and legal requirements of your region. "+P("Minimum age / restrictions")],["Account Registration","Provide accurate information when registering."],["Account Security","You are responsible for keeping your login details secure."],["Acceptable Use","Do not misuse the platform, interfere with it or harm other users."],["Tournament Participation","Follow the rules shown for each tournament."],["Match Rules","Rules are published per match or tournament. "+P("Rules to be provided")],["Fair Play and Anti-Cheating","Cheating, exploits and unfair play are prohibited."],["Entry Fees","Applicable only if offered; fees must be shown clearly before you join. "+P("Details")],["Wallet Rules","Applicable only if a wallet exists. "+P("Rules")],["Payments and Refunds","Applicable only if payments exist. "+P("Refund policy to be provided")],["Prizes and Prize Distribution","Applicable only if prizes are offered. "+P("Conditions to be provided")],["Account Suspension and Termination","Accounts may be restricted for violating these terms."],["Intellectual Property","AU ESPORTZ branding and original content belong to AERO UNITED. Third-party game names and assets belong to their owners."],["Application Availability and Updates","The app may change or be unavailable at times."],["Third-Party Services","Third-party services are governed by their own terms."],["Disclaimers","The platform is provided as available, to the extent permitted by law."],["Limitation of Liability","Liability is limited to the extent permitted by law. "+P("Legal review")],["Changes to Terms","Terms may be updated; continued use means acceptance."],["Governing Law and Dispute Resolution",P("Jurisdiction to be provided after legal review")],CTg()]);
const guide=()=>doc("COMMUNITY GUIDELINES","These guidelines describe the behavior expected from everyone on AU ESPORTZ.",[["Respect Other Players","Treat all players with courtesy."],["Fair Play","Compete honestly and follow the match rules."],["No Cheating or Exploits","Hacks, exploits and unfair tools are not allowed."],["No Harassment or Threats","Harassment, bullying and threats are not allowed."],["No Hate Speech","Hate speech or discrimination is not allowed."],["No Impersonation","Do not pretend to be another person or the AU ESPORTZ team."],["Accurate Registration Information","Provide truthful details when registering."],["Tournament Conduct","Follow organizer instructions during tournaments."],["Reporting Violations","Report violations to the team at the contact details below."],["Moderation and Enforcement","Reports are reviewed by the team. "+P("Describe the actual process")],["Warnings and Account Restrictions","Violations may lead to warnings or restrictions. "+P("Confirm")],["Appeals","Applicable only if an appeal process is supported. "+P("Confirm")],CTg()]);
const contact=()=>`<div class="np-doc"><h1>CONTACT <em>US</em></h1><p style="margin-top:12px">Need assistance with AU ESPORTZ? Contact our team for app-related questions, technical support, or tournament enquiries.</p><h2>Support email</h2><p>${E}</p>${C.address?`<h2>Address</h2><p>${esc(C.address)}</p>`:""}<h2>Follow us</h2><div class="np-so" style="justify-content:flex-start">${Object.keys(SOC).map(SB).join("")}</div><p style="margin-top:18px"><b>General enquiries · Technical support · Tournament enquiries · Privacy questions</b></p></div>`;
const R={features,download,about,contact,"privacy-policy":privacy,"terms-and-conditions":terms,"community-guidelines":guide};
const BACKB='<button type="button" class="np-back" aria-label="Back"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19 12H5M11 18l-6-6 6-6"/></svg></button>';
const withBack=h=>{const k=window.AU_PAGE||"";if(k==="features"||k==="download")return h;return h.replace(/<h1[\s\S]*?<\/h1>/,m=>`<div class="np-ttl">${BACKB}${m}</div>`)};
const SB=k=>{const u=C.social[k],s=`<svg viewBox="0 0 24 24" aria-hidden="true">${SOC[k]}</svg>`;return u?`<a class="np-sb" href="${esc(u)}" target="_blank" rel="noopener noreferrer" aria-label="Follow AU ESPORTZ on ${k}">${s}</a>`:`<span class="np-sb" title="${k} link coming soon" aria-label="${k} link coming soon">${s}</span>`};
const footer=()=>`<footer class="np-f sa"><div class="wr"><div><img src="${LOGOT}" alt="${esc(APP)} logo"${LOGOF}>${FT.tagline?`<p><b>${esc(FT.tagline)}</b></p>`:""}${FT.desc?`<p>${esc(FT.desc)}</p>`:""}</div><div><h4>LEGAL</h4><a href="privacy.html">Privacy Policy</a><a href="terms.html">Terms &amp; Conditions</a><a href="guidelines.html">Community Guidelines</a></div><div><h4>MORE</h4><a href="contact.html">Contact Us</a><a href="about.html">About Us</a><a href="/#download">App Download</a></div><div><h4>FOLLOW US</h4><div class="np-so">${Object.keys(SOC).map(SB).join("")}</div></div><div class="cp">${CP()}</div></div></footer>`;
/* ===================== ADMIN PANEL <-> FIREBASE CONNECTION =====================
   Everything you change in the Website Management admin panel is saved in Firestore (site/data).
   This block reads it and fills the website. If nothing is saved yet (or the network fails),
   the website keeps showing its own default content. */
const FB={project:"au-esportz-website",key:"AIzaSyDR5T4cW1jAWsd4PQ_fMYZlEEPWAu51ZfM"},CACHE="au_esportz_site_cache_v1";
const LOGO0=LOGO,LOGOT0=LOGOT;
let LOGOF="",LOGOC="";
let FH={tag:"OUR FEATURES",desc:"Discover the features that bring players closer to their competitive esports experience."};
let FT={tagline:"PREPARE. COMPETE. ACHIEVE.",desc:"AU ESPORTZ is an esports platform by AERO UNITED, built for esports players. Explore tournaments and platform features, and take your upcoming esports journey to the next level.",copyright:""};
const esc=s=>String(s==null?"":s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;");
const br=t=>esc(t).replace(/\n/g,"<br>");
const nl2p=t=>String(t||"").split(/\n{2,}/).map(x=>x.trim()).filter(Boolean).map(x=>`<p>${br(x)}</p>`).join("");
const okUrl=u=>{u=String(u||"").trim();if(!u)return"";if(/^https?:\/\//i.test(u))return u;if(/^[\w.-]+\.[a-z]{2,}(\/|$)/i.test(u))return"https://"+u;return""};
const cssUrl=u=>`url("${String(u).replace(/["\\\n\r]/g,c=>encodeURIComponent(c))}")`;
function cleanSvg(raw){raw=String(raw||"").trim();if(!raw)return"";
 const strip=r=>{[r,...r.querySelectorAll("*")].forEach(el=>{const n=(el.localName||"").toLowerCase();if(el!==r&&["script","foreignobject","iframe","object","embed","style","use","image","a"].includes(n)){el.remove();return}
  [...el.attributes].forEach(a=>{const k=a.name.toLowerCase(),v=a.value.replace(/[\s\u0000-\u001F]+/g,"").toLowerCase();if(k.startsWith("on")||((k==="href"||k==="xlink:href")&&/^(javascript:|data:text\/html)/.test(v)))el.removeAttribute(a.name)})});
  if(!r.getAttribute("xmlns"))r.setAttribute("xmlns","http://www.w3.org/2000/svg");return r};
 try{const d=new DOMParser().parseFromString(raw,"image/svg+xml"),r=d.documentElement;
  if(r&&(r.localName||"").toLowerCase()==="svg"&&!d.getElementsByTagName("parsererror").length)return new XMLSerializer().serializeToString(strip(r))}catch(e){}
 try{const h=new DOMParser().parseFromString(raw,"text/html"),r=h.querySelector("svg");if(r)return strip(r).outerHTML}catch(e){}
 return""}
const svgUri=s=>"data:image/svg+xml;charset=utf-8,"+encodeURIComponent(s);
/* logo on a white card: put the (usually white) SVG logo on the brand-blue square, like the original logo */
function boxSvg(svg){try{const r=new DOMParser().parseFromString(svg,"image/svg+xml").documentElement;let vb=r.getAttribute("viewBox");
 if(!vb){const w=parseFloat(r.getAttribute("width")),h=parseFloat(r.getAttribute("height"));vb=(w>0&&h>0)?`0 0 ${w} ${h}`:"0 0 100 100"}
 r.setAttribute("viewBox",vb);r.setAttribute("x","12");r.setAttribute("y","12");r.setAttribute("width","76");r.setAttribute("height","76");r.setAttribute("preserveAspectRatio","xMidYMid meet");
 return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><rect width="100" height="100" fill="#0237C9"/>${new XMLSerializer().serializeToString(r)}</svg>`}catch(e){return svg}}
const logoSvgOk=s=>{const c=cleanSvg(s);return c&&!(/<circle[^>]*r="40"/.test(c)&&/<text/.test(c))?c:""};
const imgOf=(mode,url,svg)=>{if(mode==="svg"){const c=cleanSvg(svg);return c?svgUri(c):""}return okUrl(url)};
const fmtDate=s=>{const m=/^(\d{4})-(\d{2})-(\d{2})$/.exec(String(s||"").trim());if(!m)return String(s||"").trim();return new Date(+m[1],+m[2]-1,+m[3]).toLocaleDateString("en-GB",{day:"numeric",month:"long",year:"numeric"})};
const ICN={trophy:"cup",shield:"shield",scale:"shield",zap:"bolt",video:"play",headset:"user",gamepad:"phone",wallet:"wallet",users:"users",award:"crown",crown:"crown",flame:"bolt",chart:"rank",bell:"bell",lock:"shield",star:"crown",gift:"gift",check:"shield",calendar:"folder",smartphone:"phone",target:"gear",rocket:"bolt",download:"dl",globe:"users"};
const SCR="/images/screen-phone.webp";
document.querySelectorAll("img[data-scr]").forEach(i=>i.src=SCR);
const shot=(img,alt)=>`<img class="sshot" src="${esc(img||SCR)}" alt="${alt}">`;
const bgCss=img=>esc("background:#fff "+(img?cssUrl(img):"var(--scr)")+" center/cover no-repeat");
const pvScreen=img=>`<div class="pvip"><div class="pvip-b"><div class="pvip-s" style="${bgCss(img)}"></div></div></div>`;
const stepMock=ic=>["smartphone","play","external","check-circle"].includes(ic)?shot("","AU ESPORTZ app screenshot"):"";
function stepsAdmin(){return D.download.steps.map((s,i)=>{const ic=cleanSvg(s.iconSvg)||I("dl"),img=imgOf(s.imgMode,s.imgUrl,s.imgSvg),vis=shot(img,"Step "+(i+1)+" screenshot");
 const left=`<div class="np-st"><span class="np-i">${ic}</span><b>STEP ${String(i+1).padStart(2,"0")}</b></div><h3>${esc(String(s.title||"").toUpperCase())}</h3><p>${br(s.desc)}</p>${s.note?`<span class="np-note">${esc(s.note)}</span>`:""}`;
 return row(i%2,left,vis)}).join("\n")}
const STEPS=()=>D&&D.download&&Array.isArray(D.download.steps)&&D.download.steps.length?stepsAdmin():stepsDef();
const CP=()=>FT.copyright?nl2p(FT.copyright):`<p>© ${yr} AU ESPORTZ. All Rights Reserved. AU ESPORTZ is a brand of AERO UNITED.</p><p>All original website content, branding, graphics, and materials are protected by applicable intellectual property laws. Unauthorized copying, reproduction, or distribution of protected original materials is prohibited. Third-party game names, logos and trademarks belong to their respective owners; no official endorsement is implied.</p>`;
function buildPv(){const sec=$("#shots"),tk=$("#pvt");if(!sec||!tk||!D||!Array.isArray(D.appPreview))return;const L=D.appPreview,nl=document.querySelector('#nv a[href="/#shots"]');
 if(L.length)sec.removeAttribute("data-empty");else sec.setAttribute("data-empty","1");if(nl)nl.style.display=L.length?"":"none";
 tk.innerHTML=L.map((p,i)=>{const num=esc(p.num||String(i+1).padStart(2,"0")),ttl=esc(p.title||""),img=imgOf(p.imgMode,p.imgUrl,p.imgSvg),
  tags=String(p.tags||"").split(",").map(t=>t.trim()).filter(Boolean).map(t=>`<li>${esc(t)}</li>`).join("");
  return `<article class="pv-row${i%2?" rev":""}"><div class="pv-fig">${shot(img,ttl+" screenshot")}</div><div class="pv-info"><span class="pv-nn">${num}</span><h3>${ttl}</h3><p>${esc(p.desc||"")}</p>${tags?`<ul>${tags}</ul>`:""}</div></article>`}).join("");
 if(window.__pvRebuild)window.__pvRebuild()}
function paintStatic(){if(!D)return;const b=D.brand||{},name=(b.name||"").trim()||"AU ESPORTZ",tag=(b.tagline||"").trim()||"PREPARE. COMPETE. ACHIEVE.";
 document.querySelectorAll("header .bn").forEach(e=>{if(e.firstChild&&e.firstChild.nodeType===3)e.firstChild.nodeValue=name;const t=e.querySelector(".tg");if(t)t.textContent=tag});
 const sn=$("#sn");if(sn){sn.setAttribute("aria-label",name);sn.innerHTML=[...name].map((c,i)=>`<span style="animation-delay:${.5+i*.06}s">${c==" "?"&nbsp;":esc(c)}</span>`).join("")}
 const sm=document.querySelector("#sp small");if(sm)sm.textContent=tag;
 if(!window.AU_PAGE)document.title=name+" | "+tag;
 const lm0=b.logoMode||(b.logoUrl?"url":"svg"),lu=lm0==="url"?okUrl(b.logoUrl):(logoSvgOk(b.logoSvg)?svgUri(logoSvgOk(b.logoSvg)):"");
  document.querySelectorAll("#sp img, header .br img").forEach(im=>{if(!im.dataset.o)im.dataset.o=im.src;im.src=lu||im.dataset.o;im.alt=name+" logo"});
 const hi=document.querySelector(".hv-hand img");
 if(hi){if(!hi.dataset.o)hi.dataset.o=hi.src;const u=imgOf(b.phoneMode,b.phoneUrl,b.phoneSvg),ns=u||hi.dataset.o;if(hi.getAttribute("src")!==ns){hi.onload=()=>dispatchEvent(new Event("resize"));hi.src=ns}}
 buildPv()}
function applyData(d){if(!d||typeof d!=="object"||Array.isArray(d))return false;D=d;
 const b=d.brand||{},dl=d.download||{},ct=d.contact||{},so=d.social||{},ft=d.footer||{},fh=d.featuresHeader||{};
 APP=String(dl.appName||b.name||"AU ESPORTZ").trim()||"AU ESPORTZ";
 const lm=b.logoMode||(b.logoUrl?"url":"svg"),lurl=lm==="url"?okUrl(b.logoUrl):"",raw=lm==="svg"?logoSvgOk(b.logoSvg):"";
  if(lurl){LOGO=lurl;LOGOT=lurl;LOGOF=' style="filter:brightness(0) invert(1)"';LOGOC=' class="lgu"'}
  else if(raw){LOGO=svgUri(boxSvg(raw));LOGOT=svgUri(raw);LOGOF=' style="filter:brightness(0) invert(1)"';LOGOC=""}else{LOGO=LOGO0;LOGOT=LOGOT0;LOGOF="";LOGOC=""}
 C.apk=dl.androidLive?okUrl(dl.androidUrl):"";C.iosLink=dl.iosLive?okUrl(dl.iosUrl):"";
 C.android=dl.androidLive?"Available":"";C.ios=dl.iosLive?"Available":"";
 IND[0][2]=typeof dl.badgeOfficial==="string"?esc(dl.badgeOfficial.trim()):IND_D[0];IND[1][2]=typeof dl.badgeAndroid==="string"?esc(dl.badgeAndroid.trim()):IND_D[1];IND[2][2]=typeof dl.badgeIos==="string"?esc(dl.badgeIos.trim()):IND_D[2];
 C.version=String(dl.version||"").trim();C.released=fmtDate(dl.releaseDate);
 C.sizeA=String(dl.androidSize||"").trim();C.sizeI=String(dl.iosSize||"").trim();C.size=C.sizeA||C.sizeI;
 C.effective=String((d.legal&&d.legal.effectiveDate)||"").trim();
 C.email=String(ct.email||"").trim();C.address=String(ct.address||"").trim();
 C.social.Instagram=okUrl(so.instagram);C.social.WhatsApp=okUrl(so.whatsapp);C.social.YouTube=okUrl(so.youtube);C.social.Discord=okUrl(so.discord);
 if(Array.isArray(d.features))FEAT=d.features.filter(Boolean).map(f=>[ICN[f.icon]||"crown",esc(f.title),esc(f.desc),f.show!==false?1:0,cleanSvg(f.iconSvg)]);
 FH={tag:esc(String(fh.tag||"Our Features").toUpperCase()),desc:esc(fh.desc||"")};
 if(Array.isArray(d.faq))FAQ=d.faq.filter(x=>x&&(x.q||x.a)).map(x=>[esc(x.q),esc(x.a)]);
 FT={tagline:String(ft.tagline||"").trim(),desc:String(ft.desc||"").trim(),copyright:String(ft.copyright||"").trim()};
 return true}
function refresh(){sc.innerHTML=`<div id="features">${features()}</div><div id="download">${download()}</div><div id="about">${about()}</div>`+footer();
 const r=R[window.AU_PAGE||""];if(r&&!np.hidden)np.innerHTML=withBack(r())+footer();anim();dispatchEvent(new Event("resize"))}
async function pull(){try{const r=await fetch(`https://firestore.googleapis.com/v1/projects/${FB.project}/databases/(default)/documents/site/data?key=${FB.key}`,{cache:"no-store"});
 if(!r.ok)throw new Error("Firestore "+r.status);const j=await r.json(),p=j&&j.fields&&j.fields.payload&&j.fields.payload.stringValue;return p||null}
 catch(e){console.warn("[AU ESPORTZ] admin data not loaded, showing saved/default content:",e.message||e);return null}}
let lastP=null;
function initCache(){try{const c=localStorage.getItem(CACHE);if(c&&applyData(JSON.parse(c))){lastP=c;paintStatic()}}catch(e){}}
async function sync(){const p=await pull();if(!p||p===lastP)return;let d;try{d=JSON.parse(p)}catch(e){return}if(!applyData(d))return;lastP=p;try{localStorage.setItem(CACHE,p)}catch(e){}paintStatic();refresh()}
function startSync(){sync();setInterval(()=>{if(!document.hidden)sync()},300000);document.addEventListener("visibilitychange",()=>{if(!document.hidden)sync()})}
/* ===================== /CONNECTION ===================== */

/* ---------- Contact popup ---------- */
const cm=$("#cm");
function openC(){cm.innerHTML=`<div class="cmb" tabindex="-1"><button class="cmx" aria-label="Close">×</button><h2>CONTACT US</h2><p>Need assistance with AU ESPORTZ? Contact our team for app-related questions, technical support, or tournament enquiries.</p><p>Support email: ${E}</p>${C.address?`<p>Address: ${esc(C.address)}</p>`:""}<p style="margin:0"><b>General enquiries · Technical support · Tournament enquiries · Privacy questions</b></p></div>`;cm.hidden=false;document.body.style.overflow="hidden";cm.querySelector(".cmx").focus()}
function closeC(){cm.hidden=true;cm.innerHTML="";document.body.style.overflow=""}
cm.addEventListener("click",e=>{if(e.target===cm||e.target.closest(".cmx"))closeC()});
addEventListener("keydown",e=>{if(e.key=="Escape"&&!cm.hidden)closeC()});

/* ---------- Router + replayable scroll animation ---------- */
let io=null,first=1,navd=0,lastY=0;const hm=()=>[$("main#top"),$("#shots")],sc=$("#sc");
initCache();
sc.innerHTML=`<div id="features">${features()}</div><div id="download">${download()}</div><div id="about">${about()}</div>`+footer();
function anim(){if(io)io.disconnect();const els=document.querySelectorAll(".npx .sa");if(!("IntersectionObserver"in window)){els.forEach(e=>e.classList.add("in"));return}
io=new IntersectionObserver(es=>es.forEach(e=>{const t=e.target;t.classList.toggle("in",e.isIntersecting);t.classList.toggle("up",!e.isIntersecting&&e.boundingClientRect.top<0)}),{threshold:.12});els.forEach(e=>io.observe(e))}
function route(){const k=window.AU_PAGE||"",r=R[k],hh=location.hash.slice(1);
document.querySelectorAll("#nv a").forEach(a=>a.classList.toggle("on",!!k&&a.getAttribute("href")==PAGEF[k]));
if(r){if(np.hidden)lastY=scrollY;hm().forEach(e=>e.style.display="none");sc.style.display="none";np.hidden=false;np.innerHTML=withBack(r())+footer();anim();scrollTo(0,0)}
else{const was=!np.hidden;np.hidden=true;np.innerHTML="";hm().forEach(e=>e.style.display="");sc.style.display="";anim();if(was)dispatchEvent(new Event("resize"));
if(hh&&first)setTimeout(()=>{const t=document.getElementById(hh);t&&t.scrollIntoView()},40);else if(was)setTimeout(()=>scrollTo(0,lastY),40)}first=0}
const scr=getComputedStyle($(".pv")).getPropertyValue("--scr");document.querySelectorAll(".npx").forEach(e=>e.style.setProperty("--scr",scr));
route();
startSync();
})();
document.addEventListener("click",e=>{const b=e.target.closest(".np-dd>button");document.querySelectorAll(".np-dd").forEach(d=>{const bt=d.firstElementChild,mn=d.lastElementChild,open=b===bt?mn.hidden:false;mn.hidden=!open;bt.setAttribute("aria-expanded",open)})});

/* Press effect: stays visible for at least 0.2s, even on a quick tap */
(function(){var SEL="button,[role=button],.np-b,.np-sb,.np-c,a[class],summary",HOLD=200;
document.addEventListener("pointerdown",function(e){var t=e.target.closest&&e.target.closest(SEL);if(!t)return;
t.classList.add("pr");var st=Date.now(),done=false;
function end(cancel){if(done)return;done=true;
["pointerup","pointercancel","pointerleave"].forEach(function(n){t.removeEventListener(n,up)});
setTimeout(function(){t.classList.remove("pr")},cancel?0:Math.max(0,HOLD-(Date.now()-st)))}
function up(ev){end(ev.type==="pointercancel")}
["pointerup","pointercancel","pointerleave"].forEach(function(n){t.addEventListener(n,up)});
setTimeout(function(){end(false)},4000)},{passive:true});})();
