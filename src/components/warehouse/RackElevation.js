export default function RackElevation({ rack }) {
  return (
    <div className="border p-4 mb-4">
      <h3 className="text-lg font-semibold">Rack {rack.id}</h3>
      <div className="grid grid-cols-5 gap-2">
        {rack.bins.map(bin => (
          <div key={bin.id} className="border p-2 text-center">
            <div className="text-sm">{bin.product}</div>
            <div className="text-xs text-gray-500">Qty: {bin.quantity}</div>
          </div>
        ))}
      </div>
    </div>
  );
}