// ASTRO Storefront

// Product Data
const PRODUCT_PRICE = 560;

// Product images by color
const colorAssets = {
  beige: {
    main: "./assets/images/jacket-beige.webp",
    features: [
      "./assets/images/feat-1-beige.webp",
      "./assets/images/feat-2-beige.webp",
      "./assets/images/feat-3-beige.webp",
      "./assets/images/feat-4-beige.webp",
    ],
  },
  red: {
    main: "./assets/images/jacket-red.webp",
    features: [
      "./assets/images/feat-1-red.webp",
      "./assets/images/feat-2-red.webp",
      "./assets/images/feat-3-red.webp",
      "./assets/images/feat-4-red.webp",
    ],
  },
  black: {
    main: "./assets/images/jacket-black.webp",
    features: [
      "./assets/images/feat-1-black.webp",
      "./assets/images/feat-2-black.webp",
      "./assets/images/feat-3-black.webp",
      "./assets/images/feat-4-black.webp",
    ],
  },
  white: {
    main: "./assets/images/jacket-white.webp",
    features: [
      "./assets/images/feat-1-white.webp",
      "./assets/images/feat-2-white.webp",
      "./assets/images/feat-3-white.webp",
      "./assets/images/feat-4-white.webp",
    ],
  },
};

// Application State
let currentColor = "beige";
let currentSize = "M";
const wishlistedColors = [];
const cartItems = [];
let activeLightboxIndex = 0;
let colorTimer;
let bagTimer;

// Toast Notification
const alertBanner = document.getElementById("toast");
const alertText = document.getElementById("toastMsg");
const alertIcon = document.getElementById("toastIcon");
const toastClose = document.getElementById("toastClose");

let alertTimeout;

const toastIcons = {
  success: "ri-checkbox-circle-fill",
  removal: "ri-delete-bin-line",
  info: "ri-information-fill",
  warning: "ri-alert-fill",
  error: "ri-error-warning-fill",
};

function hideAlert() {
  clearTimeout(alertTimeout);
  alertBanner.classList.remove("show");
}

function showAlert(message, type = "info") {
  clearTimeout(alertTimeout);

  alertBanner.className = "toast " + type;
  alertIcon.className = toastIcons[type];
  alertText.textContent = message;

  alertBanner.classList.add("show");

  alertTimeout = setTimeout(hideAlert, 4000);
}

toastClose.addEventListener("click", hideAlert);

// Color and Size Selections
const mainJacketImg = document.getElementById("mainJacket");
const colorCards = document.querySelectorAll(".color-card");
const sizeButtons = document.querySelectorAll(".size-btn");
const featureImgList = [
  document.getElementById("feat1"),
  document.getElementById("feat2"),
  document.getElementById("feat3"),
  document.getElementById("feat4"),
];

// Preload alternate product images
window.addEventListener("load", function () {
  for (const color of Object.keys(colorAssets)) {
    if (color === "beige") continue;

    const assets = colorAssets[color];

    for (const src of [assets.main, ...assets.features]) {
      const image = new Image();
      image.fetchPriority = "low";
      image.src = src;
    }
  }
});

// Update product images
function selectColor(newColor) {
  currentColor = newColor;
  updateWishlistButton();
  const selectedAssets = colorAssets[currentColor];

  // Highlight the active color card border
  colorCards.forEach(function (card) {
    card.classList.toggle("active", card.dataset.color === currentColor);
  });

  // Image Transition
  clearTimeout(colorTimer);
  mainJacketImg.classList.add("fading");
  colorTimer = setTimeout(function () {
    mainJacketImg.src = selectedAssets.main;
    for (let i = 0; i < featureImgList.length; i++) {
      featureImgList[i].src = selectedAssets.features[i];
    }
    mainJacketImg.classList.remove("fading");
  }, 60);
}

// Color Selection
colorCards.forEach(function (card) {
  card.addEventListener("click", function () {
    selectColor(card.dataset.color);
  });
});

// Size Selection
sizeButtons.forEach(function (button) {
  button.addEventListener("click", function () {
    sizeButtons.forEach(function (btn) {
      btn.classList.remove("active");
    });
    button.classList.add("active");
    currentSize = button.dataset.size;
  });
});

// Product Zoom and Gallery
const jacketStage = document.getElementById("jacketStage");
const lightboxModal = document.getElementById("lightboxModal");
const lightboxImg = document.getElementById("lightboxImg");
const lightboxCaption = document.getElementById("lightboxCaption");

const viewTitles = [
  "FULL JACKET VIEW",
  "3X WATER-REPELLENT FABRIC",
  "3D AREAS PUFFERED",
  "THERMAL INSULATION (-30°C)",
  "UTILITY POCKETS",
];

// Cursor-based zoom
jacketStage.addEventListener("mousemove", function (event) {
  const box = jacketStage.getBoundingClientRect();
  const x = ((event.clientX - box.left) / box.width) * 100;
  const y = ((event.clientY - box.top) / box.height) * 100;
  mainJacketImg.style.transformOrigin = x + "% " + y + "%";
  mainJacketImg.style.transform = "scale(1.3)";
});

// Reset zoom
jacketStage.addEventListener("mouseleave", function () {
  mainJacketImg.style.transformOrigin = "center center";
  mainJacketImg.style.transform = "scale(1)";
});

// Open product gallery
function openLightbox(index) {
  const assets = colorAssets[currentColor];
  const allPhotos = [assets.main, ...assets.features];

  // Loop gallery images
  if (index < 0) index = allPhotos.length - 1;
  if (index >= allPhotos.length) index = 0;

  activeLightboxIndex = index;
  lightboxImg.src = allPhotos[activeLightboxIndex];
  lightboxCaption.textContent = `${currentColor.toUpperCase()} — ${viewTitles[activeLightboxIndex]} (${activeLightboxIndex + 1} / ${allPhotos.length})`;
  lightboxModal.classList.remove("hidden");
}

// Open image preview
jacketStage.addEventListener("click", function () {
  openLightbox(0);
});

featureImgList.forEach(function (img, idx) {
  img.parentElement.addEventListener("click", function () {
    openLightbox(idx + 1);
  });
});

// Lightbox previous, next, and close controls
document.getElementById("prevImgBtn").addEventListener("click", function () {
  openLightbox(activeLightboxIndex - 1);
});

document.getElementById("nextImgBtn").addEventListener("click", function () {
  openLightbox(activeLightboxIndex + 1);
});

document.getElementById("closeLightbox").addEventListener("click", function () {
  lightboxModal.classList.add("hidden");
});

lightboxModal.addEventListener("click", function (event) {
  if (event.target === lightboxModal) {
    lightboxModal.classList.add("hidden");
  }
});

// Product Description
const readMoreBtn = document.getElementById("readMoreBtn");
const descMore = document.getElementById("descMore");

// Expand or collapse the description
readMoreBtn.addEventListener("click", function () {
  const isHidden = descMore.classList.toggle("hidden");

  if (isHidden) {
    readMoreBtn.innerHTML = 'READ MORE <i class="ri-arrow-right-s-line"></i>';
  } else {
    readMoreBtn.innerHTML = 'READ LESS <i class="ri-arrow-up-s-line"></i>';
  }
});

// Product accordions
document.querySelectorAll(".accordion-btn").forEach(function (button) {
  button.addEventListener("click", function () {
    button.parentElement.classList.toggle("open");
  });
});

// Wishlist
const wishlistBtn = document.getElementById("wishlistBtn");
const wishlistIcon = document.getElementById("wishlistIcon");
const wishlistLabel = document.getElementById("wishlistLabel");

// Heart-burst animation
function playHeartBurst() {
  const directions = [
    { x: "-48px", y: "-28px" },
    { x: "48px", y: "-28px" },
    { x: "-32px", y: "-44px" },
    { x: "32px", y: "-44px" },
    { x: "-58px", y: "6px" },
    { x: "58px", y: "6px" },
  ];

  directions.forEach(function (dir) {
    const heart = document.createElement("i");
    heart.className = "ri-heart-fill heart-particle";
    heart.style.setProperty("--tx", dir.x);
    heart.style.setProperty("--ty", dir.y);
    wishlistBtn.appendChild(heart);

    heart.addEventListener("animationend", function () {
      heart.remove();
    });
  });
}

// Update wishlist appearance
function updateWishlistButton() {
  const isSaved = wishlistedColors.includes(currentColor);

  wishlistBtn.classList.toggle("wishlisted", isSaved);

  if (isSaved) {
    wishlistIcon.className = "ri-heart-fill";
    wishlistLabel.textContent = "WISHLISTED";
  } else {
    wishlistIcon.className = "ri-heart-line";
    wishlistLabel.textContent = "ADD TO WISHLIST";
  }
}

// Toggle wishlist for selected color
wishlistBtn.addEventListener("click", function () {
  if (wishlistedColors.includes(currentColor)) {
    const index = wishlistedColors.indexOf(currentColor);
    wishlistedColors.splice(index, 1);

    showAlert("Removed from wishlist.", "removal");
  } else {
    wishlistedColors.push(currentColor);

    playHeartBurst();
    showAlert("Added to wishlist.", "success");
  }

  updateWishlistButton();
});

// Shopping Bag
const addBagBtn = document.getElementById("addBagBtn");
const bagLabel = document.getElementById("bagLabel");
const bagIcon = document.getElementById("bagIcon");
const cartCountEl = document.getElementById("cartCount");
const drawerCountEl = document.getElementById("drawerCount");
const cartItemsContainer = document.getElementById("cartItems");
const cartSubtotalEl = document.getElementById("cartSubtotal");
const cartDrawer = document.getElementById("cartDrawer");
const cartOverlay = document.getElementById("cartOverlay");

function openCartDrawer() {
  cartDrawer.classList.add("open");
  cartOverlay.classList.remove("hidden");
}

function closeCartDrawer() {
  cartDrawer.classList.remove("open");
  cartOverlay.classList.add("hidden");
}

// Update shopping bag and totals
function updateCartDisplay() {
  let totalItems = 0;

  for (let i = 0; i < cartItems.length; i++) {
    totalItems += cartItems[i].qty;
  }

  cartCountEl.textContent = totalItems;
  drawerCountEl.textContent = totalItems;
  cartSubtotalEl.textContent = "$" + totalItems * PRODUCT_PRICE;

  if (cartItems.length === 0) {
    cartItemsContainer.innerHTML =
      '<p class="empty-msg">Your bag is currently empty.</p>';
    return;
  }

  let html = "";

  for (let i = 0; i < cartItems.length; i++) {
    const item = cartItems[i];

    html += `
      <div class="bag-item">
        <img src="${item.image}" alt="${item.color}" />

        <div class="bag-meta">
          <h4>ASTRO WINTER ARMOR II</h4>
          <p>${item.color.toUpperCase()} / SIZE ${item.size} — $${PRODUCT_PRICE}</p>

          <div class="qty-controls">
            <button type="button" class="qty-btn" data-index="${i}" data-change="-1">-</button>
            <span>${item.qty}</span>
            <button type="button" class="qty-btn" data-index="${i}" data-change="1">+</button>
          </div>
        </div>
      </div>
    `;
  }

  cartItemsContainer.innerHTML = html;
}

document.getElementById("cartBtn").addEventListener("click", openCartDrawer);
document
  .getElementById("closeDrawer")
  .addEventListener("click", closeCartDrawer);
cartOverlay.addEventListener("click", closeCartDrawer);

// Update item quantity
cartItemsContainer.addEventListener("click", function (event) {
  if (!event.target.classList.contains("qty-btn")) return;

  const index = Number(event.target.dataset.index);
  const change = Number(event.target.dataset.change);
  cartItems[index].qty += change;

  // Remove item if quantity reaches zero
  if (cartItems[index].qty <= 0) {
    cartItems.splice(index, 1);
  }
  updateCartDisplay();
});

// Add product to bag
addBagBtn.addEventListener("click", function () {
  let foundItem = null;

  for (const item of cartItems) {
    if (item.color === currentColor && item.size === currentSize) {
      foundItem = item;
      break;
    }
  }

  if (foundItem) {
    foundItem.qty += 1;
  } else {
    cartItems.push({
      color: currentColor,
      size: currentSize,
      image: colorAssets[currentColor].main,
      qty: 1,
    });
  }

  updateCartDisplay();

  // Bag confirmation animation
  cartCountEl.classList.add("bump");
  addBagBtn.classList.add("added");
  bagLabel.textContent = "ADDED TO BAG";
  bagIcon.className = "ri-check-line";

  clearTimeout(bagTimer);

  bagTimer = setTimeout(function () {
    cartCountEl.classList.remove("bump");
    addBagBtn.classList.remove("added");
    bagLabel.textContent = "ADD TO BAG";
    bagIcon.className = "ri-shopping-bag-line";
  }, 1100);

  openCartDrawer();
});

document.getElementById("checkoutBtn").addEventListener("click", function () {
  if (cartItems.length === 0) {
    showAlert("Your bag is empty.", "warning");
    return;
  }
  showAlert("Proceeding to ASTRO secure checkout...", "info");
});

// Size Guide
const sizeModal = document.getElementById("sizeModal");

// Highlight selected size
document.getElementById("sizeGuideBtn").addEventListener("click", function () {
  document
    .querySelectorAll(".size-chart .chart-row[data-size]")
    .forEach(function (row) {
      row.classList.toggle("active-size", row.dataset.size === currentSize);
    });
  sizeModal.classList.remove("hidden");
});

document
  .getElementById("closeSizeModal")
  .addEventListener("click", function () {
    sizeModal.classList.add("hidden");
  });

sizeModal.addEventListener("click", function (event) {
  if (event.target === sizeModal) {
    sizeModal.classList.add("hidden");
  }
});

// Measurement unit switching
const unitButtons = document.querySelectorAll(".unit-btn");
const measurementCells = document.querySelectorAll(".col-num[data-cm]");

unitButtons.forEach(function (button) {
  button.addEventListener("click", function () {
    unitButtons.forEach(function (btn) {
      btn.classList.remove("active");
    });

    button.classList.add("active");

    const unit = button.dataset.unit;

    measurementCells.forEach(function (cell) {
      cell.textContent = cell.dataset[unit] + " " + unit;
    });
  });
});

// Navbar Controls
const navSearchBox = document.getElementById("navSearchBox");
const navSearchInput = document.getElementById("navSearchInput");
const profileMenu = document.getElementById("profileMenu");
const profileWishCount = document.getElementById("profileWishCount");

// Toggle search
document.getElementById("searchBtn").addEventListener("click", function () {
  closeMobileMenu();
  profileMenu.classList.add("hidden");

  const isOpen = navSearchBox.classList.toggle("open");

  if (isOpen) {
    navSearchInput.focus();
  } else {
    navSearchInput.value = "";
  }
});

// Search by color
navSearchInput.addEventListener("keydown", function (event) {
  if (event.key !== "Enter") return;

  const query = navSearchInput.value.trim().toLowerCase();
  if (Object.hasOwn(colorAssets, query)) {
    selectColor(query);
    showAlert("Selected: " + query.toUpperCase(), "success");
    navSearchBox.classList.remove("open");
    navSearchInput.value = "";
  } else {
    showAlert("Color not found.", "error");
  }
});

// Toggle profile menu
document.getElementById("userBtn").addEventListener("click", function (event) {
  event.stopPropagation();

  closeMobileMenu();
  navSearchBox.classList.remove("open");

  profileWishCount.textContent = wishlistedColors.length;
  profileMenu.classList.toggle("hidden");
});

document
  .getElementById("viewWishlistProfile")
  .addEventListener("click", function () {
    profileMenu.classList.add("hidden");

    if (wishlistedColors.length === 0) {
      showAlert("Your wishlist is empty.", "info");
    } else {
      showAlert("Saved: " + wishlistedColors.join(", ").toUpperCase(), "info");
    }
  });

document
  .getElementById("viewOrdersProfile")
  .addEventListener("click", function () {
    profileMenu.classList.add("hidden");
    showAlert("No active shipments.", "info");
  });

// Close profile on outside click 
document.addEventListener("click", function (event) {
  if (!event.target.closest(".profile-wrap")) {
    profileMenu.classList.add("hidden");
  }
});

// Close open panels on Escape
document.addEventListener("keydown", function (event) {
  if (event.key === "Escape") {
    sizeModal.classList.add("hidden");
    lightboxModal.classList.add("hidden");
    navSearchBox.classList.remove("open");
    profileMenu.classList.add("hidden");
    closeCartDrawer();
    closeMobileMenu();
  }
});

// Responsive navigation
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
const menuIcon = menuToggle.querySelector("i");

function closeMobileMenu() {
  navLinks.classList.remove("open");
  menuIcon.className = "ri-menu-line";
  menuToggle.setAttribute("aria-expanded", "false");
}

menuToggle.addEventListener("click", function () {
  const isOpen = navLinks.classList.toggle("open");

  navSearchBox.classList.remove("open");
  profileMenu.classList.add("hidden");

  if (isOpen) {
    menuIcon.className = "ri-close-line";
    menuToggle.setAttribute("aria-expanded", "true");
  } else {
    closeMobileMenu();
  }
});

// Close menu after selecting a link
for (const link of navLinks.querySelectorAll("a")) {
  link.addEventListener("click", closeMobileMenu);
}

// Close menu when clicking outside
document.addEventListener("click", function (event) {
  if (
    !event.target.closest(".nav-links") &&
    !event.target.closest(".menu-toggle")
  ) {
    closeMobileMenu();
  }
});

// Reset menu when returning to desktop
window.addEventListener("resize", function () {
  if (window.innerWidth >= 768) {
    closeMobileMenu();
  }
});

// Contact feedback
document
  .getElementById("contactLink")
  .addEventListener("click", function (event) {
    event.preventDefault();
    showAlert("Contact support under construction.", "info");
  });
