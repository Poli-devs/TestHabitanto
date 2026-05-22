import type { Cart } from "../../../domain/models/Cart";
import type { CartRepository } from "../../../domain/repositories/CartRepository";

export class GetCartsUseCase {
  private cartRepository: CartRepository;
  constructor(cartRepository: CartRepository) {
    this.cartRepository = cartRepository;
  }

  async execute(): Promise<Cart[]> {
    return this.cartRepository.getCarts();
  }
}
