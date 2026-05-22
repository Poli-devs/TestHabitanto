import type { Cart } from "../../../domain/models/Cart";
import type { CartRepository } from "../../../domain/repositories/CartRepository";

export class DeleteCartUseCase {
  private cartRepository: CartRepository;
  constructor(cartRepository: CartRepository) {
    this.cartRepository = cartRepository;
  }

  async execute(id: number): Promise<Cart> {
    return this.cartRepository.deleteCart(id);
  }
}
