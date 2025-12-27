export default function TierLayout({ tier }) {
  if (tier.id === 1) {
    // Show the saved SVG for tier 1
    return (
      <div className="p-4">
        <h3 className="text-lg font-semibold mb-4">Tier {tier.id} Layout</h3>
        <img
          src="/layouts/warehouse-tier-1.svg"
          alt={`Tier ${tier.id} Layout`}
          className="max-w-full h-auto border rounded"
        />
        <div className="mt-4 text-sm text-gray-600">
          <p>Total Racks: {tier.racks}</p>
          <p>Bins per Rack: {tier.bins / tier.racks}</p>
          <p>Status - Empty: {tier.empty} | Full: {tier.full} | Damaged: {tier.damaged}</p>
        </div>
      </div>
    );
  }

  // For other tiers, show generated SVG
  const columns = 4;
  const rows = Math.ceil(tier.racks / columns);

  return (
    <div className="p-4">
      <h3 className="text-lg font-semibold mb-4">Tier {tier.id} Layout</h3>
      <svg width="400" height={rows * 60 + 20} viewBox={`0 0 400 ${rows * 60 + 20}`}>
        {Array.from({ length: tier.racks }, (_, i) => {
          const x = (i % columns) * 90 + 10;
          const y = Math.floor(i / columns) * 60 + 10;
          return (
            <g key={i}>
              <rect
                x={x}
                y={y}
                width="80"
                height="50"
                fill="#e5e7eb"
                stroke="#6b7280"
                strokeWidth="2"
              />
              <text
                x={x + 40}
                y={y + 30}
                textAnchor="middle"
                dominantBaseline="middle"
                fontSize="12"
                fill="#374151"
              >
                Rack {i + 1}
              </text>
            </g>
          );
        })}
      </svg>
      <div className="mt-4 text-sm text-gray-600">
        <p>Total Racks: {tier.racks}</p>
        <p>Bins per Rack: {tier.bins / tier.racks}</p>
        <p>Status - Empty: {tier.empty} | Full: {tier.full} | Damaged: {tier.damaged}</p>
      </div>
    </div>
  );
}