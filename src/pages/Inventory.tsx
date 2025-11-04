import { useState, useEffect } from 'react';
import { Package, AlertTriangle, DollarSign, Plus, Edit, Trash2, RotateCw } from 'lucide-react';
import { useInventoryStore } from '../store/useInventoryStore';
import { formatCurrency } from '../lib/utils';
import Badge from '../components/ui/Badge';
import Button from '../components/ui/Button';
import { Card, CardHeader, CardTitle, CardContent } from '../components/ui/Card';
import Topbar from '../components/layout/Topbar';
import RawMaterialModal from '../components/modals/RawMaterialModal';
import { showConfirmAlert, showSuccessAlert } from '../lib/sweetalert';

export default function Inventory() {
  const { 
    rawMaterials, 
    deleteRawMaterial, 
    fetchRawMaterials, 
    isLoading, 
    error,
    isBackendAvailable 
  } = useInventoryStore();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingMaterialId, setEditingMaterialId] = useState<string | undefined>();
  
  // Cargar insumos desde la API al montar el componente
  useEffect(() => {
    fetchRawMaterials();
  }, [fetchRawMaterials]);
  
  const totalProducts = rawMaterials.length;
  const lowStockProducts = rawMaterials.filter(rm => rm.stock <= rm.minStock).length;
  const totalValue = rawMaterials.reduce((sum, rm) => sum + (rm.stock * rm.cost), 0);

  const handleEdit = (materialId: string) => {
    setEditingMaterialId(materialId);
    setIsModalOpen(true);
  };

  const handleDelete = async (materialId: string, materialName: string) => {
    const result = await showConfirmAlert(
      '¿Eliminar Insumo?',
      `Se eliminará "${materialName}" del inventario. Esta acción no se puede deshacer.`
    );
    
    if (result.isConfirmed) {
      deleteRawMaterial(materialId);
      showSuccessAlert('¡Insumo Eliminado!', 'El insumo se ha eliminado correctamente');
    }
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEditingMaterialId(undefined);
  };

  if (isLoading) {
    return (
      <div className="h-screen flex flex-col">
        <Topbar title="Inventario" breadcrumb={['Inventario', 'Stock']} />
        <div className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-500 mx-auto mb-4" />
            <p className="text-gray-600">Cargando inventario...</p>
          </div>
        </div>
      </div>
    );
  }

  if (!isBackendAvailable) {
    return (
      <div className="h-screen flex flex-col">
        <Topbar title="Inventario" breadcrumb={['Inventario', 'Stock']} />
        <div className="flex-1 flex items-center justify-center p-6">
          <div className="bg-red-50 border border-red-200 rounded-lg p-6 max-w-md w-full text-center">
            <h3 className="text-lg font-medium text-red-800 mb-2">Inventario no disponible</h3>
            <p className="text-red-700 mb-4">No se pudo conectar con el servidor. Por favor, verifica que el backend esté en ejecución.</p>
            {error && <p className="text-sm text-red-600 mb-4">Error: {error}</p>}
            <Button 
              variant="secondary" 
              onClick={fetchRawMaterials}
              className="border-red-300 text-red-700 hover:bg-red-50 flex items-center mx-auto"
            >
              <RotateCw size={16} className="mr-2" />
              Reintentar
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="h-screen flex flex-col">
      <Topbar title="Inventario" breadcrumb={['Inventario', 'Stock']} />
      
      <div className="flex-1 overflow-auto p-6">
        {/* KPIs */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '24px', marginBottom: '24px' }}>
          <Card>
            <CardContent className="p-6">
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <div>
                  <p style={{ fontSize: '14px', color: '#6b7280', marginBottom: '4px' }}>Total Insumos</p>
                  <p style={{ fontSize: '30px', fontWeight: '700', color: '#111827' }}>{totalProducts}</p>
                </div>
                <div style={{ width: '48px', height: '48px', backgroundColor: '#dbeafe', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <Package style={{ color: '#2563eb' }} size={24} />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <div>
                  <p style={{ fontSize: '14px', color: '#6b7280', marginBottom: '4px' }}>Stock Bajo</p>
                  <p style={{ fontSize: '30px', fontWeight: '700', color: '#ea580c' }}>{lowStockProducts}</p>
                </div>
                <div style={{ width: '48px', height: '48px', backgroundColor: '#fed7aa', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <AlertTriangle style={{ color: '#ea580c' }} size={24} />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <div>
                  <p style={{ fontSize: '14px', color: '#6b7280', marginBottom: '4px' }}>Valor Inventario</p>
                  <p style={{ fontSize: '30px', fontWeight: '700', color: '#16a34a' }}>{formatCurrency(totalValue)}</p>
                </div>
                <div style={{ width: '48px', height: '48px', backgroundColor: '#bbf7d0', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <DollarSign style={{ color: '#16a34a' }} size={24} />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Tabla de Inventario de Insumos */}
        <Card>
          <CardHeader>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <CardTitle>Inventario de Insumos y Materias Primas</CardTitle>
              <Button variant="primary" size="sm" onClick={() => setIsModalOpen(true)}>
                <Plus size={16} style={{ marginRight: '4px' }} />
                Nuevo Insumo
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead style={{ backgroundColor: '#f9fafb', borderBottom: '1px solid #e5e7eb' }}>
                  <tr>
                    <th style={{ padding: '12px 24px', textAlign: 'left', fontSize: '12px', fontWeight: '600', color: '#6b7280', textTransform: 'uppercase' }}>Insumo</th>
                    <th style={{ padding: '12px 24px', textAlign: 'left', fontSize: '12px', fontWeight: '600', color: '#6b7280', textTransform: 'uppercase' }}>Categoría</th>
                    <th style={{ padding: '12px 24px', textAlign: 'center', fontSize: '12px', fontWeight: '600', color: '#6b7280', textTransform: 'uppercase' }}>Stock</th>
                    <th style={{ padding: '12px 24px', textAlign: 'center', fontSize: '12px', fontWeight: '600', color: '#6b7280', textTransform: 'uppercase' }}>Mínimo</th>
                    <th style={{ padding: '12px 24px', textAlign: 'left', fontSize: '12px', fontWeight: '600', color: '#6b7280', textTransform: 'uppercase' }}>Unidad</th>
                    <th style={{ padding: '12px 24px', textAlign: 'left', fontSize: '12px', fontWeight: '600', color: '#6b7280', textTransform: 'uppercase' }}>Costo Unit.</th>
                    <th style={{ padding: '12px 24px', textAlign: 'left', fontSize: '12px', fontWeight: '600', color: '#6b7280', textTransform: 'uppercase' }}>Valor Total</th>
                    <th style={{ padding: '12px 24px', textAlign: 'left', fontSize: '12px', fontWeight: '600', color: '#6b7280', textTransform: 'uppercase' }}>Estado</th>
                    <th style={{ padding: '12px 24px', textAlign: 'right', fontSize: '12px', fontWeight: '600', color: '#6b7280', textTransform: 'uppercase' }}>Acciones</th>
                  </tr>
                </thead>
                <tbody style={{ borderTop: '1px solid #e5e7eb' }}>
                  {rawMaterials.map(material => {
                    const stockStatus = material.stock <= material.minStock ? 'danger' : material.stock <= material.minStock * 1.5 ? 'warning' : 'success';
                    
                    return (
                      <tr key={material.id} style={{ borderBottom: '1px solid #e5e7eb' }}>
                        <td style={{ padding: '16px 24px' }}>
                          <div>
                            <p style={{ fontWeight: '500', color: '#111827', marginBottom: '4px' }}>{material.name}</p>
                            <p style={{ fontSize: '14px', color: '#6b7280' }}>{material.description}</p>
                          </div>
                        </td>
                        <td style={{ padding: '16px 24px' }}>
                          <span style={{ 
                            display: 'inline-block',
                            padding: '4px 12px',
                            backgroundColor: '#f3f4f6',
                            color: '#374151',
                            borderRadius: '16px',
                            fontSize: '13px',
                            fontWeight: '500'
                          }}>
                            {material.category}
                          </span>
                        </td>
                        <td style={{ padding: '16px 24px', textAlign: 'center' }}>
                          <span style={{ fontSize: '18px', fontWeight: '700', color: '#111827' }}>{material.stock}</span>
                        </td>
                        <td style={{ padding: '16px 24px', textAlign: 'center' }}>
                          <span style={{ fontSize: '14px', color: '#6b7280' }}>{material.minStock}</span>
                        </td>
                        <td style={{ padding: '16px 24px' }}>
                          <span style={{ fontSize: '14px', color: '#6b7280' }}>{material.unit}</span>
                        </td>
                        <td style={{ padding: '16px 24px' }}>
                          <span style={{ fontSize: '14px', color: '#6b7280' }}>{formatCurrency(material.cost)}</span>
                        </td>
                        <td style={{ padding: '16px 24px' }}>
                          <span style={{ fontWeight: '500', color: '#111827' }}>
                            {formatCurrency(material.stock * material.cost)}
                          </span>
                        </td>
                        <td style={{ padding: '16px 24px' }}>
                          <Badge variant={stockStatus}>
                            {stockStatus === 'danger' ? '⚠️ Crítico' : stockStatus === 'warning' ? '⚡ Bajo' : '✓ Normal'}
                          </Badge>
                        </td>
                        <td style={{ padding: '16px 24px' }}>
                          <div style={{ display: 'flex', gap: '8px', justifyContent: 'flex-end' }}>
                            <button
                              onClick={() => handleEdit(material.id)}
                              style={{
                                padding: '8px',
                                border: 'none',
                                borderRadius: '8px',
                                backgroundColor: 'transparent',
                                color: '#6b7280',
                                cursor: 'pointer',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                              }}
                              onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = '#f3f4f6')}
                              onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = 'transparent')}
                            >
                              <Edit size={16} />
                            </button>
                            <button
                              onClick={() => handleDelete(material.id, material.name)}
                              style={{
                                padding: '8px',
                                border: 'none',
                                borderRadius: '8px',
                                backgroundColor: 'transparent',
                                color: '#dc2626',
                                cursor: 'pointer',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                              }}
                              onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = '#fee2e2')}
                              onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = 'transparent')}
                            >
                              <Trash2 size={16} />
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      </div>

      <RawMaterialModal 
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        materialId={editingMaterialId}
      />
    </div>
  );
}
