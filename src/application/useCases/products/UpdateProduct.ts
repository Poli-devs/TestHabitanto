import type { Product } from "../../../domain/models/Product";
import type { ProductRepository } from "../../../domain/repositories/ProductRepository";

export class UpdateProductUseCase {
  private productRepository: ProductRepository;
  constructor(productRepository: ProductRepository) {
    this.productRepository = productRepository;
  }

  async execute(id: number, product: Partial<Omit<Product, "id">>): Promise<Product> {
    return this.productRepository.updateProduct(id, product);
  }
}
