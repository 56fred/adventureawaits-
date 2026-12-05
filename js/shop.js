let q="",cat=new URLSearchParams(location.search).get("cat")||"All";
function render(){
  const cats=["All"].concat([...new Set(PRODUCTS.map(p=>p.cat||"General"))].sort());
  if(!cats.includes(cat))cat="All";
  const list=PRODUCTS.filter(p=>(cat==="All"||(p.cat||"General")===cat)&&(p.name+" "+(p.desc||"")+" "+(p.cat||"")).toLowerCase().includes(q.toLowerCase()));
  $("#chips").innerHTML=cats.map(c=>'<button class="chip'+(c===cat?" on":"")+'" data-cat="'+esc(c)+'">'+esc(c)+'</button>').join("");
  $("#count").textContent=list.length+(list.length===1?" item":" items");
  $("#grid").innerHTML=list.length?list.map(card).join(""):'<div class="empty">'+(PRODUCTS.length?"No items match your search.":"New items are coming soon. Check back shortly!")+'</div>';
}
document.addEventListener("input",e=>{if(e.target.id==="q"){q=e.target.value;render()}});
document.addEventListener("click",e=>{const t=e.target.closest(".chip[data-cat]");if(t){cat=t.dataset.cat;render()}});
$("#grid").innerHTML='<div class="empty">Loading…</div>';
loaded.then(render);
