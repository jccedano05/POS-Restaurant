export interface User {
  id: string;
  username: string;
  email: string;
  firstName: string;
  lastName: string;
  role: 'ADMIN' | 'MANAGER' | 'CASHIER';
  isActive: boolean;
  createdAt: Date;
}

export interface Category {
  id: string;
  name: string;
  description: string;
  parentId?: string;
  isActive: boolean;
  displayOrder: number;
}

export interface ProductVariant {
  id: string;
  productId: string;
  variantName: string;
  sku: string;
  price: number;
  cost: number;
  taxRate: number;
  isActive: boolean;
  stock: number;
}

export interface Product {
  id: string;
  name: string;
  description: string;
  categoryId: string;
  category?: Category;
  unitOfMeasure: string;
  hasVariants: boolean;
  isActive: boolean;
  imageUrl: string;
  variants: ProductVariant[];
  createdAt: Date;
}

export interface CartItem {
  variant: ProductVariant;
  product: Product;
  quantity: number;
}

export interface Sale {
  id: string;
  saleNumber: string;
  saleDate: Date;
  cashierId: string;
  cashier?: User;
  subtotal: number;
  discountAmount: number;
  taxAmount: number;
  total: number;
  paymentMethod: string;
  paymentStatus: 'PENDING' | 'COMPLETED' | 'CANCELLED';
  items: SaleItem[];
}

export interface SaleItem {
  id: string;
  saleId: string;
  productVariantId: string;
  productVariant?: ProductVariant;
  product?: Product;
  quantity: number;
  unitPrice: number;
  discount: number;
  taxRate: number;
  subtotal: number;
  costPrice: number;
}

export interface InventoryTransaction {
  id: string;
  productVariantId: string;
  productVariant?: ProductVariant;
  product?: Product;
  transactionType: 'IN' | 'OUT' | 'ADJUSTMENT';
  quantity: number;
  referenceType: string;
  referenceId?: string;
  notes: string;
  userId: string;
  user?: User;
  createdAt: Date;
}

export interface DailySalesSummary {
  date: Date;
  totalSales: number;
  totalTransactions: number;
  totalCustomers: number;
  averageTicket: number;
  topProducts: {
    product: Product;
    variant: ProductVariant;
    quantitySold: number;
    revenue: number;
  }[];
}
