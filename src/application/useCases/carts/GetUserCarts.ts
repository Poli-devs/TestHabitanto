import type { Cart } from "../../../domain/models/Cart";
import type { CartRepository } from "../../../domain/repositories/CartRepository";

export class GetUserCartsUseCase {
  private cartRepository: CartRepository;
  constructor(cartRepository: CartRepository) {
    this.cartRepository = cartRepository;
  }

  async execute(userId: number): Promise<Cart[]> {
    return this.cartRepository.getUserCarts(userId);
  }
}
