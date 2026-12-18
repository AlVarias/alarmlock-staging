// AlarmLock Total Security NZ (v18) — Core Site Logic
// Edit ALARMLOCK_CONFIG to customize contact details, PSPLA number, or Supabase endpoint.

const ALARMLOCK_CONFIG = {
  company: "AlarmLock Ltd",
  freephone: "0800 420 420",
  mobile: "021 946 115",
  landline: "(09) 299 6007",
  alarmsPartnerName: "Jesse (JB Electronics)",
  alarmsPartnerMobile: "027 4977 208",
  email: "info@alarmlock.co.nz",
  address: "Unit 3, 19 Ormiston Road, East Tamaki, Auckland",
  psplaNote: "Verify current licence status on the NZ Ministry of Justice PSPLA Public Register",
  // Optional: wire up your Supabase project later if logging bookings directly from this site
  supabaseUrl: "",
  supabaseAnonKey: ""
};

function escapeHtml(str) {
  return String(str || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

function getProductSvg(type) {
  const icons = {
    "digital-lock": `<svg width="92" height="92" viewBox="0 0 96 96" fill="none">
      <rect x="26" y="8" width="44" height="80" rx="10" fill="#0F172A" stroke="#D91E2A" stroke-width="3"/>
      <rect x="34" y="18" width="28" height="30" rx="4" fill="#1E293B"/>
      <circle cx="40" cy="25" r="2.2" fill="#FFFFFF"/><circle cx="48" cy="25" r="2.2" fill="#FFFFFF"/><circle cx="56" cy="25" r="2.2" fill="#FFFFFF"/>
      <circle cx="40" cy="33" r="2.2" fill="#FFFFFF"/><circle cx="48" cy="33" r="2.2" fill="#D91E2A"/><circle cx="56" cy="33" r="2.2" fill="#FFFFFF"/>
      <circle cx="40" cy="41" r="2.2" fill="#FFFFFF"/><circle cx="48" cy="41" r="2.2" fill="#FFFFFF"/><circle cx="56" cy="41" r="2.2" fill="#FFFFFF"/>
      <rect x="34" y="58" width="38" height="9" rx="4.5" fill="#CBD5E1"/>
      <circle cx="48" cy="76" r="4" fill="#475569"/>
    </svg>`,
    "keypad": `<svg width="92" height="92" viewBox="0 0 96 96" fill="none">
      <rect x="28" y="10" width="40" height="76" rx="7" fill="#CBD5E1" stroke="#0F172A" stroke-width="3"/>
      <rect x="36" y="20" width="24" height="34" rx="3" fill="#475569"/>
      <rect x="39" y="24" width="6" height="5" rx="1" fill="#F8FAFC"/><rect x="51" y="24" width="6" height="5" rx="1" fill="#F8FAFC"/>
      <rect x="39" y="33" width="6" height="5" rx="1" fill="#F8FAFC"/><rect x="51" y="33" width="6" height="5" rx="1" fill="#F8FAFC"/>
      <rect x="39" y="42" width="6" height="5" rx="1" fill="#D91E2A"/><rect x="51" y="42" width="6" height="5" rx="1" fill="#F8FAFC"/>
      <rect x="34" y="64" width="36" height="8" rx="4" fill="#0F172A"/>
    </svg>`,
    "alarm": `<svg width="96" height="96" viewBox="0 0 96 96" fill="none">
      <rect x="12" y="22" width="72" height="52" rx="10" fill="#FFFFFF" stroke="#0F172A" stroke-width="3"/>
      <rect x="20" y="30" width="56" height="22" rx="4" fill="#0F172A"/>
      <text x="48" y="45" text-anchor="middle" fill="#22C55E" font-size="10" font-family="monospace" font-weight="bold">READY</text>
      <circle cx="28" cy="62" r="4" fill="#D91E2A"/><circle cx="42" cy="62" r="4" fill="#CBD5E1"/>
      <circle cx="56" cy="62" r="4" fill="#CBD5E1"/><circle cx="70" cy="62" r="4" fill="#16A34A"/>
      <path d="M48 10v8M32 14l4 5M64 14l-4 5" stroke="#D91E2A" stroke-width="3" stroke-linecap="round"/>
    </svg>`,
    "cctv": `<svg width="96" height="96" viewBox="0 0 96 96" fill="none">
      <circle cx="48" cy="48" r="34" fill="#FFFFFF" stroke="#0F172A" stroke-width="3"/>
      <circle cx="48" cy="48" r="22" fill="#1E293B"/>
      <circle cx="48" cy="48" r="11" fill="#0F172A" stroke="#38BDF8" stroke-width="2.5"/>
      <circle cx="45" cy="44" r="3" fill="#FFFFFF" opacity="0.7"/>
      <circle cx="63" cy="33" r="3.5" fill="#D91E2A"/>
    </svg>`,
    "deadbolt": `<svg width="92" height="92" viewBox="0 0 96 96" fill="none">
      <circle cx="42" cy="48" r="28" fill="#CBD5E1" stroke="#0F172A" stroke-width="3"/>
      <circle cx="42" cy="48" r="14" fill="#94A3B8" stroke="#0F172A" stroke-width="2.5"/>
      <rect x="40" y="39" width="4" height="18" rx="2" fill="#0F172A"/>
      <rect x="66" y="40" width="22" height="16" rx="3" fill="#D91E2A" stroke="#0F172A" stroke-width="2.5"/>
    </svg>`,
    "key": `<svg width="92" height="92" viewBox="0 0 96 96" fill="none">
      <circle cx="32" cy="48" r="18" fill="#FFFFFF" stroke="#D91E2A" stroke-width="6"/>
      <circle cx="32" cy="48" r="6" fill="#0F172A"/>
      <path d="M50 48h34M68 48v10M79 48v13" stroke="#0F172A" stroke-width="6" stroke-linecap="round"/>
    </svg>`,
    "remote": `<svg width="92" height="92" viewBox="0 0 96 96" fill="none">
      <rect x="28" y="14" width="40" height="68" rx="16" fill="#0F172A" stroke="#475569" stroke-width="3"/>
      <circle cx="48" cy="32" r="7" fill="#D91E2A"/>
      <circle cx="48" cy="50" r="6" fill="#64748B"/>
      <circle cx="48" cy="66" r="5" fill="#475569"/>
      <path d="M40 8c4-4 12-4 16 0" stroke="#D91E2A" stroke-width="2.5" stroke-linecap="round"/>
    </svg>`,
    "gate": `<svg width="96" height="96" viewBox="0 0 96 96" fill="none">
      <path d="M12 66h72M14 66V30h68v36" stroke="#0F172A" stroke-width="3"/>
      <path d="M24 30v36M36 30v36M48 30v36M60 30v36M72 30v36" stroke="#94A3B8" stroke-width="2.5"/>
      <rect x="16" y="48" width="26" height="24" rx="5" fill="#D91E2A" stroke="#0F172A" stroke-width="2.5"/>
      <circle cx="29" cy="60" r="5" fill="#FFFFFF"/>
    </svg>`
  };
  return icons[type] || icons["digital-lock"];
}

document.addEventListener("DOMContentLoaded", () => {
  // 1. Mobile Navigation Toggle
  const mobileToggle = document.getElementById("mobileToggle");
  const navMenu = document.getElementById("navMenu");
  if (mobileToggle && navMenu) {
    mobileToggle.addEventListener("click", () => {
      navMenu.classList.toggle("open");
      mobileToggle.setAttribute("aria-expanded", navMenu.classList.contains("open"));
    });
  }

  // 2. Shopping Cart (localStorage)
  const CART_KEY = "alarmlock_nz_v18_cart";
  let cart = [];
  try { cart = JSON.parse(localStorage.getItem(CART_KEY)) || []; } catch (e) { cart = []; }

  function saveCart() {
    localStorage.setItem(CART_KEY, JSON.stringify(cart));
    renderCartUI();
  }

  function formatNZD(val) {
    return "$" + Number(val).toFixed(2);
  }

  const drawerMarkup = `
    <div class="drawer-backdrop" id="cartBackdrop"></div>
    <aside class="cart-drawer" id="cartDrawer" aria-label="Order & Quote Cart">
      <div class="cart-header">
        <h3>Order &amp; Quote Cart</h3>
        <button class="close-btn" id="closeCartBtn" aria-label="Close Cart">&times;</button>
      </div>
      <div class="cart-body" id="cartBody"></div>
      <div class="cart-footer" id="cartFooter">
        <div class="cart-total-row">
          <span>Estimated Priced Total:</span>
          <span id="cartTotalAmount">$0.00</span>
        </div>
        <p style="font-size:0.78rem;color:#64748B;margin-bottom:10px;">Items marked POA / Quote are included in your enquiry summary without charge until quoted.</p>
        <button class="btn btn-primary" id="proceedCheckoutBtn" style="width:100%;">Request Order / Quote</button>
      </div>
    </aside>
  `;
  document.body.insertAdjacentHTML("beforeend", drawerMarkup);

  const cartDrawer = document.getElementById("cartDrawer");
  const cartBackdrop = document.getElementById("cartBackdrop");
  const openCartBtn = document.getElementById("openCartBtn");
  const closeCartBtn = document.getElementById("closeCartBtn");
  const cartBody = document.getElementById("cartBody");
  const cartFooter = document.getElementById("cartFooter");
  const cartTotalAmount = document.getElementById("cartTotalAmount");
  const proceedCheckoutBtn = document.getElementById("proceedCheckoutBtn");
  let checkoutMode = false;

  function openCartDrawer() {
    checkoutMode = false;
    renderCartUI();
    cartDrawer.classList.add("open");
    cartBackdrop.classList.add("open");
  }
  function closeCartDrawer() {
    cartDrawer.classList.remove("open");
    cartBackdrop.classList.remove("open");
  }

  if (openCartBtn) openCartBtn.addEventListener("click", openCartDrawer);
  if (closeCartBtn) closeCartBtn.addEventListener("click", closeCartDrawer);
  if (cartBackdrop) cartBackdrop.addEventListener("click", closeCartDrawer);
  if (proceedCheckoutBtn) proceedCheckoutBtn.addEventListener("click", () => {
    checkoutMode = true;
    renderCartUI();
  });

  function addToCart(productId, optionLabel, unitPrice) {
    if (typeof ALARMLOCK_PRODUCTS === "undefined") return;
    const p = ALARMLOCK_PRODUCTS.find((x) => x.id === productId);
    if (!p) return;
    const key = `${productId}::${optionLabel}`;
    const existing = cart.find((i) => i.key === key);
    if (existing) {
      existing.qty += 1;
    } else {
      cart.push({
        key,
        id: p.id,
        name: p.name,
        option: optionLabel,
        price: unitPrice === null ? null : Number(unitPrice),
        qty: 1
      });
    }
    saveCart();
    openCartDrawer();
  }

  function updateQty(key, delta) {
    const item = cart.find((i) => i.key === key);
    if (!item) return;
    item.qty += delta;
    if (item.qty <= 0) cart = cart.filter((i) => i.key !== key);
    saveCart();
  }

  function renderCartUI() {
    const totalCount = cart.reduce((s, i) => s + i.qty, 0);
    const totalPrice = cart.reduce((s, i) => s + (i.price !== null ? i.price * i.qty : 0), 0);
    document.querySelectorAll(".cart-badge").forEach((b) => { b.textContent = totalCount; });
    if (!cartBody) return;

    if (!cart.length) {
      cartBody.innerHTML = `
        <div style="text-align:center;padding:42px 12px;">
          <p style="font-weight:800;color:#0F172A;margin-bottom:8px;">Your cart is empty</p>
          <p style="font-size:0.9rem;color:#64748B;margin-bottom:18px;">Add locks, DSC/Paradox alarm kits, CCTV packages, car keys, or remotes to build an order or quote.</p>
          <a href="products.html" class="btn btn-primary btn-sm">Browse Catalogue</a>
        </div>
      `;
      if (cartFooter) cartFooter.style.display = "none";
      return;
    }

    if (checkoutMode) {
      if (cartFooter) cartFooter.style.display = "none";
      const summaryLines = cart.map((i) => {
        const linePrice = i.price !== null ? `${formatNZD(i.price * i.qty)}` : "POA / Quote";
        return `- ${i.qty}x ${i.name} (${i.option}): ${linePrice}`;
      }).join("\n");
      const subject = encodeURIComponent("AlarmLock Website Order / Quote Request");
      const body = encodeURIComponent(`Hi AlarmLock team,\n\nI would like to order / request a quote for:\n${summaryLines}\n\nEstimated Priced Subtotal: ${formatNZD(totalPrice)} NZD\n\nName:\nPhone:\nSuburb / Address:\nNotes:`);
      cartBody.innerHTML = `
        <button type="button" id="backToCartBtn" class="btn btn-outline btn-sm" style="margin-bottom:14px;">&larr; Back to Cart</button>
        <h4 style="color:#0F172A;margin-bottom:8px;">Ready to Send Your Request</h4>
        <p style="font-size:0.88rem;color:#475569;margin-bottom:14px;">Email your summary directly to AlarmLock or call us to confirm stock, installation times, and trade pricing.</p>
        <pre style="white-space:pre-wrap;background:#F1F5F9;border:1px solid #CBD5E1;border-radius:8px;padding:12px;font-size:0.82rem;margin-bottom:14px;">${escapeHtml(summaryLines)}</pre>
        <a href="mailto:${ALARMLOCK_CONFIG.email}?subject=${subject}&body=${body}" class="btn btn-primary" style="width:100%;margin-bottom:10px;">Send via Email (${ALARMLOCK_CONFIG.email})</a>
        <a href="tel:0800420420" class="btn btn-navy" style="width:100%;margin-bottom:10px;">Call Freephone: ${ALARMLOCK_CONFIG.freephone}</a>
        <button type="button" id="clearCartBtn" class="btn btn-outline btn-sm" style="width:100%;">Clear Cart</button>
      `;
      document.getElementById("backToCartBtn").addEventListener("click", () => { checkoutMode = false; renderCartUI(); });
      document.getElementById("clearCartBtn").addEventListener("click", () => { cart = []; checkoutMode = false; saveCart(); });
      return;
    }

    if (cartFooter) cartFooter.style.display = "block";
    if (cartTotalAmount) cartTotalAmount.textContent = formatNZD(totalPrice);
    cartBody.innerHTML = cart.map((item) => `
      <div class="cart-item">
        <div>
          <strong style="font-size:0.93rem;color:#0F172A;">${escapeHtml(item.name)}</strong>
          <div style="font-size:0.8rem;color:#64748B;">${escapeHtml(item.option)}</div>
          <div class="cart-qty-row">
            <button type="button" class="qty-btn" data-key="${escapeHtml(item.key)}" data-delta="-1">-</button>
            <span style="font-weight:800;font-size:0.9rem;">${item.qty}</span>
            <button type="button" class="qty-btn" data-key="${escapeHtml(item.key)}" data-delta="1">+</button>
          </div>
        </div>
        <div style="text-align:right;font-weight:800;color:#D91E2A;font-size:0.92rem;">
          ${item.price !== null ? formatNZD(item.price * item.qty) : "Quote / POA"}
        </div>
      </div>
    `).join("");

    cartBody.querySelectorAll(".qty-btn").forEach((btn) => {
      btn.addEventListener("click", () => updateQty(btn.getAttribute("data-key"), Number(btn.getAttribute("data-delta"))));
    });
  }

  renderCartUI();

  // 3. Products Catalogue Rendering & Filtering
  const productsGrid = document.getElementById("productsGrid");
  const filterBtns = document.querySelectorAll(".filter-btn");
  const searchInput = document.getElementById("productSearch");
  const noResults = document.getElementById("noProductsFound");
  let activeCategory = "all";

  // Quick-view modal
  if (productsGrid) {
    document.body.insertAdjacentHTML("beforeend", `
      <div class="modal-wrap" id="productModal" aria-hidden="true">
        <div class="modal-card">
          <div class="modal-top">
            <h3 id="modalTitle" style="font-size:1.12rem;">Product Details</h3>
            <button class="close-btn" id="closeModalBtn" aria-label="Close">&times;</button>
          </div>
          <div class="modal-body" id="modalBody"></div>
        </div>
      </div>
    `);
    const modal = document.getElementById("productModal");
    const closeModal = () => { modal.classList.remove("open"); modal.setAttribute("aria-hidden", "true"); };
    document.getElementById("closeModalBtn").addEventListener("click", closeModal);
    modal.addEventListener("click", (e) => { if (e.target === modal) closeModal(); });

    window.openProductModal = (id) => {
      const p = ALARMLOCK_PRODUCTS.find((x) => x.id === id);
      if (!p) return;
      document.getElementById("modalTitle").textContent = p.name;
      const specItems = p.specs.map((s) => `<li>${escapeHtml(s)}</li>`).join("");
      const installBlock = p.price !== null
        ? `<div style="display:flex;flex-wrap:wrap;gap:10px;margin-top:16px;">
             <button class="btn btn-primary btn-sm" id="modalAddSupply">Add Supply Only (${formatNZD(p.price)})</button>
             ${p.installPrice > 0 ? `<button class="btn btn-navy btn-sm" id="modalAddInstall">Add Supply + Install (${formatNZD(p.price + p.installPrice)})</button>` : ""}
           </div>`
        : `<div style="margin-top:16px;display:flex;flex-wrap:wrap;gap:10px;">
             <button class="btn btn-primary btn-sm" id="modalAddQuote">Add to Quote Cart (POA)</button>
             <a href="contact.html?service=${encodeURIComponent(p.name)}" class="btn btn-outline btn-sm">Request Site Quote</a>
           </div>`;
      document.getElementById("modalBody").innerHTML = `
        <div style="display:flex;justify-content:center;background:#F8FAFC;border:1px solid #E2E8F0;border-radius:12px;padding:18px;margin-bottom:16px;">
          ${getProductSvg(p.iconType)}
        </div>
        <span class="product-cat">${escapeHtml(p.categoryLabel)} &bull; ${escapeHtml(p.supplier)}</span>
        <p style="margin:8px 0 12px;color:#334155;">${escapeHtml(p.shortDesc)}</p>
        <ul class="feature-list" style="grid-template-columns:1fr;margin:10px 0;">${specItems}</ul>
        ${installBlock}
      `;
      modal.classList.add("open");
      modal.setAttribute("aria-hidden", "false");
      const supplyBtn = document.getElementById("modalAddSupply");
      const installBtn = document.getElementById("modalAddInstall");
      const quoteBtn = document.getElementById("modalAddQuote");
      if (supplyBtn) supplyBtn.addEventListener("click", () => { addToCart(p.id, "Supply Only", p.price); closeModal(); });
      if (installBtn) installBtn.addEventListener("click", () => { addToCart(p.id, "Supply + Auckland Install", p.price + p.installPrice); closeModal(); });
      if (quoteBtn) quoteBtn.addEventListener("click", () => { addToCart(p.id, "Quote Request (POA)", null); closeModal(); });
    };
  }

  function renderProducts() {
    if (!productsGrid || typeof ALARMLOCK_PRODUCTS === "undefined") return;
    const q = searchInput ? searchInput.value.trim().toLowerCase() : "";
    const filtered = ALARMLOCK_PRODUCTS.filter((p) => {
      const catOk = activeCategory === "all" || p.category === activeCategory;
      const hay = `${p.name} ${p.categoryLabel} ${p.supplier} ${p.shortDesc} ${p.specs.join(" ")}`.toLowerCase();
      return catOk && (!q || hay.includes(q));
    });

    if (noResults) noResults.style.display = filtered.length ? "none" : "block";
    productsGrid.innerHTML = filtered.map((p) => {
      const priceHtml = p.price !== null
        ? `<span class="price-main">${formatNZD(p.price)}</span>
           <span class="price-sub">${p.installPrice > 0 ? `+ ${formatNZD(p.installPrice)} install` : "Supply / coded"}</span>`
        : `<span class="price-main">Request Quote</span>
           <span class="price-sub">Trade-grade kit (POA)</span>`;
      const addLabel = p.price !== null ? "Add to Cart" : "Add to Quote";
      return `
        <article class="card product-card">
          <div class="product-thumb">
            <span class="product-badge ${p.badgeStyle === "red" ? "red" : ""}">${escapeHtml(p.badge)}</span>
            <span class="supplier-badge">${escapeHtml(p.supplier)}</span>
            ${getProductSvg(p.iconType)}
          </div>
          <div class="product-body">
            <span class="product-cat">${escapeHtml(p.categoryLabel)}</span>
            <h3>${escapeHtml(p.name)}</h3>
            <p>${escapeHtml(p.shortDesc)}</p>
            <div class="price-row">${priceHtml}</div>
            <div class="product-actions">
              <button type="button" class="btn btn-primary btn-sm add-cart-btn" data-id="${escapeHtml(p.id)}">${addLabel}</button>
              <button type="button" class="btn btn-outline btn-sm quick-view-btn" data-id="${escapeHtml(p.id)}">Specs</button>
            </div>
          </div>
        </article>
      `;
    }).join("");

    productsGrid.querySelectorAll(".add-cart-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const p = ALARMLOCK_PRODUCTS.find((x) => x.id === btn.getAttribute("data-id"));
        if (!p) return;
        if (p.price !== null) addToCart(p.id, "Supply Only", p.price);
        else addToCart(p.id, "Quote Request (POA)", null);
      });
    });
    productsGrid.querySelectorAll(".quick-view-btn").forEach((btn) => {
      btn.addEventListener("click", () => window.openProductModal(btn.getAttribute("data-id")));
    });
  }

  if (filterBtns.length) {
    filterBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        filterBtns.forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        activeCategory = btn.getAttribute("data-filter");
        renderProducts();
      });
    });
  }
  if (searchInput) searchInput.addEventListener("input", renderProducts);
  renderProducts();

  // Check URL ?cat= filter
  const urlParams = new URLSearchParams(window.location.search);
  const catParam = urlParams.get("cat");
  if (catParam && filterBtns.length) {
    const match = Array.from(filterBtns).find((b) => b.getAttribute("data-filter") === catParam);
    if (match) match.click();
  }

  // 4. About Page Security Checklist
  const checks = document.querySelectorAll(".sec-check");
  const scoreEl = document.getElementById("securityScore");
  const progressFill = document.getElementById("securityProgress");
  if (checks.length && scoreEl) {
    const updateScore = () => {
      const done = document.querySelectorAll(".sec-check:checked").length;
      const pct = Math.round((done / checks.length) * 100);
      scoreEl.textContent = `${done} of ${checks.length} Completed (${pct}%)`;
      if (progressFill) progressFill.style.width = `${pct}%`;
    };
    checks.forEach((cb) => cb.addEventListener("change", updateScore));
    updateScore();
  }

  // 5. Contact Form Pre-fill & Static Handler
  const serviceParam = urlParams.get("service");
  const serviceSelect = document.getElementById("serviceSelect");
  const messageField = document.getElementById("message");
  if (serviceParam && messageField) {
    messageField.value = `Hi AlarmLock team, I would like a quote or booking regarding: ${serviceParam}.`;
    if (serviceSelect) {
      for (const opt of serviceSelect.options) {
        if (serviceParam.toLowerCase().includes(opt.value.toLowerCase())) {
          serviceSelect.value = opt.value;
          break;
        }
      }
    }
  }

  const bookingForm = document.getElementById("bookingForm");
  const formSuccess = document.getElementById("formSuccess");
  if (bookingForm && formSuccess) {
    bookingForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("fullName").value.trim();
      const phone = document.getElementById("phone").value.trim();
      const suburb = document.getElementById("suburb")?.value.trim() || "";
      const service = document.getElementById("serviceSelect").value;
      const msg = document.getElementById("message").value.trim();

      const subject = encodeURIComponent(`AlarmLock Website Enquiry: ${service} - ${name}`);
      const body = encodeURIComponent(`Name: ${name}\nPhone: ${phone}\nSuburb: ${suburb}\nService: ${service}\n\nDetails:\n${msg}`);
      formSuccess.style.display = "block";
      formSuccess.innerHTML = `Thanks, <strong>${escapeHtml(name)}</strong>! Your enquiry for <strong>${escapeHtml(service)}</strong> is ready.<br>
        <a href="mailto:${ALARMLOCK_CONFIG.email}?subject=${subject}&body=${body}" style="font-weight:800;text-decoration:underline;color:#14532D;">Click here to send via your email app</a>,
        or call immediately on <a href="tel:0800420420" style="font-weight:800;text-decoration:underline;color:#14532D;">0800 420 420</a> / <a href="tel:021946115" style="font-weight:800;text-decoration:underline;color:#14532D;">021 946 115</a>.`;
    });
  }
});
