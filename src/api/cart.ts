import type { CartItem } from "../types";

type NewCartItem = Omit<CartItem, "id">;

let cart: CartItem[] = [];

export async function fetchCart(): Promise<CartItem[]> {
  return cart;
}

export async function addCartItem(item: NewCartItem): Promise<void> {
  const existingItem = cart.find(c => c.productId === item.productId);
  if (existingItem) {
    existingItem.quantity += item.quantity;
  } else {
    cart.push({ ...item, id: Date.now() });
  }
}

export async function updateCartItem(id: number, quantity: number): Promise<void> {
  cart = cart.map(c => c.id === id ? { ...c, quantity } : c);
}

export async function deleteCartItem(id: number): Promise<void> {
  cart = cart.filter(c => c.id !== id);
}
