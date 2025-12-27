export default function BinDrawer({ bin }) {
  return (
    <div className="border p-4 mb-2">
      <h4 className="font-semibold">Bin {bin.id}</h4>
      <p>Product: {bin.product}</p>
      <p>Quantity: {bin.quantity}</p>
      {/* Add edit functionality here */}
    </div>
  );
}