import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { RawMaterial } from '../data/mockData';
import { inventoryService } from '../services/inventory.service';
import { ApiError } from '../lib/api-client';

interface InventoryStore {
  rawMaterials: RawMaterial[];
  isLoading: boolean;
  error: string | null;
  isBackendAvailable: boolean;
  
  // Acciones de API
  fetchRawMaterials: () => Promise<void>;
  fetchLowStockMaterials: () => Promise<RawMaterial[]>;
  
  // Acciones locales
  addRawMaterial: (material: RawMaterial) => void;
  updateRawMaterial: (id: string, material: Partial<RawMaterial>) => void;
  deleteRawMaterial: (id: string) => void;
  getRawMaterialById: (id: string) => RawMaterial | undefined;
  updateStock: (id: string, quantity: number) => void;
  getLowStockMaterials: () => RawMaterial[];
  
  // Utilidades
  setError: (error: string | null) => void;
  clearError: () => void;
}

export const useInventoryStore = create<InventoryStore>()(
  persist(
    (set, get) => ({
      rawMaterials: [],
      isLoading: false,
      error: null as string | null,
      isBackendAvailable: true,

      fetchRawMaterials: async () => {
        set({ isLoading: true, error: null });
        try {
          const materials = await inventoryService.getAllRawMaterials();
          set({ 
            rawMaterials: materials,
            isBackendAvailable: true,
            error: null
          });
        } catch (error) {
          const errorMessage = error instanceof ApiError 
            ? error.message 
            : 'No se pudo conectar con el servidor. Por favor, intente más tarde.';
          
          console.error('Error al cargar el inventario:', error);
          set({ 
            rawMaterials: [],
            isBackendAvailable: false,
            error: errorMessage
          });
        } finally {
          set(state => ({ ...state, isLoading: false }));
        }
      },

      fetchLowStockMaterials: async () => {
        try {
          return await inventoryService.getLowStockMaterials();
        } catch (error) {
          console.error('Error fetching low stock materials:', error);
          // Fallback a cálculo local
          return get().rawMaterials.filter((m) => m.stock <= m.minStock);
        }
      },

      addRawMaterial: (material) =>
        set((state) => ({
          rawMaterials: [...state.rawMaterials, material],
        })),

      updateRawMaterial: (id, updatedMaterial) =>
        set((state) => ({
          rawMaterials: state.rawMaterials.map((m) =>
            m.id === id ? { ...m, ...updatedMaterial } : m
          ),
        })),

      deleteRawMaterial: (id) =>
        set((state) => ({
          rawMaterials: state.rawMaterials.filter((m) => m.id !== id),
        })),

      getRawMaterialById: (id) => get().rawMaterials.find((m) => m.id === id),

      updateStock: (id, quantity) =>
        set((state) => ({
          rawMaterials: state.rawMaterials.map((m) =>
            m.id === id ? { ...m, stock: m.stock + quantity } : m
          ),
        })),

      getLowStockMaterials: () =>
        get().rawMaterials.filter((m) => m.stock <= m.minStock),

      setError: (error) => set({ error }),
      
      clearError: () => set({ error: null }),
    }),
    {
      name: 'inventory-storage',
    }
  )
);
