import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Product, ProductVariant } from '../types';
import { productService } from '../services/product.service';
import { ApiError } from '../lib/api-client';

interface ProductStore {
  products: Product[];
  variants: ProductVariant[];
  isLoading: boolean;
  error: string | null;
  isBackendAvailable: boolean;

  // Acciones de productos
  fetchProducts: () => Promise<void>;
  addProduct: (product: Product) => void;
  updateProduct: (id: string, product: Partial<Product>) => void;
  deleteProduct: (id: string) => void;
  getProductById: (id: string) => Product | undefined;

  // Acciones de variantes
  addVariant: (variant: ProductVariant) => void;
  updateVariant: (id: string, variant: Partial<ProductVariant>) => void;
  deleteVariant: (id: string) => void;
  getVariantsByProductId: (productId: string) => ProductVariant[];

  // Utilidades
  setError: (error: string | null) => void;
  clearError: () => void;
}

export const useProductStore = create<ProductStore>()(
  persist(
    (set, get) => ({
      products: [],
      variants: [],
      isLoading: false,
      error: null as string | null,
      isBackendAvailable: true,

      fetchProducts: async () => {
        set({ isLoading: true, error: null });
        try {
          const products = await productService.getAllProducts();
          // Extraer variantes de los productos
          const variants = products.flatMap(p => p.variants || []);
          
          set({ 
            products,
            variants,
            isBackendAvailable: true,
            error: null
          });
        } catch (error) {
          const errorMessage = error instanceof ApiError 
            ? error.message 
            : 'No se pudo conectar con el servidor. Por favor, intente más tarde.';
          
          console.error('Error al cargar productos:', error);
          set({ 
            products: [], 
            variants: [],
            isBackendAvailable: false,
            error: errorMessage
          });
        } finally {
          set(state => ({ ...state, isLoading: false }));
          
          // No usamos datos mock, dejamos los arrays vacíos
        }
      },

      addProduct: (product) =>
        set((state) => ({
          products: [...state.products, product],
        })),

      updateProduct: (id, updatedProduct) =>
        set((state) => ({
          products: state.products.map((p) =>
            p.id === id ? { ...p, ...updatedProduct } : p
          ),
        })),

      deleteProduct: (id) =>
        set((state) => ({
          products: state.products.filter((p) => p.id !== id),
          variants: state.variants.filter((v) => v.productId !== id),
        })),

      getProductById: (id) => get().products.find((p) => p.id === id),

      addVariant: (variant) =>
        set((state) => ({
          variants: [...state.variants, variant],
        })),

      updateVariant: (id, updatedVariant) =>
        set((state) => ({
          variants: state.variants.map((v) =>
            v.id === id ? { ...v, ...updatedVariant } : v
          ),
        })),

      deleteVariant: (id) =>
        set((state) => ({
          variants: state.variants.filter((v) => v.id !== id),
        })),

      getVariantsByProductId: (productId) =>
        get().variants.filter((v) => v.productId === productId),

      setError: (error) => set({ error }),
      
      clearError: () => set({ error: null }),
    }),
    {
      name: 'product-storage',
    }
  )
);
