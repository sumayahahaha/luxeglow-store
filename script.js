// Created by Sumaya Mohammed - LuxeGlow Makeup Store Interactivity

const products = [
  { id: 1, name: "Velvet Rose Lipstick", category: "Lips", price: 89, image: "./images/lipstick.png", desc: "A soft matte lipstick with a rich rose finish and comfortable long wear." },
  { id: 2, name: "Silk Skin Foundation", category: "Face", price: 165, image: "./images/foundation.png", desc: "A smooth medium-coverage foundation for a natural glowing base." },
  { id: 3, name: "Golden Hour Palette", category: "Eyes", price: 140, image: "./images/palette.png", desc: "A warm eyeshadow palette with shimmer, matte, and soft glam shades." },
  { id: 4, name: "Lash Queen Mascara", category: "Eyes", price: 75, image: "./images/mascara.png", desc: "A volumizing mascara designed to lift, define, and lengthen lashes." },
  { id: 5, name: "Peach Bloom Blush", category: "Face", price: 95, image: "./images/blush.png", desc: "A soft peach blush that adds fresh color and a healthy finish." },
  { id: 6, name: "Crystal Shine Gloss", category: "Lips", price: 69, image: "./images/gloss.png", desc: "A shiny lip gloss with a glass-like finish and non-sticky texture." },
  { id: 7, name: "Glow Serum", category: "Skincare", price: 120, image: "./images/serum.png", desc: "A hydrating serum that prepares the skin before makeup." },
  { id: 8, name: "Pro Brush Set", category: "Tools", price: 110, image: "./images/brush.png", desc: "A soft brush set for blending foundation, blush, powder, and eyeshadow." }
];

function getCart() {
  return JSON.parse(localStorage.getItem("luxeglowCart")) || [];
}

function saveCart(cart) {
  localStorage.setItem("luxeglowCart", JSON.stringify(cart));
  updateCartCount();
}

function updateCartCount() {
  const cart = getCart();
  const count = cart.reduce((sum, item) => sum + item.qty, 0);
  const el = document.getElementById("cartCount");
  if (el) el.innerText = count;
}

function addToCart(id) {
  const product = products.find(p => p.id === id);
  let cart = getCart();
  let existing = cart.find(item => item.id === id);

  if (existing) existing.qty += 1;
  else cart.push({ id: product.id, name: product.name, price: product.price, qty: 1 });

  saveCart(cart);
  alert(product.name + " added to your glam bag.");
}

function removeFromCart(id) {
  saveCart(getCart().filter(item => item.id !== id));
  renderCart();
}

function updateQty(id, qty) {
  let cart = getCart();
  const item = cart.find(product => product.id === id);
  if (item) item.qty = Math.max(1, Number(qty));
  saveCart(cart);
  renderCart();
}

function clearCart() {
  localStorage.removeItem("luxeglowCart");
  updateCartCount();
  renderCart();
}

function productCard(product) {
  return `
    <div class="card product-card product" data-category="${product.category}" data-price="${product.price}">
      <img src="${product.image}" alt="${product.name} makeup product image">
      <span class="badge">${product.category}</span>
      <h3>${product.name}</h3>
      <div class="rating">★★★★★</div>
      <p class="small">${product.desc}</p>
      <p class="price">AED ${product.price}</p>
      <button onclick="addToCart(${product.id})">Add to Bag</button>
      <a class="btn dark" href="./product.html?id=${product.id}">View Details</a>
    </div>
  `;
}

function renderFeatured() {
  const area = document.getElementById("featuredProducts");
  if (!area) return;
  area.innerHTML = products.slice(0, 4).map(productCard).join("");
}

function renderProducts() {
  const area = document.getElementById("productGrid");
  if (!area) return;
  area.innerHTML = products.map(productCard).join("");
  filterProducts();
}

function filterProducts() {
  const category = document.getElementById("categoryFilter")?.value || "All";
  const maxPrice = Number(document.getElementById("priceFilter")?.value || 200);
  const search = (document.getElementById("searchBox")?.value || "").toLowerCase();
  const priceLabel = document.getElementById("priceLabel");
  if (priceLabel) priceLabel.innerText = "AED " + maxPrice;

  document.querySelectorAll(".product").forEach(card => {
    const categoryMatch = category === "All" || card.dataset.category === category;
    const priceMatch = Number(card.dataset.price) <= maxPrice;
    const searchMatch = card.innerText.toLowerCase().includes(search);
    card.style.display = (categoryMatch && priceMatch && searchMatch) ? "block" : "none";
  });
}

function renderProductDetail() {
  const area = document.getElementById("productDetail");
  if (!area) return;

  const params = new URLSearchParams(window.location.search);
  const id = Number(params.get("id")) || 1;
  const product = products.find(p => p.id === id) || products[0];
  document.title = product.name + " | LuxeGlow Makeup Store";

  area.innerHTML = `
    <div class="card lux-box">
      <img src="${product.image}" alt="${product.name} luxury makeup item" style="width:100%; max-width:430px; border-radius:24px;">
    </div>
    <div class="card">
      <span class="badge">${product.category}</span>
      <h1>${product.name}</h1>
      <div class="rating">★★★★★ Customer Favourite</div>
      <p>${product.desc}</p>
      <p>This product is selected for customers who want a polished beauty look with easy online shopping, secure checkout, and fast product discovery.</p>
      <p class="price">AED ${product.price}</p>
      <button onclick="addToCart(${product.id})">Add to Glam Bag</button>
      <a class="btn dark" href="./products.html">Back to Products</a>
      <div class="notice">
        SEO example: This page uses keywords such as ${product.name}, ${product.category}, makeup store, beauty product, and LuxeGlow cosmetics.
      </div>
    </div>
  `;
}

function renderCart() {
  const area = document.getElementById("cartItems");
  const totalEl = document.getElementById("cartTotal");
  if (!area || !totalEl) return;

  const cart = getCart();
  if (cart.length === 0) {
    area.innerHTML = "<div class='card'>Your glam bag is empty. Add beauty products from the shop page.</div>";
    totalEl.innerText = "Total: AED 0";
    return;
  }

  let total = 0;
  area.innerHTML = cart.map(item => {
    const subtotal = item.price * item.qty;
    total += subtotal;
    return `
      <div class="cart-line">
        <strong>${item.name}</strong>
        <span>AED ${item.price}</span>
        <input type="number" min="1" value="${item.qty}" onchange="updateQty(${item.id}, this.value)">
        <button onclick="removeFromCart(${item.id})">Remove</button>
      </div>
    `;
  }).join("");

  totalEl.innerText = "Total: AED " + total;
}

function placeOrder(event) {
  event.preventDefault();
  alert("Dummy order placed successfully. Thank you for shopping with LuxeGlow.");
}

document.addEventListener("DOMContentLoaded", () => {
  updateCartCount();
  renderFeatured();
  renderProducts();
  renderProductDetail();
  renderCart();
});
