/**
 * Servicio de Productos
 * Maneja todas las operaciones relacionadas con productos, variantes y categorías
 */

import { apiClient } from '../lib/api-client';
import { API_ENDPOINTS } from '../config/api.config';
import { Product, ProductVariant, Category } from '../types';

export interface ProductResponse {
  id: string;
  name: string;
  description: string;
  categoryId: string;
  unitOfMeasure: string;
  hasVariants: boolean;
  isActive: boolean;
  imageUrl: string;
  variants: ProductVariant[];
  createdAt: string;
}

export interface CategoryResponse {
  id: string;
  name: string;
  description: string;
  parentId?: string;
  isActive: boolean;
  displayOrder: number;
}

class ProductService {
  /**
   * Obtener todos los productos con sus variantes
   */
  async getAllProducts(): Promise<Product[]> {
    try {
      const response = await apiClient.get<ProductResponse[]>(API_ENDPOINTS.products.getAll);
      
      // Transformar la respuesta del backend al formato del frontend
      return response.map(product => ({
        ...product,
        createdAt: new Date(product.createdAt),
      }));
    } catch (error) {
      console.error('Error al obtener productos:', error);
      throw error;
    }
  }

  /**
   * Obtener un producto por ID
   */
  async getProductById(id: string): Promise<Product | null> {
    try {
      const response = await apiClient.get<ProductResponse>(API_ENDPOINTS.products.getById(id));
      
      return {
        ...response,
        createdAt: new Date(response.createdAt),
      };
    } catch (error) {
      console.error(`Error al obtener producto ${id}:`, error);
      return null;
    }
  }

  /**
   * Crear un nuevo producto
   */
  async createProduct(product: Omit<Product, 'id' | 'createdAt'>): Promise<Product> {
    try {
      const response = await apiClient.post<ProductResponse>(
        API_ENDPOINTS.products.create,
        product
      );
      
      return {
        ...response,
        createdAt: new Date(response.createdAt),
      };
    } catch (error) {
      console.error('Error al crear producto:', error);
      throw error;
    }
  }

  /**
   * Actualizar un producto existente
   */
  async updateProduct(id: string, product: Partial<Product>): Promise<Product> {
    try {
      const response = await apiClient.put<ProductResponse>(
        API_ENDPOINTS.products.update(id),
        product
      );
      
      return {
        ...response,
        createdAt: new Date(response.createdAt),
      };
    } catch (error) {
      console.error(`Error al actualizar producto ${id}:`, error);
      throw error;
    }
  }

  /**
   * Eliminar un producto
   */
  async deleteProduct(id: string): Promise<void> {
    try {
      await apiClient.delete(API_ENDPOINTS.products.delete(id));
    } catch (error) {
      console.error(`Error al eliminar producto ${id}:`, error);
      throw error;
    }
  }

  /**
   * Obtener todas las categorías
   */
  async getAllCategories(): Promise<Category[]> {
    try {
      return await apiClient.get<Category[]>(API_ENDPOINTS.categories.getAll);
    } catch (error) {
      console.error('Error al obtener categorías:', error);
      throw error;
    }
  }

  /**
   * Obtener una categoría por ID
   */
  async getCategoryById(id: string): Promise<Category | null> {
    try {
      return await apiClient.get<Category>(API_ENDPOINTS.categories.getById(id));
    } catch (error) {
      console.error(`Error al obtener categoría ${id}:`, error);
      return null;
    }
  }

  /**
   * Crear una nueva categoría
   */
  async createCategory(category: Omit<Category, 'id'>): Promise<Category> {
    try {
      return await apiClient.post<Category>(
        API_ENDPOINTS.categories.create,
        category
      );
    } catch (error) {
      console.error('Error al crear categoría:', error);
      throw error;
    }
  }

  /**
   * Actualizar una categoría existente
   */
  async updateCategory(id: string, category: Partial<Category>): Promise<Category> {
    try {
      return await apiClient.put<Category>(
        API_ENDPOINTS.categories.update(id),
        category
      );
    } catch (error) {
      console.error(`Error al actualizar categoría ${id}:`, error);
      throw error;
    }
  }

  /**
   * Eliminar una categoría
   */
  async deleteCategory(id: string): Promise<void> {
    try {
      await apiClient.delete(API_ENDPOINTS.categories.delete(id));
    } catch (error) {
      console.error(`Error al eliminar categoría ${id}:`, error);
      throw error;
    }
  }
}

// Exportar instancia singleton
export const productService = new ProductService();
