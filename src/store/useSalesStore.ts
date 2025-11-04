import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Sale } from '../types';
import { mockSales } from '../data/mockData';

interface SalesStore {
  sales: Sale[];
  
  addSale: (sale: Sale) => void;
  getSaleById: (id: string) => Sale | undefined;
  getSalesToday: () => Sale[];
  getTotalSalesToday: () => number;
  getTransactionsToday: () => number;
}

export const useSalesStore = create<SalesStore>()(
  persist(
    (set, get) => ({
      sales: mockSales,

      addSale: (sale) =>
        set((state) => ({
          sales: [...state.sales, sale],
        })),

      getSaleById: (id) => get().sales.find((s) => s.id === id),

      getSalesToday: () => {
        const today = new Date().toDateString();
        return get().sales.filter(
          (s) => new Date(s.saleDate).toDateString() === today
        );
      },

      getTotalSalesToday: () => {
        const todaySales = get().getSalesToday();
        return todaySales.reduce((sum, sale) => sum + sale.total, 0);
      },

      getTransactionsToday: () => get().getSalesToday().length,
    }),
    {
      name: 'sales-storage',
    }
  )
);
