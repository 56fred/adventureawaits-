const $=s=>document.querySelector(s);
const esc=t=>String(t==null?"":t).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const okImg=u=>typeof u==="string"&&/^(https:\/\/|data:image\/|[\w\-\/.]+\.(jpe?g|png|webp|gif)$)/i.test(u);
let pw=sessionStorage.getItem("aa_pw")||"",authed=false,products=null,ed=null,loadErr="";

function fmtPrice(v){
  v=String(v==null?"":v).trim();if(!v)return "";
  const n=v.replace(/^GH[₵C¢]?\s*/i,"").replace(/,/g,"");
  if(/^\d+(\.\d{1,2})?$/.test(n)){const x=Number(n);return "GH₵ "+x.toLocaleString("en-US",{minimumFractionDigits:Number.isInteger(x)?0:2,maximumFractionDigits:2})}
  return v;
}
function priceInput(v){const n=String(v==null?"":v).trim().replace(/^GH[₵C¢]?\s*/i,"").replace(/,/g,"");return /^\d+(\.\d{1,2})?$/.test(n)?n:String(v==null?"":v).trim()}
function api(body){
  return fetch("/api/admin",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify(Object.assign({password:pw},body))})
    .then(async r=>{const d=await r.json().catch(()=>({}));if(!r.ok)throw new Error(d.error||("Error "+r.status));return d});
}
function note(t,err){
  let e=$("#toast");if(!e){e=document.createElement("div");e.id="toast";document.body.appendChild(e)}
  e.className="toast"+(err?" err":"");e.textContent=t;e.style.display="block";
  clearTimeout(note.t);note.t=setTimeout(()=>{e.style.display="none"},err?6000:2500);
}
async function load(){
  loadErr="";
  try{
    const r=await fetch("/api/products",{cache:"no-store"});
    if(!r.ok)throw new Error("Could not load items ("+r.status+")");
    const d=await r.json();
    products=Array.isArray(d.products)?d.products:JSON.parse(JSON.stringify(window.PRODUCTS||[]));
  }catch(e){products=null;loadErr=e.message||"Could not load items"}
}
async function persist(){
  note("Saving…");
  try{await api({action:"save",products});note("Saved ✓ Your changes are live now")}
  catch(e){note("Not saved: "+e.message,true)}
}
function card(p){
  const ph=okImg(p.img)?'<img src="'+esc(p.img)+'" alt="">':"⛺";
  return '<article class="card'+(p.sold?" out":"")+'"><div class="ph">'+ph+'</div><span class="pb">'+esc(fmtPrice(p.price)||"—")+'</span>'+(p.sold?'<span class="sold">Sold out</span>':"")+
  '<div class="body"><div class="cat">'+esc(p.cat||"General")+'</div><h3 class="name">'+esc(p.name)+'</h3><p class="desc">'+esc(p.desc)+'</p><div class="acts"><button class="btn sm" data-edit="'+esc(p.id)+'">Edit</button></div></div></article>';
}
function form(){const p=ed;return '<div class="modal"><div class="sheet"><h3 style="margin:0">'+(p.isNew?"Add item":"Edit item")+'</h3>'+
  '<div><label>Name</label><input id="f_name" value="'+esc(p.name)+'"></div>'+
  '<div class="row"><div style="flex:1"><label>Price (type the number only)</label><input id="f_price" inputmode="decimal" placeholder="e.g. 150" value="'+esc(fmtPrice(p.price))+'"></div><div style="flex:1"><label>Category</label><input id="f_cat" placeholder="e.g. Camping" value="'+esc(p.cat)+'"></div></div>'+
  '<div><label>Description</label><textarea id="f_desc" rows="3">'+esc(p.desc)+'</textarea></div>'+
  '<div><label>Photo</label>'+(okImg(p.img)?'<img class="pv" src="'+esc(p.img)+'" alt=""><br>':"")+(p.uploading?'<p style="margin:6px 0">Uploading photo…</p>':'<input id="f_img" type="file" accept="image/*">')+'</div>'+
  '<label style="display:flex;gap:8px;align-items:center;color:var(--fg)"><input id="f_sold" type="checkbox" style="width:auto"'+(p.sold?" checked":"")+'> Mark as sold out</label>'+
  '<div class="row"><button class="btn pri" id="save" style="flex:1"'+(p.uploading?" disabled":"")+'>Save &amp; publish</button><button class="btn" id="cancel">Cancel</button>'+(p.isNew?"":'<button class="btn danger" id="del">Delete</button>')+'</div></div></div>'}
function readForm(){ed.name=$("#f_name").value.trim();ed.price=priceInput($("#f_price").value);ed.cat=$("#f_cat").value.trim();ed.desc=$("#f_desc").value.trim();ed.sold=$("#f_sold").checked}
function render(){
  if(!authed){
    $("#app").innerHTML='<div class="wrap admin-wrap"><div class="panel" style="max-width:380px;margin:70px auto"><h3>Admin login</h3><p>Enter the admin password to manage items.</p><input id="pw" type="password" placeholder="Password" autocomplete="current-password"><button class="btn pri" id="login" style="margin-top:12px;width:100%">Log in</button></div></div>';
    return;
  }
  if(!products){
    $("#app").innerHTML='<div class="wrap admin-wrap"><div class="admin-note"><b>'+esc(loadErr||"Could not load items")+'</b><br>Refresh the page and try again. Nothing was changed.</div></div>';
    return;
  }
  $("#app").innerHTML='<div class="wrap admin-wrap"><div class="admin-top"><h1>Admin · Adventureawaits</h1><button class="btn" id="add">+ Add item</button><button class="btn" id="out">Log out</button></div>'+
  '<div class="admin-note">Every change you save goes <b>live automatically</b> on the website. No files to upload.</div>'+
  '<div class="grid">'+(products.length?products.map(card).join(""):'<div class="empty">No items yet. Click “Add item”.</div>')+'</div></div>'+(ed?form():"");
}
function shrink(f){return new Promise((res,rej)=>{const r=new FileReader();r.onerror=rej;r.onload=()=>{const i=new Image();i.onerror=rej;i.onload=()=>{const k=Math.min(1,720/Math.max(i.width,i.height)),c=document.createElement("canvas");c.width=Math.round(i.width*k);c.height=Math.round(i.height*k);c.getContext("2d").drawImage(i,0,0,c.width,c.height);res(c.toDataURL("image/jpeg",.78))};i.src=r.result};r.readAsDataURL(f)})}

async function login(){
  const v=$("#pw")?$("#pw").value:pw;pw=v;
  try{await api({action:"check"});authed=true;sessionStorage.setItem("aa_pw",pw);await load();render()}
  catch(e){authed=false;pw="";sessionStorage.removeItem("aa_pw");render();note(e.message,true)}
}
document.addEventListener("keydown",e=>{if(e.key==="Enter"&&e.target.id==="pw")login()});
// Price box: GH₵ is added automatically when you leave the box, and removed while you type
document.addEventListener("focusout",e=>{if(e.target.id==="f_price")e.target.value=fmtPrice(priceInput(e.target.value))});
document.addEventListener("focusin",e=>{if(e.target.id==="f_price")e.target.value=priceInput(e.target.value)});
document.addEventListener("change",async e=>{
  if(e.target.id!=="f_img"||!e.target.files[0])return;
  readForm();ed.uploading=true;render();note("Uploading photo…");
  try{const data=await shrink(e.target.files[0]);const r=await api({action:"image",image:data});ed.img=r.url;note("Photo ready ✓")}
  catch(x){note("Photo failed: "+x.message,true)}
  ed.uploading=false;render();
});
document.addEventListener("click",async e=>{
  const t=e.target.closest("button");if(!t)return;
  if(t.id==="login")login();
  else if(t.id==="out"){sessionStorage.removeItem("aa_pw");pw="";authed=false;render()}
  else if(t.dataset.edit){ed=Object.assign({},products.find(p=>p.id===t.dataset.edit));render()}
  else if(t.id==="add"){ed={id:"p"+Date.now(),name:"",price:"",cat:"",desc:"",img:"",sold:false,isNew:true};render()}
  else if(t.id==="cancel"){ed=null;render()}
  else if(t.id==="save"){
    readForm();if(!ed.name){$("#f_name").focus();return}
    const isNew=ed.isNew;delete ed.isNew;delete ed.uploading;
    if(isNew)products.unshift(ed);else products=products.map(p=>p.id===ed.id?ed:p);
    ed=null;render();await persist();
  }
  else if(t.id==="del"){if(confirm("Delete this item?")){products=products.filter(p=>p.id!==ed.id);ed=null;render();await persist()}}
});
render();
if(pw)login();
