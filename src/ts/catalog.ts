import { loadProducts } from "./data/products.js";
import type { Product } from "./types/product.js";
import type { SortOption } from "./types/sort.js";
import { createProductCard } from "./components/productCard.js";
import { createStarsRating } from "./components/starsRating.js";
import { showToast } from "./components/toast.js";
import { getRandomProducts } from "./utils/getRandomProducts.js";

const ITEMS_PER_PAGE = 12;

let allProducts: Product[] = [];
let filteredProducts: Product[] = [];
let currentPage = 1;
let currentSort: SortOption = "default";

export function initCatalogPage() {
  initCatalog();
  initSorting();
  initFiltering();
  initSearch();
  initTopBestSets();
  toggleFiltersSection();
}

async function initCatalog() {
  allProducts = await loadProducts();
  filteredProducts = [...allProducts];

  render();
}

function render() {
  const productsToShow = getVisibleProducts();

  renderProducts(productsToShow, currentPage);
  renderPagination(productsToShow.length);
}

// PRODUCTS RENDERING
function renderProducts(products: Product[], page: number) {
  const container = document.querySelector(".cards-group") as HTMLElement;
  container.innerHTML = "";

  const start = (page - 1) * ITEMS_PER_PAGE;
  const end = start + ITEMS_PER_PAGE;
  const pageItems = products.slice(start, end);

  pageItems.forEach((p) => {
    
    const productCard = createProductCard(p, "add"); 
    container.appendChild(productCard);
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

  if (total === 0) {
    fromEl.textContent = "0";
    toEl.textContent = "0";
  } else {
    fromEl.textContent = String(start + 1);
    toEl.textContent = String(Math.min(end, total));
  }

  totalEl.textContent = String(total);
}

// TOP BEST SETS SECTION
async function initTopBestSets() {
  const container = document.querySelector(
    ".best-set-cards"
  ) as HTMLElement;

  if (!container) return;

  const products = await loadProducts();

  const sets = getLuggageSets(products);
  const randomSets = getRandomProducts(sets, 5);

  randomSets.forEach(product => {
    const card = createBestSetCard(product);
    container.appendChild(card);
  });
}

function getLuggageSets(products: Product[]): Product[] {
  return products.filter(p => p.category === "luggage sets");
}

function createBestSetCard(product: Product): HTMLElement {
  const el = document.createElement("div");
  el.className = "best-set-card";

  el.innerHTML = `
    <div class="img-div">
      <img src="${product.imageUrl}" alt="">
    </div>
    <div class="set-info">
      <p>${product.name}</p>
      <div class="stars-container"></div>
      <p>$${product.price}</p>
    </div>
  `;

  const starsContainer = el.querySelector(".stars-container");

  if (starsContainer) {
    const stars = createStarsRating(product.rating ?? 1);
    starsContainer.appendChild(stars);
  }

  el.addEventListener("click", () => {
    window.location.href = `/src/html/product-details.html?id=${product.id}`;
  });

  el.style.cursor = "pointer";

  return el;
}

// FILTER TOGGLE
function toggleFiltersSection() {
  const btn = document.getElementById("filter-toggle") as HTMLElement;
  const section = document.querySelector<HTMLElement>("section.filters-section");

  btn?.addEventListener("click", () => {
    section?.classList.toggle("active");
  });
}

// FILTERING
function initFiltering() {
  const sizeSelect = document.getElementById("size-filter") as HTMLSelectElement;
  const colorSelect = document.getElementById("color-filter") as HTMLSelectElement;
  const categorySelect = document.getElementById("category-filter") as HTMLSelectElement;
  const salesCheckbox = document.getElementById("sales-filter") as HTMLInputElement;

  const clearBtn = document.querySelector(".btns-div .btn") as HTMLButtonElement;
  const hideBtn = document.querySelectorAll(".btns-div .btn")[1] as HTMLButtonElement;

  if (!sizeSelect || !colorSelect || !categorySelect || !salesCheckbox) return;

  const syncFilterUI = () => {
    sizeSelect.classList.toggle("active", sizeSelect.value !== "");
    colorSelect.classList.toggle("active", colorSelect.value !== "");
    categorySelect.classList.toggle("active", categorySelect.value !== "");

    const salesWrapper = salesCheckbox.closest(".radio-div");

    if (salesWrapper) {
      salesWrapper.classList.toggle("active", salesCheckbox.checked);
    }
  };

  const applyFilters = () => {
    const size = sizeSelect.value;
    const color = colorSelect.value;
    const category = categorySelect.value;
    const onSale = salesCheckbox.checked;

    filteredProducts = allProducts.filter((product) => {
      let match = true;

      if (size && product.size !== size) match = false;
      if (color && product.color !== color) match = false;
      if (category && product.category !== category) match = false;
      if (onSale && !product.salesStatus) match = false;

      return match;
    });

    currentPage = 1;
    syncFilterUI();
    render();
  };

  sizeSelect.addEventListener("change", applyFilters);
  colorSelect.addEventListener("change", applyFilters);
  categorySelect.addEventListener("change", applyFilters);
  salesCheckbox.addEventListener("change", applyFilters);
  salesCheckbox.addEventListener("click", applyFilters);

  // clear filters
  clearBtn.addEventListener("click", () => {
    sizeSelect.value = "";
    colorSelect.value = "";
    categorySelect.value = "";
    salesCheckbox.checked = false;

    filteredProducts = [...allProducts];
    currentPage = 1;
    currentSort = "default";

    syncFilterUI();
    render();
  });

  // hide filters section
  hideBtn.addEventListener("click", () => {
    const section = document.querySelector(".filters-section");
    section?.classList.remove("active");
  });

  syncFilterUI();
}

// SORTING
function initSorting() {
  const select = document.querySelector(".sort-select") as HTMLSelectElement;

  select.addEventListener("change", () => {
    currentSort = select.value as SortOption;
    applySort();
  });
}

function getVisibleProducts(): Product[] {
  let result = [...filteredProducts];

  if (currentSort !== "default") {
    result = sortProducts(result, currentSort);
  }

  return result;
}

function sortProducts(products: Product[], option: SortOption): Product[] {
  const arr = [...products];

  switch (option) {
    case "price-asc":
      return arr.sort((a, b) => a.price - b.price);

    case "price-desc":
      return arr.sort((a, b) => b.price - a.price);

    case "rating":
      return arr.sort((a, b) => (b.rating ?? 0) - (a.rating ?? 0));

    case "popularity":
      return arr.sort((a, b) => (b.popularity ?? 0) - (a.popularity ?? 0));

    default:
      return arr;
  }
}

function applySort() {
  currentPage = 1;
  render();
}

// SEARCH
function initSearch() {
  const input = document.querySelector(".search-field__input") as HTMLInputElement;
  const button = document.querySelector(".search-field__icon") as HTMLButtonElement;

  if (!input || !button) return;

  const handleSearch = () => {
    const query = input.value.trim().toLowerCase();

    if (!query) return;

    const found = allProducts.find(product =>
      product.name.toLowerCase().indexOf(query) !== -1
    );

    if (found) {
      window.location.href = `/src/html/product-details.html?id=${found.id}`;
    } else {
      showToast("Product not found", "error");
    }
  };

  // trigger search both on search-icon click & on "Enter" press
  button.addEventListener("click", handleSearch);

  input.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      handleSearch();
    }
  });
}

