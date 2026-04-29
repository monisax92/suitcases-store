export function updateCartCounter(count: number) {
  const counter = document.getElementById("cart-count");

  if (!counter) return;

  counter.textContent = String(count);

  counter.classList.toggle("is-visible", count > 0);
}