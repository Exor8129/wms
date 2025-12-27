// API route for warehouses
// GET /api/warehouse - get all warehouses
// POST /api/warehouse - create new warehouse

export async function GET() {
  // Mock data for now
  const warehouses = [
    { id: 1, name: 'Main Warehouse', location: 'City A' },
    { id: 2, name: 'Secondary Warehouse', location: 'City B' },
  ];
  return Response.json(warehouses);
}

export async function POST(request) {
  const body = await request.json();
  // Mock create
  const newWarehouse = { id: Date.now(), ...body };
  return Response.json(newWarehouse, { status: 201 });
}