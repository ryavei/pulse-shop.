
// PULSE — Main website interactions

const cart = [];
let toastTimer;

// Notification
function showToast(message) {
  const toast = document.getElementById("toast");

  toast.textContent = message;
  toast.classList.add("show");

  clearTimeout(toastTimer);

  toastTimer = setTimeout(() => {
    toast.classList.remove("show");
  }, 2500);
}

// Shopping cart
function updateCart() {
  document.getElementById("cartCount").textContent = cart.length;
}

// Add products
document.querySelectorAll(".add-button").forEach(button => {
  button.addEventListener("click", () => {
    const product = button.dataset.product;
    const price = Number(button.dataset.price);

    cart.push({ product, price });

    updateCart();
    showToast(`${product} added to your bag!`);
  });
});

// Cart preview
document.getElementById("cartButton").addEventListener("click", () => {
  if (cart.length === 0) {
    showToast("Your shopping bag is empty.");
    return;
  }

  const total = cart.reduce((sum, item) => sum + item.price, 0);

  showToast(`Your bag: ${cart.length} items · €${total.toFixed(2)}`);
});

// Wishlist
document.querySelectorAll(".wishlist-button").forEach(button => {
  button.addEventListener("click", () => {
    button.classList.toggle("selected");

    const selected = button.classList.contains("selected");

    button.textContent = selected ? "♥" : "♡";
    button.setAttribute(
      "aria-pressed",
      selected ? "true" : "false"
    );

    showToast(selected ? "Added to wishlist!" : "Removed from wishlist.");
  });

  button.setAttribute("aria-pressed", "false");
});

// Product category filters
const tabs = document.querySelectorAll(".tab");
const products = document.querySelectorAll(".product-card");

function filterProducts(category) {
  products.forEach(product => {
    const matches =
      category === "All" ||
      product.dataset.category === category;

    product.classList.toggle("hidden", !matches);
  });

  tabs.forEach(tab => {
    const active = tab.dataset.filter === category;

    tab.classList.toggle("active", active);
    tab.setAttribute("aria-pressed", active ? "true" : "false");
  });
}

tabs.forEach(tab => {
  tab.addEventListener("click", () => {
    filterProducts(tab.dataset.filter);
  });

  tab.setAttribute(
    "aria-pressed",
    tab.classList.contains("active") ? "true" : "false"
  );
});

// Category navigation
document.querySelectorAll(".category-card[data-category]").forEach(card => {
  card.addEventListener("click", () => {
    const category = card.dataset.category;

    filterProducts(
      ["Running", "Fitness", "Football"].includes(category)
        ? category
        : "All"
    );
  });
});

// Mobile menu
const menuButton = document.getElementById("menuButton");
const navigation = document.getElementById("navigation");

menuButton.addEventListener("click", () => {
  const isOpen = navigation.classList.toggle("open");

  menuButton.setAttribute("aria-expanded", String(isOpen));
  menuButton.setAttribute(
    "aria-label",
    isOpen ? "Menü schließen" : "Menü öffnen"
  );
});

navigation.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    navigation.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.setAttribute("aria-label", "Menü öffnen");
  });
});

// Search
document.getElementById("searchButton").addEventListener("click", () => {
  const search = prompt("What are you looking for?");

  if (search === null) return;

  const query = search.trim().toLowerCase();

  if (!query) return;

  const matches = [...products].filter(product => {
    return product.textContent.toLowerCase().includes(query);
  });

  if (matches.length > 0) {
    filterProducts("All");

    products.forEach(product => {
      product.classList.toggle("hidden", !matches.includes(product));
    });

    document.getElementById("shop").scrollIntoView({
      behavior: "smooth"
    });

    showToast(`${matches.length} product(s) found.`);
  } else {
    showToast("No products found. Try another search.");
  }
});

// Newsletter demonstration
document.getElementById("newsletterForm").addEventListener("submit", event => {
  event.preventDefault();

  const email = document.getElementById("email");
  const message = document.getElementById("newsletterMessage");

  message.textContent =
    "Thank you for your interest! Newsletter registration is a demo.";

  email.value = "";
});

// Initialisation
updateCart();

console.log("PULSE website successfully loaded.");
