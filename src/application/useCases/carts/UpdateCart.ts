import type { Cart } from "../../../domain/models/Cart";
import type { CartRepository } from "../../../domain/repositories/CartRepository";

export class UpdateCartUseCase {
  private cartRepository: CartRepository;
  constructor(cartRepository: CartRepository) {
    this.cartRepository = cartRepository;
  }

  async execute(id: number, cart: Partial<Omit<Cart, "id">>): Promise<Cart> {
    return this.cartRepository.updateCart(id, cart);
  }
}
