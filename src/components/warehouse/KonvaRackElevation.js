'use client';

import { Stage, Layer, Rect, Text } from 'react-konva';
import { useEffect, useState } from 'react';

const getBinColor = (className) => {
  if (className.includes('empty')) return '#E5E7EB';
  if (className.includes('full')) return '#22C55E';
  if (className.includes('partial')) return '#FACC15';
  if (className.includes('damaged')) return '#EF4444';
  if (className.includes('blocked')) return '#6B7280';
  return '#E5E7EB'; // default
};

export default function KonvaRackElevation({ rackId }) {
  const [elevationData, setElevationData] = useState(null);

  useEffect(() => {
    // Load the rack elevation SVG
    fetch('/layouts/rack-elevation.svg')
      .then(response => response.text())
      .then(svgText => {
        // Parse SVG and extract elements
        const parser = new DOMParser();
        const svgDoc = parser.parseFromString(svgText, 'image/svg+xml');

        const frame = Array.from(svgDoc.querySelectorAll('.frame')).map(rect => ({
          x: parseFloat(rect.getAttribute('x')),
          y: parseFloat(rect.getAttribute('y')),
          width: parseFloat(rect.getAttribute('width')),
          height: parseFloat(rect.getAttribute('height'))
        }));

        const bins = Array.from(svgDoc.querySelectorAll('.bin')).map(rect => ({
          x: parseFloat(rect.getAttribute('x')),
          y: parseFloat(rect.getAttribute('y')),
          width: parseFloat(rect.getAttribute('width')),
          height: parseFloat(rect.getAttribute('height')),
          fill: getBinColor(rect.getAttribute('class')),
          binId: rect.getAttribute('data-bin')
        }));

        const labels = Array.from(svgDoc.querySelectorAll('.label')).map(text => ({
          x: parseFloat(text.getAttribute('x')),
          y: parseFloat(text.getAttribute('y')),
          text: text.textContent
        }));

        setElevationData({ frame, bins, labels });
      });
  }, [rackId]);

  if (!elevationData) return <div className="flex items-center justify-center h-64">Loading rack elevation...</div>;

  return (
    <div className="overflow-auto">
      <Stage width={360} height={540}>
        <Layer>
          {/* Frame */}
          {elevationData.frame.map((f, index) => (
            <Rect
              key={`frame-${index}`}
              x={f.x}
              y={f.y}
              width={f.width}
              height={f.height}
              fill="transparent"
              stroke="#111"
              strokeWidth={2}
            />
          ))}

          {/* Bins */}
          {elevationData.bins.map((bin, index) => (
            <Rect
              key={`bin-${index}`}
              x={bin.x}
              y={bin.y}
              width={bin.width}
              height={bin.height}
              fill={bin.fill}
              stroke="#111"
              strokeWidth={1}
              onMouseEnter={(e) => {
                document.body.style.cursor = 'pointer';
              }}
              onMouseLeave={(e) => {
                document.body.style.cursor = 'default';
              }}
            />
          ))}

          {/* Labels */}
          {elevationData.labels.map((label, index) => (
            <Text
              key={`label-${index}`}
              x={label.x}
              y={label.y}
              text={label.text}
              fontSize={12}
              fontFamily="Arial"
              fill="#111"
            />
          ))}
        </Layer>
      </Stage>
    </div>
  );
}