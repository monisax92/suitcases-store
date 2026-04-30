import { loadProducts } from "./data/products.js";
import {cart} from "./core/Cart.js";
import { Product } from "./types/product.js";
import {getRandomProducts} from "./utils/getRandomProducts.js";
import { renderProductList } from "./components/productsList.js";

export async function initProductPage() {
  const productId = getProductIdFromURL();
  const productData = await getProductData(productId);

  renderSpecificProductPage(productData);

  if (productData) {
    initAddToCart(productData);
  }

  initQuantityControls();
  initYouMayAlsoLike(productData);

  initTabs();
  initReviewForm();
}



function getProductIdFromURL(): string | null { 
  const params: URLSearchParams = new URLSearchParams(window.location.search); 
  
  return params.get("id"); 
} 

async function getProductData(id: string | null): Promise<Product | null> {
  if (!id) return null; 

  const products = await loadProducts(); 
  const product = products.find(p => p.id === id); 

  return product || null;
}

function renderNotFound(container: Element) {
  container.querySelector(".product-name")!.textContent = "Product not found";
  container.querySelector(".product-price span")!.textContent = "0";
  container.querySelector(".product-photos-main img")!
    .setAttribute("src", "/src/assets/placeholder.svg");
}

function renderSpecificProductPage (productData: Product | null) {
  const container = document.querySelector("article.product-details");

  if (!container) return;

  if(!productData) {
    renderNotFound(container);
    return;
  }

  container.querySelector(".product-name")!.textContent = productData.name; 
  container.querySelector(".product-price span")!.textContent = String(productData.price); 
  container.querySelector(".product-photos-main img")!.setAttribute("src", productData.imageUrl); 
}

function initQuantityControls() {
  const decreaseBtn = document.querySelector<HTMLButtonElement>(".decrease");
  const increaseBtn = document.querySelector<HTMLButtonElement>(".increase");
  const quantityEl = document.querySelector<HTMLElement>(".quantity");

  if (!decreaseBtn || !increaseBtn || !quantityEl) return;

  let quantity = 1;

  const updateUI = () => {
    quantityEl.textContent = String(quantity);
    decreaseBtn.disabled = quantity === 1;
  };

  decreaseBtn.addEventListener("click", (e) => {
    e.preventDefault();

    if (quantity > 1) {
      quantity--;
      updateUI();
    }
  });

  increaseBtn.addEventListener("click", (e) => {
    e.preventDefault();
    quantity++;
    updateUI();
  });

  updateUI(); //initial display
}

function initAddToCart(product: Product) {
  const form = document.querySelector(".add-product-form");

  if (!form) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const quantity = Number(
      document.querySelector(".quantity")?.textContent || 1
    );

    const size = (document.querySelector("#size") as HTMLSelectElement)?.value;
    const color = (document.querySelector("#color") as HTMLSelectElement)?.value;

    for (let i = 0; i < quantity; i++) {
      cart.addProduct(product, size, color);
    }
  });
}

function initTabs() {
  const tabs = document.querySelectorAll<HTMLLIElement>(".tabs li");
  const panels = document.querySelectorAll<HTMLElement>(".tab-panel");

  if (!tabs.length || !panels.length) return;

  tabs.forEach(tab => {
    tab.addEventListener("click", () => {
      const target = tab.getAttribute("data-tab");

      tabs.forEach(t => t.classList.remove("active"));
      tab.classList.add("active");

      panels.forEach(p => p.classList.remove("active"));
      if (target) {
        document.getElementById(target)?.classList.add("active");
      }
    });
  });
}

function initReviewForm() {
  const form = document.querySelector<HTMLFormElement>(".review-form");
  const successMsg = document.querySelector<HTMLElement>(".form-message--success");
  const errorMsg = document.querySelector<HTMLElement>(".form-message--error");

  if (!form || !successMsg || !errorMsg) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const isSuccess = true; // fake success

    successMsg.classList.remove("is-visible");
    errorMsg.classList.remove("is-visible");

    if (isSuccess) {
      successMsg.classList.add("is-visible");
      form.reset();
    } else {
      errorMsg.classList.add("is-visible");
    }
  });
}

async function initYouMayAlsoLike(currentProduct: Product | null) {
  const container = document.querySelector<HTMLElement>(
    ".may_like .cards-group"
  );

  if (!container || !currentProduct) return;

  const products = await loadProducts();

  const filtered = products.filter(p => p.id !== currentProduct.id);

  const randomProducts = getRandomProducts(filtered, 4);

  renderProductList(container, randomProducts, "add");
}