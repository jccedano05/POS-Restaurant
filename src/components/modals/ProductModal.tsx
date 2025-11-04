import { useState, useEffect } from 'react';
import { Plus, Trash2 } from 'lucide-react';
import Modal from '../ui/Modal';
import Input from '../ui/Input';
import Button from '../ui/Button';
import { useProductStore } from '../../store/useProductStore';
import { useCategoryStore } from '../../store/useCategoryStore';
import { Product, ProductVariant } from '../../types';
import { showSuccessAlert } from '../../lib/sweetalert';

interface ProductModalProps {
  isOpen: boolean;
  onClose: () => void;
  productId?: string;
}

export default function ProductModal({ isOpen, onClose, productId }: ProductModalProps) {
  const { products, addProduct, updateProduct, variants, addVariant, updateVariant, deleteVariant } = useProductStore();
  const { categories } = useCategoryStore();
  
  const isEditing = !!productId;

  const [formData, setFormData] = useState({
    name: '',
    description: '',
    categoryId: '',
    unitOfMeasure: 'pieza',
    hasVariants: true,
    isActive: true,
    imageUrl: '',
  });

  const [productVariants, setProductVariants] = useState<Partial<ProductVariant>[]>([
    { variantName: 'Chico', price: 0, cost: 0, taxRate: 0.16, isActive: true, stock: 0 },
  ]);

  // Cargar datos solo cuando se abre el modal o cambia el productId
  useEffect(() => {
    if (isOpen && productId) {
      const existingProduct = products.find(p => p.id === productId);
      const existingVariants = variants.filter(v => v.productId === productId);
      
      if (existingProduct) {
        setFormData({
          name: existingProduct.name,
          description: existingProduct.description,
          categoryId: existingProduct.categoryId,
          unitOfMeasure: existingProduct.unitOfMeasure,
          hasVariants: existingProduct.hasVariants,
          isActive: existingProduct.isActive,
          imageUrl: existingProduct.imageUrl,
        });
        
        if (existingVariants.length > 0) {
          setProductVariants(existingVariants.map(v => ({
            id: v.id,
            variantName: v.variantName,
            sku: v.sku,
            price: v.price,
            cost: v.cost,
            taxRate: v.taxRate,
            isActive: v.isActive,
            stock: v.stock,
          })));
        }
      }
    } else if (isOpen && !productId) {
      // Resetear formulario para nuevo producto
      resetForm();
    }
  }, [isOpen, productId]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (isEditing && productId) {
      // Actualizar producto
      updateProduct(productId, formData);
      
      // Actualizar variantes
      productVariants.forEach((variant) => {
        if (variant.id) {
          updateVariant(variant.id, variant);
        } else {
          const newVariant: ProductVariant = {
            id: `v${Date.now()}-${Math.random()}`,
            productId: productId,
            variantName: variant.variantName || '',
            sku: variant.sku || `SKU-${Date.now()}`,
            price: variant.price || 0,
            cost: variant.cost || 0,
            taxRate: variant.taxRate || 0.16,
            isActive: variant.isActive ?? true,
            stock: variant.stock || 0,
          };
          addVariant(newVariant);
        }
      });
    } else {
      // Crear nuevo producto
      const newProductId = `p${Date.now()}`;
      const newProduct: Product = {
        id: newProductId,
        ...formData,
        variants: [],
        createdAt: new Date(),
      };
      addProduct(newProduct);

      // Crear variantes
      productVariants.forEach((variant) => {
        const newVariant: ProductVariant = {
          id: `v${Date.now()}-${Math.random()}`,
          productId: newProductId,
          variantName: variant.variantName || '',
          sku: variant.sku || `SKU-${Date.now()}`,
          price: variant.price || 0,
          cost: variant.cost || 0,
          taxRate: variant.taxRate || 0.16,
          isActive: variant.isActive ?? true,
          stock: variant.stock || 0,
        };
        addVariant(newVariant);
      });
    }

    onClose();
    resetForm();
    
    // Mostrar alert de éxito
    if (isEditing) {
      showSuccessAlert('¡Producto Actualizado!', 'Los cambios se han guardado correctamente');
    } else {
      showSuccessAlert('¡Producto Creado!', 'El nuevo producto se ha agregado al catálogo');
    }
  };

  const resetForm = () => {
    setFormData({
      name: '',
      description: '',
      categoryId: '',
      unitOfMeasure: 'pieza',
      hasVariants: true,
      isActive: true,
      imageUrl: '',
    });
    setProductVariants([
      { variantName: 'Chico', price: 0, cost: 0, taxRate: 0.16, isActive: true, stock: 0 },
    ]);
  };

  const addVariantRow = () => {
    setProductVariants([
      ...productVariants,
      { variantName: '', price: 0, cost: 0, taxRate: 0.16, isActive: true, stock: 0 },
    ]);
  };

  const removeVariantRow = (index: number) => {
    const variant = productVariants[index];
    if (variant.id) {
      deleteVariant(variant.id);
    }
    setProductVariants(productVariants.filter((_, i) => i !== index));
  };

  const updateVariantRow = (index: number, field: string, value: any) => {
    const updated = [...productVariants];
    updated[index] = { ...updated[index], [field]: value };
    setProductVariants(updated);
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={isEditing ? 'Editar Producto' : 'Nuevo Producto'} size="lg">
      <form onSubmit={handleSubmit}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '16px' }}>
          <Input
            label="Nombre del Producto"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            required
          />
          
          <div>
            <label style={{ display: 'block', fontSize: '14px', fontWeight: '500', color: '#374151', marginBottom: '6px' }}>
              Categoría
            </label>
            <select
              value={formData.categoryId}
              onChange={(e) => setFormData({ ...formData, categoryId: e.target.value })}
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
              <option value="">Seleccionar categoría</option>
              {categories.map(cat => (
                <option key={cat.id} value={cat.id}>{cat.name}</option>
              ))}
            </select>
          </div>
        </div>

        <div style={{ marginBottom: '16px' }}>
          <Input
            label="Descripción"
            value={formData.description}
            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
          />
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '16px' }}>
          <Input
            label="URL de Imagen"
            value={formData.imageUrl}
            onChange={(e) => setFormData({ ...formData, imageUrl: e.target.value })}
            placeholder="https://..."
          />
          
          <div>
            <label style={{ display: 'block', fontSize: '14px', fontWeight: '500', color: '#374151', marginBottom: '6px' }}>
              Unidad de Medida
            </label>
            <select
              value={formData.unitOfMeasure}
              onChange={(e) => setFormData({ ...formData, unitOfMeasure: e.target.value })}
              style={{
                width: '100%',
                height: '44px',
                padding: '0 12px',
                border: '1px solid #d1d5db',
                borderRadius: '8px',
                fontSize: '14px',
              }}
            >
              <option value="pieza">Pieza</option>
              <option value="rebanada">Rebanada</option>
              <option value="gramos">Gramos</option>
              <option value="ml">Mililitros</option>
            </select>
          </div>
        </div>

        <div style={{ marginBottom: '24px' }}>
          <label style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer' }}>
            <input
              type="checkbox"
              checked={formData.isActive}
              onChange={(e) => setFormData({ ...formData, isActive: e.target.checked })}
              style={{ width: '16px', height: '16px' }}
            />
            <span style={{ fontSize: '14px', color: '#374151' }}>Producto activo</span>
          </label>
        </div>

        {/* Variantes */}
        <div style={{ marginBottom: '24px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
            <h3 style={{ fontSize: '16px', fontWeight: '600', color: '#111827' }}>Variantes del Producto</h3>
            <Button type="button" size="sm" onClick={addVariantRow}>
              <Plus size={16} style={{ marginRight: '4px' }} />
              Agregar Variante
            </Button>
          </div>

          <div style={{ border: '1px solid #e5e7eb', borderRadius: '8px', overflow: 'hidden' }}>
            {/* Encabezados de columnas */}
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: '1.5fr 1fr 1fr 1fr 40px',
                gap: '12px',
                padding: '12px',
                backgroundColor: '#f3f4f6',
                borderBottom: '2px solid #e5e7eb',
              }}
            >
              <span style={{ fontSize: '12px', fontWeight: '600', color: '#6b7280', textTransform: 'uppercase' }}>
                Nombre (ej: Chico, Mediano)
              </span>
              <span style={{ fontSize: '12px', fontWeight: '600', color: '#6b7280', textTransform: 'uppercase' }}>
                Precio Final (con IVA)
              </span>
              <span style={{ fontSize: '12px', fontWeight: '600', color: '#6b7280', textTransform: 'uppercase' }}>
                Costo
              </span>
              <span style={{ fontSize: '12px', fontWeight: '600', color: '#6b7280', textTransform: 'uppercase' }}>
                Stock Inicial
              </span>
              <span style={{ fontSize: '12px', fontWeight: '600', color: '#6b7280', textTransform: 'uppercase' }}>
                
              </span>
            </div>

            {/* Filas de variantes */}
            {productVariants.map((variant, index) => (
              <div
                key={index}
                style={{
                  display: 'grid',
                  gridTemplateColumns: '1.5fr 1fr 1fr 1fr 40px',
                  gap: '12px',
                  padding: '12px',
                  borderBottom: index < productVariants.length - 1 ? '1px solid #e5e7eb' : 'none',
                  backgroundColor: index % 2 === 0 ? 'white' : '#f9fafb',
                }}
              >
                <input
                  type="text"
                  placeholder="Chico"
                  value={variant.variantName || ''}
                  onChange={(e) => updateVariantRow(index, 'variantName', e.target.value)}
                  style={{
                    height: '36px',
                    padding: '0 12px',
                    border: '1px solid #d1d5db',
                    borderRadius: '6px',
                    fontSize: '14px',
                  }}
                  required
                />
                <input
                  type="number"
                  placeholder="45.00"
                  value={variant.price || ''}
                  onChange={(e) => updateVariantRow(index, 'price', e.target.value ? parseFloat(e.target.value) : 0)}
                  style={{
                    height: '36px',
                    padding: '0 12px',
                    border: '1px solid #d1d5db',
                    borderRadius: '6px',
                    fontSize: '14px',
                  }}
                  required
                  step="0.01"
                  min="0"
                />
                <input
                  type="number"
                  placeholder="15.00"
                  value={variant.cost || ''}
                  onChange={(e) => updateVariantRow(index, 'cost', e.target.value ? parseFloat(e.target.value) : 0)}
                  style={{
                    height: '36px',
                    padding: '0 12px',
                    border: '1px solid #d1d5db',
                    borderRadius: '6px',
                    fontSize: '14px',
                  }}
                  required
                  step="0.01"
                  min="0"
                />
                <input
                  type="number"
                  placeholder="100"
                  value={variant.stock || ''}
                  onChange={(e) => updateVariantRow(index, 'stock', e.target.value ? parseInt(e.target.value) : 0)}
                  style={{
                    height: '36px',
                    padding: '0 12px',
                    border: '1px solid #d1d5db',
                    borderRadius: '6px',
                    fontSize: '14px',
                  }}
                  required
                  min="0"
                />
                <button
                  type="button"
                  onClick={() => removeVariantRow(index)}
                  disabled={productVariants.length === 1}
                  style={{
                    height: '36px',
                    width: '36px',
                    border: 'none',
                    borderRadius: '6px',
                    backgroundColor: productVariants.length === 1 ? '#f3f4f6' : '#fee2e2',
                    color: productVariants.length === 1 ? '#9ca3af' : '#dc2626',
                    cursor: productVariants.length === 1 ? 'not-allowed' : 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <Trash2 size={16} />
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Botones */}
        <div style={{ display: 'flex', gap: '12px', justifyContent: 'flex-end' }}>
          <Button type="button" variant="secondary" onClick={onClose}>
            Cancelar
          </Button>
          <Button type="submit" variant="primary">
            {isEditing ? 'Guardar Cambios' : 'Crear Producto'}
          </Button>
        </div>
      </form>
    </Modal>
  );
}
