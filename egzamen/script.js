const products = [
  { id: 1, name: "Классический костюм", category: "outerwear", size: "S–XL", price: 5200, description: "Стильный комплект пиджак и брюки синего цвета.", image: "images/suit.jpg" },
  { id: 2, name: "Серый джемпер", category: "top", size: "S–XXL", price: 2200, description: "Мягкий повседневный джемпер серого цвета.", image: "images/sweater.jpg" },
  { id: 3, name: "Синий свитшот", category: "top", size: "S–XL", price: 2800, description: "Свободный свитшот для комфортного образа.", image: "images/sweatshirt.jpg" },
  { id: 4, name: "Спортивная куртка", category: "outerwear", size: "S–XL", price: 3800, description: "Лёгкая куртка в синем и сером цвете.", image: "images/jacket.jpg" },
  { id: 5, name: "Белый костюм", category: "bottom", size: "S–XL", price: 4600, description: "Современный комплект из куртки и брюк.", image: "images/set.jpg" },
  { id: 6, name: "Тёмно-синие штаны", category: "bottom", size: "S–XL", price: 2600, description: "Свободные тёмно-синие брюки на каждый день.", image: "images/trousers.jpg" },
  { id: 7, name: "Светлый джемпер", category: "top", size: "S–XL", price: 3200, description: "Мягкий светло-зелёный джемпер с молнией.", image: "images/green-sweater.jpg" },
  { id: 8, name: "Синяя куртка", category: "outerwear", size: "S–XL", price: 4200, description: "Стильная тёмно-синяя куртка свободного кроя.", image: "images/blue-jacket.jpg" },
  { id: 9, name: "Тёмно-синий свитшот", category: "top", size: "S–XL", price: 3500, description: "Тёплый тёмно-синий свитшот с воротом на молнии.", image: "images/navy-sweatshirt.jpg" }
];

let activeCategory = "all";
let searchQuery = "";
let favorites = JSON.parse(localStorage.getItem("nuredilFavorites") || "[]");
let cart = JSON.parse(localStorage.getItem("nuredilCart") || "[]");

const productGrid = document.getElementById("productGrid");
const favoritesGrid = document.getElementById("favoritesGrid");
const favCount = document.getElementById("favCount");
const searchInput = document.getElementById("searchInput");

function getVisibleProducts() {
  return products.filter((product) => {
    const matchesCategory = activeCategory === "all" || product.category === activeCategory;
    const matchesSearch = product.name.toLowerCase().includes(searchQuery);
    return matchesCategory && matchesSearch;
  });
}

function createCard(product) {
  const isFavorite = favorites.includes(product.id);
  return `
    <article class="product-card">
      <img src="${product.image}" alt="${product.name}">
      <div class="product-body">
        <h3>${product.name}</h3>
        <p>${product.description}</p>
        <div class="product-meta"><span>Размеры: ${product.size}</span></div>
        <div class="product-actions">
          <span class="price">${product.price} сом</span>
          <button class="btn btn-outline-dark btn-sm details-btn" type="button" data-id="${product.id}">Подробнее</button>
          <button class="btn btn-primary btn-sm cart-btn" type="button" data-id="${product.id}">В корзину</button>
          <button class="btn btn-outline-dark btn-sm fav-btn ${isFavorite ? "is-fav" : ""}" type="button" data-id="${product.id}" aria-label="Добавить ${product.name} в избранное">
            ${isFavorite ? "В избранном" : "В избранное"}
          </button>
        </div>
      </div>
    </article>`;
}

function renderCatalog() {
  const visibleProducts = getVisibleProducts();
  productGrid.innerHTML = visibleProducts.length
    ? visibleProducts.map(createCard).join("")
    : '<p class="empty-text">Товары по этому запросу не найдены.</p>';
  renderFavorites();
}

function renderFavorites() {
  const favoriteProducts = products.filter((product) => favorites.includes(product.id));
  favCount.textContent = favoriteProducts.length;
  favoritesGrid.innerHTML = favoriteProducts.length
    ? favoriteProducts.map(createCard).join("")
    : '<p class="empty-text">Вы ещё ничего не добавили в избранное.</p>';
}

function renderCart() {
  const cartItems = document.getElementById("cartItems");
  const cartTotal = document.getElementById("cartTotal");
  const cartCount = document.getElementById("cartCount");
  const count = cart.reduce((sum, item) => sum + item.quantity, 0);
  cartCount.textContent = count;

  if (!cart.length) {
    cartItems.innerHTML = '<p class="empty-text">Корзина пока пуста.</p>';
    cartTotal.textContent = "0";
    return;
  }

  let total = 0;
  cartItems.innerHTML = cart.map((item) => {
    const product = products.find((productItem) => productItem.id === item.id);
    const sum = product.price * item.quantity;
    total += sum;
    return `
      <article class="cart-item">
        <img src="${product.image}" alt="${product.name}">
        <div class="cart-item-info">
          <h3>${product.name}</h3>
          <p>${product.price} сом</p>
        </div>
        <div class="cart-controls">
          <button class="btn btn-outline-dark btn-sm quantity-btn" type="button" data-id="${product.id}" data-action="decrease">−</button>
          <strong>${item.quantity}</strong>
          <button class="btn btn-outline-dark btn-sm quantity-btn" type="button" data-id="${product.id}" data-action="increase">+</button>
          <button class="btn btn-outline-danger btn-sm remove-btn" type="button" data-id="${product.id}">Удалить</button>
        </div>
      </article>`;
  }).join("");
  cartTotal.textContent = total;
}

document.getElementById("cartItems").addEventListener("click", (event) => {
  const quantityButton = event.target.closest(".quantity-btn");
  const removeButton = event.target.closest(".remove-btn");

  if (quantityButton) {
    const id = Number(quantityButton.dataset.id);
    const item = cart.find((cartItem) => cartItem.id === id);
    if (quantityButton.dataset.action === "increase") item.quantity += 1;
    if (quantityButton.dataset.action === "decrease") item.quantity -= 1;
    cart = item.quantity > 0 ? cart : cart.filter((cartItem) => cartItem.id !== id);
    localStorage.setItem("nuredilCart", JSON.stringify(cart));
    renderCart();
  }

  if (removeButton) {
    const id = Number(removeButton.dataset.id);
    cart = cart.filter((cartItem) => cartItem.id !== id);
    localStorage.setItem("nuredilCart", JSON.stringify(cart));
    renderCart();
  }
});

document.getElementById("filters").addEventListener("click", (event) => {
  const button = event.target.closest("[data-category]");
  if (!button) return;
  activeCategory = button.dataset.category;
  document.querySelectorAll(".filter").forEach((item) => item.classList.remove("active"));
  button.classList.add("active");
  renderCatalog();
});

searchInput.addEventListener("input", () => {
  searchQuery = searchInput.value.trim().toLowerCase();
  renderCatalog();
});

document.addEventListener("click", (event) => {
  const cartButton = event.target.closest(".cart-btn");
  if (cartButton) {
    const id = Number(cartButton.dataset.id);
    const item = cart.find((cartItem) => cartItem.id === id);
    if (item) {
      item.quantity += 1;
    } else {
      cart.push({ id, quantity: 1 });
    }
    localStorage.setItem("nuredilCart", JSON.stringify(cart));
    renderCart();
    document.getElementById("cart").scrollIntoView({ behavior: "smooth", block: "start" });
  }

  const favoriteButton = event.target.closest(".fav-btn");
  if (favoriteButton) {
    const id = Number(favoriteButton.dataset.id);
    favorites = favorites.includes(id)
      ? favorites.filter((favoriteId) => favoriteId !== id)
      : [...favorites, id];
    localStorage.setItem("nuredilFavorites", JSON.stringify(favorites));
    renderCatalog();
  }

  const detailsButton = event.target.closest(".details-btn");
  if (detailsButton) {
    const product = products.find((item) => item.id === Number(detailsButton.dataset.id));
    document.getElementById("modalTitle").textContent = product.name;
    document.getElementById("modalBody").innerHTML = `
      <p>${product.description}</p>
      <p><strong>Размеры:</strong> ${product.size}</p>
      <p><strong>Цена:</strong> ${product.price} сом</p>`;
    bootstrap.Modal.getOrCreateInstance(document.getElementById("productModal")).show();
  }
});

const themeToggle = document.getElementById("themeToggle");
if (localStorage.getItem("nuredilTheme") === "dark") {
  document.body.classList.add("dark-mode");
  themeToggle.textContent = "Светлая тема";
}
themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");
  const isDark = document.body.classList.contains("dark-mode");
  themeToggle.textContent = isDark ? "Светлая тема" : "Тёмная тема";
  localStorage.setItem("nuredilTheme", isDark ? "dark" : "light");
});

const contactForm = document.getElementById("contactForm");
const formAlert = document.getElementById("formAlert");
contactForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const name = document.getElementById("name").value.trim();
  const contact = document.getElementById("contact-field").value.trim();
  const message = document.getElementById("message").value.trim();

  if (!name || !contact || !message) {
    showFormAlert("Заполните имя, email или телефон и сообщение.", "error");
    return;
  }

  const data = {
    name,
    contact,
    message,
    topic: document.getElementById("topic").value,
    date: new Date().toISOString()
  };
  localStorage.setItem("nuredilOrder", JSON.stringify(data));
  showFormAlert("Сообщение сохранено. Мы свяжемся с вами.", "success");
  contactForm.reset();
});

function showFormAlert(text, type) {
  clearTimeout(window.formAlertTimer);
  formAlert.innerHTML = `<div class="alert-box alert-${type}">${text}</div>`;
  window.formAlertTimer = setTimeout(() => {
    formAlert.innerHTML = "";
  }, 4000);
}

document.getElementById("checkoutButton").addEventListener("click", () => {
  if (!cart.length) {
    showFormAlert("Корзина пуста. Добавьте хотя бы один товар.", "error");
  } else {
    document.getElementById("contact").scrollIntoView({ behavior: "smooth" });
  }
});

renderCatalog();
renderCart();
