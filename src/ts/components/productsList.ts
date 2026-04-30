import type { Product } from "../types/product.js";
import { createProductCard } from "./productCard.js";

export function renderProductList(
  container: HTMLElement,
  products: Product[],
  type: "add" | "view"
) {
  container.innerHTML = "";

  products.forEach((product) => {
    const card = createProductCard(product, type);
    container.appendChild(card);
  });
}