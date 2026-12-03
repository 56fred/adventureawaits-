const P1="0559780907",P2="0534825693",MAIL="adventureawaits2006@gmail.com";
const $=s=>document.querySelector(s);
const esc=t=>String(t==null?"":t).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const okImg=u=>typeof u==="string"&&(u.indexOf("data:image/")===0||/^[\w\-\/.]+\.(jpe?g|png|webp|gif)$/i.test(u));
let products=[],ed=null,dirty=false;
try{const d=localStorage.getItem("aa_draft");if(d){products=JSON.parse(d);dirty=true}}catch(e){}
if(!products.length&&!dirty)products=JSON.parse(JSON.stringify(window.PRODUCTS||[]));
function save(){dirty=true;try{localStorage.setItem("aa_draft",JSON.stringify(products))}catch(e){}render()}

function card(p){
  const ph=okImg(p.img)?'<img src="'+esc(p.img)+'" alt="">':"⛺";
  return '<article class="card'+(p.sold?" out":"")+'"><div class="ph">'+ph+'</div><span class="pb">'+esc(p.price||"—")+'</span>'+(p.sold?'<span class="sold">Sold out</span>':"")+
  '<div class="body"><div class="cat">'+esc(p.cat||"General")+'</div><h3 class="name">'+esc(p.name)+'</h3><p class="desc">'+esc(p.desc)+'</p><div class="acts"><button class="btn sm" data-edit="'+esc(p.id)+'">Edit</button></div></div></article>';
}
function render(){
  $("#app").innerHTML='<div class="wrap admin-wrap"><div class="admin-top"><h1>Admin · Adventureawaits</h1><button class="btn" id="add">+ Add item</button><button class="btn pri" id="dl">Download products.js</button></div>'+
  '<div class="admin-note"><b>How to publish:</b> add or edit items below, click <b>Download products.js</b>, then replace the file in your website’s <code>data</code> folder and upload it. Keep this admin page on your own computer; do not upload it.'+(dirty?'<br><b>Draft saved in this browser. Download to publish it.</b>':"")+'</div>'+
  '<div class="grid">'+(products.length?products.map(card).join(""):'<div class="empty">No items yet. Click “Add item”.</div>')+'</div></div>'+(ed?form():"");
}
function form(){const p=ed;return '<div class="modal"><div class="sheet"><h3 style="margin:0">'+(p.isNew?"Add item":"Edit item")+'</h3>'+
  '<div><label>Name</label><input id="f_name" value="'+esc(p.name)+'"></div>'+
  '<div class="row"><div style="flex:1"><label>Price</label><input id="f_price" placeholder="GH₵ 100" value="'+esc(p.price)+'"></div><div style="flex:1"><label>Category</label><input id="f_cat" placeholder="e.g. Camping" value="'+esc(p.cat)+'"></div></div>'+
  '<div><label>Description</label><textarea id="f_desc" rows="3">'+esc(p.desc)+'</textarea></div>'+
  '<div><label>Photo</label>'+(okImg(p.img)?'<img class="pv" src="'+esc(p.img)+'" alt=""><br>':"")+'<input id="f_img" type="file" accept="image/*"></div>'+
  '<label style="display:flex;gap:8px;align-items:center;color:var(--fg)"><input id="f_sold" type="checkbox" style="width:auto"'+(p.sold?" checked":"")+'> Mark as sold out</label>'+
  '<div class="row"><button class="btn pri" id="save" style="flex:1">Save</button><button class="btn" id="cancel">Cancel</button>'+(p.isNew?"":'<button class="btn danger" id="del">Delete</button>')+'</div></div></div>'}
function readForm(){ed.name=$("#f_name").value.trim();ed.price=$("#f_price").value.trim();ed.cat=$("#f_cat").value.trim();ed.desc=$("#f_desc").value.trim();ed.sold=$("#f_sold").checked}
function shrink(f){return new Promise((res,rej)=>{const r=new FileReader();r.onerror=rej;r.onload=()=>{const i=new Image();i.onerror=rej;i.onload=()=>{const k=Math.min(1,720/Math.max(i.width,i.height)),c=document.createElement("canvas");c.width=Math.round(i.width*k);c.height=Math.round(i.height*k);c.getContext("2d").drawImage(i,0,0,c.width,c.height);res(c.toDataURL("image/jpeg",.78))};i.src=r.result};r.readAsDataURL(f)})}
document.addEventListener("change",async e=>{if(e.target.id==="f_img"&&e.target.files[0]){readForm();try{ed.img=await shrink(e.target.files[0])}catch(x){}render()}});
document.addEventListener("click",e=>{const t=e.target.closest("button");if(!t)return;
  if(t.dataset.edit){ed=Object.assign({},products.find(p=>p.id===t.dataset.edit));render()}
  else if(t.id==="add"){ed={id:"p"+Date.now(),name:"",price:"",cat:"",desc:"",img:"",sold:false,isNew:true};render()}
  else if(t.id==="cancel"){ed=null;render()}
  else if(t.id==="save"){readForm();if(!ed.name){$("#f_name").focus();return}const n=ed.isNew;delete ed.isNew;if(n)products.unshift(ed);else products=products.map(p=>p.id===ed.id?ed:p);ed=null;save()}
  else if(t.id==="del"){if(confirm("Delete this item?")){products=products.filter(p=>p.id!==ed.id);ed=null;save()}}
  else if(t.id==="dl"){const txt="// Your products live here. Edit with admin.html.\nwindow.PRODUCTS = "+JSON.stringify(products,null,2)+";\n";const a=document.createElement("a");a.href=URL.createObjectURL(new Blob([txt],{type:"text/javascript"}));a.download="products.js";a.click();try{localStorage.removeItem("aa_draft")}catch(x){}dirty=false;render()}
});
render();
