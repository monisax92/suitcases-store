import { loadProducts } from "./data/products.js";
import { renderProductList } from "./components/productsList.js";

export function initHomePage() {
  initSelectedProducts();
  initNewProducts();
}

async function initSelectedProducts() {
  const container = document.querySelector<HTMLElement>(".selected-products .cards-group");

  if (!container) return;

  const products = await loadProducts();

  const selected = products.filter(p =>
    p.blocks && p.blocks.indexOf("Selected Products") !== -1
  );

  renderProductList(container, selected, {
    type: "add",
    // onAddToCart: (product) => {
      // cart.addProduct(product);
      // updateCartCounter(cart.getCount());
    // }
  });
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

  renderProductList(container, newProducts, {
    type: "view"
  });
}