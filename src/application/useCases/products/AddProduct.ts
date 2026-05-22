import type { Product } from "../../../domain/models/Product";
import type { ProductRepository } from "../../../domain/repositories/ProductRepository";

export class AddProductUseCase {
  private productRepository: ProductRepository;
  constructor(productRepository: ProductRepository) {
    this.productRepository = productRepository;
  }

  async execute(product: Omit<Product, "id">): Promise<Product> {
    return this.productRepository.addProduct(product);
  }
}
