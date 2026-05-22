import type { Product } from "../models/Product";

export interface ProductRepository {
  getProducts(): Promise<Product[]>;
  getProductById(id: number): Promise<Product>;
  addProduct(product: Omit<Product, "id">): Promise<Product>;
  updateProduct(id: number, product: Partial<Omit<Product, "id">>): Promise<Product>;
  deleteProduct(id: number): Promise<Product>;
}
