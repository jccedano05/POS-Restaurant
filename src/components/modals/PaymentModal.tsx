import { useState } from 'react';
import { DollarSign, CreditCard, Smartphone, Check } from 'lucide-react';
import Modal from '../ui/Modal';
import Button from '../ui/Button';
import Input from '../ui/Input';
import { formatCurrency } from '../../lib/utils';
import { useSalesStore } from '../../store/useSalesStore';
import { useProductStore } from '../../store/useProductStore';
import { CartItem, Sale, SaleItem } from '../../types';
import { showSaleCompleteAlert } from '../../lib/sweetalert';

interface PaymentModalProps {
  isOpen: boolean;
  onClose: () => void;
  cart: CartItem[];
  subtotal: number;
  tax: number;
  total: number;
  onPaymentComplete: () => void;
}

export default function PaymentModal({
  isOpen,
  onClose,
  cart,
  subtotal,
  tax,
  total,
  onPaymentComplete,
}: PaymentModalProps) {
  const [paymentMethod, setPaymentMethod] = useState<'cash' | 'card' | 'transfer'>('cash');
  const [cashReceived, setCashReceived] = useState<string>('');
  const [isProcessing, setIsProcessing] = useState(false);
  
  const { addSale } = useSalesStore();
  const { updateVariant } = useProductStore();

  const change = parseFloat(cashReceived) - total;
  const canComplete = paymentMethod === 'cash' ? change >= 0 : true;

  const quickAmounts = [50, 100, 200, 500, 1000];

  const handleQuickAmount = (amount: number) => {
    setCashReceived(amount.toString());
  };

  const handleCompleteSale = async () => {
    if (!canComplete) return;

    setIsProcessing(true);

    // Simular procesamiento
    await new Promise(resolve => setTimeout(resolve, 1000));

    // Crear venta
    const currentUser = JSON.parse(localStorage.getItem('currentUser') || '{}');
    const saleItems: SaleItem[] = cart.map((item, index) => ({
      id: `si${Date.now()}-${index}`,
      saleId: '',
      productVariantId: item.variant.id,
      productVariant: item.variant,
      product: item.product,
      quantity: item.quantity,
      unitPrice: item.variant.price,
      discount: 0,
      taxRate: item.variant.taxRate,
      subtotal: item.variant.price * item.quantity,
      costPrice: item.variant.cost,
    }));

    const newSale: Sale = {
      id: `s${Date.now()}`,
      saleNumber: `VTA-${Date.now().toString().slice(-6)}`,
      saleDate: new Date(),
      cashierId: currentUser.id || '1',
      cashier: currentUser,
      subtotal,
      discountAmount: 0,
      taxAmount: tax,
      total,
      paymentMethod: paymentMethod === 'cash' ? 'Efectivo' : paymentMethod === 'card' ? 'Tarjeta' : 'Transferencia',
      paymentStatus: 'COMPLETED',
      items: saleItems,
    };

    addSale(newSale);

    // Actualizar inventario (reducir stock)
    cart.forEach(item => {
      updateVariant(item.variant.id, {
        stock: item.variant.stock - item.quantity
      });
    });

    setIsProcessing(false);
    onPaymentComplete();
    onClose();
    
    // Mostrar SweetAlert de venta completada
    const paymentMethodText = paymentMethod === 'cash' ? 'Efectivo' : paymentMethod === 'card' ? 'Tarjeta' : 'Transferencia';
    const changeText = paymentMethod === 'cash' && change >= 0 ? formatCurrency(change) : undefined;
    
    showSaleCompleteAlert(
      newSale.saleNumber,
      formatCurrency(total),
      paymentMethodText,
      changeText
    );
  };

  const handleClose = () => {
    if (!isProcessing) {
      setCashReceived('');
      setPaymentMethod('cash');
      onClose();
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={handleClose} title="Procesar Pago" size="md">
      <div style={{ marginBottom: '24px' }}>
        <div style={{ 
          padding: '20px', 
          backgroundColor: '#f9fafb', 
          borderRadius: '12px',
          textAlign: 'center',
          marginBottom: '24px'
        }}>
          <p style={{ fontSize: '14px', color: '#6b7280', marginBottom: '8px' }}>Total a Pagar</p>
          <p style={{ fontSize: '36px', fontWeight: '700', color: '#7c3aed' }}>
            {formatCurrency(total)}
          </p>
        </div>

        {/* Métodos de Pago */}
        <div style={{ marginBottom: '24px' }}>
          <p style={{ fontSize: '14px', fontWeight: '600', color: '#374151', marginBottom: '12px' }}>
            Método de Pago
          </p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '12px' }}>
            <button
              type="button"
              onClick={() => setPaymentMethod('cash')}
              style={{
                padding: '16px',
                border: `2px solid ${paymentMethod === 'cash' ? '#7c3aed' : '#e5e7eb'}`,
                borderRadius: '12px',
                backgroundColor: paymentMethod === 'cash' ? '#f5f3ff' : 'white',
                cursor: 'pointer',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: '8px',
                transition: 'all 0.2s',
              }}
            >
              <DollarSign size={24} color={paymentMethod === 'cash' ? '#7c3aed' : '#6b7280'} />
              <span style={{ fontSize: '14px', fontWeight: '500', color: paymentMethod === 'cash' ? '#7c3aed' : '#374151' }}>
                Efectivo
              </span>
            </button>

            <button
              type="button"
              onClick={() => setPaymentMethod('card')}
              style={{
                padding: '16px',
                border: `2px solid ${paymentMethod === 'card' ? '#7c3aed' : '#e5e7eb'}`,
                borderRadius: '12px',
                backgroundColor: paymentMethod === 'card' ? '#f5f3ff' : 'white',
                cursor: 'pointer',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: '8px',
                transition: 'all 0.2s',
              }}
            >
              <CreditCard size={24} color={paymentMethod === 'card' ? '#7c3aed' : '#6b7280'} />
              <span style={{ fontSize: '14px', fontWeight: '500', color: paymentMethod === 'card' ? '#7c3aed' : '#374151' }}>
                Tarjeta
              </span>
            </button>

            <button
              type="button"
              onClick={() => setPaymentMethod('transfer')}
              style={{
                padding: '16px',
                border: `2px solid ${paymentMethod === 'transfer' ? '#7c3aed' : '#e5e7eb'}`,
                borderRadius: '12px',
                backgroundColor: paymentMethod === 'transfer' ? '#f5f3ff' : 'white',
                cursor: 'pointer',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: '8px',
                transition: 'all 0.2s',
              }}
            >
              <Smartphone size={24} color={paymentMethod === 'transfer' ? '#7c3aed' : '#6b7280'} />
              <span style={{ fontSize: '14px', fontWeight: '500', color: paymentMethod === 'transfer' ? '#7c3aed' : '#374151' }}>
                Transferencia
              </span>
            </button>
          </div>
        </div>

        {/* Efectivo */}
        {paymentMethod === 'cash' && (
          <div>
            <Input
              label="Monto Recibido"
              type="number"
              value={cashReceived}
              onChange={(e) => setCashReceived(e.target.value)}
              placeholder="0.00"
              step="0.01"
            />

            <div style={{ display: 'flex', gap: '8px', marginTop: '12px', flexWrap: 'wrap' }}>
              {quickAmounts.map(amount => (
                <button
                  key={amount}
                  type="button"
                  onClick={() => handleQuickAmount(amount)}
                  style={{
                    padding: '8px 16px',
                    border: '1px solid #d1d5db',
                    borderRadius: '8px',
                    backgroundColor: 'white',
                    fontSize: '14px',
                    fontWeight: '500',
                    cursor: 'pointer',
                  }}
                >
                  {formatCurrency(amount)}
                </button>
              ))}
            </div>

            {cashReceived && (
              <div style={{
                marginTop: '16px',
                padding: '16px',
                backgroundColor: change >= 0 ? '#d1fae5' : '#fee2e2',
                borderRadius: '8px',
              }}>
                <p style={{ fontSize: '14px', color: change >= 0 ? '#065f46' : '#991b1b', marginBottom: '4px' }}>
                  Cambio
                </p>
                <p style={{ fontSize: '24px', fontWeight: '700', color: change >= 0 ? '#047857' : '#dc2626' }}>
                  {change >= 0 ? formatCurrency(change) : 'Insuficiente'}
                </p>
              </div>
            )}
          </div>
        )}

        {/* Tarjeta o Transferencia */}
        {(paymentMethod === 'card' || paymentMethod === 'transfer') && (
          <div style={{
            padding: '20px',
            backgroundColor: '#f0fdf4',
            borderRadius: '12px',
            textAlign: 'center',
          }}>
            <Check size={48} color="#16a34a" style={{ margin: '0 auto 12px' }} />
            <p style={{ fontSize: '16px', fontWeight: '600', color: '#166534' }}>
              {paymentMethod === 'card' ? 'Terminal lista para procesar' : 'Esperando transferencia'}
            </p>
            <p style={{ fontSize: '14px', color: '#15803d', marginTop: '4px' }}>
              Presiona "Completar Venta" cuando el pago sea confirmado
            </p>
          </div>
        )}
      </div>

      {/* Botones */}
      <div style={{ display: 'flex', gap: '12px' }}>
        <Button
          type="button"
          variant="secondary"
          onClick={handleClose}
          disabled={isProcessing}
          style={{ flex: 1 }}
        >
          Cancelar
        </Button>
        <Button
          type="button"
          variant="primary"
          onClick={handleCompleteSale}
          disabled={!canComplete || isProcessing}
          style={{ flex: 1 }}
        >
          {isProcessing ? 'Procesando...' : 'Completar Venta'}
        </Button>
      </div>
    </Modal>
  );
}
