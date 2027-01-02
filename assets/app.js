(function(){"use strict";
var d=document,h=d.documentElement,B=d.body,$=function(s,r){return(r||d).querySelector(s)},$$=function(s,r){return[].slice.call((r||d).querySelectorAll(s))},T=window.T||{},rm=matchMedia("(prefers-reduced-motion: reduce)").matches||!!(navigator.connection&&navigator.connection.saveData);
/* nav */
var nav=$("#nav"),bg=$("#burger"),hd=$(".hd");
function nv(o){hd.classList.toggle("open",o);nav.classList.toggle("open",o);bg.setAttribute("aria-expanded",o);B.style.overflow=o?"hidden":""}
if(bg){bg.addEventListener("click",function(){nv(!nav.classList.contains("open"))});$$("a",nav).forEach(function(a){a.addEventListener("click",function(){nv(false)})});addEventListener("keydown",function(e){if(e.key==="Escape")nv(false)});matchMedia("(min-width:1024px)").addEventListener("change",function(){nv(false)})}
addEventListener("scroll",function(){hd.classList.toggle("sc",scrollY>8)},{passive:true});
/* reveal */
var rv=$$(".rv");if(!("IntersectionObserver" in window)||rm){rv.forEach(function(e){e.classList.add("in")})}else{var io=new IntersectionObserver(function(es){es.forEach(function(x){if(x.isIntersecting){x.target.classList.add("in");io.unobserve(x.target)}})},{threshold:.12,rootMargin:"0px 0px -5% 0px"});rv.forEach(function(e,i){e.style.setProperty("--d",(i%3)*.09+"s");io.observe(e)})}
/* counters */
$$("[data-count]").forEach(function(e){var n=+e.dataset.count,s=e.dataset.suf||"";if(rm||!("IntersectionObserver" in window)){e.textContent=n+s;return}var o=new IntersectionObserver(function(es){if(es[0].isIntersecting){o.disconnect();var t0=performance.now();(function f(t){var p=Math.min(1,(t-t0)/1200);e.textContent=Math.round(n*(1-Math.pow(1-p,3)))+(p===1?s:"");if(p<1)requestAnimationFrame(f)})(t0)}},{threshold:.6});o.observe(e)});
/* active section */
var links=$$('.nav a[href^="#"]');if(links.length&&"IntersectionObserver" in window){var so=new IntersectionObserver(function(es){es.forEach(function(x){if(x.isIntersecting){links.forEach(function(a){a.classList.toggle("on",a.getAttribute("href")==="#"+x.target.id)})}})},{rootMargin:"-45% 0px -50% 0px"});links.forEach(function(a){var s=$(a.getAttribute("href"));if(s)so.observe(s)})}
/* hero */
var hero=$(".hero");if(hero){var sl=$$(".slide",hero),dots=$(".dots",hero),cap=$(".cap",hero),pb=$(".pause",hero),cur=0,tm=null,paused=rm;
function build(){dots.innerHTML="";sl.forEach(function(s,i){var b=d.createElement("button");b.type="button";b.setAttribute("aria-label",(T.slide||"Slide")+" "+(i+1));b.addEventListener("click",function(){go(i,true)});dots.appendChild(b)})}
function go(i,user){cur=(i+sl.length)%sl.length;sl.forEach(function(s,k){s.classList.toggle("on",k===cur)});$$("button",dots).forEach(function(b,k){b.classList.remove("on");if(k===cur){void b.offsetWidth;b.classList.add("on")}});cap.textContent=sl[cur].dataset.cap||"";if(user)play()}
function play(){clearInterval(tm);if(!paused&&sl.length>1)tm=setInterval(function(){go(cur+1)},6000)}
function setP(p){paused=p;h.classList.toggle("paused",p);pb.setAttribute("aria-pressed",p);pb.textContent=p?T.play:T.pause;clearInterval(tm);if(!p)play()}
pb.addEventListener("click",function(){setP(!paused)});d.addEventListener("visibilitychange",function(){if(d.hidden)clearInterval(tm);else if(!paused)play()});
var mp=$(".slide.map",hero),pin=$(".mpin",hero);
function removeMap(){if(mp){mp.remove();sl=$$(".slide",hero);mp=null}if(pin)pin.remove();pin=null;build();go(0)}
build();go(0);setP(rm);
if(mp&&pin){var im=$("img",mp),fx=parseFloat(mp.dataset.x||.66),fy=parseFloat(mp.dataset.y||.5);
function place(){if(!im.naturalWidth||!pin)return;var W=hero.clientWidth,H=hero.clientHeight,s=Math.max(W/im.naturalWidth,H/im.naturalHeight),x=(W-im.naturalWidth*s)/2+im.naturalWidth*s*fx,y=(H-im.naturalHeight*s)/2+im.naturalHeight*s*fy;x=Math.min(Math.max(x,40),W-40);y=Math.min(Math.max(y,80),H-60);pin.style.setProperty("--px",x+"px");pin.style.setProperty("--py",y+"px");pin.classList.toggle("flip",x>W*.58)}
function vis(){if(!pin)return;if(mp&&mp.classList.contains("on")){place();pin.classList.remove("show");void pin.offsetWidth;pin.classList.add("show")}else pin.classList.remove("show")}
im.addEventListener("error",removeMap);im.addEventListener("load",function(){place();vis()});if(im.complete&&im.naturalWidth){place()}else if(im.complete)removeMap();addEventListener("resize",place);new MutationObserver(vis).observe(mp,{attributes:true,attributeFilter:["class"]});vis()}}
/* dialogs */
function open(dl){if(dl.showModal)dl.showModal();else dl.setAttribute("open","");B.style.overflow="hidden"}
$$("dialog").forEach(function(dl){dl.addEventListener("close",function(){B.style.overflow=""});dl.addEventListener("click",function(e){if(e.target===dl)dl.close()});var x=$(".dx",dl);if(x)x.addEventListener("click",function(){dl.close()})});
var vw=$("#viewer");if(vw){var fig=$("figure",vw),grp=[],gi=0,Z={s:1,x:0,y:0},zi=null,pts={};
function ap(){if(zi)zi.style.transform="translate("+Z.x+"px,"+Z.y+"px) scale("+Z.s+")"}
function zm(f){Z.s=Math.min(6,Math.max(1,Z.s*f));if(Z.s===1){Z.x=0;Z.y=0}ap()}
function show(i){gi=(i+grp.length)%grp.length;var t=grp[gi];fig.innerHTML="";Z={s:1,x:0,y:0};var zw=d.createElement("div");zw.className="zw"+(/\.svg$/.test(t.dataset.src)?"":" ph");zi=d.createElement("img");zi.src=t.dataset.src;zi.alt=t.dataset.alt||"";zi.draggable=false;zw.appendChild(zi);fig.appendChild(zw);
var zc=d.createElement("div");zc.className="zc";zc.innerHTML='<button type="button" data-z="1.4" aria-label="'+(T.zin||"Zoom in")+'">+</button><button type="button" data-z="0.7" aria-label="'+(T.zout||"Zoom out")+'">&minus;</button><button type="button" data-z="0" aria-label="'+(T.zr||"Reset")+'">&#8634;</button>';if(!/^https?:/.test(t.dataset.src)){var a=d.createElement("a");a.href=t.dataset.src;a.download="";a.setAttribute("aria-label",T.dl||"Download");a.innerHTML="&#8595;";zc.appendChild(a)}fig.appendChild(zc);
$$("button",zc).forEach(function(b){b.addEventListener("click",function(){var f=+b.dataset.z;if(f===0){Z={s:1,x:0,y:0};ap()}else zm(f)})});
zw.addEventListener("wheel",function(e){e.preventDefault();zm(e.deltaY<0?1.2:.83)},{passive:false});zw.addEventListener("dblclick",function(){if(Z.s>1){Z={s:1,x:0,y:0}}else Z.s=2.5;ap()});
zw.addEventListener("pointerdown",function(e){pts[e.pointerId]={x:e.clientX,y:e.clientY};zw.setPointerCapture(e.pointerId)});
zw.addEventListener("pointermove",function(e){var p=pts[e.pointerId];if(!p)return;var ks=Object.keys(pts);if(ks.length===2){var o=pts[ks[0]==e.pointerId?ks[1]:ks[0]],d0=Math.hypot(p.x-o.x,p.y-o.y);pts[e.pointerId]={x:e.clientX,y:e.clientY};var d1=Math.hypot(e.clientX-o.x,e.clientY-o.y);if(d0>0)zm(d1/d0)}else if(Z.s>1){Z.x+=e.clientX-p.x;Z.y+=e.clientY-p.y;pts[e.pointerId]={x:e.clientX,y:e.clientY};ap()}else pts[e.pointerId]={x:e.clientX,y:e.clientY}});
function up(e){delete pts[e.pointerId]}zw.addEventListener("pointerup",up);zw.addEventListener("pointercancel",up);
var c=d.createElement("figcaption");c.innerHTML="<b></b><span></span>";c.firstChild.textContent=t.dataset.t||"";c.lastChild.textContent=t.dataset.d||"";fig.appendChild(c);$$(".vn",vw).forEach(function(b){b.hidden=grp.length<2})}
$$("[data-g]").forEach(function(t){t.addEventListener("click",function(){grp=$$('[data-g="'+t.dataset.g+'"]');show(grp.indexOf(t));open(vw)})});
$(".vn.p",vw).addEventListener("click",function(){show(gi-1)});$(".vn.n",vw).addEventListener("click",function(){show(gi+1)});vw.addEventListener("keydown",function(e){if(e.key==="ArrowLeft")show(gi-1);if(e.key==="ArrowRight")show(gi+1);if(e.key==="+"||e.key==="=")zm(1.3);if(e.key==="-")zm(.77);if(e.key==="0"){Z={s:1,x:0,y:0};ap()}});
var sx=0;vw.addEventListener("touchstart",function(e){sx=e.changedTouches[0].clientX},{passive:true});vw.addEventListener("touchend",function(e){if(Z.s>1||e.touches.length)return;var dx=e.changedTouches[0].clientX-sx;if(Math.abs(dx)>70&&!e.target.closest(".zw"))show(gi+(dx<0?1:-1))},{passive:true})}
var tp=$("#tpl");$$("[data-dlg]").forEach(function(t){t.addEventListener("click",function(){var dl=$("#"+t.dataset.dlg),src=$("#"+t.dataset.src);$(".dc",dl).innerHTML=src.innerHTML;open(dl)})});
/* mail, copy, form */
var INBOX=["suleahme","outlook.com"].join("@");$$("[data-mail]").forEach(function(a){a.href="mailto:"+INBOX+(a.dataset.mail==="careers"?"?subject=Careers%20enquiry":"?subject=Website%20enquiry")});
var cp=$("#cp");if(cp)cp.addEventListener("click",function(){var m="info@stratosengineering.com";(navigator.clipboard?navigator.clipboard.writeText(m):Promise.reject()).then(function(){cp.textContent=T.copied}).catch(function(){cp.textContent=m});setTimeout(function(){cp.textContent=T.copy},2200)});
var f=$("#f");if(f)f.addEventListener("submit",function(e){e.preventDefault();if(f.website.value)return;var ok=true;[["n",T.nameErr],["e",T.emailErr]].forEach(function(p){var el=f[p[0]],er=$("#"+p[0]+"-e"),v=el.value.trim(),bad=!v||(p[0]==="e"&&!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v));er.textContent=bad?p[1]:"";el.setAttribute("aria-invalid",bad);if(bad)ok=false});if(!ok){var first=$("[aria-invalid=true]",f);if(first)first.focus();return}
var b=[T.lName+f.n.value,T.lEmail+f.e.value,T.lPhone+f.p.value,T.lService+f.s.value,T.lPlace+f.c.value,"",f.m.value].join("\n");location.href="mailto:"+INBOX+"?subject="+encodeURIComponent(T.subject)+"&body="+encodeURIComponent(b);$("#fok").hidden=false});
var pm=$$(".pmore"),mq=matchMedia("(min-width:900px)");function pmx(){pm.forEach(function(e){if(mq.matches)e.setAttribute("open","");else e.removeAttribute("open")})}pmx();mq.addEventListener("change",pmx);
/* avatars */
$$(".av img").forEach(function(i){i.addEventListener("error",function(){i.remove()});i.addEventListener("contextmenu",function(e){e.preventDefault()})});

/* v3 */
(function(){var pr=$("#prog"),mb=$("#mbar"),ct=$("#contact"),tk=false;
function up(){tk=false;var m=h.scrollHeight-innerHeight;if(pr)pr.style.transform="scaleX("+(m>0?Math.min(1,scrollY/m):0)+")";if(mb){var inC=ct&&ct.getBoundingClientRect().top<innerHeight*.7&&ct.getBoundingClientRect().bottom>0;mb.classList.toggle("show",scrollY>520&&!inC)}}
addEventListener("scroll",function(){if(!tk){tk=true;requestAnimationFrame(up)}},{passive:true});up();
$$("[data-tz]").forEach(function(e){function t(){try{e.textContent=new Intl.DateTimeFormat(h.lang,{hour:"2-digit",minute:"2-digit",hour12:false,timeZone:e.dataset.tz,timeZoneName:"short"}).format(new Date())}catch(x){}}t();setInterval(t,30000)});
var lb=$("#lb");try{if(lb&&(navigator.language||"").slice(0,2).toLowerCase()===T.altOther&&!localStorage.getItem("lbx")){lb.hidden=false}}catch(e){}
var x=$("#lbx");if(x)x.addEventListener("click",function(){lb.hidden=true;try{localStorage.setItem("lbx","1")}catch(e){}})})();

/* v4 */
(function(){var tg=$$(".tg");function sT(t){h.dataset.theme=t;tg.forEach(function(b){b.setAttribute("aria-pressed",t==="dark")});try{localStorage.setItem("theme",t)}catch(e){}}
tg.forEach(function(b){b.setAttribute("aria-pressed",h.dataset.theme==="dark");b.addEventListener("click",function(){sT(h.dataset.theme==="dark"?"light":"dark")})});
var ch=$$(".chip");ch.forEach(function(c){c.addEventListener("click",function(){ch.forEach(function(x){x.classList.toggle("on",x===c);x.setAttribute("aria-pressed",x===c)});$$(".pj").forEach(function(p){var s=c.dataset.f==="all"||p.dataset.c===c.dataset.f;p.hidden=!s;if(s)p.classList.add("in")})})});
var tp=$("#top");if(tp){addEventListener("scroll",function(){tp.hidden=scrollY<900},{passive:true});tp.addEventListener("click",function(){scrollTo({top:0,behavior:rm?"auto":"smooth"})})}})();

/* v5 */
(function(){
var ms=$$(".im.ms");if(ms.length&&!rm&&"IntersectionObserver" in window){ms.forEach(function(m,k){var im=$$("img",m),i=0,t=null;function nx(){im[i].classList.remove("on");i=(i+1)%im.length;im[i].classList.add("on")}var o=new IntersectionObserver(function(es){clearInterval(t);if(es[0].isIntersecting)t=setInterval(nx,3600+k*350)},{threshold:.3});o.observe(m)})}
var hero=$(".hero");if(hero){var tx=0;hero.addEventListener("touchstart",function(e){tx=e.changedTouches[0].clientX},{passive:true});hero.addEventListener("touchend",function(e){var dx=e.changedTouches[0].clientX-tx;if(Math.abs(dx)>60){var d=$$(".dots button",hero),c=d.findIndex(function(b){return b.classList.contains("on")});d[(c+(dx<0?1:-1)+d.length)%d.length].click()}},{passive:true});hero.setAttribute("tabindex","0");hero.addEventListener("keydown",function(e){if(e.key==="ArrowLeft"||e.key==="ArrowRight"){var d=$$(".dots button",hero),c=d.findIndex(function(b){return b.classList.contains("on")});d[(c+(e.key==="ArrowRight"?1:-1)+d.length)%d.length].click()}})}
if(navigator.connection&&navigator.connection.saveData)h.classList.add("lite");
$$("[data-share]").forEach(function(b){b.addEventListener("click",function(){var o=b.textContent;if(navigator.share){navigator.share({title:d.title,url:location.href}).catch(function(){})}else if(navigator.clipboard){navigator.clipboard.writeText(location.href).then(function(){b.textContent=b.dataset.ok;setTimeout(function(){b.textContent=o},2200)})}})});
$$("[data-print]").forEach(function(b){b.addEventListener("click",function(){print()})});
var vc=$("#vc");if(vc)vc.addEventListener("click",function(){var v="BEGIN:VCARD\nVERSION:3.0\nFN:Stratos Engineering Group\nORG:Stratos Engineering Group\nEMAIL;TYPE=WORK:info@stratosengineering.com\nURL:https://stratos-ca.github.io/\nADR;TYPE=WORK:;;Nairobi;;;;Kenya\nADR;TYPE=WORK:;;Montréal;;;;Canada\nEND:VCARD";var a=d.createElement("a");a.href=URL.createObjectURL(new Blob([v],{type:"text/vcard"}));a.download="stratos-engineering-group.vcf";d.body.appendChild(a);a.click();a.remove()});
var sq=new URLSearchParams(location.search).get("s"),fs=$("#fs");if(sq!==null&&fs&&fs.options[+sq])fs.selectedIndex=+sq;
var done={};function pf(a){var u=a.href;if(done[u]||a.origin!==location.origin||!/\.html$/.test(a.pathname))return;done[u]=1;var l=d.createElement("link");l.rel="prefetch";l.href=u;d.head.appendChild(l)}
d.addEventListener("pointerover",function(e){var a=e.target.closest&&e.target.closest("a[href]");if(a)pf(a)},{passive:true});d.addEventListener("touchstart",function(e){var a=e.target.closest&&e.target.closest("a[href]");if(a)pf(a)},{passive:true});
var cur=location.pathname.split("/").pop();$$(".nav .sub a").forEach(function(a){if(cur&&a.getAttribute("href")===cur)a.setAttribute("aria-current","page")});
$$(".strip").forEach(function(s){if(s.scrollWidth<=s.clientWidth+4)return;var ar=d.createElement("div");ar.className="sar";ar.innerHTML='<button type="button" aria-label="'+(T.prevS||"Previous")+'">&#8249;</button><button type="button" aria-label="'+(T.nextS||"Next")+'">&#8250;</button>';var pv=s.previousElementSibling;if(pv&&pv.classList.contains("sub"))ar.style.marginTop="-38px";s.parentNode.insertBefore(ar,s);var b=$$("button",ar);b[0].addEventListener("click",function(){s.scrollBy({left:-s.clientWidth*.8,behavior:rm?"auto":"smooth"})});b[1].addEventListener("click",function(){s.scrollBy({left:s.clientWidth*.8,behavior:rm?"auto":"smooth"})})});
var sn=$$(".sn a");if(sn.length&&"IntersectionObserver" in window){var o2=new IntersectionObserver(function(es){es.forEach(function(x){if(x.isIntersecting)sn.forEach(function(a){a.classList.toggle("on",a.getAttribute("href")==="#"+x.target.id)})})},{rootMargin:"-40% 0px -55% 0px"});sn.forEach(function(a){var s=$(a.getAttribute("href"));if(s)o2.observe(s)})}
})();

/* v6 */
(function(){
var ps=$("#pshow");if(ps){var sl=$$(".ps",ps),tb=$$(".ptab",ps),cur=0,tm=null,paused=rm,bt=$(".ppause",ps),cp=$(".pcap",ps),dt=$(".pdots",ps),vis=true;
function go(i,user){cur=(i+sl.length)%sl.length;var s=sl[cur],p=s.dataset.p;sl.forEach(function(x,k){x.classList.toggle("on",k===cur);x.tabIndex=k===cur?0:-1;x.setAttribute("aria-hidden",k===cur?"false":"true")});
tb.forEach(function(t){var on=t.dataset.p===p;t.classList.toggle("on",on);t.setAttribute("aria-selected",on);if(on&&t.parentNode.scrollWidth>t.parentNode.clientWidth){t.parentNode.scrollTo({left:t.offsetLeft-12,behavior:rm?"auto":"smooth"})}});
$("b",cp).textContent=s.dataset.t;$(".pl",cp).textContent=s.dataset.l+" · "+s.dataset.c;$("small",cp).textContent=s.dataset.d;
var same=sl.filter(function(x){return x.dataset.p===p});dt.innerHTML="";same.forEach(function(x){var i=d.createElement("i");if(x===s)i.className="on";dt.appendChild(i)});if(user)play()}
function play(){clearInterval(tm);if(!paused&&vis)tm=setInterval(function(){go(cur+1)},5200)}
function setP(p){paused=p;ps.classList.toggle("paused",p);bt.setAttribute("aria-pressed",p);bt.textContent=p?T.play:T.pause;clearInterval(tm);if(!p)play()}
bt.addEventListener("click",function(){setP(!paused)});
$(".pprev",ps).addEventListener("click",function(){go(cur-1,true)});$(".pnext",ps).addEventListener("click",function(){go(cur+1,true)});
tb.forEach(function(t){t.addEventListener("click",function(){go(sl.findIndex(function(x){return x.dataset.p===t.dataset.p}),true)})});
var tx=0,st=$(".pstage",ps);st.addEventListener("touchstart",function(e){tx=e.changedTouches[0].clientX},{passive:true});st.addEventListener("touchend",function(e){var dx=e.changedTouches[0].clientX-tx;if(Math.abs(dx)>50)go(cur+(dx<0?1:-1),true)},{passive:true});
if("IntersectionObserver" in window)new IntersectionObserver(function(es){vis=es[0].isIntersecting;if(vis)play();else clearInterval(tm)},{threshold:.2}).observe(ps);
go(0);setP(rm)}
var pt=$$("[data-ptab]");pt.forEach(function(b){b.addEventListener("click",function(){pt.forEach(function(x){var on=x===b;x.classList.toggle("on",on);x.setAttribute("aria-selected",on);$("#"+x.dataset.ptab).hidden=!on});$$(".rv",$("#"+b.dataset.ptab)).forEach(function(e){e.classList.add("in")})})});
})();
})();
import("./site-refresh.js").catch(function (error) {
  console.error("Unable to load site refresh enhancements.", error);
});