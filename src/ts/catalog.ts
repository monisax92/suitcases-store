import { loadProducts } from "./data/products.js";
import type { Product } from "./types/product.js";

const ITEMS_PER_PAGE = 12;

let allProducts: Product[] = [];
let filteredProducts: Product[] = [];
let currentPage = 1;

export function initCatalogPage() {
  initCatalog();
  toggleFiltersSection();
}

async function initCatalog() {
  allProducts = await loadProducts();
  filteredProducts = [...allProducts];

  render();
}

function render() {
  renderProducts(filteredProducts, currentPage);
  renderPagination(filteredProducts.length);
}

// PRODUCTS RENDERING
function renderProducts(products: Product[], page: number) {
  const container = document.querySelector(".cards-group") as HTMLElement;
  container.innerHTML = "";

  const start = (page - 1) * ITEMS_PER_PAGE;
  const end = start + ITEMS_PER_PAGE;
  const pageItems = products.slice(start, end);

  pageItems.forEach((p) => {
    const el = document.createElement("div");

    el.className = "product-card";
    el.innerHTML = `
      <div class="img-container">
        <img src="${p.imageUrl}" alt="Product photo">
      </div>
      <div class="product-info">
        <p class="product-info-description">${p.name}</p>
        <p class="product-info-price">$${p.price}</p>
        <button class="btn">Add To Cart</button>
      </div>
    `;

    container.appendChild(el);
  });

  updateResults(products.length, start, end);
}

// PAGINATION
function renderPagination(totalItems: number) {
  const container = document.querySelector(".pagination") as HTMLElement;
  container.innerHTML = "";

  const totalPages = Math.ceil(totalItems / ITEMS_PER_PAGE);

  // PREVIOUS
  const prev = document.createElement("button");
  prev.textContent = "< Previous";
  prev.className = "control-btn";
  prev.disabled = currentPage === 1;
  prev.onclick = () => changePage(currentPage - 1);
  container.appendChild(prev);

  // PAGE NUMBERS
  const pagesWrapper = document.createElement("div");
  pagesWrapper.className = "pages";

  for (let i = 1; i <= totalPages; i++) {
    const btn = document.createElement("button");
    btn.className = "page-btn";
    btn.textContent = String(i);

    if (i === currentPage) {
      btn.classList.add("active");
    }

    btn.onclick = () => changePage(i);
    pagesWrapper.appendChild(btn);
  }

  container.appendChild(pagesWrapper);

  // NEXT
  const next = document.createElement("button");
  next.textContent = "Next >";
  next.className = "control-btn";
  next.disabled = currentPage === totalPages;
  next.onclick = () => changePage(currentPage + 1);
  container.appendChild(next);
}

function changePage(page: number) {
  currentPage = page;
  render();

  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      window.scrollTo({
        top: 0,
        behavior: "smooth"
      });
    });
  });
}

function updateResults(total: number, start: number, end: number) {
  const fromEl = document.getElementById("from") as HTMLElement;
  const toEl = document.getElementById("to") as HTMLElement;
  const totalEl = document.getElementById("total-pages") as HTMLElement;

  fromEl.textContent = String(start + 1);
  toEl.textContent = String(Math.min(end, total));
  totalEl.textContent = String(total);
}


// FILTER TOGGLE
function toggleFiltersSection() {
  const btn = document.getElementById("filter-toggle") as HTMLElement;
  const section = document.querySelector<HTMLElement>("section.filters-section");

  btn?.addEventListener("click", () => {
    section?.classList.toggle("active");
  });
}