// Mock suppliers data
export const suppliers = [
  { id: 1, name: 'Supplier A', code: 'SUP001' },
  { id: 2, name: 'Supplier B', code: 'SUP002' },
  { id: 3, name: 'Supplier C', code: 'SUP003' },
  { id: 4, name: 'Internal Transfer', code: 'INT001' },
  { id: 5, name: 'Returns', code: 'RET001' },
];

// Mock products for barcode lookup
export const products = [
  { id: 1, name: 'Product A', barcode: '123456789012', sku: 'PA001' },
  { id: 2, name: 'Product B', barcode: '123456789013', sku: 'PB002' },
  { id: 3, name: 'Product C', barcode: '123456789014', sku: 'PC003' },
  { id: 4, name: 'Product D', barcode: '123456789015', sku: 'PD004' },
  { id: 5, name: 'Product E', barcode: '123456789016', sku: 'PE005' },
];

// Mock bins data
export const availableBins = [
  'TEMP-A01', 'TEMP-A02', 'TEMP-A03', 'TEMP-B01', 'TEMP-B02', 'TEMP-B03',
  'TEMP-C01', 'TEMP-C02', 'TEMP-C03', 'TEMP-D01', 'TEMP-D02', 'TEMP-D03'
];