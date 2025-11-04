import { DollarSign, ShoppingBag, TrendingUp, Users } from 'lucide-react';
import { useSalesStore } from '../store/useSalesStore';
import { useProductStore } from '../store/useProductStore';
import { formatCurrency } from '../lib/utils';
import { Card, CardHeader, CardTitle, CardContent } from '../components/ui/Card';
import Topbar from '../components/layout/Topbar';

export default function Reports() {
  const { sales } = useSalesStore();
  const { products } = useProductStore();
  
  // Calcular totales de TODAS las ventas (no solo hoy)
  const totalSales = sales.reduce((sum, sale) => sum + sale.total, 0);
  const totalTransactions = sales.length;
  const averageTicket = totalTransactions > 0 ? totalSales / totalTransactions : 0;
  
  // Contar ventas por método de pago
  const salesByPaymentMethod = sales.reduce((acc, sale) => {
    const method = sale.paymentMethod;
    if (!acc[method]) {
      acc[method] = { count: 0, total: 0 };
    }
    acc[method].count++;
    acc[method].total += sale.total;
    return acc;
  }, {} as Record<string, { count: number; total: number }>);

  // Top productos (simulado)
  const topProducts = products.slice(0, 5).map((product, index) => ({
    product,
    variant: product.variants?.[0],
    quantity: 15 - index * 2,
    revenue: (15 - index * 2) * (product.variants?.[0]?.price || 0),
  }));

  return (
    <div className="h-screen flex flex-col">
      <Topbar title="Reportes" breadcrumb={['Reportes', 'Ventas']} />
      
      <div className="flex-1 overflow-auto p-6">
        {/* KPIs */}
        <div className="grid grid-cols-4 gap-6 mb-6">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 mb-1">Ventas Totales</p>
                  <p className="text-2xl font-bold text-gray-900">{formatCurrency(totalSales)}</p>
                  <p className="text-xs text-blue-600 mt-1">{totalTransactions} ventas registradas</p>
                </div>
                <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                  <DollarSign className="text-green-600" size={24} />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 mb-1">Transacciones</p>
                  <p className="text-2xl font-bold text-gray-900">{totalTransactions}</p>
                  <p className="text-xs text-gray-500 mt-1">Total de ventas</p>
                </div>
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                  <ShoppingBag className="text-blue-600" size={24} />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 mb-1">Ticket Promedio</p>
                  <p className="text-2xl font-bold text-gray-900">{formatCurrency(averageTicket)}</p>
                  <p className="text-xs text-gray-500 mt-1">Por transacción</p>
                </div>
                <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                  <TrendingUp className="text-purple-600" size={24} />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 mb-1">Métodos de Pago</p>
                  <p className="text-2xl font-bold text-gray-900">{Object.keys(salesByPaymentMethod).length}</p>
                  <p className="text-xs text-gray-500 mt-1">Tipos utilizados</p>
                </div>
                <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center">
                  <Users className="text-orange-600" size={24} />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-2 gap-6">
          {/* Top Productos */}
          <Card>
            <CardHeader>
              <CardTitle>Productos Más Vendidos</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {topProducts.map((item, index) => (
                  <div key={item.product.id} className="flex items-center gap-4">
                    <div className="w-8 h-8 bg-primary-100 rounded-lg flex items-center justify-center">
                      <span className="text-primary-700 font-bold text-sm">{index + 1}</span>
                    </div>
                    <img
                      src={item.product.imageUrl}
                      alt={item.product.name}
                      className="w-12 h-12 rounded-lg object-cover"
                    />
                    <div className="flex-1">
                      <p className="font-medium text-gray-900">{item.product.name}</p>
                      <p className="text-sm text-gray-500">{item.quantity} vendidos</p>
                    </div>
                    <div className="text-right">
                      <p className="font-bold text-gray-900">{formatCurrency(item.revenue)}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Ventas por Método de Pago */}
          <Card>
            <CardHeader>
              <CardTitle>Ventas por Método de Pago</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {/* Efectivo */}
                <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                      <span className="text-xl">💵</span>
                    </div>
                    <div>
                      <p className="font-medium text-gray-900">Efectivo</p>
                      <p className="text-sm text-gray-500">
                        {salesByPaymentMethod['Efectivo']?.count || 0} {salesByPaymentMethod['Efectivo']?.count === 1 ? 'transacción' : 'transacciones'}
                      </p>
                    </div>
                  </div>
                  <p className="font-bold text-gray-900">
                    {formatCurrency(salesByPaymentMethod['Efectivo']?.total || 0)}
                  </p>
                </div>

                {/* Tarjeta */}
                <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                      <span className="text-xl">💳</span>
                    </div>
                    <div>
                      <p className="font-medium text-gray-900">Tarjeta</p>
                      <p className="text-sm text-gray-500">
                        {salesByPaymentMethod['Tarjeta']?.count || 0} {salesByPaymentMethod['Tarjeta']?.count === 1 ? 'transacción' : 'transacciones'}
                      </p>
                    </div>
                  </div>
                  <p className="font-bold text-gray-900">
                    {formatCurrency(salesByPaymentMethod['Tarjeta']?.total || 0)}
                  </p>
                </div>

                {/* Transferencia */}
                <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                      <span className="text-xl">📱</span>
                    </div>
                    <div>
                      <p className="font-medium text-gray-900">Transferencia</p>
                      <p className="text-sm text-gray-500">
                        {salesByPaymentMethod['Transferencia']?.count || 0} {salesByPaymentMethod['Transferencia']?.count === 1 ? 'transacción' : 'transacciones'}
                      </p>
                    </div>
                  </div>
                  <p className="font-bold text-gray-900">
                    {formatCurrency(salesByPaymentMethod['Transferencia']?.total || 0)}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
