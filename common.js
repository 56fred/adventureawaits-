const P1="0559780907",P2="0534825693",MAIL="adventureawaits2006@gmail.com";
const NAV=[["index.html","Home"],["shop.html","Shop"],["about.html","About"],["contact.html","Contact"]];
const $=s=>document.querySelector(s);
const esc=t=>String(t==null?"":t).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const okImg=u=>typeof u==="string"&&/^(https:\/\/|data:image\/|[\w\-\/.]+\.(jpe?g|png|webp|gif)$)/i.test(u);
const PRODUCTS=[];
// Items come from the live API; data/products.js is only a fallback (offline / nothing saved yet)
const loaded=fetch("/api/products",{cache:"no-store"}).then(r=>{if(!r.ok)throw 0;return r.json()}).then(d=>Array.isArray(d.products)?d.products:(window.PRODUCTS||[])).catch(()=>window.PRODUCTS||[]).then(l=>{PRODUCTS.splice(0,PRODUCTS.length,...l)});

function chrome(){
  const cur=location.pathname.split("/").pop()||"index.html";
  const links=NAV.map(n=>'<a href="'+n[0]+'"'+(n[0]===cur?' class="on"':"")+'>'+n[1]+'</a>').join("");
  $("#site-header").innerHTML='<header class="nav"><div class="nav-in"><a class="logo" href="index.html">⛺ Adventure<span>awaits</span></a><nav id="menu">'+links+'</nav><a class="btn pri navcall" href="tel:'+P1+'">📞 Call us</a><button id="burger" aria-label="Menu">☰</button></div></header>';
  const cta=$(".band")?"":'<div class="foot-cta"><div><h3>Ready to get your gear?</h3><p>Call or email us and we will arrange it with you.</p></div><div class="fbtns"><a class="btn pri" href="tel:'+P1+'"><svg class="ico" viewBox="0 0 24 24"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z"/></svg> Call us</a><a class="btn" href="mailto:'+MAIL+'"><svg class="ico" viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg> Email us</a></div></div>';
  $("#site-footer").innerHTML='<footer class="foot'+(cta?"":" nocta")+'"><div class="foot-in">'+cta+'<div class="foot-grid"><div><div class="flogo"><svg class="ico" viewBox="0 0 24 24"><path d="M3 20 12 4l9 16z"/><path d="M12 4v16M9 20l3-5 3 5"/></svg> Adventure<span>awaits</span></div><p>Browse our items online, then call or email to order. No sign-up, no online payment.</p></div><div><h4>Explore</h4><ul>'+NAV.map(n=>'<li><a href="'+n[0]+'">'+n[1]+'</a></li>').join("")+'</ul></div><div><h4>Contact</h4><ul><li class="crow"><i><svg class="ico" viewBox="0 0 24 24"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z"/></svg></i><a href="tel:'+P1+'">'+P1+'</a></li><li class="crow"><i><svg class="ico" viewBox="0 0 24 24"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z"/></svg></i><a href="tel:'+P2+'">'+P2+'</a></li><li class="crow"><i><svg class="ico" viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg></i><a href="mailto:'+MAIL+'">'+MAIL+'</a></li></ul></div></div><div class="foot-bar"><span>© '+new Date().getFullYear()+' Adventureawaits. All rights reserved.</span><a href="#top" onclick="window.scrollTo({top:0,behavior:\'smooth\'});return false">Back to top ↑</a></div></div></footer><a class="fab" href="tel:'+P1+'" aria-label="Call us">📞</a>';
}
function fmtPrice(v){
  v=String(v==null?"":v).trim();if(!v)return "";
  const n=v.replace(/^GH[₵C¢]?\s*/i,"").replace(/,/g,"");
  if(/^\d+(\.\d{1,2})?$/.test(n)){const x=Number(n);return "GH₵ "+x.toLocaleString("en-US",{minimumFractionDigits:Number.isInteger(x)?0:2,maximumFractionDigits:2})}
  return v;
}
function msgFor(p){return encodeURIComponent("Hello Adventureawaits, I am interested in: "+p.name+(p.price?" ("+fmtPrice(p.price)+")":"")+". Is it available?")}
function actions(p){return '<a class="btn sm pri" href="tel:'+P1+'">Call</a><a class="btn sm" href="mailto:'+MAIL+'?subject='+encodeURIComponent("Enquiry: "+p.name)+'&body='+msgFor(p)+'">Email</a>'}
function card(p,i){
  const ph=okImg(p.img)?'<img src="'+esc(p.img)+'" alt="'+esc(p.name)+'" loading="lazy">':"⛺";
  return '<article class="card'+(p.sold?" out":"")+'" data-open="'+esc(p.id)+'" style="animation-delay:'+Math.min(i||0,8)*60+'ms"><div class="ph">'+ph+'</div><span class="pb">'+esc(fmtPrice(p.price)||"Ask for price")+'</span>'+(p.sold?'<span class="sold">Sold out</span>':"")+
  '<div class="body"><div class="cat">'+esc(p.cat||"General")+'</div><h3 class="name">'+esc(p.name)+'</h3><p class="desc">'+esc(p.desc)+'</p><div class="acts">'+actions(p)+'</div></div></article>';
}
function openDetail(id){
  const p=PRODUCTS.find(x=>x.id===id);if(!p)return;
  const m=document.createElement("div");m.className="modal";m.id="dm";
  m.innerHTML='<div class="sheet"><div class="row"><span class="cat" style="align-self:center">'+esc(p.cat||"General")+'</span><button class="x" aria-label="Close">×</button></div><div class="dimg">'+(okImg(p.img)?'<img src="'+esc(p.img)+'" alt="'+esc(p.name)+'">':"⛺")+'</div><h3 class="name" style="font-size:24px">'+esc(p.name)+'</h3><div style="color:var(--accent-ink);font-weight:800;font-size:20px">'+esc(fmtPrice(p.price)||"Ask for price")+(p.sold?' · <span style="color:var(--warn)">Sold out</span>':"")+'</div><p class="desc" style="font-size:15px">'+esc(p.desc)+'</p><div class="fl">Interested? Contact us:</div><div class="acts">'+actions(p)+'</div></div>';
  document.body.appendChild(m);
}
function closeDetail(){const m=$("#dm");if(m)m.remove()}
document.addEventListener("click",e=>{
  if(e.target.closest("#burger")){$("#menu").classList.toggle("open");return}
  if(e.target.closest(".x")||e.target.id==="dm"){closeDetail();return}
  const c=e.target.closest(".card");if(c&&!e.target.closest("a"))openDetail(c.dataset.open);
});
document.addEventListener("keydown",e=>{if(e.key==="Escape")closeDetail()});
chrome();
/* ---- smart contact buttons: phone app on mobile, Gmail / copy-number dialog on computers ---- */
const IS_MOBILE=/Android|iPhone|iPad|iPod|Mobi/i.test(navigator.userAgent);
function sendMail(su,body){
  su=su||"Enquiry from website";body=body||"Hello Adventureawaits, ";
  if(IS_MOBILE){location.href="mailto:"+MAIL+"?subject="+encodeURIComponent(su)+"&body="+encodeURIComponent(body);return}
  const g="https://mail.google.com/mail/?view=cm&fs=1&to="+encodeURIComponent(MAIL)+"&su="+encodeURIComponent(su)+"&body="+encodeURIComponent(body);
  const w=window.open(g,"_blank");
  if(w){w.opener=null}else{location.href="mailto:"+MAIL+"?subject="+encodeURIComponent(su)+"&body="+encodeURIComponent(body)}
}
function closeCD(){const m=document.getElementById("cd");if(m)m.remove()}
function contactDialog(kind){
  const call=kind==="tel";
  const rows=[P1,P2].map(n=>'<div class="crow2"><b>'+n+'</b><button class="btn sm" data-copy="'+n+'">Copy</button><a class="btn sm pri" data-force="1" href="'+kind+':'+n+'">'+(call?"Call":"Text")+'</a></div>').join("");
  const m=document.createElement("div");m.className="modal";m.id="cd";
  m.innerHTML='<div class="sheet" style="max-width:420px;text-align:center"><div class="row"><span></span><button class="x" aria-label="Close">×</button></div><div style="font-size:44px">'+(call?"📞":"💬")+'</div><h3 style="margin:0;font-family:var(--hf);font-size:24px">'+(call?"Call Adventureawaits":"Text Adventureawaits")+'</h3><p style="color:var(--muted);margin:0 0 6px">Copy a number and use your phone, or open your calling app.</p>'+rows+'<a class="btn" style="margin-top:12px" data-force="1" href="mailto:'+MAIL+'" id="cdmail">✉️ Prefer email? Write to us</a></div>';
  document.body.appendChild(m);
}
document.addEventListener("click",e=>{
  const c=e.target.closest("[data-copy]");
  if(c){try{navigator.clipboard.writeText(c.dataset.copy).then(()=>{c.textContent="Copied ✓"})}catch(x){c.textContent="Select it"}return}
  if(e.target.closest("#cd .x")||e.target.id==="cd"){closeCD();return}
  if(e.target.closest("#cdmail")){e.preventDefault();closeCD();sendMail();return}
  const a=e.target.closest("a[href]");
  if(!a||IS_MOBILE||a.hasAttribute("data-force"))return;
  const h=a.getAttribute("href")||"";
  if(h.indexOf("mailto:")===0){e.preventDefault();const sp=new URLSearchParams(h.split("?")[1]||"");sendMail(sp.get("subject"),sp.get("body"))}
  else if(h.indexOf("tel:")===0||h.indexOf("sms:")===0){e.preventDefault();contactDialog(h.slice(0,3)==="tel"?"tel":"sms")}
});
document.addEventListener("keydown",e=>{if(e.key==="Escape")closeCD()});
