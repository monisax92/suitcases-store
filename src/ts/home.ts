import { loadProducts } from "./data/products.js";
import { renderProductList } from "./components/productsList.js";

export function initHomePage() {
  initTravelSlider();
  initSelectedProducts();
  initNewProducts();
}

function initTravelSlider() {
  const container = document.querySelector(".travel-suitcases");
  if (!container) return;

  const cardsWrapper = container.querySelector(".cards-group") as HTMLElement;
  const prevBtn = container.querySelector(".prev") as HTMLButtonElement;
  const nextBtn = container.querySelector(".next") as HTMLButtonElement;

  if (!cardsWrapper || !prevBtn || !nextBtn) return;

  // get initial cards
  const cards = Array.from(cardsWrapper.children) as HTMLElement[];

  function render() {
    cardsWrapper.innerHTML = "";
    cards.forEach(card => cardsWrapper.appendChild(card));
  }

  // next - move first to end
  nextBtn.addEventListener("click", () => {
    const first = cards.shift();
    if (first) cards.push(first);
    render();
  });

  // prev - move last to start
  prevBtn.addEventListener("click", () => {
    const last = cards.pop();
    if (last) cards.unshift(last);
    render();
  });
}

async function initSelectedProducts() {
  const container = document.querySelector<HTMLElement>(".selected-products .cards-group");

  if (!container) return;

  const products = await loadProducts();

  const selected = products.filter(p =>
    p.blocks && p.blocks.indexOf("Selected Products") !== -1
  );

  renderProductList(container, selected, "add");
}

async function initNewProducts() {
  const container = document.querySelector<HTMLElement>(
    ".new-products .cards-group"
  );

  if (!container) return;

  const products = await loadProducts();

  const newProducts = products.filter(p =>
    p.blocks && p.blocks.indexOf("New Products Arrival") !== -1
  );

  renderProductList(container, newProducts, "view");
}