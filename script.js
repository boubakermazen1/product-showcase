// Theme Toggle Functionality
const themeToggle = document.getElementById("themeToggle");
const themeIcon = themeToggle.querySelector(".theme-icon");
const html = document.documentElement;

// Check for saved theme preference or default to light mode
const currentTheme = localStorage.getItem("theme") || "light";
html.setAttribute("data-theme", currentTheme);
updateThemeIcon(currentTheme);

// Theme toggle event listener
themeToggle.addEventListener("click", () => {
  const currentTheme = html.getAttribute("data-theme");
  const newTheme = currentTheme === "light" ? "dark" : "light";

  html.setAttribute("data-theme", newTheme);
  localStorage.setItem("theme", newTheme);
  updateThemeIcon(newTheme);
});

// Update theme icon based on current theme
function updateThemeIcon(theme) {
  if (theme === "dark") {
    themeIcon.textContent = "☀️";
  } else {
    themeIcon.textContent = "🌙";
  }
}

// Add smooth scroll behavior
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute("href"));
    if (target) {
      target.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  });
});

// Shopping Cart Functionality
let cart = JSON.parse(localStorage.getItem("cart")) || [];

const cartToggle = document.getElementById("cartToggle");
const cartSidebar = document.getElementById("cartSidebar");
const cartOverlay = document.getElementById("cartOverlay");
const cartClose = document.getElementById("cartClose");
const cartContent = document.getElementById("cartContent");
const cartItems = document.getElementById("cartItems");
const cartEmpty = document.getElementById("cartEmpty");
const cartFooter = document.getElementById("cartFooter");
const cartBadge = document.getElementById("cartBadge");
const cartTotal = document.getElementById("cartTotal");
const checkoutBtn = document.getElementById("checkoutBtn");

// Open/Close Cart
cartToggle.addEventListener("click", () => {
  cartSidebar.classList.add("active");
  cartOverlay.classList.add("active");
  document.body.style.overflow = "hidden";
});

cartClose.addEventListener("click", closeCart);
cartOverlay.addEventListener("click", closeCart);

function closeCart() {
  cartSidebar.classList.remove("active");
  cartOverlay.classList.remove("active");
  document.body.style.overflow = "";
}

// Add to cart button functionality
document.querySelectorAll(".add-to-cart").forEach((button) => {
  button.addEventListener("click", function (e) {
    e.preventDefault();
    const productCard = this.closest(".product-card");
    const productId = productCard.dataset.productId;
    const productName = productCard.dataset.productName;
    const productPrice = parseFloat(productCard.dataset.productPrice);
    const productImage = productCard.dataset.productImage;

    addToCart(productId, productName, productPrice, productImage);

    // Visual feedback
    const originalText = this.textContent;
    this.textContent = "Added! ✓";
    this.style.backgroundColor = "#28a745";

    setTimeout(() => {
      this.textContent = originalText;
      this.style.backgroundColor = "";
    }, 2000);
  });
});

// Add item to cart
function addToCart(id, name, price, image) {
  const existingItem = cart.find((item) => item.id === id);

  if (existingItem) {
    existingItem.quantity += 1;
  } else {
    cart.push({
      id: id,
      name: name,
      price: price,
      image: image,
      quantity: 1,
    });
  }

  saveCart();
  updateCartUI();
  updateCartBadge();
}

// Remove item from cart
function removeFromCart(id) {
  cart = cart.filter((item) => item.id !== id);
  saveCart();
  updateCartUI();
  updateCartBadge();
}

// Update item quantity
function updateQuantity(id, change) {
  const item = cart.find((item) => item.id === id);
  if (item) {
    item.quantity += change;
    if (item.quantity <= 0) {
      removeFromCart(id);
    } else {
      saveCart();
      updateCartUI();
      updateCartBadge();
    }
  }
}

// Save cart to localStorage
function saveCart() {
  localStorage.setItem("cart", JSON.stringify(cart));
}

// Update cart badge
function updateCartBadge() {
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  cartBadge.textContent = totalItems;
  if (totalItems === 0) {
    cartBadge.style.display = "none";
  } else {
    cartBadge.style.display = "flex";
  }
}

// Update cart UI
function updateCartUI() {
  if (cart.length === 0) {
    cartEmpty.style.display = "flex";
    cartItems.innerHTML = "";
    cartFooter.style.display = "none";
  } else {
    cartEmpty.style.display = "none";
    cartFooter.style.display = "block";

    cartItems.innerHTML = cart
      .map(
        (item) => `
            <div class="cart-item" data-item-id="${item.id}">
                <img src="${item.image}" alt="${
          item.name
        }" class="cart-item-image">
                <div class="cart-item-info">
                    <div class="cart-item-name">${item.name}</div>
                    <div class="cart-item-price">$${item.price.toFixed(2)}</div>
                    <div class="cart-item-controls">
                        <button class="quantity-btn decrease-btn" data-item-id="${
                          item.id
                        }">−</button>
                        <span class="quantity-display">${item.quantity}</span>
                        <button class="quantity-btn increase-btn" data-item-id="${
                          item.id
                        }">+</button>
                        <button class="remove-item" data-item-id="${
                          item.id
                        }">Remove</button>
                    </div>
                </div>
            </div>
        `
      )
      .join("");

    // Calculate total
    const total = cart.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0
    );
    cartTotal.textContent = `$${total.toFixed(2)}`;

    // Add event listeners to cart items
    attachCartItemListeners();
  }
}

// Attach event listeners to cart item buttons
function attachCartItemListeners() {
  // Decrease quantity buttons
  document.querySelectorAll(".decrease-btn").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      const itemId = e.target.dataset.itemId;
      updateQuantity(itemId, -1);
    });
  });

  // Increase quantity buttons
  document.querySelectorAll(".increase-btn").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      const itemId = e.target.dataset.itemId;
      updateQuantity(itemId, 1);
    });
  });

  // Remove item buttons
  document.querySelectorAll(".remove-item").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      const itemId = e.target.dataset.itemId;
      removeFromCart(itemId);
    });
  });
}

// Checkout button
checkoutBtn.addEventListener("click", () => {
  if (cart.length > 0) {
    alert(
      `Thank you for your purchase!\n\nTotal: ${cartTotal.textContent}\n\nThis would proceed to checkout.`
    );
    cart = [];
    saveCart();
    updateCartUI();
    updateCartBadge();
    closeCart();
  }
});

// Initialize cart on page load
updateCartUI();
updateCartBadge();

// Quick view button functionality
document.querySelectorAll(".view-btn").forEach((button) => {
  button.addEventListener("click", function (e) {
    e.stopPropagation();
    const productCard = this.closest(".product-card");
    const productName = productCard.querySelector("h3").textContent;

    alert(
      `Quick View: ${productName}\n\nThis would open a detailed product view modal.`
    );
  });
});

// Intersection Observer for fade-in animations on scroll
const observerOptions = {
  threshold: 0.1,
  rootMargin: "0px 0px -50px 0px",
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = "1";
      entry.target.style.transform = "translateY(0)";
    }
  });
}, observerOptions);

// Observe all product cards
document.querySelectorAll(".product-card").forEach((card) => {
  observer.observe(card);
});

// Add loading animation
window.addEventListener("load", () => {
  document.body.style.opacity = "0";
  setTimeout(() => {
    document.body.style.transition = "opacity 0.5s ease";
    document.body.style.opacity = "1";
  }, 100);
});
