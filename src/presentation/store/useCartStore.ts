import { create } from 'zustand';
import type { Cart } from '../../domain/models/Cart';
import { CartRepositoryImpl } from '../../infrastructure/repositories/CartRepositoryImpl';
import { GetUserCartsUseCase } from '../../application/useCases/carts/GetUserCarts';
import { AddCartUseCase } from '../../application/useCases/carts/AddCart';
import { UpdateCartUseCase } from '../../application/useCases/carts/UpdateCart';
import { DeleteCartUseCase } from '../../application/useCases/carts/DeleteCart';
import { useAuthStore } from './useAuthStore';

interface CartState {
  cart: Cart | null;
  isLoading: boolean;
  error: string | null;
  fetchUserCart: (userId: number) => Promise<void>;
  addToCart: (productId: number, quantity?: number) => Promise<void>;
  clearCart: () => Promise<void>;
}

const cartRepository = new CartRepositoryImpl();
const getUserCartsUseCase = new GetUserCartsUseCase(cartRepository);
const addCartUseCase = new AddCartUseCase(cartRepository);
const updateCartUseCase = new UpdateCartUseCase(cartRepository);
const deleteCartUseCase = new DeleteCartUseCase(cartRepository);

export const useCartStore = create<CartState>((set, get) => ({
  cart: null,
  isLoading: false,
  error: null,
  
  fetchUserCart: async (userId: number) => {
    set({ isLoading: true, error: null });
    try {
      const carts = await getUserCartsUseCase.execute(userId);
      // FakeStore retorna un array de carritos por usuario
      set({ cart: carts.length > 0 ? carts[0] : null, isLoading: false });
    } catch (error: unknown) {
      if (error instanceof Error) {
        set({ error: error.message, isLoading: false });
      } else {
        set({ error: 'Error al obtener el carrito', isLoading: false });
      }
    }
  },

  addToCart: async (productId: number, quantity = 1) => {
    set({ isLoading: true, error: null });
    const { cart } = get();
    const userId = useAuthStore.getState().user?.id;
    
    if (!userId) {
      set({ error: 'Usuario no autenticado', isLoading: false });
      return;
    }

    try {
      const today = new Date().toISOString().split('T')[0];
      
      if (!cart) {
        // Crear carrito nuevo (POST)
        const newCartData = {
          userId,
          date: today,
          products: [{ productId, quantity }]
        };
        const newCart = await addCartUseCase.execute(newCartData);
        set({ cart: newCart, isLoading: false });
      } else {
        // Actualizar carrito existente (PUT/PATCH)
        const existingProductIndex = cart.products.findIndex(p => p.productId === productId);
        const updatedProducts = [...cart.products];
        
        if (existingProductIndex >= 0) {
          updatedProducts[existingProductIndex].quantity += quantity;
        } else {
          updatedProducts.push({ productId, quantity });
        }

        const updatedCart = await updateCartUseCase.execute(cart.id, {
          date: today,
          products: updatedProducts
        });
        set({ cart: updatedCart, isLoading: false });
      }
    } catch (error: unknown) {
      if (error instanceof Error) {
        set({ error: error.message, isLoading: false });
      } else {
        set({ error: 'Error al agregar al carrito', isLoading: false });
      }
    }
  },

  clearCart: async () => {
    set({ isLoading: true, error: null });
    const { cart } = get();
    
    if (!cart) return;

    try {
      await deleteCartUseCase.execute(cart.id); // DELETE
      set({ cart: null, isLoading: false });
    } catch (error: unknown) {
      if (error instanceof Error) {
        set({ error: error.message, isLoading: false });
      } else {
        set({ error: 'Error al eliminar el carrito', isLoading: false });
      }
    }
  }
}));
