import {Product} from "../types/product.js";

let productsCache: Product[] | null = null;

export async function loadProducts(): Promise<Product[]> {
  if (productsCache !== null) return productsCache;

  const res = await fetch('/src/assets/data.json');

  if (!res.ok) {
    throw new Error('Failed to load products');
  }

  const json: { data: Product[] } = await res.json();
  productsCache = json.data;

  return json.data;
}