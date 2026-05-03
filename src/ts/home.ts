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

  const track = container.querySelector(".cards-group") as HTMLElement;
  const prevBtn = container.querySelector(".prev") as HTMLButtonElement;
  const nextBtn = container.querySelector(".next") as HTMLButtonElement;

  if (!track || !prevBtn || !nextBtn) return;

  let currentIndex = 0;

  function getVisibleCards() {
    if (window.innerWidth <= 768) return 1;
    if (window.innerWidth <= 1024) return 2;
    return 4;
  }

  function updateSlider() {
    const cardWidth = track.children[0].clientWidth + 32;
    const offset = currentIndex * cardWidth;
    track.style.transform = `translateX(-${offset}px)`;
  }

  nextBtn.addEventListener("click", () => {
    const total = track.children.length;
    const visible = getVisibleCards();

    if (currentIndex < total - visible) {
      currentIndex++;
    }

    updateSlider();
  });

  prevBtn.addEventListener("click", () => {
    if (currentIndex > 0) {
      currentIndex--;
    }

    updateSlider();
  });

  window.addEventListener("resize", updateSlider);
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