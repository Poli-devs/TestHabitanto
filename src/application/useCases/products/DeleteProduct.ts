import type { Product } from "../../../domain/models/Product";
import type { ProductRepository } from "../../../domain/repositories/ProductRepository";

export class DeleteProductUseCase {
  private productRepository: ProductRepository;
  constructor(productRepository: ProductRepository) {
    this.productRepository = productRepository;
  }

  async execute(id: number): Promise<Product> {
    return this.productRepository.deleteProduct(id);
  }
}
