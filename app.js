
(function(){"use strict";
var $=function(s,c){return (c||document).querySelector(s)};
var $$=function(s,c){return Array.prototype.slice.call((c||document).querySelectorAll(s))};
function store(k,v){if(v===undefined){try{return JSON.parse(localStorage.getItem("bc_"+k))}catch(e){return null}}localStorage.setItem("bc_"+k,JSON.stringify(v))}
window.BC={store:store,$:$,$$:$$};
BC.money=function(n){return "৳"+Math.round(n).toLocaleString("en-IN")};
BC.fmtDate=function(iso){return new Date(iso).toLocaleDateString("en-GB",{day:"numeric",month:"short",year:"numeric"})};
BC.hash=function(str){var h1=0xdeadbeef,h2=0x41c6ce57;for(var i=0;i<str.length;i++){var ch=str.charCodeAt(i);h1=Math.imul(h1^ch,2654435761);h2=Math.imul(h2^ch,1597334677)}h1=Math.imul(h1^(h1>>>16),2246822507)^Math.imul(h2^(h2>>>13),3266489909);h2=Math.imul(h2^(h2>>>16),2246822507)^Math.imul(h1^(h1>>>13),3266489909);return (h2>>>0).toString(16).padStart(8,"0")+(h1>>>0).toString(16).padStart(8,"0")};
BC.user=function(){return store("session")};
BC.service=function(id){return (window.BC_SERVICES||[]).filter(function(x){return x.id===id})[0]||null};
BC.project=function(id){return (window.BC_PROJECTS||[]).filter(function(x){return x.id===id})[0]||null};
BC.saved=function(){return store("saved")||[]};
BC.toggleSave=function(kind,id,btn){var s=BC.saved();var key=kind+":"+id;var i=s.indexOf(key);
if(i>=0){s.splice(i,1);BC.toast("Removed from your saved list")}else{s.push(key);BC.toast("Saved — find it in your client portal 🏗️")}
store("saved",s);if(btn)btn.classList.toggle("on",i<0);return i<0};
BC.toast=function(msg,type){var w=$(".toastwrap");if(!w){w=document.createElement("div");w.className="toastwrap";document.body.appendChild(w)}
var t=document.createElement("div");t.className="toast"+(type==="error"?" error":"");t.textContent=msg;w.appendChild(t);
setTimeout(function(){t.style.opacity="0";t.style.transition=".4s";setTimeout(function(){t.remove()},420)},4000)};
BC.stars=function(r){var f=Math.round(r);return "★★★★★".slice(0,f)+"☆☆☆☆☆".slice(0,5-f)};
BC.serviceCard=function(s){var saved=BC.saved().indexOf("service:"+s.id)>=0;
return '<article class="card"><div class="thumb"><a href="service.html?id='+s.id+'"><img src="'+s.img+'" alt="'+s.name+'"></a><span class="catbadge">'+s.cat+'</span>'+
'<button class="wish'+(saved?" on":"")+'" data-save="service:'+s.id+'" aria-label="Save service">♥</button></div>'+
'<div class="body"><h3><a href="service.html?id='+s.id+'">'+s.name+'</a></h3><p>'+s.desc+'</p>'+
'<div class="meta"><span class="rating">'+BC.stars(s.rating)+'</span><span>'+s.rating.toFixed(1)+' · '+s.done+' projects delivered</span></div>'+
'<div class="cardfoot"><span class="price">'+BC.money(s.price)+'<small>'+s.unit+'</small></span><a class="btn small" href="quote.html?service='+s.id+'">Get quote</a></div></div></article>'};
BC.projectCard=function(p){var saved=BC.saved().indexOf("project:"+p.id)>=0;
return '<article class="card"><div class="thumb"><a href="project.html?id='+p.id+'"><img src="'+p.img+'" alt="'+p.name+'"></a><span class="catbadge">'+p.cat+'</span>'+
'<span class="statusbadge'+(p.status==="Completed"?"":" building")+'">'+p.status+'</span>'+
'<button class="wish'+(saved?" on":"")+'" data-save="project:'+p.id+'" aria-label="Save project">♥</button></div>'+
'<div class="body"><h3><a href="project.html?id='+p.id+'">'+p.name+'</a></h3><p>'+p.desc+'</p>'+
'<div class="meta"><span>📍 '+p.loc+'</span><span>📐 '+p.area.toLocaleString()+' sq ft</span><span>🗓 '+p.year+'</span></div>'+
'<div class="cardfoot"><span class="price">৳'+p.value+'<small>contract value</small></span><a class="btn ghost small" href="project.html?id='+p.id+'">Case study →</a></div></div></article>'};
BC.articleCard=function(x){var saved=BC.saved().indexOf("article:"+x.id)>=0;
return '<article class="card"><div class="thumb"><a href="article.html?id='+x.id+'"><img src="'+x.img+'" alt="'+x.cat+'"></a><span class="catbadge">'+x.cat+'</span>'+
'<button class="wish'+(saved?" on":"")+'" data-save="article:'+x.id+'" aria-label="Bookmark article">♥</button></div>'+
'<div class="body"><div class="meta"><span>'+BC.fmtDate(x.date)+'</span><span>⏱ '+x.mins+' min read</span></div>'+
'<h3><a href="article.html?id='+x.id+'">'+x.title+'</a></h3><p>'+x.excerpt+'</p>'+
'<div class="cardfoot"><span style="font-weight:700">BuildCore Insights</span><a class="btn ghost small" href="article.html?id='+x.id+'">Read →</a></div></div></article>'};
BC.validate=function(form){var ok=true;$$(".field",form).forEach(function(f){var inp=f.querySelector("input,select,textarea");if(!inp)return;
var v=(inp.value||"").trim();var bad=false;
if(inp.hasAttribute("required")&&!v)bad=true;
if(!bad&&inp.type==="email"&&v&&!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v))bad=true;
if(!bad&&inp.dataset.min&&v.length<+inp.dataset.min)bad=true;
if(!bad&&inp.dataset.match){var o=document.getElementById(inp.dataset.match);if(o&&o.value!==v)bad=true}
f.classList.toggle("invalid",bad);if(bad)ok=false});
if(!ok)BC.toast("Please fix the highlighted fields","error");return ok};
BC.bindSave=function(scope){$$("[data-save]",scope||document).forEach(function(b){if(b.dataset.bound)return;b.dataset.bound="1";
b.onclick=function(ev){ev.preventDefault();var parts=b.getAttribute("data-save").split(":");BC.toggleSave(parts[0],parts[1],b)}})};
function initChrome(){
var theme=store("theme")||"light";document.documentElement.setAttribute("data-theme",theme);
var tb=$("#themeBtn");if(tb){tb.textContent=theme==="dark"?"☀️":"🌙";
tb.onclick=function(){theme=theme==="dark"?"light":"dark";store("theme",theme);document.documentElement.setAttribute("data-theme",theme);tb.textContent=theme==="dark"?"☀️":"🌙"}};
var burger=$("#burger");if(burger)burger.onclick=function(){$("#mainNav").classList.toggle("open")};
var auth=$("#authArea");var u=BC.user();
if(auth){if(u){auth.innerHTML='<a class="btn ghost small" href="dashboard.html">👤 '+u.name.split(" ")[0]+'</a>'}
else{auth.innerHTML='<a class="btn ghost small" href="login.html">Client log in</a>'}}
BC.bindSave(document);
$$("form.news").forEach(function(f){f.onsubmit=function(ev){ev.preventDefault();var em=f.querySelector("input").value.trim();
if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(em)){BC.toast("Please enter a valid email address","error");return}
var list=store("newsletter")||[];if(list.indexOf(em)<0)list.push(em);store("newsletter",list);f.reset();
BC.toast("Subscribed — one practical site briefing a month 🏗️")}});
$$(".accord button").forEach(function(b){b.onclick=function(){b.parentElement.classList.toggle("open");
var s=b.querySelector("span");if(s)s.textContent=b.parentElement.classList.contains("open")?"−":"+"}});
var counters=$$("[data-count]");
if(counters.length&&"IntersectionObserver" in window){var io=new IntersectionObserver(function(es){es.forEach(function(e){
if(!e.isIntersecting)return;io.unobserve(e.target);var target=+e.target.dataset.count;var suf=e.target.dataset.suffix||"";var start=null;
function step(ts){if(!start)start=ts;var p=Math.min(1,(ts-start)/1600);
e.target.textContent=Math.round(target*p).toLocaleString("en-IN")+suf;if(p<1)requestAnimationFrame(step)}
requestAnimationFrame(step)})},{threshold:.4});counters.forEach(function(c){io.observe(c)})}
}
document.addEventListener("DOMContentLoaded",initChrome);
BC.refreshChrome=initChrome;
})();
