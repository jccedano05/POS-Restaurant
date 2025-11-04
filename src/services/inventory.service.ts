/**
 * Servicio de Inventario
 * Maneja todas las operaciones relacionadas con insumos y materias primas
 */

import { apiClient } from '../lib/api-client';
import { API_ENDPOINTS } from '../config/api.config';
import { RawMaterial } from '../data/mockData';

class InventoryService {
  /**
   * Obtener todos los insumos/materias primas
   */
  async getAllRawMaterials(): Promise<RawMaterial[]> {
    try {
      return await apiClient.get<RawMaterial[]>(
        API_ENDPOINTS.inventory.rawMaterials.getAll
      );
    } catch (error) {
      console.error('Error al obtener insumos:', error);
      throw error;
    }
  }

  /**
   * Obtener un insumo por ID
   */
  async getRawMaterialById(id: string): Promise<RawMaterial | null> {
    try {
      return await apiClient.get<RawMaterial>(
        API_ENDPOINTS.inventory.rawMaterials.getById(id)
      );
    } catch (error) {
      console.error(`Error al obtener insumo ${id}:`, error);
      return null;
    }
  }

  /**
   * Obtener insumos con stock bajo
   */
  async getLowStockMaterials(): Promise<RawMaterial[]> {
    try {
      return await apiClient.get<RawMaterial[]>(
        API_ENDPOINTS.inventory.rawMaterials.getLowStock
      );
    } catch (error) {
      console.error('Error al obtener insumos con stock bajo:', error);
      throw error;
    }
  }

  /**
   * Obtener insumos por categoría
   */
  async getRawMaterialsByCategory(category: string): Promise<RawMaterial[]> {
    try {
      return await apiClient.get<RawMaterial[]>(
        API_ENDPOINTS.inventory.rawMaterials.getByCategory(category)
      );
    } catch (error) {
      console.error(`Error al obtener insumos de categoría ${category}:`, error);
      throw error;
    }
  }

  /**
   * Crear un nuevo insumo
   */
  async createRawMaterial(material: Omit<RawMaterial, 'id'>): Promise<RawMaterial> {
    try {
      return await apiClient.post<RawMaterial>(
        API_ENDPOINTS.inventory.rawMaterials.create,
        material
      );
    } catch (error) {
      console.error('Error al crear insumo:', error);
      throw error;
    }
  }

  /**
   * Actualizar un insumo existente
   */
  async updateRawMaterial(id: string, material: Partial<RawMaterial>): Promise<RawMaterial> {
    try {
      return await apiClient.put<RawMaterial>(
        API_ENDPOINTS.inventory.rawMaterials.update(id),
        material
      );
    } catch (error) {
      console.error(`Error al actualizar insumo ${id}:`, error);
      throw error;
    }
  }

  /**
   * Eliminar un insumo
   */
  async deleteRawMaterial(id: string): Promise<void> {
    try {
      await apiClient.delete(API_ENDPOINTS.inventory.rawMaterials.delete(id));
    } catch (error) {
      console.error(`Error al eliminar insumo ${id}:`, error);
      throw error;
    }
  }

  /**
   * Actualizar el stock de un insumo
   */
  async updateStock(id: string, quantity: number): Promise<RawMaterial> {
    try {
      // Primero obtener el insumo actual
      const material = await this.getRawMaterialById(id);
      
      if (!material) {
        throw new Error(`Insumo ${id} no encontrado`);
      }

      // Actualizar el stock
      const newStock = material.stock + quantity;
      
      return await this.updateRawMaterial(id, { stock: newStock });
    } catch (error) {
      console.error(`Error al actualizar stock del insumo ${id}:`, error);
      throw error;
    }
  }
}

// Exportar instancia singleton
export const inventoryService = new InventoryService();
