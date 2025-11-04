import { useState, useEffect } from 'react';
import Modal from '../ui/Modal';
import Input from '../ui/Input';
import Button from '../ui/Button';
import { useInventoryStore } from '../../store/useInventoryStore';
import { RawMaterial } from '../../data/mockData';
import { showSuccessAlert } from '../../lib/sweetalert';

interface RawMaterialModalProps {
  isOpen: boolean;
  onClose: () => void;
  materialId?: string;
}

const CATEGORIES = ['Café', 'Lácteos', 'Endulzantes', 'Saborizantes', 'Té', 'Repostería', 'Desechables'];
const UNITS = ['kg', 'litros', 'piezas', 'cajas', 'paquetes', 'gramos', 'ml'];

export default function RawMaterialModal({ isOpen, onClose, materialId }: RawMaterialModalProps) {
  const { rawMaterials, addRawMaterial, updateRawMaterial } = useInventoryStore();
  
  const isEditing = !!materialId;

  const [formData, setFormData] = useState({
    name: '',
    description: '',
    category: 'Café',
    unit: 'kg',
    stock: 0,
    minStock: 0,
    cost: 0,
  });

  useEffect(() => {
    if (isOpen && materialId) {
      const existingMaterial = rawMaterials.find(m => m.id === materialId);
      if (existingMaterial) {
        setFormData({
          name: existingMaterial.name,
          description: existingMaterial.description,
          category: existingMaterial.category,
          unit: existingMaterial.unit,
          stock: existingMaterial.stock,
          minStock: existingMaterial.minStock,
          cost: existingMaterial.cost,
        });
      }
    } else if (isOpen && !materialId) {
      resetForm();
    }
  }, [isOpen, materialId]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (isEditing && materialId) {
      updateRawMaterial(materialId, formData);
    } else {
      const newMaterial: RawMaterial = {
        id: `rm${Date.now()}`,
        ...formData,
      };
      addRawMaterial(newMaterial);
    }

    onClose();
    resetForm();
    
    // Mostrar alert de éxito
    if (isEditing) {
      showSuccessAlert('¡Insumo Actualizado!', 'Los cambios se han guardado correctamente');
    } else {
      showSuccessAlert('¡Insumo Creado!', 'El nuevo insumo se ha agregado al inventario');
    }
  };

  const resetForm = () => {
    setFormData({
      name: '',
      description: '',
      category: 'Café',
      unit: 'kg',
      stock: 0,
      minStock: 0,
      cost: 0,
    });
  };

  const handleClose = () => {
    resetForm();
    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={handleClose} title={isEditing ? 'Editar Insumo' : 'Nuevo Insumo'} size="md">
      <form onSubmit={handleSubmit}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '16px' }}>
          <Input
            label="Nombre del Insumo"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            required
            placeholder="Ej: Café en Grano"
          />
          
          <div>
            <label style={{ display: 'block', fontSize: '14px', fontWeight: '500', color: '#374151', marginBottom: '6px' }}>
              Categoría
            </label>
            <select
              value={formData.category}
              onChange={(e) => setFormData({ ...formData, category: e.target.value })}
              required
              style={{
                width: '100%',
                height: '44px',
                padding: '0 12px',
                border: '1px solid #d1d5db',
                borderRadius: '8px',
                fontSize: '14px',
              }}
            >
              {CATEGORIES.map(cat => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
          </div>
        </div>

        <div style={{ marginBottom: '16px' }}>
          <Input
            label="Descripción"
            value={formData.description}
            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
            placeholder="Descripción del insumo"
          />
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '16px', marginBottom: '16px' }}>
          <Input
            label="Stock Actual"
            type="number"
            value={formData.stock}
            onChange={(e) => setFormData({ ...formData, stock: parseFloat(e.target.value) || 0 })}
            required
            min="0"
            step="0.01"
          />
          
          <Input
            label="Stock Mínimo"
            type="number"
            value={formData.minStock}
            onChange={(e) => setFormData({ ...formData, minStock: parseFloat(e.target.value) || 0 })}
            required
            min="0"
            step="0.01"
          />

          <div>
            <label style={{ display: 'block', fontSize: '14px', fontWeight: '500', color: '#374151', marginBottom: '6px' }}>
              Unidad
            </label>
            <select
              value={formData.unit}
              onChange={(e) => setFormData({ ...formData, unit: e.target.value })}
              required
              style={{
                width: '100%',
                height: '44px',
                padding: '0 12px',
                border: '1px solid #d1d5db',
                borderRadius: '8px',
                fontSize: '14px',
              }}
            >
              {UNITS.map(unit => (
                <option key={unit} value={unit}>{unit}</option>
              ))}
            </select>
          </div>
        </div>

        <div style={{ marginBottom: '24px' }}>
          <Input
            label="Costo Unitario"
            type="number"
            value={formData.cost}
            onChange={(e) => setFormData({ ...formData, cost: parseFloat(e.target.value) || 0 })}
            required
            min="0"
            step="0.01"
            placeholder="0.00"
          />
        </div>

        <div style={{ display: 'flex', gap: '12px', justifyContent: 'flex-end' }}>
          <Button type="button" variant="secondary" onClick={handleClose}>
            Cancelar
          </Button>
          <Button type="submit" variant="primary">
            {isEditing ? 'Guardar Cambios' : 'Crear Insumo'}
          </Button>
        </div>
      </form>
    </Modal>
  );
}
