// // ── CURSOR ─────────────────────────────────────
// const cur = document.getElementById("cursor"),
//   ring = document.getElementById("cursorRing");
// let mx = 0,
//   my = 0,
//   rx = 0,
//   ry = 0;
// if (window.matchMedia("(hover:hover)").matches) {
//   document.addEventListener("mousemove", (e) => {
//     mx = e.clientX;
//     my = e.clientY;
//     cur.style.left = mx + "px";
//     cur.style.top = my + "px";
//   });
//   (function tick() {
//     rx += (mx - rx) * 0.12;
//     ry += (my - ry) * 0.12;
//     ring.style.left = rx + "px";
//     ring.style.top = ry + "px";
//     requestAnimationFrame(tick);
//   })();
//   document.addEventListener("mouseover", (e) => {
//     if (
//       e.target.matches(
//         "a,button,input,select,textarea,.product-card,.filter-tab,.div-card,.social-link",
//       )
//     ) {
//       cur.style.width = "14px";
//       cur.style.height = "14px";
//       ring.style.width = "50px";
//       ring.style.height = "50px";
//     } else {
//       cur.style.width = "8px";
//       cur.style.height = "8px";
//       ring.style.width = "32px";
//       ring.style.height = "32px";
//     }
//   });
// }

// // ── MOBILE MENU ────────────────────────────────
// function toggleMobileMenu() {
//   document.getElementById("hamburger").classList.toggle("open");
//   document.getElementById("mobileMenu").classList.toggle("open");
// }
// function closeMobileMenu() {
//   document.getElementById("hamburger").classList.remove("open");
//   document.getElementById("mobileMenu").classList.remove("open");
// }

// // ── PAGE ROUTING ──────────────────────────────
// function showPage(name) {
//   const page = document.getElementById("page-" + name);
//   if (!page) return;
//   document.querySelectorAll(".page").forEach((p) => p.classList.remove("active"));
//   page.classList.add("active");
//   window.scrollTo({ top: 0, behavior: "smooth" });
//   document.querySelectorAll(".nav-links button").forEach((b) => b.classList.remove("active"));
//   const nb = document.getElementById("nav-" + name);
//   if (nb) nb.classList.add("active");
//   initReveal();
// }

// // ── PRODUCTS ──────────────────────────────────
// const catLabel = {
//   bridal: "ZOKBEL Bridal",
//   woman: "ZOKBEL Woman",
//   atelier: "ZOKBEL Atelier",
//   accessories: "Accessories",
// };
// const fmt = (n) => "₦" + n.toLocaleString("en-NG");
// const products = [
//   {
//     id: 1,
//     cat: "bridal",
//     name: "The Adaeze Gown",
//     short: "Hand-draped ivory silk with structured bodice and cathedral sweep.",
//     price: 1250000,
//     badge: "Bestseller",
//   },
//   {
//     id: 2,
//     cat: "bridal",
//     name: "The Nneka Silhouette",
//     short: "Column gown in ivory crepe with sculptural shoulder detail.",
//     price: 980000,
//     badge: null,
//   },
//   {
//     id: 3,
//     cat: "bridal",
//     name: "The Efua Veil Set",
//     short: "Two-piece bridal ensemble with corset bodice and layered skirt.",
//     price: 1450000,
//     badge: "New",
//   },
//   {
//     id: 4,
//     cat: "woman",
//     name: "The Boardroom Coat",
//     short: "Structured wool-blend coat with sharp lapels and belted waist.",
//     price: 385000,
//     badge: null,
//   },
//   {
//     id: 5,
//     cat: "woman",
//     name: "The Power Suit",
//     short: "Two-button blazer and wide-leg trouser in charcoal suiting fabric.",
//     price: 420000,
//     badge: "New",
//   },
//   {
//     id: 6,
//     cat: "woman",
//     name: "The Evening Column",
//     short: "Floor-length column dress in duchess satin with invisible back zip.",
//     price: 295000,
//     badge: null,
//   },
//   {
//     id: 7,
//     cat: "woman",
//     name: "The Sculpted Midi",
//     short: "Structured midi skirt in heavy crepe with seam-front detail.",
//     price: 185000,
//     badge: null,
//   },
//   {
//     id: 8,
//     cat: "atelier",
//     name: "Full Bespoke Commission",
//     short: "Private consultation with Omolola. Entirely custom. No limits.",
//     price: 2500000,
//     badge: "Exclusive",
//   },
//   {
//     id: 9,
//     cat: "atelier",
//     name: "Heritage Ball Gown",
//     short: "Grand occasion gown drawing on Yoruba textile traditions.",
//     price: 3200000,
//     badge: "Limited",
//   },
//   {
//     id: 10,
//     cat: "accessories",
//     name: "The Signature Clutch",
//     short: "Structured minaudière in hand-stitched leather with gold clasp.",
//     price: 95000,
//     badge: null,
//   },
//   {
//     id: 11,
//     cat: "accessories",
//     name: "Statement Belt",
//     short: "Wide waist belt in calfskin leather with hand-finished brass hardware.",
//     price: 72000,
//     badge: "New",
//   },
//   {
//     id: 12,
//     cat: "accessories",
//     name: "The Atelier Scarf",
//     short: "Oversized silk twill in ZOKBEL signature print. 140cm square.",
//     price: 58000,
//     badge: null,
//   },
// ];
// function getSVG(cat, id) {
//   const g = "g" + id;
//   if (cat === "bridal")
//     return `<svg viewBox="0 0 120 180" fill="none"><defs><linearGradient id="${g}" x1="60" y1="0" x2="60" y2="180" gradientUnits="userSpaceOnUse"><stop offset="0%" stop-color="#b89c6e" stop-opacity="0.35"/><stop offset="100%" stop-color="#b89c6e" stop-opacity="0.05"/></linearGradient></defs><path d="M45 0 Q42 20 40 40 Q36 70 32 90 Q24 115 16 135 Q10 155 12 170 L108 170 Q110 155 104 135 Q96 115 88 90 Q84 70 80 40 Q78 20 75 0 Z" fill="url(#${g})" stroke="rgba(184,156,110,0.2)" stroke-width="0.5"/><path d="M50 0 Q56 8 60 12 Q64 8 70 0" stroke="rgba(184,156,110,0.3)" stroke-width="0.6" fill="none"/><path d="M35 88 Q60 80 85 88" stroke="rgba(184,156,110,0.18)" stroke-width="0.5" fill="none"/></svg>`;
//   if (cat === "woman")
//     return `<svg viewBox="0 0 120 170" fill="none"><defs><linearGradient id="${g}" x1="60" y1="0" x2="60" y2="170" gradientUnits="userSpaceOnUse"><stop offset="0%" stop-color="#b89c6e" stop-opacity="0.3"/><stop offset="100%" stop-color="#b89c6e" stop-opacity="0.04"/></linearGradient></defs><path d="M30 0 L30 10 Q20 20 18 50 L15 95 Q14 120 20 145 L24 170 L96 170 L100 145 Q106 120 105 95 L102 50 Q100 20 90 10 L90 0 Z" fill="url(#${g})" stroke="rgba(184,156,110,0.18)" stroke-width="0.5"/><line x1="30" y1="0" x2="90" y2="0" stroke="rgba(184,156,110,0.2)" stroke-width="0.5"/><line x1="16" y1="95" x2="104" y2="95" stroke="rgba(184,156,110,0.1)" stroke-width="0.5"/><line x1="60" y1="10" x2="60" y2="170" stroke="rgba(184,156,110,0.055)" stroke-width="0.4" stroke-dasharray="3 6"/></svg>`;
//   if (cat === "atelier")
//     return `<svg viewBox="0 0 120 190" fill="none"><defs><linearGradient id="${g}" x1="60" y1="0" x2="60" y2="190" gradientUnits="userSpaceOnUse"><stop offset="0%" stop-color="#cdb88a" stop-opacity="0.4"/><stop offset="100%" stop-color="#b89c6e" stop-opacity="0.06"/></linearGradient></defs><path d="M42 0 C40 25 36 50 32 80 Q24 115 18 145 Q12 168 16 185 L104 185 Q108 168 102 145 Q96 115 88 80 Q84 50 80 25 C78 0 78 0 78 0 Z" fill="url(#${g})" stroke="rgba(184,156,110,0.25)" stroke-width="0.6"/><path d="M44 0 Q52 14 60 18 Q68 14 76 0" stroke="rgba(184,156,110,0.35)" stroke-width="0.7" fill="none"/><path d="M33 80 Q60 70 87 80" stroke="rgba(184,156,110,0.18)" stroke-width="0.5" fill="none"/></svg>`;
//   return `<svg viewBox="0 0 120 120" fill="none"><rect x="18" y="38" width="84" height="56" rx="2" fill="rgba(184,156,110,0.14)" stroke="rgba(184,156,110,0.28)" stroke-width="0.7"/><path d="M38 38 Q38 18 60 18 Q82 18 82 38" stroke="rgba(184,156,110,0.24)" stroke-width="0.6" fill="none"/><circle cx="60" cy="66" r="6" fill="none" stroke="rgba(184,156,110,0.38)" stroke-width="0.8"/><line x1="18" y1="56" x2="102" y2="56" stroke="rgba(184,156,110,0.09)" stroke-width="0.5"/></svg>`;
// }
// function renderProducts(filter = "all") {
//   const grid = document.getElementById("productGrid");
//   if (!grid) return;
//   grid.innerHTML = "";
//   const filtered = filter === "all" ? products : products.filter((p) => p.cat === filter);
//   document.getElementById("shopCount").textContent = filtered.length + " piece" + (filtered.length !== 1 ? "s" : "");
//   filtered.forEach((p, i) => {
//     const d = document.createElement("div");
//     d.className = "product-card";
//     d.dataset.cat = p.cat;
//     d.style.opacity = "0";
//     d.style.transform = "translateY(20px)";
//     d.style.transition = `opacity .65s ease ${(i % 4) * 0.08}s, transform .65s ease ${(i % 4) * 0.08}s`;
//     d.innerHTML = `
//       <div class="product-img">
//         <span class="product-mono">ZK</span>
//         <div class="product-svg-wrap">${getSVG(p.cat, p.id)}</div>
//         ${p.badge ? `<span class="product-badge">${p.badge}</span>` : ""}
//         <div class="product-hover-actions">
//           <button class="add-btn" onclick="addToCart(${p.id})">Add to Bag</button>
//           <button class="wish-btn" title="Save">♡</button>
//         </div>
//       </div>
//       <div class="product-info">
//         <p class="product-cat-tag">${catLabel[p.cat]}</p>
//         <h3 class="product-name">${p.name}</h3>
//         <p class="product-short">${p.short}</p>
//         <div class="product-price-row">
//           <span class="product-price">${fmt(p.price)}</span>
//           <span class="product-mto">Made to Order</span>
//         </div>
//       </div>`;
//     grid.appendChild(d);
//     setTimeout(() => {
//       d.style.opacity = "";
//       d.style.transform = "";
//     }, 80);
//   });
// }
// function filterProducts(cat, btn) {
//   if (btn) {
//     document.querySelectorAll(".filter-tab").forEach((t) => t.classList.remove("active"));
//     btn.classList.add("active");
//   }
//   renderProducts(cat === "all" ? "all" : cat);
// }

// // ── CART ──────────────────────────────────────
// let cart = [];
// function addToCart(id) {
//   const p = products.find((x) => x.id === id);
//   const ex = cart.find((x) => x.id === id);
//   if (ex) ex.qty++;
//   else cart.push({ ...p, qty: 1 });
//   renderCart();
//   showToast(p.name + " added to bag");
//   const c = document.getElementById("cartCount");
//   c.classList.add("bump");
//   setTimeout(() => c.classList.remove("bump"), 280);
//   openCart();
// }
// function removeFromCart(id) {
//   cart = cart.filter((x) => x.id !== id);
//   renderCart();
// }
// function changeQty(id, d) {
//   const i = cart.find((x) => x.id === id);
//   if (!i) return;
//   i.qty += d;
//   if (i.qty <= 0) removeFromCart(id);
//   else renderCart();
// }
// function renderCart() {
//   const body = document.getElementById("cartBody"),
//     foot = document.getElementById("cartFoot");
//   const cnt = document.getElementById("cartCount"),
//     totalEl = document.getElementById("cartTotal");
//   const total = cart.reduce((s, i) => s + i.price * i.qty, 0);
//   const items = cart.reduce((s, i) => s + i.qty, 0);
//   cnt.textContent = items;
//   totalEl.textContent = fmt(total);
//   if (!cart.length) {
//     body.innerHTML = `<div class="cart-empty-state"><span>◇</span><p>Your bag is empty</p></div>`;
//     foot.style.display = "none";
//     return;
//   }
//   foot.style.display = "block";
//   body.innerHTML = cart.map((i) => `
//     <div class="cart-item">
//       <div class="cart-item-img">ZK</div>
//       <div class="cart-item-info">
//         <div class="cart-item-name">${i.name}</div>
//         <div class="cart-item-div">${catLabel[i.cat]}</div>
//         <div class="cart-qty-row">
//           <button class="qty-btn" onclick="changeQty(${i.id},-1)">−</button>
//           <span class="qty-num">${i.qty}</span>
//           <button class="qty-btn" onclick="changeQty(${i.id},1)">+</button>
//         </div>
//       </div>
//       <div class="cart-item-right">
//         <span class="cart-item-price">${fmt(i.price * i.qty)}</span>
//         <button class="cart-remove" onclick="removeFromCart(${i.id})">Remove</button>
//       </div>
//     </div>`).join("");
// }
// function openCart() {
//   document.getElementById("cartOverlay").classList.add("open");
//   document.getElementById("cartDrawer").classList.add("open");
// }
// function closeCart() {
//   document.getElementById("cartOverlay").classList.remove("open");
//   document.getElementById("cartDrawer").classList.remove("open");
// }
// function goCheckout() {
//   closeCart();
//   const total = cart.reduce((s, i) => s + i.price * i.qty, 0);
//   document.getElementById("orderLines").innerHTML = cart.map((i) => `
//     <div class="order-line"><span class="ol-name">${i.name}</span><span class="ol-qty">×${i.qty}</span><span class="ol-price">${fmt(i.price * i.qty)}</span></div>`).join("");
//   document.getElementById("orderTotal").textContent = fmt(total);
//   showPage("checkout");
// }
// function placeOrder() {
//   const ref = "ZKB-" + Math.floor(100000 + Math.random() * 900000);
//   document.getElementById("orderRef").textContent = "Order #" + ref;
//   cart = [];
//   renderCart();
//   showPage("success");
// }

// // ── CONTACT ───────────────────────────────────
// function submitContact() {
//   const fname = document.getElementById("cf-fname").value.trim();
//   const email = document.getElementById("cf-email").value.trim();
//   if (!fname || !email) {
//     showToast("Please fill in your name and email");
//     return;
//   }
//   document.getElementById("contactFormWrap").style.display = "none";
//   document.getElementById("contactSuccess").classList.add("show");
// }
// function resetContact() {
//   document.getElementById("contactFormWrap").style.display = "block";
//   document.getElementById("contactSuccess").classList.remove("show");
//   ["cf-fname", "cf-lname", "cf-email", "cf-phone", "cf-message"].forEach((id) => {
//     const el = document.getElementById(id);
//     if (el) el.value = "";
//   });
//   document.getElementById("cf-subject").selectedIndex = 0;
// }

// // ── TOAST ─────────────────────────────────────
// function showToast(msg) {
//   const t = document.getElementById("toast");
//   t.textContent = msg;
//   t.classList.add("show");
//   setTimeout(() => t.classList.remove("show"), 2600);
// }

// // ── SCROLL REVEAL ─────────────────────────────
// function initReveal() {
//   const els = document.querySelectorAll(".page.active .reveal:not(.visible)");
//   const obs = new IntersectionObserver((entries) => {
//     entries.forEach((e) => {
//       if (e.isIntersecting) {
//         e.target.classList.add("visible");
//         obs.unobserve(e.target);
//       }
//     });
//   }, { threshold: 0.1 });
//   els.forEach((el) => obs.observe(el));
// }

// async function loadApp() {
//   const navHost = document.getElementById("nav-container");
//   const cartHost = document.getElementById("cart-container");
//   const pagesHost = document.getElementById("pages-container");

//   if (navHost) {
//     const navRes = await fetch("components/nav.html");
//     const navHtml = await navRes.text();
//     navHost.innerHTML = navHtml;
//   }

//   if (cartHost) {
//     const cartRes = await fetch("components/cart.html");
//     const cartHtml = await cartRes.text();
//     cartHost.innerHTML = cartHtml;
//   }

//   if (pagesHost) {
//     const pages = [
//       { file: "pages/home.html", id: "page-home" },
//       { file: "pages/shop.html", id: "page-shop" },
//       { file: "pages/about.html", id: "page-about" },
//       { file: "pages/contact.html", id: "page-contact" },
//       { file: "pages/checkout.html", id: "page-checkout" },
//       { file: "pages/success.html", id: "page-success" },
//     ];

//     const pageMarkup = await Promise.all(pages.map(async (page) => {
//       const res = await fetch(page.file);
//       const html = await res.text();
//       return `<div class="page${page.id === "page-home" ? " active" : ""}" id="${page.id}">${html}</div>`;
//     }));

//     pagesHost.innerHTML = pageMarkup.join("");
//   }

//   renderProducts();
//   renderCart();
//   initReveal();
// }

// loadApp();



// ── CURSOR ─────────────────────────────────────
const cur = document.getElementById("cursor"),
  ring = document.getElementById("cursorRing");
let mx = 0,
  my = 0,
  rx = 0,
  ry = 0;
if (window.matchMedia("(hover:hover)").matches) {
  document.addEventListener("mousemove", (e) => {
    mx = e.clientX;
    my = e.clientY;
    cur.style.left = mx + "px";
    cur.style.top = my + "px";
  });
  (function tick() {
    rx += (mx - rx) * 0.12;
    ry += (my - ry) * 0.12;
    ring.style.left = rx + "px";
    ring.style.top = ry + "px";
    requestAnimationFrame(tick);
  })();
  document.addEventListener("mouseover", (e) => {
    if (
      e.target.matches(
        "a,button,input,select,textarea,.product-card,.filter-tab,.div-card,.social-link",
      )
    ) {
      cur.style.width = "14px";
      cur.style.height = "14px";
      ring.style.width = "50px";
      ring.style.height = "50px";
    } else {
      cur.style.width = "8px";
      cur.style.height = "8px";
      ring.style.width = "32px";
      ring.style.height = "32px";
    }
  });
}

// ── MOBILE MENU ────────────────────────────────
function toggleMobileMenu() {
  document.getElementById("hamburger").classList.toggle("open");
  document.getElementById("mobileMenu").classList.toggle("open");
}
function closeMobileMenu() {
  document.getElementById("hamburger").classList.remove("open");
  document.getElementById("mobileMenu").classList.remove("open");
}

// ── PAGE ROUTING ──────────────────────────────
function showPage(name) {
  const page = document.getElementById("page-" + name);
  if (!page) return;
  document.querySelectorAll(".page").forEach((p) => p.classList.remove("active"));
  page.classList.add("active");
  window.scrollTo({ top: 0, behavior: "smooth" });
  document.querySelectorAll(".nav-links button").forEach((b) => b.classList.remove("active"));
  const nb = document.getElementById("nav-" + name);
  if (nb) nb.classList.add("active");
  initReveal();
}

// ── PRODUCTS ──────────────────────────────────
// catLabel, fmt, and products now live in data/products.js
// (loaded before this file, so they're available here as globals)
function getSVG(cat, id) {
  const g = "g" + id;
  if (cat === "bridal")
    return `<svg viewBox="0 0 120 180" fill="none"><defs><linearGradient id="${g}" x1="60" y1="0" x2="60" y2="180" gradientUnits="userSpaceOnUse"><stop offset="0%" stop-color="#b89c6e" stop-opacity="0.35"/><stop offset="100%" stop-color="#b89c6e" stop-opacity="0.05"/></linearGradient></defs><path d="M45 0 Q42 20 40 40 Q36 70 32 90 Q24 115 16 135 Q10 155 12 170 L108 170 Q110 155 104 135 Q96 115 88 90 Q84 70 80 40 Q78 20 75 0 Z" fill="url(#${g})" stroke="rgba(184,156,110,0.2)" stroke-width="0.5"/><path d="M50 0 Q56 8 60 12 Q64 8 70 0" stroke="rgba(184,156,110,0.3)" stroke-width="0.6" fill="none"/><path d="M35 88 Q60 80 85 88" stroke="rgba(184,156,110,0.18)" stroke-width="0.5" fill="none"/></svg>`;
  if (cat === "woman")
    return `<svg viewBox="0 0 120 170" fill="none"><defs><linearGradient id="${g}" x1="60" y1="0" x2="60" y2="170" gradientUnits="userSpaceOnUse"><stop offset="0%" stop-color="#b89c6e" stop-opacity="0.3"/><stop offset="100%" stop-color="#b89c6e" stop-opacity="0.04"/></linearGradient></defs><path d="M30 0 L30 10 Q20 20 18 50 L15 95 Q14 120 20 145 L24 170 L96 170 L100 145 Q106 120 105 95 L102 50 Q100 20 90 10 L90 0 Z" fill="url(#${g})" stroke="rgba(184,156,110,0.18)" stroke-width="0.5"/><line x1="30" y1="0" x2="90" y2="0" stroke="rgba(184,156,110,0.2)" stroke-width="0.5"/><line x1="16" y1="95" x2="104" y2="95" stroke="rgba(184,156,110,0.1)" stroke-width="0.5"/><line x1="60" y1="10" x2="60" y2="170" stroke="rgba(184,156,110,0.055)" stroke-width="0.4" stroke-dasharray="3 6"/></svg>`;
  if (cat === "atelier")
    return `<svg viewBox="0 0 120 190" fill="none"><defs><linearGradient id="${g}" x1="60" y1="0" x2="60" y2="190" gradientUnits="userSpaceOnUse"><stop offset="0%" stop-color="#cdb88a" stop-opacity="0.4"/><stop offset="100%" stop-color="#b89c6e" stop-opacity="0.06"/></linearGradient></defs><path d="M42 0 C40 25 36 50 32 80 Q24 115 18 145 Q12 168 16 185 L104 185 Q108 168 102 145 Q96 115 88 80 Q84 50 80 25 C78 0 78 0 78 0 Z" fill="url(#${g})" stroke="rgba(184,156,110,0.25)" stroke-width="0.6"/><path d="M44 0 Q52 14 60 18 Q68 14 76 0" stroke="rgba(184,156,110,0.35)" stroke-width="0.7" fill="none"/><path d="M33 80 Q60 70 87 80" stroke="rgba(184,156,110,0.18)" stroke-width="0.5" fill="none"/></svg>`;
  return `<svg viewBox="0 0 120 120" fill="none"><rect x="18" y="38" width="84" height="56" rx="2" fill="rgba(184,156,110,0.14)" stroke="rgba(184,156,110,0.28)" stroke-width="0.7"/><path d="M38 38 Q38 18 60 18 Q82 18 82 38" stroke="rgba(184,156,110,0.24)" stroke-width="0.6" fill="none"/><circle cx="60" cy="66" r="6" fill="none" stroke="rgba(184,156,110,0.38)" stroke-width="0.8"/><line x1="18" y1="56" x2="102" y2="56" stroke="rgba(184,156,110,0.09)" stroke-width="0.5"/></svg>`;
}
function renderProducts(filter = "all") {
  const grid = document.getElementById("productGrid");
  if (!grid) return;
  grid.innerHTML = "";
  const filtered = filter === "all" ? products : products.filter((p) => p.cat === filter);
  document.getElementById("shopCount").textContent = filtered.length + " piece" + (filtered.length !== 1 ? "s" : "");
  filtered.forEach((p, i) => {
    const d = document.createElement("div");
    d.className = "product-card";
    d.dataset.cat = p.cat;
    d.style.opacity = "0";
    d.style.transform = "translateY(20px)";
    d.style.transition = `opacity .65s ease ${(i % 4) * 0.08}s, transform .65s ease ${(i % 4) * 0.08}s`;
    d.innerHTML = `
      <div class="product-img">
        <span class="product-mono">ZK</span>
        <div class="product-svg-wrap">${getSVG(p.cat, p.id)}</div>
        ${p.badge ? `<span class="product-badge">${p.badge}</span>` : ""}
        <div class="product-hover-actions">
          <button class="add-btn" onclick="addToCart(${p.id})">Add to Bag</button>
          <button class="wish-btn" title="Save">♡</button>
        </div>
      </div>
      <div class="product-info">
        <p class="product-cat-tag">${catLabel[p.cat]}</p>
        <h3 class="product-name">${p.name}</h3>
        <p class="product-short">${p.short}</p>
        <div class="product-price-row">
          <span class="product-price">${fmt(p.price)}</span>
          <span class="product-mto">Made to Order</span>
        </div>
      </div>`;
    grid.appendChild(d);
    setTimeout(() => {
      d.style.opacity = "";
      d.style.transform = "";
    }, 80);
  });
}
function filterProducts(cat, btn) {
  if (btn) {
    document.querySelectorAll(".filter-tab").forEach((t) => t.classList.remove("active"));
    btn.classList.add("active");
  }
  renderProducts(cat === "all" ? "all" : cat);
}

// ── CART ──────────────────────────────────────
let cart = [];
function addToCart(id) {
  const p = products.find((x) => x.id === id);
  const ex = cart.find((x) => x.id === id);
  if (ex) ex.qty++;
  else cart.push({ ...p, qty: 1 });
  renderCart();
  showToast(p.name + " added to bag");
  const c = document.getElementById("cartCount");
  c.classList.add("bump");
  setTimeout(() => c.classList.remove("bump"), 280);
  openCart();
}
function removeFromCart(id) {
  cart = cart.filter((x) => x.id !== id);
  renderCart();
}
function changeQty(id, d) {
  const i = cart.find((x) => x.id === id);
  if (!i) return;
  i.qty += d;
  if (i.qty <= 0) removeFromCart(id);
  else renderCart();
}
function renderCart() {
  const body = document.getElementById("cartBody"),
    foot = document.getElementById("cartFoot");
  const cnt = document.getElementById("cartCount"),
    totalEl = document.getElementById("cartTotal");
  const total = cart.reduce((s, i) => s + i.price * i.qty, 0);
  const items = cart.reduce((s, i) => s + i.qty, 0);
  cnt.textContent = items;
  totalEl.textContent = fmt(total);
  if (!cart.length) {
    body.innerHTML = `<div class="cart-empty-state"><span>◇</span><p>Your bag is empty</p></div>`;
    foot.style.display = "none";
    return;
  }
  foot.style.display = "block";
  body.innerHTML = cart.map((i) => `
    <div class="cart-item">
      <div class="cart-item-img">ZK</div>
      <div class="cart-item-info">
        <div class="cart-item-name">${i.name}</div>
        <div class="cart-item-div">${catLabel[i.cat]}</div>
        <div class="cart-qty-row">
          <button class="qty-btn" onclick="changeQty(${i.id},-1)">−</button>
          <span class="qty-num">${i.qty}</span>
          <button class="qty-btn" onclick="changeQty(${i.id},1)">+</button>
        </div>
      </div>
      <div class="cart-item-right">
        <span class="cart-item-price">${fmt(i.price * i.qty)}</span>
        <button class="cart-remove" onclick="removeFromCart(${i.id})">Remove</button>
      </div>
    </div>`).join("");
}
function openCart() {
  document.getElementById("cartOverlay").classList.add("open");
  document.getElementById("cartDrawer").classList.add("open");
}
function closeCart() {
  document.getElementById("cartOverlay").classList.remove("open");
  document.getElementById("cartDrawer").classList.remove("open");
}
function goCheckout() {
  closeCart();
  const total = cart.reduce((s, i) => s + i.price * i.qty, 0);
  document.getElementById("orderLines").innerHTML = cart.map((i) => `
    <div class="order-line"><span class="ol-name">${i.name}</span><span class="ol-qty">×${i.qty}</span><span class="ol-price">${fmt(i.price * i.qty)}</span></div>`).join("");
  document.getElementById("orderTotal").textContent = fmt(total);
  showPage("checkout");
}
function placeOrder() {
  const ref = "ZKB-" + Math.floor(100000 + Math.random() * 900000);
  document.getElementById("orderRef").textContent = "Order #" + ref;
  cart = [];
  renderCart();
  showPage("success");
}

// ── CONTACT ───────────────────────────────────
function submitContact() {
  const fname = document.getElementById("cf-fname").value.trim();
  const email = document.getElementById("cf-email").value.trim();
  if (!fname || !email) {
    showToast("Please fill in your name and email");
    return;
  }
  document.getElementById("contactFormWrap").style.display = "none";
  document.getElementById("contactSuccess").classList.add("show");
}
function resetContact() {
  document.getElementById("contactFormWrap").style.display = "block";
  document.getElementById("contactSuccess").classList.remove("show");
  ["cf-fname", "cf-lname", "cf-email", "cf-phone", "cf-message"].forEach((id) => {
    const el = document.getElementById(id);
    if (el) el.value = "";
  });
  document.getElementById("cf-subject").selectedIndex = 0;
}

// ── TOAST ─────────────────────────────────────
function showToast(msg) {
  const t = document.getElementById("toast");
  t.textContent = msg;
  t.classList.add("show");
  setTimeout(() => t.classList.remove("show"), 2600);
}

// ── SCROLL REVEAL ─────────────────────────────
function initReveal() {
  const els = document.querySelectorAll(".page.active .reveal:not(.visible)");
  const obs = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) {
        e.target.classList.add("visible");
        obs.unobserve(e.target);
      }
    });
  }, { threshold: 0.1 });
  els.forEach((el) => obs.observe(el));
}

async function loadApp() {
  const navHost = document.getElementById("nav-container");
  const cartHost = document.getElementById("cart-container");
  const pagesHost = document.getElementById("pages-container");

  if (navHost) {
    const navRes = await fetch("components/nav.html");
    const navHtml = await navRes.text();
    navHost.innerHTML = navHtml;
  }

  if (cartHost) {
    const cartRes = await fetch("components/cart.html");
    const cartHtml = await cartRes.text();
    cartHost.innerHTML = cartHtml;
  }

  if (pagesHost) {
    const pages = [
      { file: "pages/home.html", id: "page-home" },
      { file: "pages/shop.html", id: "page-shop" },
      { file: "pages/about.html", id: "page-about" },
      { file: "pages/contact.html", id: "page-contact" },
      { file: "pages/checkout.html", id: "page-checkout" },
      { file: "pages/success.html", id: "page-success" },
    ];

    const pageMarkup = await Promise.all(pages.map(async (page) => {
      const res = await fetch(page.file);
      const html = await res.text();
      return `<div class="page${page.id === "page-home" ? " active" : ""}" id="${page.id}">${html}</div>`;
    }));

    pagesHost.innerHTML = pageMarkup.join("");
  }

  renderProducts();
  renderCart();
  initReveal();
}

loadApp();
