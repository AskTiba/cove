import "../scss/main.scss";

// ─── Elements ───────────────────────────────────────────
const menuToggle = document.querySelector<HTMLButtonElement>(".header__menu-toggle");
const navClose = document.querySelector<HTMLButtonElement>(".header__nav-close");
const overlay = document.querySelector<HTMLElement>(".overlay");
const cartBtn = document.querySelector<HTMLButtonElement>(".header__cart-btn");
const cartDropdown = document.querySelector<HTMLElement>(".cart-dropdown");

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

// Close nav on Escape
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
