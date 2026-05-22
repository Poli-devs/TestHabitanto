import { create } from 'zustand';
import type { Product } from '../../domain/models/Product';
import { ProductRepositoryImpl } from '../../infrastructure/repositories/ProductRepositoryImpl';
import { GetProductsUseCase } from '../../application/useCases/products/GetProducts';
import { AddProductUseCase } from '../../application/useCases/products/AddProduct';
import { UpdateProductUseCase } from '../../application/useCases/products/UpdateProduct';
import { DeleteProductUseCase } from '../../application/useCases/products/DeleteProduct';

interface ProductState {
  products: Product[];
  isLoading: boolean;
  error: string | null;
  fetchProducts: () => Promise<void>;
  addProduct: (product: Omit<Product, "id">) => Promise<void>;
  updateProduct: (id: number, product: Partial<Omit<Product, "id">>) => Promise<void>;
  deleteProduct: (id: number) => Promise<void>;
}

const productRepository = new ProductRepositoryImpl();
const getProductsUseCase = new GetProductsUseCase(productRepository);
const addProductUseCase = new AddProductUseCase(productRepository);
const updateProductUseCase = new UpdateProductUseCase(productRepository);
const deleteProductUseCase = new DeleteProductUseCase(productRepository);

export const useProductStore = create<ProductState>((set, get) => ({
  products: [],
  isLoading: false,
  error: null,
  
  fetchProducts: async () => {
    const { products } = get();
    // Como FakeStore API no guarda realmente los POST/PUT/DELETE,
    // evitamos volver a hacer GET si ya tenemos productos locales,
    // de lo contrario, la API sobrescribiría nuestros cambios.
    if (products.length > 0) return;

    set({ isLoading: true, error: null });
    try {
      const fetchedProducts = await getProductsUseCase.execute();
      set({ products: fetchedProducts, isLoading: false });
    } catch (error: unknown) {
      if (error instanceof Error) {
        set({ error: error.message, isLoading: false });
      } else {
        set({ error: 'Error fetching products', isLoading: false });
      }
    }
  },

  addProduct: async (productData) => {
    set({ isLoading: true, error: null });
    try {
      const newProduct = await addProductUseCase.execute(productData);
      set((state) => ({ 
        products: [newProduct, ...state.products], 
        isLoading: false 
      }));
    } catch (error: unknown) {
      if (error instanceof Error) {
        set({ error: error.message, isLoading: false });
      } else {
        set({ error: 'Error adding product', isLoading: false });
      }
    }
  },

  updateProduct: async (id, productData) => {
    set({ isLoading: true, error: null });
    try {
      const updatedProduct = await updateProductUseCase.execute(id, productData);
      set((state) => ({
        products: state.products.map(p => p.id === id ? { ...p, ...updatedProduct } : p),
        isLoading: false
      }));
    } catch (error: unknown) {
      if (error instanceof Error) {
        set({ error: error.message, isLoading: false });
      } else {
        set({ error: 'Error updating product', isLoading: false });
      }
    }
  },

  deleteProduct: async (id) => {
    set({ isLoading: true, error: null });
    try {
      await deleteProductUseCase.execute(id);
      set((state) => ({
        products: state.products.filter(p => p.id !== id),
        isLoading: false
      }));
    } catch (error: unknown) {
      if (error instanceof Error) {
        set({ error: error.message, isLoading: false });
      } else {
        set({ error: 'Error deleting product', isLoading: false });
      }
    }
  }
}));
