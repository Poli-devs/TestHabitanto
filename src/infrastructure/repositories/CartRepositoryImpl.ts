import type { CartRepository } from "../../domain/repositories/CartRepository";
import type { Cart } from "../../domain/models/Cart";
import { FakeStoreApi } from "../api/FakeStoreApi";

export class CartRepositoryImpl implements CartRepository {
  async getCarts(): Promise<Cart[]> {
    return FakeStoreApi.get<Cart[]>("/carts");
  }

  async getCartById(id: number): Promise<Cart> {
    return FakeStoreApi.get<Cart>(`/carts/${id}`);
  }

  async getUserCarts(userId: number): Promise<Cart[]> {
    return FakeStoreApi.get<Cart[]>(`/carts/user/${userId}`);
  }

  async addCart(cart: Omit<Cart, "id">): Promise<Cart> {
    return FakeStoreApi.post<Cart>("/carts", cart);
  }

  async updateCart(id: number, cart: Partial<Omit<Cart, "id">>): Promise<Cart> {
    return FakeStoreApi.put<Cart>(`/carts/${id}`, cart);
  }

  async deleteCart(id: number): Promise<Cart> {
    return FakeStoreApi.delete<Cart>(`/carts/${id}`);
  }
}
