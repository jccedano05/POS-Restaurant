/**
 * Configuración centralizada de la API
 */

export const API_CONFIG = {
  baseURL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080/api',
  timeout: parseInt(import.meta.env.VITE_API_TIMEOUT || '10000'),
  headers: {
    'Content-Type': 'application/json',
  },
};

export const API_ENDPOINTS = {
  // Productos
  products: {
    getAll: '/products',
    getById: (id: string) => `/products/${id}`,
    create: '/products',
    update: (id: string) => `/products/${id}`,
    delete: (id: string) => `/products/${id}`,
  },
  
  // Categorías
  categories: {
    getAll: '/products/categories',
    getById: (id: string) => `/products/categories/${id}`,
    create: '/products/categories',
    update: (id: string) => `/products/categories/${id}`,
    delete: (id: string) => `/products/categories/${id}`,
  },
  
  // Inventario
  inventory: {
    rawMaterials: {
      getAll: '/inventory/raw-materials',
      getById: (id: string) => `/inventory/raw-materials/${id}`,
      getLowStock: '/inventory/raw-materials/low-stock',
      getByCategory: (category: string) => `/inventory/raw-materials/category/${category}`,
      create: '/inventory/raw-materials',
      update: (id: string) => `/inventory/raw-materials/${id}`,
      delete: (id: string) => `/inventory/raw-materials/${id}`,
    },
  },
};
