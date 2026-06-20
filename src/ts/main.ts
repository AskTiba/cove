import "../scss/main.scss";

// ─── Elements ───────────────────────────────────────────
const menuToggle = document.querySelector<HTMLButtonElement>(".header__menu-toggle");
const navClose = document.querySelector<HTMLButtonElement>(".header__nav-close");
const overlay = document.querySelector<HTMLElement>(".overlay");
const cartBtn = document.querySelector<HTMLButtonElement>(".header__cart-btn");
const cartDropdown = document.querySelector<HTMLElement>(".cart-dropdown");
const cartBadge = document.querySelector<HTMLElement>(".header__cart-badge");
const cartContent = document.querySelector<HTMLElement>(".cart-dropdown__content");

// Product elements
const mainImage = document.querySelector<HTMLImageElement>(".gallery__main-image");
const thumbnails = document.querySelectorAll<HTMLButtonElement>(".gallery__thumb");
const prevBtn = document.querySelector<HTMLButtonElement>(".gallery__prev");
const nextBtn = document.querySelector<HTMLButtonElement>(".gallery__next");

// Quantity & Add to Cart
const qtyDecrease = document.querySelector<HTMLButtonElement>(".quantity__btn--decrease");
const qtyIncrease = document.querySelector<HTMLButtonElement>(".quantity__btn--increase");
const qtyValue = document.querySelector<HTMLElement>(".quantity__value");
const addToCartBtn = document.querySelector<HTMLButtonElement>(".product__add-btn");

// ─── State ─────────────────────────────────────────────
let currentImageIndex = 0;
const images = [
  "./images/image-product-1.jpg",
  "./images/image-product-2.jpg",
  "./images/image-product-3.jpg",
  "./images/image-product-4.jpg",
];
let quantity = 0;
let cartItems = 0;

// ─── Mobile Nav ─────────────────────────────────────────
function openNav() {
  document.documentElement.classList.add("nav-open");
}

function closeNav() {
  document.documentElement.classList.remove("nav-open");
}

menuToggle?.addEventListener("click", openNav);
navClose?.addEventListener("click", closeNav);
overlay?.addEventListener("click", closeNav);

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    closeNav();
    closeCart();
  }
});

// ─── Cart Dropdown ──────────────────────────────────────
function toggleCart() {
  if (!cartBtn || !cartDropdown) return;
  const isOpen = cartDropdown.getAttribute("aria-hidden") === "false";
  cartDropdown.setAttribute("aria-hidden", String(!isOpen));
  cartBtn.setAttribute("aria-expanded", String(!isOpen));
}

function closeCart() {
  if (!cartBtn || !cartDropdown) return;
  cartDropdown.setAttribute("aria-hidden", "true");
  cartBtn.setAttribute("aria-expanded", "false");
}

cartBtn?.addEventListener("click", (e) => {
  e.stopPropagation();
  toggleCart();
});

document.addEventListener("click", (e) => {
  if (!cartDropdown?.contains(e.target as Node) && !cartBtn?.contains(e.target as Node)) {
    closeCart();
  }
});

cartDropdown?.addEventListener("click", (e) => e.stopPropagation());

// ─── Gallery ────────────────────────────────────────────
function updateGallery(index: number) {
  if (!mainImage) return;
  currentImageIndex = index;
  
  // Update main image with smooth fade effect
  mainImage.style.opacity = "0.5";
  setTimeout(() => {
    mainImage.src = images[currentImageIndex];
    mainImage.style.opacity = "1";
  }, 150);

  // Update thumbnails
  thumbnails.forEach((thumb, i) => {
    if (i === currentImageIndex) {
      thumb.classList.add("gallery__thumb--active");
    } else {
      thumb.classList.remove("gallery__thumb--active");
    }
  });
}

thumbnails.forEach((thumb, index) => {
  thumb.addEventListener("click", () => updateGallery(index));
});

prevBtn?.addEventListener("click", () => {
  const newIndex = currentImageIndex === 0 ? images.length - 1 : currentImageIndex - 1;
  updateGallery(newIndex);
});

nextBtn?.addEventListener("click", () => {
  const newIndex = currentImageIndex === images.length - 1 ? 0 : currentImageIndex + 1;
  updateGallery(newIndex);
});

if (mainImage) {
  mainImage.style.transition = "opacity 0.2s ease";
}

// ─── Quantity Selector ─────────────────────────────────
function updateQuantityDisplay() {
  if (qtyValue) qtyValue.textContent = quantity.toString();
}

qtyDecrease?.addEventListener("click", () => {
  if (quantity > 0) {
    quantity--;
    updateQuantityDisplay();
  }
});

qtyIncrease?.addEventListener("click", () => {
  quantity++;
  updateQuantityDisplay();
});

// ─── Add to Cart ───────────────────────────────────────
function updateCartUI() {
  if (!cartBadge || !cartContent) return;

  if (cartItems === 0) {
    cartBadge.hidden = true;
    cartContent.innerHTML = '<p class="cart-dropdown__empty">Your cart is empty.</p>';
  } else {
    cartBadge.hidden = false;
    cartBadge.textContent = cartItems.toString();
    
    cartContent.innerHTML = `
      <div class="cart-item" style="display: flex; align-items: center; gap: 1rem; margin-bottom: 1.5rem; width: 100%;">
        <img src="./images/image-product-1-thumbnail.jpg" alt="Product" style="width: 3rem; height: 3rem; border-radius: 0.25rem;">
        <div style="color: hsl(219, 9%, 45%); font-size: 1rem; line-height: 1.5;">
          <p>Fall Limited Edition Sneakers</p>
          <p>$125.00 x ${cartItems} <strong style="color: hsl(220, 13%, 13%);">$${(125 * cartItems).toFixed(2)}</strong></p>
        </div>
        <button class="cart-delete" style="margin-left: auto; display: flex;" aria-label="Delete item">
          <img src="./images/icon-delete.svg" alt="">
        </button>
      </div>
      <button class="checkout-btn" style="width: 100%; background-color: hsl(26, 100%, 55%); color: white; font-weight: 700; padding: 1.25rem; border-radius: 0.625rem;">Checkout</button>
    `;

    const deleteBtn = cartContent.querySelector(".cart-delete");
    deleteBtn?.addEventListener("click", () => {
      cartItems = 0;
      updateCartUI();
    });
  }
}

addToCartBtn?.addEventListener("click", () => {
  if (quantity > 0) {
    cartItems += quantity;
    quantity = 0;
    updateQuantityDisplay();
    updateCartUI();
    
    // Add brief animation to button
    addToCartBtn.style.transform = "scale(0.95)";
    setTimeout(() => {
      addToCartBtn.style.transform = "scale(1)";
    }, 100);
  }
});

// ─── Lightbox ───────────────────────────────────────────
const lightbox = document.querySelector<HTMLElement>(".lightbox");
const lightboxClose = document.querySelector<HTMLButtonElement>(".lightbox__close");
const lightboxImage = document.querySelector<HTMLImageElement>(".lightbox__main-image");
const lightboxPrev = document.querySelector<HTMLButtonElement>(".lightbox__nav--prev");
const lightboxNext = document.querySelector<HTMLButtonElement>(".lightbox__nav--next");
const lightboxThumbs = document.querySelectorAll<HTMLButtonElement>(".lightbox__thumb");

let previouslyFocused: HTMLElement | null = null;

function updateLightboxImage(index: number) {
  if (!lightboxImage) return;
  currentImageIndex = index;
  lightboxImage.src = images[currentImageIndex];

  lightboxThumbs.forEach((thumb, i) => {
    thumb.classList.toggle("lightbox__thumb--active", i === currentImageIndex);
  });
}

function trapFocus(e: KeyboardEvent) {
  if (!lightbox) return;
  const focusable = lightbox.querySelectorAll<HTMLElement>(
    "button, [href], input, select, textarea, [tabindex]:not([tabindex='-1'])"
  );
  if (focusable.length === 0) return;

  const first = focusable[0] as HTMLElement;
  const last = focusable[focusable.length - 1] as HTMLElement;

  if (e.key === "Tab") {
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  }

  if (e.key === "ArrowLeft") {
    e.preventDefault();
    const prev = currentImageIndex === 0 ? images.length - 1 : currentImageIndex - 1;
    updateLightboxImage(prev);
  }

  if (e.key === "ArrowRight") {
    e.preventDefault();
    const next = currentImageIndex === images.length - 1 ? 0 : currentImageIndex + 1;
    updateLightboxImage(next);
  }
}

function openLightbox() {
  if (!lightbox) return;
  previouslyFocused = document.activeElement as HTMLElement;
  lightbox.setAttribute("aria-hidden", "false");
  updateLightboxImage(currentImageIndex);
  document.addEventListener("keydown", trapFocus);
  lightboxClose?.focus();
}

function closeLightbox() {
  if (!lightbox) return;
  lightbox.setAttribute("aria-hidden", "true");
  document.removeEventListener("keydown", trapFocus);
  previouslyFocused?.focus();
  previouslyFocused = null;
}

function handleMainImageClick() {
  if (window.innerWidth >= 1024) {
    openLightbox();
  }
}

function handleMainImageKey(e: KeyboardEvent) {
  if (e.key === "Enter" || e.key === " ") {
    e.preventDefault();
    handleMainImageClick();
  }
}

mainImage?.addEventListener("click", handleMainImageClick);
mainImage?.addEventListener("keydown", handleMainImageKey);

lightboxClose?.addEventListener("click", closeLightbox);

lightbox?.addEventListener("click", (e) => {
  if (e.target === lightbox) closeLightbox();
});

lightboxPrev?.addEventListener("click", () => {
  const prev = currentImageIndex === 0 ? images.length - 1 : currentImageIndex - 1;
  updateLightboxImage(prev);
});

lightboxNext?.addEventListener("click", () => {
  const next = currentImageIndex === images.length - 1 ? 0 : currentImageIndex + 1;
  updateLightboxImage(next);
});

lightboxThumbs.forEach((thumb, index) => {
  thumb.addEventListener("click", () => updateLightboxImage(index));
});

// Close lightbox on Escape (separate from nav/cart Escape handler)
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    closeLightbox();
  }
});
