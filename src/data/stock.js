// Mock stock/bin data
export const stockData = [
  {
    id: 1,
    warehouse: 'WH-01',
    rack: 'RACK-A',
    bin: 'L3-C1-B1',
    product: 'Product A',
    batch: 'BATCH001',
    quantity: 25,
    expiry: '2025-02-15',
    status: 'normal'
  },
  {
    id: 2,
    warehouse: 'WH-01',
    rack: 'RACK-A',
    bin: 'L3-C1-B2',
    product: 'Product B',
    batch: 'BATCH002',
    quantity: 3,
    expiry: '2025-01-20',
    status: 'low-stock'
  },
  {
    id: 3,
    warehouse: 'WH-01',
    rack: 'RACK-B',
    bin: 'L2-C1-B1',
    product: 'Product C',
    batch: 'BATCH003',
    quantity: 45,
    expiry: '2025-01-10',
    status: 'near-expiry'
  },
  {
    id: 4,
    warehouse: 'WH-01',
    rack: 'RACK-B',
    bin: 'L2-C2-B1',
    product: 'Product A',
    batch: 'BATCH001',
    quantity: 12,
    expiry: '2025-03-01',
    status: 'normal'
  },
  {
    id: 5,
    warehouse: 'WH-02',
    rack: 'RACK-A',
    bin: 'L3-C1-B1',
    product: 'Product D',
    batch: 'BATCH004',
    quantity: 1,
    expiry: '2025-01-25',
    status: 'low-stock'
  },
  {
    id: 6,
    warehouse: 'WH-02',
    rack: 'RACK-B',
    bin: 'L2-C1-B1',
    product: 'Product E',
    batch: 'BATCH005',
    quantity: 30,
    expiry: '2025-04-15',
    status: 'normal'
  },
  {
    id: 7,
    warehouse: 'WH-01',
    rack: 'RACK-C',
    bin: 'L1-C1-B1',
    product: 'Product B',
    batch: 'BATCH002',
    quantity: 8,
    expiry: '2025-01-05',
    status: 'near-expiry'
  },
  {
    id: 8,
    warehouse: 'WH-02',
    rack: 'RACK-A',
    bin: 'L2-C2-B2',
    product: 'Product C',
    batch: 'BATCH003',
    quantity: 22,
    expiry: '2025-02-28',
    status: 'normal'
  }
];