(function(){"use strict";window.__stratos=1;
var $=function(s,r){return(r||document).querySelector(s)},$$=function(s,r){return[].slice.call((r||document).querySelectorAll(s))};
function STILL(){return RM.matches||document.documentElement.classList.contains("a11y-still")}
var FR=document.documentElement.lang==="fr",L=FR?{ax:"Options d’accessibilité",axc:"Fermer",axs:"Taille du texte",axm:"Texte plus petit",axp:"Texte plus grand",axh:"Contraste élevé",axr:"Police lisible",axl:"Espacement élargi",axu:"Soulignement des liens",axk:"Grand curseur",axa:"Arrêter les animations",axz:"Tout réinitialiser",axn:"Les réglages sont enregistrés sur cet appareil.",axon:"Activé",axoff:"Désactivé",qs:"Demande de devis",hi:"Bonjour,",rq:"Je souhaite obtenir un devis pour : ",loc:"Lieu du projet : ",det:"Détails du projet :",ct:"Coordonnées",kr:"Cordialement,",cvBody:"Bonjour,\n\nJe souhaite poser ma candidature chez Stratos Engineering Group. Vous trouverez mon CV en pièce jointe.\n\nNom complet :\nDomaine ou poste visé :\nBureau préféré (Nairobi, Montréal ou Toronto) :\n\nCordialement,",dark:"Mode sombre",light:"Mode clair",play:"Lecture",pause:"Pause",pl:"Lire le diaporama",pa:"Mettre le diaporama en pause",img:"Image ",of:" sur ",pv:"Politique de confidentialité",tm:"Conditions d’utilisation",nameErr:"Veuillez saisir votre nom complet.",mailErr:"Veuillez saisir une adresse courriel valide.",n:"Nom : ",e:"Courriel : ",p:"Téléphone : ",s:"Service : ",c:"Lieu du projet : ",sub:"Demande via le site web",car:"Carrières : candidature spontanée"}:{ax:"Accessibility options",axc:"Close",axs:"Text size",axm:"Smaller text",axp:"Larger text",axh:"High contrast",axr:"Readable font",axl:"Wider spacing",axu:"Underline links",axk:"Large cursor",axa:"Stop animations",axz:"Reset all",axn:"Settings are saved on this device.",axon:"On",axoff:"Off",qs:"Requesting Quotation",hi:"Hello,",rq:"I would like to request a quotation for: ",loc:"Project location: ",det:"Project details:",ct:"Contact details",kr:"Kind regards,",cvBody:"Hello,\n\nI would like to apply to join Stratos Engineering Group. Please find my CV attached.\n\nFull name:\nDiscipline or role of interest:\nPreferred office (Nairobi, Montréal or Toronto):\n\nKind regards,",dark:"Dark mode",light:"Light mode",play:"Play",pause:"Pause",pl:"Play slideshow",pa:"Pause slideshow",img:"Image ",of:" of ",pv:"Privacy Policy",tm:"Terms of Use",nameErr:"Please enter your full name.",mailErr:"Please enter a valid email address.",n:"Name: ",e:"Email: ",p:"Phone: ",s:"Service: ",c:"Project location: ",sub:"Website enquiry",car:"Careers: open application"},RM=matchMedia("(prefers-reduced-motion: reduce)"),root=document.documentElement;
var tg=$("#tg"),tgm=$("#tgm");function theme(t){root.dataset.theme=t;[tg,tgm].forEach(function(b){if(b)b.setAttribute("aria-pressed",t==="dark")});if(tgm)tgm.textContent=t==="dark"?L.light:L.dark;try{localStorage.setItem("theme",t)}catch(e){}}
theme(root.dataset.theme);[tg,tgm].forEach(function(b){if(b)b.addEventListener("click",function(){theme(root.dataset.theme==="dark"?"light":"dark")})});
var nav=$("#nav"),bg=$("#burger");function menu(o){nav.classList.toggle("open",o);bg.setAttribute("aria-expanded",o)}
bg.addEventListener("click",function(){menu(!nav.classList.contains("open"))});nav.addEventListener("click",function(e){if(e.target.closest("a"))menu(false)});
document.addEventListener("keydown",function(e){if(e.key==="Escape"&&nav.classList.contains("open")){menu(false);bg.focus()}});
var hd=$("#hd"),pr=$("#prog"),tb=$("#top-btn");
function sc(){var y=scrollY,h=document.documentElement.scrollHeight-innerHeight;hd.classList.toggle("s",y>20);pr.style.transform="scaleX("+(h>0?y/h:0)+")";tb.hidden=y<900}
addEventListener("scroll",sc,{passive:true});sc();tb.addEventListener("click",function(){scrollTo({top:0,behavior:STILL()?"auto":"smooth"})});
$$(".rv").forEach(function(el,i){el.style.setProperty("--d",(i%3)*.08+"s")});
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target);var c=$("[data-count]",e.target);if(e.target.matches(".facts"))$$("[data-count]",e.target).forEach(count)}})},{threshold:.15,rootMargin:"0px 0px -6% 0px"});
$$(".rv,.steps>li").forEach(function(el){io.observe(el)});
function count(el){var n=+el.dataset.count,s=el.dataset.suf||"";if(STILL()){el.textContent=n+s;return}var t0=performance.now();(function f(t){var p=Math.min((t-t0)/1200,1);el.textContent=Math.round(n*(1-Math.pow(1-p,3)))+s;if(p<1)requestAnimationFrame(f)})(t0)}
var secs=$$("main section[id]"),links=$$(".nav a");
var so=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting)links.forEach(function(a){var c=a.getAttribute("href")==="#"+e.target.id;a.classList.toggle("cur",c);c?a.setAttribute("aria-current","true"):a.removeAttribute("aria-current")})})},{rootMargin:"-45% 0px -50% 0px"});secs.forEach(function(s){so.observe(s)});

$$(".show").forEach(function(s){var sl=$$(".sl",s),dots=$$(".dot",s),live=$("[data-live]",s),pz=$(".pz",s),i=0,t=null,paused=STILL(),user=false;
function go(n,say){i=(n+sl.length)%sl.length;sl.forEach(function(x,k){x.classList.toggle("on",k===i)});dots.forEach(function(d,k){d.classList.toggle("on",k===i);k===i?d.setAttribute("aria-current","true"):d.removeAttribute("aria-current")});if(say)live.textContent=L.img+(i+1)+L.of+sl.length}
function stop(){clearInterval(t);t=null}function start(){stop();if(!paused&&sl.length>1)t=setInterval(function(){go(i+1)},3000)}
function label(){pz.textContent=paused?L.play:L.pause;pz.setAttribute("aria-pressed",paused);pz.setAttribute("aria-label",paused?L.pl:L.pa)}
$(".prev",s).addEventListener("click",function(){go(i-1,1);start()});$(".next",s).addEventListener("click",function(){go(i+1,1);start()});
dots.forEach(function(d,k){d.addEventListener("click",function(){go(k,1);start()})});
pz.addEventListener("click",function(){paused=!paused;label();paused?stop():start()});
s.addEventListener("mouseenter",stop);s.addEventListener("mouseleave",start);s.addEventListener("focusin",stop);s.addEventListener("focusout",start);
s.addEventListener("keydown",function(e){if(e.key==="ArrowLeft"){go(i-1,1);start()}if(e.key==="ArrowRight"){go(i+1,1);start()}});
new IntersectionObserver(function(es){es[0].isIntersecting?start():stop()}).observe(s);label();go(0)});
var tabs=$$(".tabs [role=tab]");function tab(b){tabs.forEach(function(x){var o=x===b;x.classList.toggle("on",o);x.setAttribute("aria-selected",o);x.tabIndex=o?0:-1;$("#"+x.getAttribute("aria-controls")).hidden=!o});$$(".rv",$("#"+b.getAttribute("aria-controls"))).forEach(function(r){r.classList.add("in")})}
tabs.forEach(function(b,k){b.addEventListener("click",function(){tab(b)});b.addEventListener("keydown",function(e){var n=e.key==="ArrowRight"?1:e.key==="ArrowLeft"?-1:0;if(n){var t=tabs[(k+n+tabs.length)%tabs.length];tab(t);t.focus()}})});
var vw=$("#viewer"),vi=$("img",vw),vf=$("figcaption",vw),vc=$("#vc"),list=[],cur=0,sc1=1,tx=0,ty=0,opener=null;
function view(n){cur=(n+list.length)%list.length;var a=list[cur];sc1=1;tx=ty=0;tr();vi.src=a.dataset.src;vi.alt=a.dataset.alt||"";vf.innerHTML="";var b=document.createElement("b");b.textContent=a.dataset.t||a.dataset.alt||"";vf.appendChild(b);if(a.dataset.d){var s=document.createElement("span");s.textContent=a.dataset.d;vf.appendChild(s)}else if(a.dataset.alt&&a.dataset.alt!==a.dataset.t){var s2=document.createElement("span");s2.textContent=a.dataset.alt;vf.appendChild(s2)}
vc.textContent=(cur+1)+L.of+list.length;$$(".vn",vw).forEach(function(x){x.hidden=list.length<2})}
function tr(){vi.style.transform="translate("+tx+"px,"+ty+"px) scale("+sc1+")"}
function zoom(f){sc1=Math.max(1,Math.min(6,f==="r"?1:sc1*f));if(sc1===1)tx=ty=0;tr()}
document.addEventListener("click",function(e){var b=e.target.closest("[data-lb]");if(!b)return;opener=b;list=$$("[data-lb][data-g='"+b.dataset.g+"']").filter(function(x){return x.offsetParent!==null||x.classList.contains("sl")});if(!list.length)list=[b];view(list.indexOf(b));vw.showModal()});
vw.addEventListener("close",function(){vi.removeAttribute("src");if(opener)opener.focus()});
$(".dx",vw).addEventListener("click",function(){vw.close()});$(".vn.p",vw).addEventListener("click",function(){view(cur-1)});$(".vn.n",vw).addEventListener("click",function(){view(cur+1)});

vw.addEventListener("keydown",function(e){if(e.key==="ArrowLeft")view(cur-1);else if(e.key==="ArrowRight")view(cur+1)});

var dd=$("#doc"),dc=$(".dc",dd),dopen=null;
function opendoc(k,btn){var t=$("#"+k);dc.innerHTML="";dc.appendChild(t.content.cloneNode(true));var h=$("h3",dc);if(k==="t-pv"||k==="t-tm"){h=document.createElement("h2");h.textContent=k==="t-pv"?L.pv:L.tm;dc.insertBefore(h,dc.firstChild)}else{var h2=document.createElement("h2");h2.innerHTML=h.innerHTML;h.replaceWith(h2);h=h2}
h.id="doct";dd.setAttribute("aria-labelledby","doct");dopen=btn;dd.showModal();$(".dbody",dd).scrollTop=0}
document.addEventListener("click",function(e){var b=e.target.closest("[data-doc]");if(b)opendoc(b.dataset.doc,b);if(e.target.closest("[data-close]"))dd.close()});
$(".dx",dd).addEventListener("click",function(){dd.close()});dd.addEventListener("close",function(){if(dopen)dopen.focus()});
document.addEventListener("contextmenu",function(e){if(e.target.closest("img,.sl,.pc,.vimg,.av,.cim,.ph"))e.preventDefault()});
document.addEventListener("dragstart",function(e){if(e.target.tagName==="IMG")e.preventDefault()});
var TO="suleahme@outlook.com",M={info:"info@stratosengineering.com",quote:TO,careers:TO+"?subject="+encodeURIComponent(L.car)+"&body="+encodeURIComponent(L.cvBody)};
$$("[data-mail]").forEach(function(a){a.href="mailto:"+M[a.dataset.mail]});
$$(".clk").forEach(function(c){function u(){try{c.textContent=new Intl.DateTimeFormat([],{hour:"2-digit",minute:"2-digit",timeZone:c.dataset.tz,timeZoneName:"short"}).format(new Date())}catch(e){}}u();setInterval(u,30000)});
var f=$("#f");if(f)f.addEventListener("submit",function(e){e.preventDefault();if(f.website.value)return;var ok=true,n=f.n,m=f.e;$("#n-e").textContent="";$("#e-e").textContent="";n.removeAttribute("aria-invalid");m.removeAttribute("aria-invalid");
if(!n.value.trim()){$("#n-e").textContent=L.nameErr;n.setAttribute("aria-invalid","true");ok=false}
if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(m.value)){$("#e-e").textContent=L.mailErr;m.setAttribute("aria-invalid","true");ok=false}
if(!ok){(n.getAttribute("aria-invalid")?n:m).focus();return}
var nm=n.value.trim(),lines=[L.hi,"",L.rq+f.s.value+".",""];if(f.c.value.trim())lines.push(L.loc+f.c.value.trim(),"");if(f.m.value.trim())lines.push(L.det,f.m.value.trim(),"");lines.push(L.ct,L.n+nm,L.e+m.value.trim());if(f.p.value.trim())lines.push(L.p+f.p.value.trim());lines.push("",L.kr,nm);
try{sessionStorage.removeItem("qdraft")}catch(e){}
location.href="mailto:"+TO+"?subject="+encodeURIComponent(L.qs+" - "+nm)+"&body="+encodeURIComponent(lines.join("\n"));var ok2=$("#fok");ok2.hidden=false;ok2.focus&&ok2.setAttribute("tabindex","-1");ok2.focus()});

(function(){var g=$(".grp");if(!g)return;var b=$(".gt",g);function set(o){g.classList.toggle("open",o);b.setAttribute("aria-expanded",o)}
b.addEventListener("click",function(e){e.stopPropagation();set(!g.classList.contains("open"))});
document.addEventListener("click",function(e){if(!g.contains(e.target))set(false)});
document.addEventListener("keydown",function(e){if(e.key==="Escape"&&g.classList.contains("open")){set(false);b.focus()}});
g.addEventListener("mouseenter",function(){if(innerWidth>1060)b.setAttribute("aria-expanded","true")});g.addEventListener("mouseleave",function(){if(innerWidth>1060)b.setAttribute("aria-expanded",g.classList.contains("open"))});
$$(".sub a",g).forEach(function(a){a.addEventListener("click",function(){set(false)})})})();
(function(){var h=$(".hs");if(!h||STILL())return;var t=false;addEventListener("scroll",function(){if(t)return;t=true;requestAnimationFrame(function(){var y=scrollY;if(y<innerHeight*1.2)h.style.transform="translate3d(0,"+(y*.18)+"px,0)";t=false})},{passive:true})})();
(function(){var seen=new Map();$$(".rv").forEach(function(el){var p=el.parentNode,n=seen.get(p)||0;seen.set(p,n+1);el.style.setProperty("--d",(n%4)*.09+"s")})})();


(function(){var f=$("#f");if(!f)return;var map={structural:0,geotechnical:1,architecture:2,management:3,tender:4,survey:6};
try{var sv=new URLSearchParams(location.search).get("service");if(sv&&map[sv]!==undefined)f.s.selectedIndex=map[sv]}catch(e){}
var key="qdraft",fs=["n","e","p","s","c","m"];try{var d=JSON.parse(sessionStorage.getItem(key)||"null");if(d&&!(new URLSearchParams(location.search).get("service")))fs.forEach(function(k){if(d[k]!==undefined&&f[k])f[k].value=d[k]})}catch(e){}
f.addEventListener("input",function(){try{var o={};fs.forEach(function(k){o[k]=f[k].value});sessionStorage.setItem(key,JSON.stringify(o))}catch(e){}})})();


(function(){var K="stratos-a11y",st={t:0,hc:0,rf:0,sp:0,ul:0,cu:0,still:0},pct=[100,112,125,150];
try{var sv=JSON.parse(localStorage.getItem(K)||"{}");for(var k in st)if(sv[k]!==undefined)st[k]=sv[k]}catch(e){}
var btn=document.createElement("button");btn.type="button";btn.className="ax-btn";btn.id="ax-btn";btn.setAttribute("aria-haspopup","dialog");btn.setAttribute("aria-expanded","false");btn.setAttribute("aria-controls","ax-panel");btn.setAttribute("aria-label",L.ax);
btn.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="currentColor"><circle cx="12" cy="4.2" r="2.1"/><path d="M4 8.2h16v2.2h-6.2v3.4l2.6 6.8h-2.3L12 15.6l-2.1 5H7.6l2.6-6.8v-3.4H4z"/></svg>';
var tg=[["hc",L.axh],["rf",L.axr],["sp",L.axl],["ul",L.axu],["cu",L.axk],["still",L.axa]];
var p=document.createElement("div");p.className="ax-panel";p.id="ax-panel";p.hidden=true;p.setAttribute("role","dialog");p.setAttribute("aria-labelledby","ax-h");
p.innerHTML='<div class="ax-hd"><h2 id="ax-h">'+L.ax+'</h2><button type="button" class="ax-x" aria-label="'+L.axc+'">&times;</button></div><div class="ax-sz"><button type="button" data-z="-1" aria-label="'+L.axm+'">A&minus;</button><span><b>'+L.axs+'</b><span id="ax-v" aria-live="polite"></span></span><button type="button" data-z="1" aria-label="'+L.axp+'">A+</button></div>'+tg.map(function(x){return'<button type="button" class="ax-t" data-k="'+x[0]+'" aria-pressed="false"><span>'+x[1]+'</span><span class="ax-s"></span></button>'}).join("")+'<button type="button" class="ax-rs">'+L.axz+'</button><p class="ax-n">'+L.axn+'</p>';
document.body.appendChild(btn);document.body.appendChild(p);
function sync(){var cl=root.classList;[1,2,3].forEach(function(n){cl.remove("a11y-t"+n)});if(st.t)cl.add("a11y-t"+st.t);["hc","rf","sp","ul","cu","still"].forEach(function(k){cl.toggle("a11y-"+k,!!st[k])});
$("#ax-v",p).textContent=pct[st.t]+"%";$$(".ax-t",p).forEach(function(b){var o=!!st[b.dataset.k];b.setAttribute("aria-pressed",o);b.lastChild.textContent=o?L.axon:L.axoff});
try{localStorage.setItem(K,JSON.stringify(st))}catch(e){}}
function open(o){p.hidden=!o;btn.setAttribute("aria-expanded",o);if(o)$(".ax-x",p).focus()}
btn.addEventListener("click",function(){open(p.hidden)});
$(".ax-x",p).addEventListener("click",function(){open(false);btn.focus()});
document.addEventListener("keydown",function(e){if(e.key==="Escape"&&!p.hidden){open(false);btn.focus()}});
p.addEventListener("click",function(e){var b=e.target.closest("button");if(!b)return;
if(b.dataset.z){st.t=Math.max(0,Math.min(3,st.t+ +b.dataset.z))}
else if(b.dataset.k){st[b.dataset.k]=st[b.dataset.k]?0:1;if(b.dataset.k==="still"&&st.still)$$(".pz").forEach(function(z){if(z.getAttribute("aria-pressed")==="false")z.click()})}
else if(b.classList.contains("ax-rs")){for(var k in st)st[k]=0}
else return;sync()});
sync()})();

(function(){var g=$(".bgfx");if(!g)return;var cv=document.createElement("canvas"),cx=cv.getContext&&cv.getContext("2d");if(!cx)return;g.appendChild(cv);g.classList.add("live");
var w=0,h=0,mx=.5,my=.5,px=.5,py=.5,sf=0,last=0,T=0;
var B=[[.15,.22,.26,.2,.11,.09,.55,0],[.86,.3,.2,.26,.08,.13,.5,1],[.5,.88,.3,.14,.1,.07,.6,2],[.3,.62,.2,.2,.14,.1,.42,0],[.78,.76,.18,.2,.09,.12,.46,1]];
function pal(){return root.dataset.theme==="dark"?[[201,162,75,.24],[70,120,240,.26],[45,180,160,.17]]:[[201,162,75,.32],[29,78,216,.16],[15,118,110,.20]]}
function size(){w=Math.max(96,Math.round(innerWidth/9));h=Math.max(64,Math.round(innerHeight/9));cv.width=w;cv.height=h}
function draw(t){var P=pal(),R=Math.max(w,h);cx.clearRect(0,0,w,h);px+=(mx-px)*.05;py+=(my-py)*.05;
B.forEach(function(b,i){var x=(b[0]+b[2]*Math.sin(t*b[4]+i)+(px-.5)*.07*(i%2?1:-1))*w,y=(b[1]+b[3]*Math.cos(t*b[5]+i*2)+(py-.5)*.05-sf*.25)*h,r=b[6]*R*.55,c=P[b[7]],gr=cx.createRadialGradient(x,y,0,x,y,r);
gr.addColorStop(0,"rgba("+c[0]+","+c[1]+","+c[2]+","+c[3]+")");gr.addColorStop(.5,"rgba("+c[0]+","+c[1]+","+c[2]+","+(c[3]*.4).toFixed(3)+")");gr.addColorStop(1,"rgba("+c[0]+","+c[1]+","+c[2]+",0)");cx.fillStyle=gr;cx.fillRect(0,0,w,h)})}
function loop(ts){requestAnimationFrame(loop);if(document.hidden||STILL()||ts-last<33)return;last=ts;T=ts/1000;draw(T)}
size();draw(6);
addEventListener("resize",function(){size();draw(T||6)});
addEventListener("pointermove",function(e){mx=e.clientX/innerWidth;my=e.clientY/innerHeight},{passive:true});
addEventListener("scroll",function(){var m=document.documentElement.scrollHeight-innerHeight;sf=m>0?scrollY/m:0;if(STILL())draw(T||6)},{passive:true});
new MutationObserver(function(){draw(T||6)}).observe(root,{attributes:true,attributeFilter:["data-theme","class"]});
requestAnimationFrame(loop)})();
(function(){var base=FR?"../":"";if(location.protocol==="file:")return;fetch(base+"images/hq/manifest.json",{cache:"no-cache"}).then(function(r){return r.ok?r.json():[]}).then(function(list){if(!list||!list.length)return;var set={};list.forEach(function(s){set[s]=1});$$("img[src*='cloudfront.net/thumbnails/']").forEach(function(img){var m=img.src.match(/thumbnails\/([0-9a-f]{8})/);if(m&&set[m[1]]){var q=new Image();q.onload=function(){img.src=q.src};q.src=base+"images/hq/"+m[1]+".jpg"}})}).catch(function(){})})();
if("serviceWorker" in navigator&&location.protocol==="https:")addEventListener("load",function(){navigator.serviceWorker.register("/sw.js").catch(function(){})});})();