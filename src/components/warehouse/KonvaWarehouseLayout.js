'use client';

import { Stage, Layer, Rect, Text, Group } from 'react-konva';
import { useEffect, useState } from 'react';
import KonvaRackElevation from './KonvaRackElevation';

export default function WarehouseLayout({ warehouseId }) {
  const [layoutData, setLayoutData] = useState(null);
  const [selectedRack, setSelectedRack] = useState(null);

  useEffect(() => {
    // Load the SVG file
    fetch(`/layouts/warehouse-tier-1.svg`)
      .then(response => response.text())
      .then(svgText => {
        // Parse SVG and extract rack data
        const parser = new DOMParser();
        const svgDoc = parser.parseFromString(svgText, 'image/svg+xml');
        const racks = Array.from(svgDoc.querySelectorAll('.rack')).map(rect => ({
          x: parseFloat(rect.getAttribute('x')),
          y: parseFloat(rect.getAttribute('y')),
          width: parseFloat(rect.getAttribute('width')),
          height: parseFloat(rect.getAttribute('height')),
          id: rect.getAttribute('data-rack-id')
        }));

        const labels = Array.from(svgDoc.querySelectorAll('.label')).map(text => ({
          x: parseFloat(text.getAttribute('x')),
          y: parseFloat(text.getAttribute('y')),
          text: text.textContent
        }));

        setLayoutData({ racks, labels });
      });
  }, [warehouseId]);

  const handleRackClick = (rackId) => {
    setSelectedRack(rackId);
  };

  if (!layoutData) return <div>Loading...</div>;

  return (
    <div className="relative">
      <Stage width={1200} height={600}>
        <Layer>
          {/* Background */}
          <Rect x={0} y={0} width={1200} height={600} fill="#F9FAFB" />

          {/* Racks */}
          {layoutData.racks.map((rack, index) => (
            <Group key={index}>
              <Rect
                x={rack.x}
                y={rack.y}
                width={rack.width}
                height={rack.height}
                fill="#E5E7EB"
                stroke="#111"
                strokeWidth={2}
                onClick={() => handleRackClick(rack.id)}
                onMouseEnter={(e) => {
                  e.target.fill('#CBD5E1');
                  document.body.style.cursor = 'pointer';
                }}
                onMouseLeave={(e) => {
                  e.target.fill('#E5E7EB');
                  document.body.style.cursor = 'default';
                }}
              />
            </Group>
          ))}

          {/* Labels */}
          {layoutData.labels.map((label, index) => (
            <Text
              key={index}
              x={label.x}
              y={label.y}
              text={label.text}
              fontSize={14}
              fontFamily="Arial"
              fill="#111"
            />
          ))}
        </Layer>
      </Stage>

      {selectedRack && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 max-w-4xl w-full mx-4 max-h-[90vh] overflow-hidden">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-xl font-semibold">Rack Elevation: {selectedRack}</h3>
              <button onClick={() => setSelectedRack(null)} className="text-gray-500 hover:text-gray-700 text-2xl">×</button>
            </div>
            <KonvaRackElevation rackId={selectedRack} />
          </div>
        </div>
      )}
    </div>
  );
}