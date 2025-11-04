import { User, Category, Product, ProductVariant, Sale, SaleItem, InventoryTransaction } from '../types';

// Usuarios
export const mockUsers: User[] = [
  {
    id: '1',
    username: 'admin',
    email: 'admin@cafeteria.com',
    firstName: 'María',
    lastName: 'González',
    role: 'ADMIN',
    isActive: true,
    createdAt: new Date('2024-01-01'),
  },
  {
    id: '2',
    username: 'jperez',
    email: 'juan.perez@cafeteria.com',
    firstName: 'Juan',
    lastName: 'Pérez',
    role: 'CASHIER',
    isActive: true,
    createdAt: new Date('2024-02-15'),
  },
  {
    id: '3',
    username: 'alopez',
    email: 'ana.lopez@cafeteria.com',
    firstName: 'Ana',
    lastName: 'López',
    role: 'MANAGER',
    isActive: true,
    createdAt: new Date('2024-01-20'),
  },
];

// Categorías
export const mockCategories: Category[] = [
  {
    id: '1',
    name: 'Bebidas',
    description: 'Bebidas calientes y frías',
    isActive: true,
    displayOrder: 1,
  },
  {
    id: '2',
    name: 'Café',
    description: 'Variedades de café',
    parentId: '1',
    isActive: true,
    displayOrder: 1,
  },
  {
    id: '3',
    name: 'Té',
    description: 'Variedades de té',
    parentId: '1',
    isActive: true,
    displayOrder: 2,
  },
  {
    id: '4',
    name: 'Postres',
    description: 'Postres y dulces',
    isActive: true,
    displayOrder: 2,
  },
  {
    id: '5',
    name: 'Pasteles',
    description: 'Pasteles enteros y rebanadas',
    parentId: '4',
    isActive: true,
    displayOrder: 1,
  },
  {
    id: '6',
    name: 'Galletas',
    description: 'Galletas artesanales',
    parentId: '4',
    isActive: true,
    displayOrder: 2,
  },
];

// Productos con variantes
export const mockProducts: Product[] = [
  {
    id: '1',
    name: 'Café Americano',
    description: 'Café americano preparado con granos selectos',
    categoryId: '2',
    unitOfMeasure: 'pieza',
    hasVariants: true,
    isActive: true,
    imageUrl: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=400',
    variants: [],
    createdAt: new Date('2024-01-01'),
  },
  {
    id: '2',
    name: 'Latte',
    description: 'Café latte con leche vaporizada',
    categoryId: '2',
    unitOfMeasure: 'pieza',
    hasVariants: true,
    isActive: true,
    imageUrl: 'https://images.unsplash.com/photo-1561882468-9110e03e0f78?w=400',
    variants: [],
    createdAt: new Date('2024-01-01'),
  },
  {
    id: '3',
    name: 'Cappuccino',
    description: 'Cappuccino con espuma de leche',
    categoryId: '2',
    unitOfMeasure: 'pieza',
    hasVariants: true,
    isActive: true,
    imageUrl: 'https://images.unsplash.com/photo-1572442388796-11668a67e53d?w=400',
    variants: [],
    createdAt: new Date('2024-01-01'),
  },
  {
    id: '4',
    name: 'Mocha',
    description: 'Café mocha con chocolate',
    categoryId: '2',
    unitOfMeasure: 'pieza',
    hasVariants: true,
    isActive: true,
    imageUrl: 'https://images.unsplash.com/photo-1607260550778-aa9d29444ce1?w=400',
    variants: [],
    createdAt: new Date('2024-01-01'),
  },
  {
    id: '5',
    name: 'Té Verde',
    description: 'Té verde natural',
    categoryId: '3',
    unitOfMeasure: 'pieza',
    hasVariants: true,
    isActive: true,
    imageUrl: 'https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=400',
    variants: [],
    createdAt: new Date('2024-01-01'),
  },
  {
    id: '6',
    name: 'Té Chai',
    description: 'Té chai con especias',
    categoryId: '3',
    unitOfMeasure: 'pieza',
    hasVariants: true,
    isActive: true,
    imageUrl: 'https://images.unsplash.com/photo-1576092768241-dec231879fc3?w=400',
    variants: [],
    createdAt: new Date('2024-01-01'),
  },
  {
    id: '7',
    name: 'Pastel de Chocolate',
    description: 'Delicioso pastel de chocolate con cobertura',
    categoryId: '5',
    unitOfMeasure: 'rebanada',
    hasVariants: false,
    isActive: true,
    imageUrl: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=400',
    variants: [],
    createdAt: new Date('2024-01-01'),
  },
  {
    id: '8',
    name: 'Pastel de Zanahoria',
    description: 'Pastel de zanahoria con queso crema',
    categoryId: '5',
    unitOfMeasure: 'rebanada',
    hasVariants: false,
    isActive: true,
    imageUrl: 'https://images.unsplash.com/photo-1621303837174-89787a7d4729?w=400',
    variants: [],
    createdAt: new Date('2024-01-01'),
  },
  {
    id: '9',
    name: 'Cheesecake',
    description: 'Cheesecake de frutos rojos',
    categoryId: '5',
    unitOfMeasure: 'rebanada',
    hasVariants: false,
    isActive: true,
    imageUrl: 'https://images.unsplash.com/photo-1533134486753-c833f0ed4866?w=400',
    variants: [],
    createdAt: new Date('2024-01-01'),
  },
  {
    id: '10',
    name: 'Galleta de Avena',
    description: 'Galleta artesanal de avena con pasas',
    categoryId: '6',
    unitOfMeasure: 'pieza',
    hasVariants: false,
    isActive: true,
    imageUrl: 'https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=400',
    variants: [],
    createdAt: new Date('2024-01-01'),
  },
  {
    id: '11',
    name: 'Galleta de Chispas de Chocolate',
    description: 'Galleta con chispas de chocolate',
    categoryId: '6',
    unitOfMeasure: 'pieza',
    hasVariants: false,
    isActive: true,
    imageUrl: 'https://images.unsplash.com/photo-1499636136210-6f4ee915583e?w=400',
    variants: [],
    createdAt: new Date('2024-01-01'),
  },
  {
    id: '12',
    name: 'Croissant',
    description: 'Croissant de mantequilla',
    categoryId: '4',
    unitOfMeasure: 'pieza',
    hasVariants: false,
    isActive: true,
    imageUrl: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=400',
    variants: [],
    createdAt: new Date('2024-01-01'),
  },
];

// Variantes de productos
export const mockVariants: ProductVariant[] = [
  // Café Americano
  { id: 'v1', productId: '1', variantName: 'Chico', sku: 'CAF-AME-CH', price: 45, cost: 15, taxRate: 0.16, isActive: true, stock: 100 },
  { id: 'v2', productId: '1', variantName: 'Mediano', sku: 'CAF-AME-MD', price: 55, cost: 20, taxRate: 0.16, isActive: true, stock: 100 },
  { id: 'v3', productId: '1', variantName: 'Grande', sku: 'CAF-AME-GR', price: 65, cost: 25, taxRate: 0.16, isActive: true, stock: 100 },
  
  // Latte
  { id: 'v4', productId: '2', variantName: 'Chico', sku: 'CAF-LAT-CH', price: 55, cost: 20, taxRate: 0.16, isActive: true, stock: 100 },
  { id: 'v5', productId: '2', variantName: 'Mediano', sku: 'CAF-LAT-MD', price: 65, cost: 25, taxRate: 0.16, isActive: true, stock: 100 },
  { id: 'v6', productId: '2', variantName: 'Grande', sku: 'CAF-LAT-GR', price: 75, cost: 30, taxRate: 0.16, isActive: true, stock: 100 },
  
  // Cappuccino
  { id: 'v7', productId: '3', variantName: 'Chico', sku: 'CAF-CAP-CH', price: 50, cost: 18, taxRate: 0.16, isActive: true, stock: 100 },
  { id: 'v8', productId: '3', variantName: 'Mediano', sku: 'CAF-CAP-MD', price: 60, cost: 23, taxRate: 0.16, isActive: true, stock: 100 },
  { id: 'v9', productId: '3', variantName: 'Grande', sku: 'CAF-CAP-GR', price: 70, cost: 28, taxRate: 0.16, isActive: true, stock: 100 },
  
  // Mocha
  { id: 'v10', productId: '4', variantName: 'Chico', sku: 'CAF-MOC-CH', price: 60, cost: 22, taxRate: 0.16, isActive: true, stock: 100 },
  { id: 'v11', productId: '4', variantName: 'Mediano', sku: 'CAF-MOC-MD', price: 70, cost: 27, taxRate: 0.16, isActive: true, stock: 100 },
  { id: 'v12', productId: '4', variantName: 'Grande', sku: 'CAF-MOC-GR', price: 80, cost: 32, taxRate: 0.16, isActive: true, stock: 100 },
  
  // Té Verde
  { id: 'v13', productId: '5', variantName: 'Chico', sku: 'TE-VER-CH', price: 40, cost: 12, taxRate: 0.16, isActive: true, stock: 100 },
  { id: 'v14', productId: '5', variantName: 'Mediano', sku: 'TE-VER-MD', price: 50, cost: 17, taxRate: 0.16, isActive: true, stock: 100 },
  { id: 'v15', productId: '5', variantName: 'Grande', sku: 'TE-VER-GR', price: 60, cost: 22, taxRate: 0.16, isActive: true, stock: 100 },
  
  // Té Chai
  { id: 'v16', productId: '6', variantName: 'Chico', sku: 'TE-CHA-CH', price: 45, cost: 15, taxRate: 0.16, isActive: true, stock: 100 },
  { id: 'v17', productId: '6', variantName: 'Mediano', sku: 'TE-CHA-MD', price: 55, cost: 20, taxRate: 0.16, isActive: true, stock: 100 },
  { id: 'v18', productId: '6', variantName: 'Grande', sku: 'TE-CHA-GR', price: 65, cost: 25, taxRate: 0.16, isActive: true, stock: 100 },
  
  // Productos sin variantes (variante única)
  { id: 'v19', productId: '7', variantName: 'Rebanada', sku: 'PAS-CHO-REB', price: 65, cost: 25, taxRate: 0.16, isActive: true, stock: 24 },
  { id: 'v20', productId: '8', variantName: 'Rebanada', sku: 'PAS-ZAN-REB', price: 60, cost: 22, taxRate: 0.16, isActive: true, stock: 24 },
  { id: 'v21', productId: '9', variantName: 'Rebanada', sku: 'CHE-FRU-REB', price: 70, cost: 28, taxRate: 0.16, isActive: true, stock: 16 },
  { id: 'v22', productId: '10', variantName: 'Pieza', sku: 'GAL-AVE-PIE', price: 25, cost: 8, taxRate: 0.16, isActive: true, stock: 50 },
  { id: 'v23', productId: '11', variantName: 'Pieza', sku: 'GAL-CHO-PIE', price: 28, cost: 10, taxRate: 0.16, isActive: true, stock: 50 },
  { id: 'v24', productId: '12', variantName: 'Pieza', sku: 'CRO-MAN-PIE', price: 35, cost: 12, taxRate: 0.16, isActive: true, stock: 30 },
];

// Asignar variantes a productos
mockProducts.forEach(product => {
  product.variants = mockVariants.filter(v => v.productId === product.id);
  product.category = mockCategories.find(c => c.id === product.categoryId);
});

// Ventas del día
export const mockSales: Sale[] = [
  {
    id: 's1',
    saleNumber: 'VTA-001',
    saleDate: new Date(),
    cashierId: '2',
    subtotal: 155.00,
    discountAmount: 0,
    taxAmount: 24.80,
    total: 179.80,
    paymentMethod: 'Efectivo',
    paymentStatus: 'COMPLETED',
    items: [],
  },
  {
    id: 's2',
    saleNumber: 'VTA-002',
    saleDate: new Date(),
    cashierId: '2',
    subtotal: 120.00,
    discountAmount: 12.00,
    taxAmount: 17.28,
    total: 125.28,
    paymentMethod: 'Tarjeta',
    paymentStatus: 'COMPLETED',
    items: [],
  },
];

// Insumos / Materias Primas
export interface RawMaterial {
  id: string;
  name: string;
  description: string;
  category: string;
  unit: string;
  stock: number;
  minStock: number;
  cost: number;
}

export const mockRawMaterials: RawMaterial[] = [
  // Café
  { id: 'rm1', name: 'Café en Grano Arábica', description: 'Café premium de origen colombiano', category: 'Café', unit: 'kg', stock: 15, minStock: 5, cost: 450 },
  { id: 'rm2', name: 'Café Molido', description: 'Café molido para espresso', category: 'Café', unit: 'kg', stock: 8, minStock: 3, cost: 380 },
  
  // Lácteos
  { id: 'rm3', name: 'Leche Entera', description: 'Leche fresca pasteurizada', category: 'Lácteos', unit: 'litros', stock: 25, minStock: 10, cost: 22 },
  { id: 'rm4', name: 'Leche Deslactosada', description: 'Leche sin lactosa', category: 'Lácteos', unit: 'litros', stock: 12, minStock: 5, cost: 28 },
  { id: 'rm5', name: 'Crema para Batir', description: 'Crema para cappuccino', category: 'Lácteos', unit: 'litros', stock: 8, minStock: 3, cost: 65 },
  
  // Endulzantes
  { id: 'rm6', name: 'Azúcar Blanca', description: 'Azúcar refinada', category: 'Endulzantes', unit: 'kg', stock: 20, minStock: 5, cost: 25 },
  { id: 'rm7', name: 'Splenda', description: 'Endulzante artificial', category: 'Endulzantes', unit: 'cajas', stock: 15, minStock: 5, cost: 85 },
  { id: 'rm8', name: 'Miel de Agave', description: 'Endulzante natural', category: 'Endulzantes', unit: 'litros', stock: 5, minStock: 2, cost: 120 },
  
  // Saborizantes
  { id: 'rm9', name: 'Jarabe de Vainilla', description: 'Saborizante para bebidas', category: 'Saborizantes', unit: 'litros', stock: 4, minStock: 2, cost: 180 },
  { id: 'rm10', name: 'Jarabe de Caramelo', description: 'Saborizante para bebidas', category: 'Saborizantes', unit: 'litros', stock: 3, minStock: 2, cost: 180 },
  { id: 'rm11', name: 'Chocolate en Polvo', description: 'Cocoa premium', category: 'Saborizantes', unit: 'kg', stock: 6, minStock: 2, cost: 220 },
  
  // Té
  { id: 'rm12', name: 'Té Verde en Hojas', description: 'Té verde premium', category: 'Té', unit: 'kg', stock: 3, minStock: 1, cost: 350 },
  { id: 'rm13', name: 'Té Chai', description: 'Mezcla de especias', category: 'Té', unit: 'kg', stock: 2, minStock: 1, cost: 420 },
  
  // Repostería
  { id: 'rm14', name: 'Harina de Trigo', description: 'Harina para repostería', category: 'Repostería', unit: 'kg', stock: 30, minStock: 10, cost: 18 },
  { id: 'rm15', name: 'Huevos', description: 'Huevos frescos', category: 'Repostería', unit: 'piezas', stock: 120, minStock: 36, cost: 3.5 },
  { id: 'rm16', name: 'Mantequilla', description: 'Mantequilla sin sal', category: 'Repostería', unit: 'kg', stock: 8, minStock: 3, cost: 95 },
  { id: 'rm17', name: 'Queso Crema', description: 'Para cheesecake', category: 'Repostería', unit: 'kg', stock: 5, minStock: 2, cost: 110 },
  { id: 'rm18', name: 'Chispas de Chocolate', description: 'Para galletas', category: 'Repostería', unit: 'kg', stock: 4, minStock: 2, cost: 180 },
  { id: 'rm19', name: 'Avena', description: 'Avena en hojuelas', category: 'Repostería', unit: 'kg', stock: 6, minStock: 2, cost: 35 },
  
  // Desechables
  { id: 'rm20', name: 'Vasos 8oz', description: 'Vasos de papel chicos', category: 'Desechables', unit: 'piezas', stock: 500, minStock: 100, cost: 0.8 },
  { id: 'rm21', name: 'Vasos 12oz', description: 'Vasos de papel medianos', category: 'Desechables', unit: 'piezas', stock: 450, minStock: 100, cost: 1.2 },
  { id: 'rm22', name: 'Vasos 16oz', description: 'Vasos de papel grandes', category: 'Desechables', unit: 'piezas', stock: 400, minStock: 100, cost: 1.5 },
  { id: 'rm23', name: 'Tapas para Vasos', description: 'Tapas plásticas', category: 'Desechables', unit: 'piezas', stock: 800, minStock: 200, cost: 0.5 },
  { id: 'rm24', name: 'Servilletas', description: 'Servilletas de papel', category: 'Desechables', unit: 'paquetes', stock: 25, minStock: 10, cost: 45 },
  { id: 'rm25', name: 'Popotes', description: 'Popotes biodegradables', category: 'Desechables', unit: 'piezas', stock: 600, minStock: 200, cost: 0.3 },
];

// Transacciones de inventario
export const mockInventoryTransactions: InventoryTransaction[] = [
  {
    id: 't1',
    productVariantId: 'v1',
    transactionType: 'IN',
    quantity: 50,
    referenceType: 'PURCHASE',
    notes: 'Compra inicial de inventario',
    userId: '3',
    createdAt: new Date('2024-10-15'),
  },
  {
    id: 't2',
    productVariantId: 'v19',
    transactionType: 'OUT',
    quantity: 8,
    referenceType: 'SALE',
    referenceId: 's1',
    notes: 'Venta del día',
    userId: '2',
    createdAt: new Date(),
  },
];

// Asignar relaciones
mockInventoryTransactions.forEach(transaction => {
  const variant = mockVariants.find(v => v.id === transaction.productVariantId);
  if (variant) {
    transaction.productVariant = variant;
    transaction.product = mockProducts.find(p => p.id === variant.productId);
  }
  transaction.user = mockUsers.find(u => u.id === transaction.userId);
});
