import {Product} from "./types/product";

export function initCatalogPage() {
  toggleFiltersSection();
}

function toggleFiltersSection () {
  const filtersToggleBtn = document.querySelector<HTMLElement>("#filter-toggle");
  const filtersSection = document.querySelector<HTMLElement>("section.filters-section");
  
  filtersToggleBtn?.addEventListener("click", () => {
    filtersSection?.classList.toggle("active");
  })
}



// async function loadProducts(): Promise<Product[]> {
//   const res = await fetch("/src/assets/data.json");

//   if (!res.ok) {
//     throw new Error("Failed to load products");
//   }

//   const json = await res.json();
//   return json.data;
// }

// // DISPLAY PRODUCTS IN CATALOG
// const ITEMS_PER_PAGE = 12; 

// let allProducts: Product[] = [];

// loadProducts().then(products => {
//   allProducts = products;

//   renderProducts(allProducts, currentPage);
//   renderPagination(allProducts.length);
// });


// let filteredProducts: Product[] = [];

// let currentPage = 1; 

// loadProducts().then(products => {
//   allProducts = products;
//   filteredProducts = [...allProducts];

//   renderProducts(filteredProducts, currentPage);
//   renderPagination(filteredProducts.length);
// });

// // render products 

// function renderProducts(products: Product[], page: number) { 

//   const container = document.querySelector(".cards-group")!; 

//   container.innerHTML = ""; 

//   const start = (page - 1) * ITEMS_PER_PAGE; 
//   const end = start + ITEMS_PER_PAGE; 
//   const pageItems = products.slice(start, end); 

//   pageItems.forEach(p => { 
//     const el = document.createElement("div"); 

//     el.className = "product-card"; 
//     el.innerHTML = ` 
//       <div class="img-container"> 
//         <img src="${p.imageUrl}" alt="Product photo"> 
//       </div> 
//       <div class="product-info"> 
//         <p class="product-info-description">${p.name}</p> 
//         <p class="product-info-price">$${p.price}</p> 
//         <button class="btn">Add To Cart</button> 
//       </div> 
//     `; 
//     container.appendChild(el); 
//   }); 

//   updateResults(products.length, start, end); 
// } 

// // update results div 
// function updateResults(total: number, start: number, end: number) { 
//   const fromEl = document.querySelector("#from")!; 
//   const toEl = document.querySelector("#to")!; 
//   const totalEl = document.querySelector("#total-pages")!; 

//   fromEl.textContent = String(start + 1); 
//   toEl.textContent = String(Math.min(end, total)); 
//   totalEl.textContent = String(total); 
// } 

// // render pagination 
// function renderPagination(totalItems: number) { 
//   const container = document.querySelector(".pagination")!; 
//   container.innerHTML = ""; 
//   const totalPages = Math.ceil(totalItems / ITEMS_PER_PAGE); 

//   // prev button 
//   if (currentPage > 1) { 
//     const prev = document.createElement("button"); 
//     prev.textContent = "Previous"; 
//     prev.onclick = () => changePage(currentPage - 1); 
//     container.appendChild(prev); 
//   } 

//   // pages numbers buttons 
//   for (let i = 1; i <= totalPages; i++) { 
//     const btn = document.createElement("button"); 
//     btn.textContent = String(i); 

//     if (i === currentPage) { 
//       btn.classList.add("active"); 
//     } 

//     btn.onclick = () => changePage(i); 
//     container.appendChild(btn); 
//   } 

//   // next button 
//   if (currentPage < totalPages) { 
//     const next = document.createElement("button"); 
//     next.textContent = "Next"; 
//     next.onclick = () => changePage(currentPage + 1); 
//     container.appendChild(next); 
//   } 
// } 

// function changePage(page: number) {
//   currentPage = page;
//   renderProducts(allProducts, currentPage);
//   renderPagination(allProducts.length);
// }



// // SEARCH
// const searchInput = document.querySelector(".search-input") as HTMLInputElement;

// searchInput.addEventListener("input", () => {
//   const value = searchInput.value.toLowerCase();

//   filteredProducts = allProducts.filter(p =>
//     p.name.toLowerCase().includes(value)
//   );

//   currentPage = 1;
//   renderProducts(filteredProducts, currentPage);
//   renderPagination(filteredProducts.length);
// });

// // SORTING
// const sortSelect = document.querySelector(".sort-select") as HTMLSelectElement;

// sortSelect.addEventListener("change", () => {
//   const value = sortSelect.value;

//   if (value === "price-asc") {
//     filteredProducts.sort((a, b) => a.price - b.price);
//   } else if (value === "price-desc") {
//     filteredProducts.sort((a, b) => b.price - a.price);
//   }

//   renderProducts(filteredProducts, currentPage);
// });