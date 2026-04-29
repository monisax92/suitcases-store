import type {Product} from "../types/product.js";

export function getRandomProducts(products: Product[], count: number): Product[] {
  const result: Product[] = [];
  const usedIndexes = new Set<number>();

  while (result.length < count && result.length < products.length) {
    const randomIndex = Math.floor(Math.random() * products.length);

    if (usedIndexes.has(randomIndex)) continue;

    usedIndexes.add(randomIndex);
    result.push(products[randomIndex]);
  }

  return result;
}