import type {Product} from "../types/product.js";
import {cart} from "../core/Cart.js";

export function createProductCard(product: Product, type: "add" | "view") {
  const el = document.createElement("div");
  el.className = "product-card";

  el.innerHTML = `
    <div class="img-container">
      <img src="${product.imageUrl}" alt="Product photo">
      ${product.salesStatus ? `<div class="product-tag">SALE</div>` : ""}
    </div>
    <div class="product-info">
      <p class="product-info-description">${product.name}</p>
      <p class="product-info-price">$<span>${product.price}</span></p>
      <button class="btn"></button>
    </div>
  `;

  const button = el.querySelector("button")!;

  const goToProduct = () => {
    window.location.href = `/src/html/product-details.html?id=${product.id}`;
  };

  if (type === "view") {
    button.textContent = "View Product";
    button.addEventListener("click", goToProduct);
  }

  if (type === "add") {
    button.textContent = "Add To Cart";
    button.style.cursor = "default";

    button.addEventListener("click", (e) => {
      e.stopPropagation();

      cart.addProduct(product, "", "");
    });

    el.addEventListener("click", goToProduct);
    el.style.cursor = "pointer";
  }

  return el;
}