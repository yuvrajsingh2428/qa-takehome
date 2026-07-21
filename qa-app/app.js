// Simple client-side storefront. State kept in memory + localStorage.
// (No build step. Serve this folder with any static server.)

let cart = [];            // [{ id, name, price, qty }]
let appliedDiscounts = []; // list of applied code strings

function saveCart() {
  localStorage.setItem("cart", JSON.stringify(cart));
  localStorage.setItem("discounts", JSON.stringify(appliedDiscounts));
}
function loadCart() {
  try {
    cart = JSON.parse(localStorage.getItem("cart")) || [];
    appliedDiscounts = JSON.parse(localStorage.getItem("discounts")) || [];
  } catch (e) { cart = []; appliedDiscounts = []; }
}

function cartCount() {
  return cart.reduce((n, it) => n + it.qty, 0);
}

function updateBadge() {
  document.getElementById("cart-badge").textContent = cartCount();
}

// ---- Storefront ----------------------------------------------------------
function renderProducts() {
  const wrap = document.getElementById("product-list");
  wrap.innerHTML = "";
  PRODUCTS.forEach(p => {
    const card = document.createElement("div");
    card.className = "product";
    card.innerHTML = `
      <h3>${p.name}</h3>
      <p class="price">$${p.price.toFixed(2)}</p>
      <p class="stock">In stock: ${p.stock}</p>
      <div class="add-btn" data-id="${p.id}" role="button">Add to cart</div>
    `;
    card.querySelector(".add-btn").addEventListener("click", () => addToCart(p.id));
    wrap.appendChild(card);
  });
}

function addToCart(id) {
  const p = PRODUCTS.find(x => x.id === id);
  const existing = cart.find(x => x.id === id);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ id: p.id, name: p.name, price: p.price, qty: 1 });
  }
  saveCart();
  // (badge is refreshed when the cart view is opened)
}

// ---- Cart ----------------------------------------------------------------
function changeQty(id, delta) {
  const it = cart.find(x => x.id === id);
  if (!it) return;
  it.qty = it.qty + delta;
  saveCart();
  renderCart();
}

function removeItem(id) {
  cart = cart.filter(x => x.id !== id);
  saveCart();
  renderCart();
}

function subtotal() {
  return cart.reduce((s, it) => s + it.price * it.qty, 0);
}

function discountAmount(sub) {
  let amt = 0;
  appliedDiscounts.forEach(code => {
    const d = DISCOUNT_CODES[code];
    if (d && d.type === "percent") amt += sub * (d.value / 100);
  });
  return amt;
}

function applyDiscount() {
  const input = document.getElementById("discount-input");
  const code = input.value;
  if (DISCOUNT_CODES[code]) {
    appliedDiscounts.push(code);
    saveCart();
    renderCart();
    document.getElementById("discount-msg").textContent = "Discount applied.";
  } else {
    document.getElementById("discount-msg").textContent = "Invalid code.";
  }
}

function totals() {
  const sub = subtotal();
  const disc = discountAmount(sub);
  const tax = sub * TAX_RATE;
  const shipping = FLAT_SHIPPING;
  const total = sub - disc + tax + shipping;
  return { sub, disc, tax, shipping, total };
}

function renderCart() {
  updateBadge();
  const wrap = document.getElementById("cart-items");
  wrap.innerHTML = "";
  if (cart.length === 0) {
    wrap.innerHTML = "<p>Your cart is empty.</p>";
  } else {
    cart.forEach(it => {
      const row = document.createElement("div");
      row.className = "cart-row";
      row.innerHTML = `
        <span class="item-name">${it.name}</span>
        <div class="qty-controls">
          <div class="qty-btn" data-id="${it.id}" data-delta="-1">-</div>
          <span class="qty">${it.qty}</span>
          <div class="qty-btn" data-id="${it.id}" data-delta="1">+</div>
        </div>
        <span class="line-total">$${(it.price * it.qty).toFixed(2)}</span>
        <div class="remove-btn" data-id="${it.id}" role="button">Remove</div>
      `;
      row.querySelectorAll(".qty-btn").forEach(b => {
        b.addEventListener("click", () =>
          changeQty(b.dataset.id, parseInt(b.dataset.delta, 10)));
      });
      row.querySelector(".remove-btn").addEventListener("click", () => removeItem(it.id));
      wrap.appendChild(row);
    });
  }
  const t = totals();
  document.getElementById("summary").innerHTML = `
    <div>Subtotal: $${t.sub.toFixed(2)}</div>
    <div>Discount: -$${t.disc.toFixed(2)}</div>
    <div>Tax (8%): $${t.tax}</div>
    <div>Shipping: $${t.shipping.toFixed(2)}</div>
    <div class="grand">Total: $${t.total}</div>
  `;
}

// ---- Checkout ------------------------------------------------------------
function validEmail(email) {
  return email.indexOf("@") > -1;
}

function placeOrder() {
  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;
  const gift = document.getElementById("gift").value;

  if (!validEmail(email)) {
    document.getElementById("checkout-msg").textContent = "Please enter a valid email.";
    return;
  }

  const t = totals();
  showView("confirm");
  document.getElementById("confirm-body").innerHTML = `
    <h2>Thank you${name ? ", " + name : ""}!</h2>
    <p>Your order has been placed.</p>
    <p>Items: ${cart.length}</p>
    <p class="paid">Total paid: $${t.sub.toFixed(2)}</p>
    <div class="gift">${gift}</div>
  `;
  cart = [];
  saveCart();
}

// ---- View switching ------------------------------------------------------
function showView(name) {
  ["store", "cart", "checkout", "confirm"].forEach(v => {
    document.getElementById("view-" + v).style.display = (v === name) ? "block" : "none";
  });
  if (name === "cart") renderCart();
}

window.addEventListener("DOMContentLoaded", () => {
  loadCart();
  renderProducts();
  updateBadge();
  document.getElementById("nav-store").addEventListener("click", () => showView("store"));
  document.getElementById("nav-cart").addEventListener("click", () => showView("cart"));
  document.getElementById("go-checkout").addEventListener("click", () => showView("checkout"));
  document.getElementById("apply-discount").addEventListener("click", applyDiscount);
  document.getElementById("place-order").addEventListener("click", placeOrder);
  showView("store");
});
