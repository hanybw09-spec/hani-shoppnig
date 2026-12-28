const products=[
{id:1,category:"fashion",nameAr:"حقيبة يومية",nameEn:"Everyday tote",descAr:"تصميم عملي وأنيق",descEn:"A practical everyday style",price:18000,symbol:"👜",bg:"#e8dfd0"},
{id:2,category:"home",nameAr:"مجموعة أكواب",nameEn:"Ceramic mugs",descAr:"لمسة دافئة لبيتك",descEn:"A warm touch for your home",price:12500,symbol:"☕",bg:"#e8e1d8"},
{id:3,category:"accessories",nameAr:"ساعة كلاسيكية",nameEn:"Classic watch",descAr:"بساطة تناسب كل يوم",descEn:"Simple style for every day",price:32000,symbol:"⌚",bg:"#e4d9c4"},
{id:4,category:"fashion",nameAr:"حذاء يومي",nameEn:"Daily sneakers",descAr:"راحة وأناقة",descEn:"Comfort meets style",price:27000,symbol:"👟",bg:"#e5e3dd"},
{id:5,category:"home",nameAr:"مصباح جانبي",nameEn:"Table lamp",descAr:"إضاءة هادئة",descEn:"Soft ambient lighting",price:22000,symbol:"💡",bg:"#e9dfcb"},
{id:6,category:"accessories",nameAr:"نظارة شمسية",nameEn:"Sunglasses",descAr:"إطلالة مميزة",descEn:"A statement finish",price:15000,symbol:"🕶️",bg:"#dedbd3"},
{id:7,category:"fashion",nameAr:"قميص قطني",nameEn:"Cotton shirt",descAr:"راحة طوال اليوم",descEn:"All-day comfort",price:24000,symbol:"👕",bg:"#e7e1d8"},
{id:8,category:"home",nameAr:"مزهرية ديكور",nameEn:"Decor vase",descAr:"تفاصيل تصنع الفرق",descEn:"Details make the difference",price:19500,symbol:"🏺",bg:"#e8dfd2"}
];
let language="ar",category="all",cart=[];
const $=s=>document.querySelector(s);
const money=n=>new Intl.NumberFormat(language==="ar"?"ar":"en").format(n)+" SDG";
function renderProducts(){
 $("#productGrid").innerHTML=products.filter(p=>category==="all"||p.category===category).map(p=>`<article class="product-card"><div class="product-art" style="background:${p.bg}"><span class="symbol">${p.symbol}</span></div><div class="product-info"><h3>${language==="ar"?p.nameAr:p.nameEn}</h3><p>${language==="ar"?p.descAr:p.descEn}</p><div class="product-bottom"><span class="price">${money(p.price)}</span><button class="add-btn" data-add="${p.id}" aria-label="Add to cart">+</button></div></div></article>`).join("");
}
function renderCart(){
 $("#cartCount").textContent=cart.reduce((s,x)=>s+x.qty,0);
 $("#cartItems").innerHTML=cart.length?cart.map(x=>`<div class="cart-line"><span>${language==="ar"?x.nameAr:x.nameEn} × ${x.qty}</span><strong>${money(x.price*x.qty)}</strong><button data-remove="${x.id}">${language==="ar"?"حذف":"Remove"}</button></div>`).join(""):`<p class="empty-cart">${language==="ar"?"السلة فارغة حالياً. أضف منتجات للمتابعة.":"Your cart is empty. Add products to continue."}</p>`;
 $("#cartTotal").textContent=money(cart.reduce((s,x)=>s+x.price*x.qty,0));
}
function openCart(){ $("#cartDrawer").classList.add("open");$("#backdrop").classList.add("show");$("#cartDrawer").setAttribute("aria-hidden","false"); }
function closeCart(){ $("#cartDrawer").classList.remove("open");$("#backdrop").classList.remove("show");$("#cartDrawer").setAttribute("aria-hidden","true"); }
$("#productGrid").addEventListener("click",e=>{const id=Number(e.target.dataset.add);if(!id)return;const p=products.find(x=>x.id===id),item=cart.find(x=>x.id===id);item?item.qty++:cart.push({...p,qty:1});renderCart();});
$("#cartItems").addEventListener("click",e=>{const id=Number(e.target.dataset.remove);if(!id)return;cart=cart.filter(x=>x.id!==id);renderCart();});
$("#filters").addEventListener("click",e=>{const b=e.target.closest("[data-category]");if(!b)return;category=b.dataset.category;document.querySelectorAll(".filter").forEach(x=>x.classList.toggle("active",x===b));renderProducts();});
$("#cartOpen").addEventListener("click",openCart);$("#cartClose").addEventListener("click",closeCart);$("#backdrop").addEventListener("click",closeCart);
$("#langBtn").addEventListener("click",()=>{language=language==="ar"?"en":"ar";document.documentElement.lang=language;document.documentElement.dir=language==="ar"?"rtl":"ltr";document.body.dir=document.documentElement.dir;$("#langBtn").textContent=language==="ar"?"EN":"عربي";document.querySelectorAll("[data-ar][data-en]").forEach(el=>el.innerHTML=el.dataset[language]);renderProducts();renderCart();});
$("#orderForm").addEventListener("submit",e=>{e.preventDefault();if(!cart.length){alert(language==="ar"?"السلة فارغة. أضف منتجاً أولاً.":"Your cart is empty.");return;}const data=new FormData(e.currentTarget),total=cart.reduce((s,x)=>s+x.price*x.qty,0);const lines=cart.map(x=>`- ${language==="ar"?x.nameAr:x.nameEn} x${x.qty}: ${money(x.price*x.qty)}`).join("\n");const message=(language==="ar"?"طلب جديد من HANI Shopping\n":"New HANI Shopping order\n")+lines+"\n"+(language==="ar"?"الإجمالي: ":"Total: ")+money(total)+"\n"+(language==="ar"?"الاسم: ":"Name: ")+data.get("name")+"\n"+(language==="ar"?"الهاتف: ":"Phone: ")+data.get("phone")+"\n"+(language==="ar"?"العنوان: ":"Address: ")+data.get("address")+"\n"+(language==="ar"?"الدفع: عند الاستلام":"Payment: Cash on delivery");const storeWhatsApp="249918573086";const message=(language==="ar"?"طلب جديد من HANI Shopping\\n":"New HANI Shopping order\\n")+lines+"\\n"+(language==="ar"?"الإجمالي: ":"Total: ")+money(total)+"\\n"+(language==="ar"?"الاسم: ":"Name: ")+data.get("name")+"\\n"+(language==="ar"?"الهاتف: ":"Phone: ")+data.get("phone")+"\\n"+(language==="ar"?"العنوان: ":"Address: ")+data.get("address")+"\\n"+(language==="ar"?"الدفع: عند الاستلام":"Payment: Cash on delivery");window.open("https://wa.me/"+storeWhatsApp+"?text="+encodeURIComponent(message),"_blank","noopener");});
renderProducts();renderCart();