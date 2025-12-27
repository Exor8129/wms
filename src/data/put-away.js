// Mock put-away data
export const pendingPutAwayItems = [
  {
    id: 1,
    receiptId: 'GR001',
    product: 'Product A',
    sku: 'PA001',
    batch: 'BATCH001',
    quantity: 50,
    tempBin: 'TEMP-A01',
    expiryDate: '2025-02-15',
    supplier: 'Supplier A',
    receivedDate: '2025-12-23',
    status: 'pending'
  },
  {
    id: 2,
    receiptId: 'GR001',
    product: 'Product B',
    sku: 'PB002',
    batch: 'BATCH002',
    quantity: 25,
    tempBin: 'TEMP-A02',
    expiryDate: '2025-01-20',
    supplier: 'Supplier B',
    receivedDate: '2025-12-23',
    status: 'pending'
  },
  {
    id: 3,
    receiptId: 'GR002',
    product: 'Product C',
    sku: 'PC003',
    batch: 'BATCH003',
    quantity: 100,
    tempBin: 'TEMP-B01',
    expiryDate: '2025-01-10',
    supplier: 'Supplier C',
    receivedDate: '2025-12-22',
    status: 'pending'
  },
  {
    id: 4,
    receiptId: 'GR002',
    product: 'Product A',
    sku: 'PA001',
    batch: 'BATCH001',
    quantity: 30,
    tempBin: 'TEMP-B02',
    expiryDate: '2025-03-01',
    supplier: 'Supplier A',
    receivedDate: '2025-12-22',
    status: 'pending'
  }
];

// Mock permanent bin locations
export const permanentBins = [
  { id: 'A-01-01', location: 'Tier 1, Rack A, Level 1', capacity: 100, currentStock: 0, status: 'available' },
  { id: 'A-01-02', location: 'Tier 1, Rack A, Level 2', capacity: 100, currentStock: 45, status: 'available' },
  { id: 'A-01-03', location: 'Tier 1, Rack A, Level 3', capacity: 100, currentStock: 100, status: 'full' },
  { id: 'A-02-01', location: 'Tier 1, Rack A, Level 1', capacity: 100, currentStock: 0, status: 'available' },
  { id: 'A-02-02', location: 'Tier 1, Rack A, Level 2', capacity: 100, currentStock: 20, status: 'available' },
  { id: 'B-01-01', location: 'Tier 1, Rack B, Level 1', capacity: 150, currentStock: 0, status: 'available' },
  { id: 'B-01-02', location: 'Tier 1, Rack B, Level 2', capacity: 150, currentStock: 75, status: 'available' },
  { id: 'B-02-01', location: 'Tier 1, Rack B, Level 1', capacity: 150, currentStock: 150, status: 'full' },
  { id: 'C-01-01', location: 'Tier 2, Rack A, Level 1', capacity: 200, currentStock: 0, status: 'blocked' },
  { id: 'C-01-02', location: 'Tier 2, Rack A, Level 2', capacity: 200, currentStock: 50, status: 'available' }
];