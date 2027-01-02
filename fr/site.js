(function(){"use strict";
var $=function(s,r){return(r||document).querySelector(s)},$$=function(s,r){return[].slice.call((r||document).querySelectorAll(s))};
var RM=matchMedia("(prefers-reduced-motion: reduce)"),root=document.documentElement;
var tg=$("#tg");function theme(t){root.dataset.theme=t;tg.setAttribute("aria-pressed",t==="dark");try{localStorage.setItem("theme",t)}catch(e){}}
tg.setAttribute("aria-pressed",root.dataset.theme==="dark");tg.addEventListener("click",function(){theme(root.dataset.theme==="dark"?"light":"dark")});
var nav=$("#nav"),bg=$("#burger");function menu(o){nav.classList.toggle("open",o);bg.setAttribute("aria-expanded",o)}
bg.addEventListener("click",function(){menu(!nav.classList.contains("open"))});nav.addEventListener("click",function(e){if(e.target.closest("a"))menu(false)});
document.addEventListener("keydown",function(e){if(e.key==="Escape"&&nav.classList.contains("open")){menu(false);bg.focus()}});
var hd=$("#hd"),pr=$("#prog"),tb=$("#top-btn");
function sc(){var y=scrollY,h=document.documentElement.scrollHeight-innerHeight;hd.classList.toggle("s",y>20);pr.style.transform="scaleX("+(h>0?y/h:0)+")";tb.hidden=y<900}
addEventListener("scroll",sc,{passive:true});sc();tb.addEventListener("click",function(){scrollTo({top:0,behavior:RM.matches?"auto":"smooth"})});
$$(".rv").forEach(function(el,i){el.style.setProperty("--d",(i%3)*.08+"s")});
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target);var c=$("[data-count]",e.target);if(e.target.matches(".facts"))$$("[data-count]",e.target).forEach(count)}})},{threshold:.15,rootMargin:"0px 0px -6% 0px"});
$$(".rv,.steps li").forEach(function(el){io.observe(el)});
function count(el){var n=+el.dataset.count,s=el.dataset.suf||"";if(RM.matches){el.textContent=n+s;return}var t0=performance.now();(function f(t){var p=Math.min((t-t0)/1200,1);el.textContent=Math.round(n*(1-Math.pow(1-p,3)))+s;if(p<1)requestAnimationFrame(f)})(t0)}
var secs=$$("main section[id]"),links=$$(".nav a");
var so=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting)links.forEach(function(a){var c=a.getAttribute("href")==="#"+e.target.id;a.classList.toggle("cur",c);c?a.setAttribute("aria-current","true"):a.removeAttribute("aria-current")})})},{rootMargin:"-45% 0px -50% 0px"});secs.forEach(function(s){so.observe(s)});

$$(".show").forEach(function(s){var sl=$$(".sl",s),dots=$$(".dot",s),live=$("[data-live]",s),pz=$(".pz",s),i=0,t=null,paused=RM.matches,user=false;
function go(n,say){i=(n+sl.length)%sl.length;sl.forEach(function(x,k){x.classList.toggle("on",k===i)});dots.forEach(function(d,k){d.classList.toggle("on",k===i);k===i?d.setAttribute("aria-current","true"):d.removeAttribute("aria-current")});if(say)live.textContent="Image "+(i+1)+" of "+sl.length}
function stop(){clearInterval(t);t=null}function start(){stop();if(!paused&&sl.length>1)t=setInterval(function(){go(i+1)},5500)}
function label(){pz.textContent=paused?"Play":"Pause";pz.setAttribute("aria-pressed",paused);pz.setAttribute("aria-label",paused?"Play slideshow":"Pause slideshow")}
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
vc.textContent=(cur+1)+" of "+list.length;$$(".vn",vw).forEach(function(x){x.hidden=list.length<2})}
function tr(){vi.style.transform="translate("+tx+"px,"+ty+"px) scale("+sc1+")"}
function zoom(f){sc1=Math.max(1,Math.min(6,f==="r"?1:sc1*f));if(sc1===1)tx=ty=0;tr()}
document.addEventListener("click",function(e){var b=e.target.closest("[data-lb]");if(!b)return;opener=b;list=$$("[data-lb][data-g='"+b.dataset.g+"']").filter(function(x){return x.offsetParent!==null||x.classList.contains("sl")});if(!list.length)list=[b];view(list.indexOf(b));vw.showModal()});
vw.addEventListener("close",function(){vi.removeAttribute("src");if(opener)opener.focus()});
$(".dx",vw).addEventListener("click",function(){vw.close()});$(".vn.p",vw).addEventListener("click",function(){view(cur-1)});$(".vn.n",vw).addEventListener("click",function(){view(cur+1)});

vw.addEventListener("keydown",function(e){if(e.key==="ArrowLeft")view(cur-1);else if(e.key==="ArrowRight")view(cur+1)});

var dd=$("#doc"),dc=$(".dc",dd),dopen=null;
function opendoc(k,btn){var t=$("#"+k);dc.innerHTML="";dc.appendChild(t.content.cloneNode(true));var h=$("h3",dc);if(k==="t-pv"||k==="t-tm"){h=document.createElement("h2");h.textContent=k==="t-pv"?"Privacy Policy":"Terms of Use";dc.insertBefore(h,dc.firstChild)}else{var h2=document.createElement("h2");h2.innerHTML=h.innerHTML;h.replaceWith(h2);h=h2}
h.id="doct";dd.setAttribute("aria-labelledby","doct");dopen=btn;dd.showModal();$(".dbody",dd).scrollTop=0}
document.addEventListener("click",function(e){var b=e.target.closest("[data-doc]");if(b)opendoc(b.dataset.doc,b);if(e.target.closest("[data-close]"))dd.close()});
$(".dx",dd).addEventListener("click",function(){dd.close()});dd.addEventListener("close",function(){if(dopen)dopen.focus()});
document.addEventListener("contextmenu",function(e){if(e.target.closest("img,.sl,.pc,.vimg,.av,.cim,.ph"))e.preventDefault()});
document.addEventListener("dragstart",function(e){if(e.target.tagName==="IMG")e.preventDefault()});
var M={info:"info@stratosengineering.com",careers:"info@stratosengineering.com?subject="+encodeURIComponent("Careers: open application")};
$$("[data-mail]").forEach(function(a){a.href="mailto:"+M[a.dataset.mail]});
$$(".clk").forEach(function(c){function u(){try{c.textContent=new Intl.DateTimeFormat([],{hour:"2-digit",minute:"2-digit",timeZone:c.dataset.tz,timeZoneName:"short"}).format(new Date())}catch(e){}}u();setInterval(u,30000)});
var f=$("#f");if(f)f.addEventListener("submit",function(e){e.preventDefault();if(f.website.value)return;var ok=true,n=f.n,m=f.e;$("#n-e").textContent="";$("#e-e").textContent="";n.removeAttribute("aria-invalid");m.removeAttribute("aria-invalid");
if(!n.value.trim()){$("#n-e").textContent="Please enter your full name.";n.setAttribute("aria-invalid","true");ok=false}
if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(m.value)){$("#e-e").textContent="Please enter a valid email address.";m.setAttribute("aria-invalid","true");ok=false}
if(!ok){(n.getAttribute("aria-invalid")?n:m).focus();return}
var body="Name: "+n.value+"\nEmail: "+m.value+"\nPhone: "+f.p.value+"\nService: "+f.s.value+"\nProject location: "+f.c.value+"\n\n"+f.m.value;
location.href="mailto:"+M.info+"?subject="+encodeURIComponent("Website enquiry")+"&body="+encodeURIComponent(body);var ok2=$("#fok");ok2.hidden=false;ok2.focus&&ok2.setAttribute("tabindex","-1");ok2.focus()});

(function(){var g=$(".grp");if(!g)return;var b=$(".gt",g);function set(o){g.classList.toggle("open",o);b.setAttribute("aria-expanded",o)}
b.addEventListener("click",function(e){e.stopPropagation();set(!g.classList.contains("open"))});
document.addEventListener("click",function(e){if(!g.contains(e.target))set(false)});
document.addEventListener("keydown",function(e){if(e.key==="Escape"&&g.classList.contains("open")){set(false);b.focus()}});
g.addEventListener("mouseenter",function(){if(innerWidth>1060)b.setAttribute("aria-expanded","true")});g.addEventListener("mouseleave",function(){if(innerWidth>1060)b.setAttribute("aria-expanded",g.classList.contains("open"))});
$$(".sub a",g).forEach(function(a){a.addEventListener("click",function(){set(false)})})})();
(function(){var h=$(".hs");if(!h||RM.matches)return;var t=false;addEventListener("scroll",function(){if(t)return;t=true;requestAnimationFrame(function(){var y=scrollY;if(y<innerHeight*1.2)h.style.transform="translate3d(0,"+(y*.18)+"px,0)";t=false})},{passive:true})})();
(function(){var seen=new Map();$$(".rv").forEach(function(el){var p=el.parentNode,n=seen.get(p)||0;seen.set(p,n+1);el.style.setProperty("--d",(n%4)*.09+"s")})})();
})();