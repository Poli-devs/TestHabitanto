import type { ProductRepository } from "../../domain/repositories/ProductRepository";
import type { Product } from "../../domain/models/Product";
import { FakeStoreApi } from "../api/FakeStoreApi";

export class ProductRepositoryImpl implements ProductRepository {
  async getProducts(): Promise<Product[]> {
    return FakeStoreApi.get<Product[]>("/products");
  }

  async getProductById(id: number): Promise<Product> {
    return FakeStoreApi.get<Product>(`/products/${id}`);
  }

  async addProduct(product: Omit<Product, "id">): Promise<Product> {
    return FakeStoreApi.post<Product>("/products", product);
  }

  async updateProduct(id: number, product: Partial<Omit<Product, "id">>): Promise<Product> {
    return FakeStoreApi.put<Product>(`/products/${id}`, product);
  }

  async deleteProduct(id: number): Promise<Product> {
    return FakeStoreApi.delete<Product>(`/products/${id}`);
  }
}
