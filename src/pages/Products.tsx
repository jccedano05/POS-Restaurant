import { useState, useEffect } from 'react';
import { Plus, Edit, Trash2, Search } from 'lucide-react';
import { useProductStore } from '../store/useProductStore';
import { useCategoryStore } from '../store/useCategoryStore';
import { formatCurrency } from '../lib/utils';
import Button from '../components/ui/Button';
import Badge from '../components/ui/Badge';
import Topbar from '../components/layout/Topbar';
import ProductModal from '../components/modals/ProductModal';
import { showConfirmAlert, showSuccessAlert } from '../lib/sweetalert';

export default function Products() {
  const [searchQuery, setSearchQuery] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProductId, setEditingProductId] = useState<string | undefined>();
  
  const { 
    products, 
    variants, 
    deleteProduct, 
    fetchProducts, 
    isLoading, 
    error,
    isBackendAvailable 
  } = useProductStore();
  const { categories, fetchCategories } = useCategoryStore();

  // Cargar productos y categorías desde la API al montar el componente
  useEffect(() => {
    fetchProducts();
    fetchCategories();
  }, [fetchProducts, fetchCategories]);

  const productsWithVariants = products.map(p => ({
    ...p,
    variants: variants.filter(v => v.productId === p.id)
  }));

  const filteredProducts = productsWithVariants.filter(p =>
    p.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleEdit = (productId: string) => {
    setEditingProductId(productId);
    setIsModalOpen(true);
  };

  const handleDelete = async (productId: string, productName: string) => {
    const result = await showConfirmAlert(
      '¿Eliminar Producto?',
      `Se eliminará "${productName}" y todas sus variantes. Esta acción no se puede deshacer.`
    );
    
    if (result.isConfirmed) {
      deleteProduct(productId);
      showSuccessAlert('¡Producto Eliminado!', 'El producto se ha eliminado correctamente');
    }
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEditingProductId(undefined);
  };

  if (isLoading) {
    return (
      <div className="h-screen flex flex-col">
        <Topbar title="Gestión de Productos" breadcrumb={['Productos', 'Catálogo']} />
        <div className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-500 mx-auto mb-4" />
            <p className="text-gray-600">Cargando productos...</p>
          </div>
        </div>
      </div>
    );
  }

  if (!isBackendAvailable) {
    return (
      <div className="h-screen flex flex-col">
        <Topbar title="Gestión de Productos" breadcrumb={['Productos', 'Catálogo']} />
        <div className="flex-1 flex items-center justify-center p-6">
          <div className="bg-red-50 border border-red-200 rounded-lg p-6 max-w-md w-full text-center">
            <h3 className="text-lg font-medium text-red-800 mb-2">Productos no disponibles</h3>
            <p className="text-red-700 mb-4">No se pudo conectar con el servidor. Por favor, verifica que el backend esté en ejecución.</p>
            {error && <p className="text-sm text-red-600 mb-4">Error: {error}</p>}
            <Button 
              variant="secondary" 
              onClick={fetchProducts}
              className="border-red-300 text-red-700 hover:bg-red-50"
            >
              Reintentar
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="h-screen flex flex-col">
      <Topbar title="Gestión de Productos" breadcrumb={['Productos', 'Catálogo']} />
      
      <div className="flex-1 overflow-auto p-6">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex-1 max-w-md">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
              <input
                type="text"
                placeholder="Buscar productos..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full h-10 pl-10 pr-4 bg-white border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
              />
            </div>
          </div>
          <Button variant="primary" onClick={() => setIsModalOpen(true)}>
            <Plus size={18} className="mr-2" />
            Nuevo Producto
          </Button>
        </div>

        {/* Tabla */}
        <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Producto</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Categoría</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Variantes</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Precio</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Estado</th>
                <th className="px-6 py-3 text-right text-xs font-semibold text-gray-600 uppercase">Acciones</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {filteredProducts.map(product => (
                <tr key={product.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <img
                        src={product.imageUrl}
                        alt={product.name}
                        className="w-12 h-12 rounded-lg object-cover"
                      />
                      <div>
                        <p className="font-medium text-gray-900">{product.name}</p>
                        <p className="text-sm text-gray-500">{product.description.substring(0, 40)}...</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className="text-sm text-gray-600">
                      {categories.find(c => c.id === product.categoryId)?.name}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <span className="text-sm text-gray-600">{product.variants.length}</span>
                  </td>
                  <td className="px-6 py-4">
                    <span className="font-medium text-gray-900">
                      {product.variants.length > 0 ? formatCurrency(Math.min(...product.variants.map(v => v.price))) : '$0.00'}
                      {product.variants.length > 1 && ' - ' + formatCurrency(Math.max(...product.variants.map(v => v.price)))}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <Badge variant={product.isActive ? 'success' : 'default'}>
                      {product.isActive ? 'Activo' : 'Inactivo'}
                    </Badge>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center justify-end gap-2">
                      <button 
                        onClick={() => handleEdit(product.id)}
                        className="p-2 text-gray-600 hover:bg-gray-100 rounded-lg"
                      >
                        <Edit size={16} />
                      </button>
                      <button 
                        onClick={() => handleDelete(product.id, product.name)}
                        className="p-2 text-red-600 hover:bg-red-50 rounded-lg"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <ProductModal 
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        productId={editingProductId}
      />
    </div>
  );
};
