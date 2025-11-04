import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Category } from '../types';
import { mockCategories } from '../data/mockData';
import { productService } from '../services/product.service';
import { ApiError } from '../lib/api-client';

interface CategoryStore {
  categories: Category[];
  isLoading: boolean;
  error: string | null;
  
  // Acciones de API
  fetchCategories: () => Promise<void>;
  
  // Acciones locales
  addCategory: (category: Category) => void;
  updateCategory: (id: string, category: Partial<Category>) => void;
  deleteCategory: (id: string) => void;
  getCategoryById: (id: string) => Category | undefined;
  getMainCategories: () => Category[];
  getSubCategories: (parentId: string) => Category[];
  
  // Utilidades
  setError: (error: string | null) => void;
  clearError: () => void;
}

export const useCategoryStore = create<CategoryStore>()(
  persist(
    (set, get) => ({
      categories: mockCategories,
      isLoading: false,
      error: null,

      fetchCategories: async () => {
        set({ isLoading: true, error: null });
        try {
          const categories = await productService.getAllCategories();
          set({ 
            categories, 
            isLoading: false 
          });
        } catch (error) {
          const errorMessage = error instanceof ApiError 
            ? error.message 
            : 'Error al cargar categorías';
          
          console.error('Error fetching categories:', error);
          set({ 
            error: errorMessage, 
            isLoading: false 
          });
          
          // En caso de error, usar datos mock como fallback
          set({ categories: mockCategories });
        }
      },

      addCategory: (category) =>
        set((state) => ({
          categories: [...state.categories, category],
        })),

      updateCategory: (id, updatedCategory) =>
        set((state) => ({
          categories: state.categories.map((c) =>
            c.id === id ? { ...c, ...updatedCategory } : c
          ),
        })),

      deleteCategory: (id) =>
        set((state) => ({
          categories: state.categories.filter((c) => c.id !== id),
        })),

      getCategoryById: (id) => get().categories.find((c) => c.id === id),

      getMainCategories: () => get().categories.filter((c) => !c.parentId),

      getSubCategories: (parentId) =>
        get().categories.filter((c) => c.parentId === parentId),

      setError: (error) => set({ error }),
      
      clearError: () => set({ error: null }),
    }),
    {
      name: 'category-storage',
    }
  )
);
