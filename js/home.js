$("#featured").innerHTML='<div class="empty">Loading…</div>';
loaded.then(()=>{
  const feat=PRODUCTS.filter(p=>!p.sold).slice(0,6);
  $("#featured").innerHTML=feat.length?feat.map(card).join(""):'<div class="empty">New items are coming soon. Check back shortly!</div>';
  const cats=[...new Set(PRODUCTS.map(p=>p.cat||"General"))].sort();
  $("#cats").innerHTML=cats.map(c=>'<a class="chip" href="shop.html?cat='+encodeURIComponent(c)+'">'+esc(c)+'</a>').join("");
});
