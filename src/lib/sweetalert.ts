import Swal from 'sweetalert2';

// Configuración base para todos los alerts
const swalConfig = {
  confirmButtonColor: '#7c3aed',
  cancelButtonColor: '#6b7280',
  confirmButtonText: 'Confirmar',
  cancelButtonText: 'Cancelar',
};

// Alert de éxito
export const showSuccessAlert = (title: string, text?: string) => {
  return Swal.fire({
    icon: 'success',
    title,
    text,
    confirmButtonColor: swalConfig.confirmButtonColor,
    confirmButtonText: 'Aceptar',
    timer: 3000,
    timerProgressBar: true,
  });
};

// Alert de error
export const showErrorAlert = (title: string, text?: string) => {
  return Swal.fire({
    icon: 'error',
    title,
    text,
    confirmButtonColor: swalConfig.confirmButtonColor,
    confirmButtonText: 'Aceptar',
  });
};

// Alert de confirmación
export const showConfirmAlert = (title: string, text: string) => {
  return Swal.fire({
    icon: 'warning',
    title,
    text,
    showCancelButton: true,
    confirmButtonColor: '#dc2626',
    cancelButtonColor: swalConfig.cancelButtonColor,
    confirmButtonText: 'Sí, eliminar',
    cancelButtonText: 'Cancelar',
  });
};

// Alert de información
export const showInfoAlert = (title: string, text?: string) => {
  return Swal.fire({
    icon: 'info',
    title,
    text,
    confirmButtonColor: swalConfig.confirmButtonColor,
    confirmButtonText: 'Aceptar',
  });
};

// Alert de venta completada (personalizado)
export const showSaleCompleteAlert = (saleNumber: string, total: string, paymentMethod: string, change?: string) => {
  let html = `
    <div style="text-align: center; padding: 20px;">
      <div style="font-size: 48px; margin-bottom: 16px;">🎉</div>
      <h2 style="color: #16a34a; margin-bottom: 12px;">¡Venta Completada!</h2>
      <div style="background: #f0fdf4; padding: 16px; border-radius: 12px; margin-bottom: 16px;">
        <p style="font-size: 14px; color: #6b7280; margin: 0;">Número de Venta</p>
        <p style="font-size: 24px; font-weight: 700; color: #111827; margin: 8px 0;">${saleNumber}</p>
      </div>
      <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 12px; margin-bottom: 16px;">
        <div style="background: #f9fafb; padding: 12px; border-radius: 8px;">
          <p style="font-size: 12px; color: #6b7280; margin: 0;">Total</p>
          <p style="font-size: 20px; font-weight: 600; color: #7c3aed; margin: 4px 0;">${total}</p>
        </div>
        <div style="background: #f9fafb; padding: 12px; border-radius: 8px;">
          <p style="font-size: 12px; color: #6b7280; margin: 0;">Método</p>
          <p style="font-size: 16px; font-weight: 600; color: #111827; margin: 4px 0;">${paymentMethod}</p>
        </div>
      </div>
      ${change ? `
        <div style="background: #dbeafe; padding: 12px; border-radius: 8px;">
          <p style="font-size: 12px; color: #1e40af; margin: 0;">Cambio</p>
          <p style="font-size: 20px; font-weight: 700; color: #1e3a8a; margin: 4px 0;">${change}</p>
        </div>
      ` : ''}
    </div>
  `;

  return Swal.fire({
    html,
    confirmButtonColor: swalConfig.confirmButtonColor,
    confirmButtonText: 'Aceptar',
    width: '500px',
  });
};
