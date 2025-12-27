"use client";

import Rack from "@/components/warehouse/RackItem";

export default function WarehouseLayoutViewer({ layout }) {
  return (
    <div className="space-y-8">
      {layout.tiers.map((tier) => (
        <div key={tier.tierCode} className="border rounded-lg p-4 bg-white">
          <h2 className="font-semibold mb-4">Tier {tier.tierCode}</h2>

          <div
            className="grid"
            style={{
              gridTemplateColumns: `repeat(${tier.columns}, 80px)`,
              gridTemplateRows: `repeat(${tier.rows}, 120px)`,
              columnGap: `${tier.gapX}px`,
              rowGap: `${tier.gapY}px`,
              width: "fit-content",
            }}
          >
            {tier.racks.map((rack) => {
              if (rack.isDeleted) return null;

              // Aisle
              if (rack.isAisle) {
                return (
                  <div
                    key={rack.id}
                    style={{ gridColumn: rack.x, gridRow: rack.y }}
                    className="border-2 border-dashed border-blue-300 bg-blue-50/20 rounded-lg flex items-center justify-center text-xs text-blue-500"
                  >
                    AISLE
                  </div>
                );
              }

              // FSA
              if (rack.isVacant) {
                return (
                  <div
                    key={rack.id}
                    style={{ gridColumn: rack.x, gridRow: rack.y }}
                    className="border border-gray-200 bg-gray-50 rounded-lg flex flex-col items-center justify-center text-xs"
                  >
                    <span className="font-bold">FSA</span>
                    <span>{rack.rackCode}</span>
                  </div>
                );
              }

              // Rack
              return (
                <div
                  key={rack.id}
                  style={{ gridColumn: rack.x, gridRow: rack.y }}
                >
                  <Rack rack={rack} readOnly />
                </div>
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );
}
