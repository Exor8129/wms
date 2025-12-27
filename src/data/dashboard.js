// Mock dashboard data
export const products = [
  { id: 1, name: 'Product A', sku: 'PA001', category: 'Electronics' },
  { id: 2, name: 'Product B', sku: 'PB002', category: 'Clothing' },
  { id: 3, name: 'Product C', sku: 'PC003', category: 'Food' },
  { id: 4, name: 'Product D', sku: 'PD004', category: 'Electronics' },
  { id: 5, name: 'Product E', sku: 'PE005', category: 'Clothing' },
];

export const stockAlerts = [
  { id: 1, product: 'Product A', currentStock: 5, minStock: 10, warehouse: 'WH-01' },
  { id: 2, product: 'Product C', currentStock: 2, minStock: 15, warehouse: 'WH-02' },
  { id: 3, product: 'Product D', currentStock: 8, minStock: 12, warehouse: 'WH-01' },
];

export const nearExpiryAlerts = [
  { id: 1, product: 'Product A', batch: 'BATCH001', expiryDate: '2025-01-15', daysLeft: 5 },
  { id: 2, product: 'Product C', batch: 'BATCH003', expiryDate: '2025-01-20', daysLeft: 10 },
  { id: 3, product: 'Product B', batch: 'BATCH002', expiryDate: '2025-01-25', daysLeft: 15 },
];

export const recentTransactions = [
  {
    id: 1,
    date: '2025-12-23',
    product: 'Product A',
    batch: 'BATCH001',
    quantity: 50,
    operation: 'Inbound',
    user: 'John Doe'
  },
  {
    id: 2,
    date: '2025-12-23',
    product: 'Product B',
    batch: 'BATCH002',
    quantity: 25,
    operation: 'Outbound',
    user: 'Jane Smith'
  },
  {
    id: 3,
    date: '2025-12-22',
    product: 'Product C',
    batch: 'BATCH003',
    quantity: 100,
    operation: 'Inbound',
    user: 'Bob Johnson'
  },
  {
    id: 4,
    date: '2025-12-22',
    product: 'Product A',
    batch: 'BATCH001',
    quantity: 30,
    operation: 'Outbound',
    user: 'Alice Brown'
  },
  {
    id: 5,
    date: '2025-12-21',
    product: 'Product D',
    batch: 'BATCH004',
    quantity: 75,
    operation: 'Inbound',
    user: 'Charlie Wilson'
  },
  {
    id: 6,
    date: '2025-12-21',
    product: 'Product E',
    batch: 'BATCH005',
    quantity: 40,
    operation: 'Outbound',
    user: 'Diana Davis'
  },
  {
    id: 7,
    date: '2025-12-20',
    product: 'Product B',
    batch: 'BATCH002',
    quantity: 60,
    operation: 'Inbound',
    user: 'Eve Garcia'
  },
  {
    id: 8,
    date: '2025-12-20',
    product: 'Product C',
    batch: 'BATCH003',
    quantity: 20,
    operation: 'Outbound',
    user: 'Frank Miller'
  },
];