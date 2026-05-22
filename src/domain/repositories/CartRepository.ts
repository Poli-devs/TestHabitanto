import type { Cart } from "../models/Cart";

export interface CartRepository {
  getCarts(): Promise<Cart[]>;
  getCartById(id: number): Promise<Cart>;
  getUserCarts(userId: number): Promise<Cart[]>;
  addCart(cart: Omit<Cart, "id">): Promise<Cart>;
  updateCart(id: number, cart: Partial<Omit<Cart, "id">>): Promise<Cart>;
  deleteCart(id: number): Promise<Cart>;
}
