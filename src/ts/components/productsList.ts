import type { Product } from "../types/product.js";
import { createProductCard } from "./productCard.js";

export function renderProductList(
  container: HTMLElement,
  products: Product[],
  options: {
    type: "add" | "view";
    onAddToCart?: (product: Product) => void;
  }
) {
  container.innerHTML = "";

  products.forEach((product) => {
    const card = createProductCard(product, options);
    container.appendChild(card);
  });
}