export function initMobileMenu() {
  const hamburger = document.getElementById("hamburger-btn");
  const nav = document.querySelector("nav");

  if (!hamburger || !nav) return;

  hamburger.addEventListener("click", () => {
    hamburger.classList.toggle("is-active");
    nav.classList.toggle("is-open");
  });
}