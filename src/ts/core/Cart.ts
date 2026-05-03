import type { CartItem } from "../types/cartItem.js";
import type { Product } from "../types/product.js";

class Cart { 
  private items: CartItem[] = [];
  private readonly listeners: (() => void)[] = [];

  constructor() { 
    this.load(); 
  } 

  addProduct(product: Product, size: string, color: string) {
    //check for merging
    const existing = this.items.find(item =>
      item.product.id === product.id &&
      item.size === size &&
      item.color === color
    );

    if (existing) {
      existing.quantity += 1;
    } else {
      this.items.push({
        product,
        quantity: 1,
        size,
        color
      });
    }

    this.save();
  }

  removeProduct(productId: string, size: string, color: string) {
    this.items = this.items.filter(item =>
      !(
        item.product.id === productId &&
        item.size === size &&
        item.color === color
      )
    );

    this.save();
  }

  updateQuantity(
    productId: string,
    quantity: number,
    size: string,
    color: string) {
    const item = this.items.find(i =>
      i.product.id === productId &&
      i.size === size &&
      i.color === color
    );

    if (!item) return;

    if (quantity <= 0) {
      this.removeProduct(productId, size, color);
      return;
    }

    item.quantity = quantity;
    this.save();
  }

  clear() { 
    this.items = []; 
    this.save(); 
  } 

  getItems() { 
    return this.items; 
  } 

  getCount() { 
    return this.items.reduce((sum, item) => sum + item.quantity, 0);
  } 

  getTotalPrice() {
    return this.items.reduce((sum, item) => {
      return sum + item.product.price * item.quantity;
    }, 0);
  }
  
  setOnChange(callback: () => void) {
    this.listeners.push(callback);
  }

  private save() { 
    localStorage.setItem("cart", JSON.stringify(this.items)); 
    this.listeners.forEach(cb => cb());
  } 

  private load() { 
    const data = localStorage.getItem("cart"); 
    if (data) { 
      this.items = JSON.parse(data); 
    } 
  } 
} 

export const cart = new Cart();