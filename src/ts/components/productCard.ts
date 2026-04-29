import type {Product} from "../types/product.js";

export function createProductCard(
  product: Product,
  options: {
    type: "add" | "view";
    onAddToCart?: (product: Product) => void;
  }
) {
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
  const img = el.querySelector("img")!;

  const goToProduct = () => {
    window.location.href = `html/product-details.html?id=${product.id}`;
  };

  if (options.type === "view") {
    button.textContent = "View Product";
    button.addEventListener("click", goToProduct);
  }

  if (options.type === "add") {
    button.textContent = "Add To Cart";

    button.addEventListener("click", () => {
      options.onAddToCart?.(product);
    });

    img.addEventListener("click", goToProduct);
    img.style.cursor = "pointer";
  }

  return el;
}