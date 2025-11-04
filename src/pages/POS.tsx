import { useState, useMemo } from 'react';
import { Search, ShoppingCart, Trash2, Plus, Minus, CreditCard } from 'lucide-react';
import { useProductStore } from '../store/useProductStore';
import { useCategoryStore } from '../store/useCategoryStore';
import { useSalesStore } from '../store/useSalesStore';
import type { CartItem, Product, ProductVariant, Sale, SaleItem } from '../types';
import { formatCurrency } from '../lib/utils';
import Button from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import Topbar from '../components/layout/Topbar';
import PaymentModal from '../components/modals/PaymentModal';

export default function POS() {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [cart, setCart] = useState<CartItem[]>([]);
  const [showPaymentModal, setShowPaymentModal] = useState(false);

  const { products, variants } = useProductStore();
  const { categories } = useCategoryStore();
  const { addSale } = useSalesStore();

  // Combinar productos con sus variantes
  const productsWithVariants = products.map(p => ({
    ...p,
    variants: variants.filter(v => v.productId === p.id)
  }));

  // Filtrar productos (considerando categorías padre e hijas)
  const filteredProducts = useMemo(() => {
    return productsWithVariants.filter(product => {
      let matchesCategory = selectedCategory === 'all';
      
      if (!matchesCategory && selectedCategory !== 'all') {
        // Verificar si el producto está en la categoría seleccionada
        if (product.categoryId === selectedCategory) {
          matchesCategory = true;
        } else {
          // Verificar si el producto está en una subcategoría de la categoría seleccionada
          const productCategory = categories.find(c => c.id === product.categoryId);
          if (productCategory?.parentId === selectedCategory) {
            matchesCategory = true;
          }
        }
      }
      
      const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                           product.description.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch && product.isActive;
    });
  }, [productsWithVariants, selectedCategory, searchQuery, categories]);

  // Agregar al carrito
  const addToCart = (product: Product, variant: ProductVariant) => {
    const existingItem = cart.find(item => item.variant.id === variant.id);
    
    if (existingItem) {
      setCart(cart.map(item =>
        item.variant.id === variant.id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      ));
    } else {
      setCart([...cart, { product, variant, quantity: 1 }]);
    }
  };

  // Actualizar cantidad
  const updateQuantity = (variantId: string, newQuantity: number) => {
    if (newQuantity === 0) {
      removeFromCart(variantId);
    } else {
      setCart(cart.map(item =>
        item.variant.id === variantId
          ? { ...item, quantity: newQuantity }
          : item
      ));
    }
  };

  // Eliminar del carrito
  const removeFromCart = (variantId: string) => {
    setCart(cart.filter(item => item.variant.id !== variantId));
  };

  // Limpiar carrito
  const clearCart = () => {
    if (confirm('¿Estás seguro de limpiar el carrito?')) {
      setCart([]);
    }
  };

  // Calcular totales (precio ya incluye IVA, desglosar para mostrar)
  const total = cart.reduce((sum, item) => sum + (item.variant.price * item.quantity), 0);
  const subtotal = total / 1.16; // Precio sin IVA
  const tax = total - subtotal; // IVA desglosado

  return (
    <div className="h-screen flex flex-col">
      <Topbar title="Punto de Venta" breadcrumb={['Ventas', 'POS']} />
      
      <div className="flex-1 flex overflow-hidden">
        {/* Panel Izquierdo - Productos */}
        <div className="flex-1 flex flex-col p-6 overflow-hidden">
          {/* Búsqueda */}
          <div className="mb-4">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
              <input
                type="text"
                placeholder="Buscar productos..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full h-12 pl-12 pr-4 bg-white border-2 border-gray-300 rounded-xl text-base focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              />
            </div>
          </div>

          {/* Categorías */}
          <div className="flex gap-2 mb-4 overflow-x-auto pb-2">
            <button
              onClick={() => setSelectedCategory('all')}
              className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${
                selectedCategory === 'all'
                  ? 'bg-primary-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              Todas
            </button>
            {categories.filter(c => !c.parentId).map(category => (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${
                  selectedCategory === category.id
                    ? 'bg-primary-600 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {category.name}
              </button>
            ))}
          </div>

          {/* Grid de Productos */}
          <div className="flex-1 overflow-y-auto">
            <div className="grid grid-cols-3 gap-4">
              {filteredProducts.map(product => (
                <Card key={product.id} className="hover:shadow-md transition-shadow cursor-pointer">
                  <div className="p-4">
                    <img
                      src={product.imageUrl}
                      alt={product.name}
                      className="w-full h-32 object-cover rounded-lg mb-3"
                    />
                    <h3 className="font-semibold text-gray-900 mb-1 line-clamp-1">
                      {product.name}
                    </h3>
                    <p className="text-xs text-gray-500 mb-3 line-clamp-2">
                      {product.description}
                    </p>
                    
                    {product.hasVariants ? (
                      <div className="space-y-2">
                        {product.variants.map(variant => (
                          <button
                            key={variant.id}
                            onClick={() => addToCart(product, variant)}
                            className="w-full flex items-center justify-between px-3 py-2 bg-gray-50 hover:bg-primary-50 rounded-lg transition-colors group"
                          >
                            <span className="text-sm font-medium text-gray-700 group-hover:text-primary-700">
                              {variant.variantName}
                            </span>
                            <span className="text-sm font-bold text-primary-600">
                              {formatCurrency(variant.price)}
                            </span>
                          </button>
                        ))}
                      </div>
                    ) : (
                      <div className="flex items-center justify-between">
                        <span className="text-lg font-bold text-primary-600">
                          {formatCurrency(product.variants[0].price)}
                        </span>
                        <Button
                          size="sm"
                          onClick={() => addToCart(product, product.variants[0])}
                        >
                          Agregar
                        </Button>
                      </div>
                    )}
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </div>

        {/* Panel Derecho - Carrito */}
        <div className="w-[450px] bg-white border-l border-gray-200 flex flex-col">
          {/* Header Carrito */}
          <div className="p-6 border-b border-gray-200">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-primary-100 rounded-lg flex items-center justify-center">
                <ShoppingCart className="text-primary-600" size={20} />
              </div>
              <div>
                <h3 className="font-semibold text-gray-900">Carrito de Compra</h3>
                <p className="text-sm text-gray-500">{cart.length} items</p>
              </div>
            </div>
          </div>

          {/* Items del Carrito */}
          <div className="flex-1 overflow-y-auto p-6">
            {cart.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center">
                <ShoppingCart className="text-gray-300 mb-4" size={64} />
                <p className="text-gray-500 font-medium">Carrito vacío</p>
                <p className="text-sm text-gray-400 mt-1">Agrega productos para comenzar</p>
              </div>
            ) : (
              <div className="space-y-3">
                {cart.map(item => (
                  <div key={item.variant.id} className="bg-gray-50 rounded-xl p-4 border border-gray-200">
                    <div className="flex gap-3">
                      <img
                        src={item.product.imageUrl}
                        alt={item.product.name}
                        className="w-16 h-16 object-cover rounded-lg"
                      />
                      <div className="flex-1 min-w-0">
                        <h4 className="font-semibold text-gray-900 text-sm truncate">
                          {item.product.name}
                        </h4>
                        <p className="text-xs text-gray-500">{item.variant.variantName}</p>
                        <p className="text-xs text-gray-600 mt-1">
                          {formatCurrency(item.variant.price)} c/u
                        </p>
                      </div>
                      <button
                        onClick={() => removeFromCart(item.variant.id)}
                        className="text-gray-400 hover:text-red-600 transition-colors"
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>
                    
                    <div className="flex items-center justify-between mt-3">
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => updateQuantity(item.variant.id, item.quantity - 1)}
                          className="w-8 h-8 flex items-center justify-center border border-gray-300 rounded-lg hover:bg-gray-100"
                        >
                          <Minus size={14} />
                        </button>
                        <span className="w-12 text-center font-semibold">{item.quantity}</span>
                        <button
                          onClick={() => updateQuantity(item.variant.id, item.quantity + 1)}
                          className="w-8 h-8 flex items-center justify-center border border-gray-300 rounded-lg hover:bg-gray-100"
                        >
                          <Plus size={14} />
                        </button>
                      </div>
                      <span className="font-bold text-gray-900">
                        {formatCurrency(item.variant.price * item.quantity)}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Resumen y Acciones */}
          {cart.length > 0 && (
            <div className="p-6 border-t border-gray-200 bg-gray-50">
              <div className="space-y-3 mb-4">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Subtotal:</span>
                  <span className="font-medium">{formatCurrency(subtotal)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">IVA (16%):</span>
                  <span className="font-medium">{formatCurrency(tax)}</span>
                </div>
                <div className="h-px bg-gray-300"></div>
                <div className="flex justify-between">
                  <span className="text-lg font-semibold text-gray-900">Total:</span>
                  <span className="text-2xl font-bold text-primary-600">
                    {formatCurrency(total)}
                  </span>
                </div>
              </div>

              <Button
                variant="primary"
                size="lg"
                className="w-full mb-3"
                onClick={() => setShowPaymentModal(true)}
              >
                <CreditCard size={20} className="mr-2" />
                Procesar Pago
              </Button>

              <Button
                variant="secondary"
                size="md"
                className="w-full"
                onClick={clearCart}
              >
                <Trash2 size={18} className="mr-2" />
                Limpiar Carrito
              </Button>
            </div>
          )}
        </div>
      </div>

      {/* Modal de Pago */}
      <PaymentModal
        isOpen={showPaymentModal}
        onClose={() => setShowPaymentModal(false)}
        cart={cart}
        subtotal={subtotal}
        tax={tax}
        total={total}
        onPaymentComplete={() => setCart([])}
      />
    </div>
  );
}
