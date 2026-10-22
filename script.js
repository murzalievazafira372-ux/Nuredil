const products = [
  {
    id: 1,
    category: "phone",
    name: "Xiaomi 14",
    rating: 5.0,
    price: 54990,
    emoji: "📱",
    description: "Премиальный смартфон с мощным процессором и камерой 50 МП.",
  },
  {
    id: 2,
    category: "phone",
    name: "Redmi Note 13 Pro",
    rating: 4.8,
    price: 32990,
    emoji: "📱",
    description: "Баланс цены и качества для повседневного использования.",
  },
  {
    id: 3,
    category: "audio",
    name: "Xiaomi Buds 5 Pro",
    rating: 4.9,
    price: 17990,
    emoji: "🎧",
    description: "Беспроводные наушники с глубоким басом и шумоподавлением.",
  },
  {
    id: 4,
    category: "audio",
    name: "Xiaomi Speaker Mini",
    rating: 4.7,
    price: 6990,
    emoji: "🔊",
    description: "Мобильная колонка с объёмным звуком и длительным временем работы.",
  },
  {
    id: 5,
    category: "watch",
    name: "Xiaomi Watch S3",
    rating: 4.8,
    price: 21990,
    emoji: "⌚",
    description: "Мощный фитнес-часы с AMOLED-дисплеем и GPS.",
  },
  {
    id: 6,
    category: "watch",
    name: "Xiaomi Smart Band 9",
    rating: 4.6,
    price: 6990,
    emoji: "🏃",
    description: "Лёгкий и удобный браслет для ежедневной активности.",
  },
];

const productGrid = document.getElementById("productGrid");
const filters = document.querySelectorAll(".filter");
const cartCount = document.getElementById("cartCount");
let cart = 0;
let selectedCategory = "all";

function formatPrice(value) {
  return `${value.toLocaleString("ru-RU")} ₽`;
}

function renderProducts() {
  const visibleProducts =
    selectedCategory === "all"
      ? products
      : products.filter((product) => product.category === selectedCategory);

  productGrid.innerHTML = visibleProducts
    .map(
      (product) => `
        <article class="product-card">
          <div class="product-image">${product.emoji}</div>
          <div class="product-meta">
            <span class="product-category">${product.category}</span>
            <span class="product-rating">★ ${product.rating}</span>
          </div>
          <h3>${product.name}</h3>
          <p>${product.description}</p>
          <div class="product-footer">
            <span class="price">${formatPrice(product.price)}</span>
            <button class="buy-btn" data-id="${product.id}">Купить</button>
          </div>
        </article>
      `
    )
    .join("");

  document.querySelectorAll(".buy-btn").forEach((button) => {
    button.addEventListener("click", () => {
      cart += 1;
      cartCount.textContent = cart;
    });
  });
}

filters.forEach((button) => {
  button.addEventListener("click", () => {
    filters.forEach((item) => item.classList.remove("active"));
    button.classList.add("active");
    selectedCategory = button.dataset.category;
    renderProducts();
  });
});

renderProducts();
