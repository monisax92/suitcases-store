import type {Product} from "../types/product.js";

export function getRandomProducts(products: Product[], count: number): Product[] {
  const max = Math.min(count, products.length);

  if (max > products.length / 2) {
    const shuffled = [...products].sort(() => Math.random() - 0.5);
    return shuffled.slice(0, max);
  }

  const result: Product[] = [];
  const usedIndexes = new Set<number>();

  while (result.length < max) {
    const randomIndex = Math.floor(Math.random() * products.length);

    if (usedIndexes.has(randomIndex)) continue;

    usedIndexes.add(randomIndex);
    result.push(products[randomIndex]);
  }

  return result;
}