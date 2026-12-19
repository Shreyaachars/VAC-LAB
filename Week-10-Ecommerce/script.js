// ===== Initialize Cart =====
let cart = JSON.parse(localStorage.getItem("cart")) || [];
let total = cart.reduce((acc, item) => acc + item.itemTotal, 0);

// ===== Elements =====
const cartCount = document.getElementById("cart-count");
const cartItems = document.getElementById("cart-items") || document.getElementById("cart");
const cartTotal = document.getElementById("cart-total") || document.getElementById("total");
const checkoutBtn = document.getElementById("checkoutBtn");
const checkoutModal = document.getElementById("checkoutModal");
const checkoutItems = document.getElementById("checkoutItems");
const checkoutTotal = document.getElementById("checkoutTotal");
const confirmBtn = document.getElementById("confirmBtn");

// ===== Render Cart =====
function renderCart() {
  if(!cartItems) return;
  cartItems.innerHTML = "";
  cart.forEach((item, index) => {
    const li = document.createElement("li");
    li.innerText = `${item.name} x ${item.qty} = ₹${item.itemTotal}`;

    if(cartItems.id === "cart-items") {
      const removeBtn = document.createElement("button");
      removeBtn.innerText = "Remove";
      removeBtn.onclick = () => {
        total -= item.itemTotal;
        cart.splice(index, 1);
        saveCart();
        renderCart();
      };
      li.appendChild(removeBtn);
    }

    cartItems.appendChild(li);
  });

  updateCartCount();
  updateCartTotal();
}

// ===== Update Cart Counts =====
function updateCartCount() {
  if(cartCount) cartCount.innerText = cart.length;
}

function updateCartTotal() {
  if(cartTotal) cartTotal.innerText = `Total: ₹${total}`;
}

// ===== Save Cart =====
function saveCart() {
  localStorage.setItem("cart", JSON.stringify(cart));
}

// ===== Add to Cart =====
document.querySelectorAll(".add-btn").forEach(btn => {
  btn.addEventListener("click", (e) => {
    const card = e.target.closest(".product-card");
    const name = card.dataset.name;
    const price = parseInt(card.dataset.price);
    const qty = parseInt(card.querySelector(".qty").value);
    const itemTotal = price * qty;

    cart.push({name, price, qty, itemTotal});
    total += itemTotal;

    saveCart();
    renderCart();
    alert(`${name} added to cart!`);
  });
});

// ===== Checkout =====
if(checkoutBtn) {
  checkoutBtn.addEventListener("click", () => {
    if(cart.length === 0) {
      alert("Cart is empty!");
      return;
    }

    if(checkoutModal) {
      checkoutItems.innerHTML = "";
      cart.forEach(item => {
        const li = document.createElement("li");
        li.innerText = `${item.name} x ${item.qty} = ₹${item.itemTotal}`;
        checkoutItems.appendChild(li);
      });
      checkoutTotal.innerText = `Total: ₹${total}`;
      checkoutModal.style.display = "block";
    } else {
      alert(`Thank you! Total: ₹${total}`);
      saveOrder();
      clearCart();
    }
  });
}

// ===== Confirm Purchase =====
if(confirmBtn) {
  confirmBtn.addEventListener("click", () => {
    saveOrder();
    clearCart();
    checkoutModal.style.display = "none";
    alert("Purchase confirmed!");
  });
}

// ===== Close Modal =====
if(checkoutModal) {
  checkoutModal.querySelector(".close").onclick = () => checkoutModal.style.display = "none";
  window.onclick = (e) => { if(e.target === checkoutModal) checkoutModal.style.display = "none"; }
}

// ===== Save Orders =====
function saveOrder() {
  const orders = JSON.parse(localStorage.getItem("orders")) || [];
  orders.push({items: cart, total: total, date: new Date().toLocaleString()});
  localStorage.setItem("orders", JSON.stringify(orders));
}

// ===== Clear Cart =====
function clearCart() {
  cart = [];
  total = 0;
  saveCart();
  renderCart();
}

// ===== Render Orders =====
const orderList = document.getElementById("orderList");
if(orderList) {
  const orders = JSON.parse(localStorage.getItem("orders")) || [];
  orders.forEach(order => {
    const li = document.createElement("li");
    li.innerHTML = `<strong>${order.date}</strong><br>
                    ${order.items.map(i => `${i.name} x ${i.qty} = ₹${i.itemTotal}`).join("<br>")}<br>
                    <strong>Total: ₹${order.total}</strong>`;
    orderList.appendChild(li);
  });
}

// ===== Logout =====
const logoutBtn = document.getElementById("logoutBtn");
if(logoutBtn) {
  logoutBtn.addEventListener("click", () => {
    alert("You have been logged out!");
    window.location.href = "index.html";
  });
}

// ===== Initial Render =====
renderCart();