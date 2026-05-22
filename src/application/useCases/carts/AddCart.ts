import type { Cart } from "../../../domain/models/Cart";
import type { CartRepository } from "../../../domain/repositories/CartRepository";

export class AddCartUseCase {
  private cartRepository: CartRepository;
  constructor(cartRepository: CartRepository) {
    this.cartRepository = cartRepository;
  }

  async execute(cart: Omit<Cart, "id">): Promise<Cart> {
    return this.cartRepository.addCart(cart);
  }
}
