const cart = [];

const cartButton = document.getElementById("cartButton");
const cartPanel = document.getElementById("cartPanel");
const closeCart = document.getElementById("closeCart");
const overlay = document.getElementById("overlay");
const cartItems = document.getElementById("cartItems");
const cartCount = document.getElementById("cartCount");
const cartTitleCount = document.getElementById("cartTitleCount");
const cartTotal = document.getElementById("cartTotal");

function openCart() {
  cartPanel.classList.add("open");
  cartPanel.setAttribute("aria-hidden", "false");
  overlay.classList.add("visible");
  document.body.classList.add("no-scroll");
}

function closePanels() {
  cartPanel.classList.remove("open");
  cartPanel.setAttribute("aria-hidden", "true");
  document.getElementById("searchPanel").classList.remove("open");
  document.getElementById("searchPanel").setAttribute("aria-hidden", "true");
  overlay.classList.remove("visible");
  document.body.classList.remove("no-scroll");
}

function updateCart() {
  cartCount.textContent = cart.length;
  cartTitleCount.textContent = `(${cart.length})`;
  const total = cart.reduce((sum, item) => sum + item.price, 0);
  cartTotal.textContent = `${total} €`;

  if (!cart.length) {
    cartItems.innerHTML = '<p class="empty-cart">Votre panier est vide.</p>';
    return;
  }

  cartItems.innerHTML = cart.map((item, index) => `
    <div class="cart-item">
      <div>
        <h3>${item.name}</h3>
        <p>${item.price} €</p>
      </div>
      <button type="button" data-remove="${index}" aria-label="Retirer ${item.name}">×</button>
    </div>
  `).join("");
}

document.querySelectorAll(".quick-add").forEach((button) => {
  button.addEventListener("click", () => {
    cart.push({ name: button.dataset.name, price: Number(button.dataset.price) });
    updateCart();
    openCart();
  });
});

cartItems.addEventListener("click", (event) => {
  const removeButton = event.target.closest("[data-remove]");
  if (!removeButton) return;
  cart.splice(Number(removeButton.dataset.remove), 1);
  updateCart();
});

cartButton.addEventListener("click", openCart);
closeCart.addEventListener("click", closePanels);
overlay.addEventListener("click", closePanels);

const searchPanel = document.getElementById("searchPanel");
document.getElementById("searchButton").addEventListener("click", () => {
  searchPanel.classList.add("open");
  searchPanel.setAttribute("aria-hidden", "false");
  overlay.classList.add("visible");
  document.body.classList.add("no-scroll");
  document.getElementById("searchInput").focus();
});
document.getElementById("closeSearch").addEventListener("click", closePanels);

document.querySelectorAll(".filter").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelector(".filter.active").classList.remove("active");
    button.classList.add("active");
    const filter = button.dataset.filter;
    document.querySelectorAll(".product-card").forEach((card) => {
      card.classList.toggle("hidden", filter !== "Tous" && card.dataset.category !== filter);
    });
  });
});

document.querySelectorAll("[data-category]").forEach((category) => {
  if (!category.classList.contains("category-card")) return;
  category.addEventListener("click", () => {
    const filter = document.querySelector(`.filter[data-filter="${category.dataset.category}"]`);
    if (filter) filter.click();
  });
});

document.getElementById("searchInput").addEventListener("input", (event) => {
  const term = event.target.value.toLowerCase();
  document.querySelectorAll(".product-card").forEach((card) => {
    card.classList.toggle("hidden", term && !card.textContent.toLowerCase().includes(term));
  });
});

document.getElementById("newsletterForm").addEventListener("submit", (event) => {
  event.preventDefault();
  const input = document.getElementById("email");
  const button = event.currentTarget.querySelector("button");
  input.value = "";
  input.placeholder = "Merci pour votre inscription !";
  button.textContent = "✓";
});

document.getElementById("menuButton").addEventListener("click", () => {
  document.querySelector(".header").classList.toggle("menu-open");
});
