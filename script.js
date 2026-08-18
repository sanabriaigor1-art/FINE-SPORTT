// ================================
// FINE SPORT — CONFIGURACIÓN SIMPLE
// ================================
// 1) Cambiá este número por el WhatsApp de Fine Sport.
// Formato: código de país + número, sin +, espacios ni guiones.
// Ejemplo Argentina: 5492975814441
const WHATSAPP_NUMBER = "5492975814441";

// 2) Editá productos, precios, fotos y stock desde esta lista.
// wholesale = precio por unidad cuando se compran 5 o más iguales.
const products = [
  {id:1,name:"Remera Essential Black",category:"Remeras",price:22000,wholesale:18500,badge:"MÁS VENDIDA",img:"https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=900&q=85"},
  {id:2,name:"Remera Oversize Cream",category:"Remeras",price:24500,wholesale:20500,badge:"NUEVO",img:"https://images.unsplash.com/photo-1503341504253-dff4815485f1?auto=format&fit=crop&w=900&q=85"},
  {id:3,name:"Buzo Premium Black",category:"Buzos",price:52000,wholesale:44500,badge:"TOP",img:"https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=900&q=85"},
  {id:4,name:"Buzo Oversize Stone",category:"Buzos",price:56000,wholesale:47500,badge:"NUEVO",img:"https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?auto=format&fit=crop&w=900&q=85"},
  {id:5,name:"Pantalón Cargo Black",category:"Pantalones",price:48000,wholesale:41000,badge:"TOP",img:"https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=900&q=85"},
  {id:6,name:"Jean Relaxed Blue",category:"Pantalones",price:62000,wholesale:53500,badge:"",img:"https://images.unsplash.com/photo-1542272604-787c3835535d?auto=format&fit=crop&w=900&q=85"},
  {id:7,name:"Cadena Stainless",category:"Joyas",price:28000,wholesale:22000,badge:"MÁS VENDIDA",img:"https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=900&q=85"},
  {id:8,name:"Pulsera Minimal",category:"Joyas",price:18000,wholesale:14500,badge:"",img:"https://images.unsplash.com/photo-1611652022419-a9419f74343d?auto=format&fit=crop&w=900&q=85"},
  {id:9,name:"Anillo Steel",category:"Joyas",price:16000,wholesale:12500,badge:"NUEVO",img:"https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=900&q=85"},
  {id:10,name:"Gorra Fine Classic",category:"Accesorios",price:19000,wholesale:15000,badge:"",img:"https://images.unsplash.com/photo-1521369909029-2afed882baee?auto=format&fit=crop&w=900&q=85"},
  {id:11,name:"Conjunto Essential",category:"Promos",price:65000,wholesale:55000,badge:"PROMO",img:"https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=900&q=85"},
  {id:12,name:"Combo Remera + Gorra",category:"Promos",price:36000,wholesale:30000,badge:"OFERTA",img:"https://images.unsplash.com/photo-1523381294911-8d3cead13475?auto=format&fit=crop&w=900&q=85"}
];

let cart = JSON.parse(localStorage.getItem("fineSportCart") || "[]");
let activeFilter = "Todos";

const money = n => "$" + Number(n).toLocaleString("es-AR");
const findProduct = id => products.find(p => p.id === id);

function saveCart(){ localStorage.setItem("fineSportCart", JSON.stringify(cart)); }

function addToCart(id){
  const item = cart.find(x => x.id === id);
  if(item) item.qty++;
  else cart.push({id,qty:1});
  saveCart(); renderCart(); showToast("Agregado al carrito");
}

function changeQty(id, delta){
  const item = cart.find(x => x.id === id);
  if(!item) return;
  item.qty += delta;
  if(item.qty <= 0) cart = cart.filter(x => x.id !== id);
  saveCart(); renderCart();
}

function removeItem(id){
  cart = cart.filter(x => x.id !== id);
  saveCart(); renderCart();
}

function unitPrice(product, qty){
  return qty >= 5 ? product.wholesale : product.price;
}

function productCard(p){
  return `<article class="product-card">
    <div class="product-img">
      <img src="${p.img}" alt="${p.name}" loading="lazy">
      ${p.badge ? `<span class="badge">${p.badge}</span>` : ""}
    </div>
    <div class="product-info">
      <div class="product-cat">${p.category}</div>
      <div class="product-name">${p.name}</div>
      <div class="price-row">
        <div>
          <div class="price">${money(p.price)}</div>
          <div class="wholesale-price">5+ → ${money(p.wholesale)} c/u</div>
        </div>
        <button class="add-btn" onclick="addToCart(${p.id})" aria-label="Agregar ${p.name}">+</button>
      </div>
    </div>
  </article>`;
}

function renderProducts(){
  const filtered = activeFilter === "Todos" ? products : products.filter(p => p.category === activeFilter);
  document.getElementById("productGrid").innerHTML = filtered.length
    ? filtered.map(productCard).join("")
    : `<div class="empty">No hay productos en esta categoría todavía.</div>`;
}

function renderFeatured(){
  document.getElementById("featuredGrid").innerHTML = products.filter(p => [1,3,7,11].includes(p.id)).map(productCard).join("");
}

function renderCart(){
  const items = cart.map(item => ({...item, product:findProduct(item.id)})).filter(x=>x.product);
  document.getElementById("cartCount").textContent = cart.reduce((s,x)=>s+x.qty,0);
  document.getElementById("cartItems").innerHTML = items.length ? items.map(({product,qty}) => {
    const wholesale = qty >= 5;
    return `<div class="cart-item">
      <img class="cart-thumb" src="${product.img}" alt="">
      <div>
        <div class="cart-item-name">${product.name}</div>
        <div class="cart-item-meta">${wholesale ? "Mayorista: " : ""}${money(unitPrice(product,qty))} c/u</div>
        <div class="qty">
          <button onclick="changeQty(${product.id},-1)">−</button>
          <span>${qty}</span>
          <button onclick="changeQty(${product.id},1)">+</button>
          <button onclick="removeItem(${product.id})" style="margin-left:5px;border:0;background:none;color:#888">×</button>
        </div>
      </div>
      <strong>${money(unitPrice(product,qty)*qty)}</strong>
    </div>`;
  }).join("") : `<div class="empty">Tu carrito está vacío.<br>Elegí tus productos para empezar.</div>`;

  const total = items.reduce((sum,{product,qty})=>sum + unitPrice(product,qty)*qty,0);
  document.getElementById("cartTotal").textContent = money(total);
}

function openCart(){
  document.getElementById("cartDrawer").classList.add("open");
  document.getElementById("cartDrawer").setAttribute("aria-hidden","false");
  document.getElementById("overlay").classList.add("show");
}
function closeCart(){
  document.getElementById("cartDrawer").classList.remove("open");
  document.getElementById("cartDrawer").setAttribute("aria-hidden","true");
  document.getElementById("overlay").classList.remove("show");
}
function showToast(text){
  const t=document.getElementById("toast"); t.textContent=text; t.classList.add("show");
  setTimeout(()=>t.classList.remove("show"),1800);
}

function sendWhatsapp(){
  if(!cart.length){ showToast("Agregá productos primero"); return; }
  if(WHATSAPP_NUMBER.includes("X")){
    alert("Primero cambiá WHATSAPP_NUMBER en script.js por el número de Fine Sport.");
    return;
  }
  let lines=["Hola Fine Sport 👋 Quiero hacer este pedido:",""];
  let total=0;
  cart.forEach(item=>{
    const p=findProduct(item.id);
    const u=unitPrice(p,item.qty);
    const sub=u*item.qty;
    total+=sub;
    lines.push(`• ${p.name} x${item.qty} — ${money(u)} c/u = ${money(sub)}${item.qty>=5 ? " (MAYORISTA)" : ""}`);
  });
  lines.push("",`TOTAL ESTIMADO: ${money(total)}`,"","¿Me confirman disponibilidad, talles/colores y cómo coordinar el pago/entrega?");
  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join("\n"))}`,"_blank");
}

document.getElementById("openCart").addEventListener("click",openCart);
document.getElementById("closeCart").addEventListener("click",closeCart);
document.getElementById("overlay").addEventListener("click",closeCart);
document.getElementById("clearCart").addEventListener("click",()=>{cart=[];saveCart();renderCart();});
document.getElementById("sendWhatsapp").addEventListener("click",sendWhatsapp);

document.querySelectorAll(".filter").forEach(btn=>{
  btn.addEventListener("click",()=>{
    document.querySelectorAll(".filter").forEach(b=>b.classList.remove("active"));
    btn.classList.add("active");
    activeFilter=btn.dataset.filter;
    renderProducts();
  });
});

document.querySelectorAll("[data-filter-link]").forEach(link=>{
  link.addEventListener("click",()=>{
    const target=link.dataset.filterLink;
    activeFilter=target;
    document.querySelectorAll(".filter").forEach(b=>b.classList.toggle("active",b.dataset.filter===target));
    renderProducts();
  });
});

renderFeatured();
renderProducts();
renderCart();
