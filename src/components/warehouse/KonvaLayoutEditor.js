'use client';

import React, { useState, useRef, useCallback } from 'react';
import { Stage, Layer, Rect, Text, Group, Image as KonvaImage } from 'react-konva';
import { Button, Select, Input, Space, message, Modal } from 'antd';
import { UploadOutlined, DeleteOutlined } from '@ant-design/icons';

const { Option } = Select;

export default function KonvaLayoutEditor({ onLayoutChange }) {
  // A4 dimensions in pixels (at 96 DPI)
  const A4_WIDTH = 794;
  const A4_HEIGHT = 1123;
  // Scale down for better screen display
  const SCALE_FACTOR = 0.7;
  const CANVAS_WIDTH = A4_WIDTH * SCALE_FACTOR;
  const CANVAS_HEIGHT = A4_HEIGHT * SCALE_FACTOR;

  const [uploadedImage, setUploadedImage] = useState(null);
  const [zones, setZones] = useState([]);
  const [racks, setRacks] = useState([]);
  const [selectedZone, setSelectedZone] = useState(null);
  const [hoveredZone, setHoveredZone] = useState(null);
  const [zoneConfigs, setZoneConfigs] = useState({}); // {zoneId: {columns: number, rows: number}}
  const [showZoneModal, setShowZoneModal] = useState(false);
  const [selectedElement, setSelectedElement] = useState(null);
  const fileInputRef = useRef(null);

  const handleFileUpload = useCallback((event) => {
    const file = event.target.files[0];
    if (file && file.type === 'image/svg+xml') {
      const reader = new FileReader();
      reader.onload = (e) => {
        const parser = new DOMParser();
        const svgDoc = parser.parseFromString(e.target.result, 'image/svg+xml');

        // Parse zone boundaries from SVG
        const zoneElements = svgDoc.querySelectorAll('.zone, [data-type="zone"]');
        const parsedZones = Array.from(zoneElements).map((element, index) => {
          const rect = element.getBoundingClientRect ? element : element.querySelector('rect') || element;
          const bbox = rect.getBBox ? rect.getBBox() : {
            x: parseFloat(rect.getAttribute('x') || 0),
            y: parseFloat(rect.getAttribute('y') || 0),
            width: parseFloat(rect.getAttribute('width') || 100),
            height: parseFloat(rect.getAttribute('height') || 100)
          };

          return {
            id: `zone-${index + 1}`,
            name: element.getAttribute('data-name') || `Zone ${index + 1}`,
            x: bbox.x * SCALE_FACTOR,
            y: bbox.y * SCALE_FACTOR,
            width: bbox.width * SCALE_FACTOR,
            height: bbox.height * SCALE_FACTOR,
            originalX: bbox.x,
            originalY: bbox.y,
            originalWidth: bbox.width,
            originalHeight: bbox.height
          };
        });

        setZones(parsedZones);

        // Create image for display
        const img = new window.Image();
        img.onload = () => {
          setUploadedImage(img);
          message.success(`SVG uploaded with ${parsedZones.length} zones detected`);
        };
        img.src = e.target.result;
      };
      reader.readAsDataURL(file);
    } else {
      message.error('Please upload a valid SVG file');
    }
  }, [SCALE_FACTOR]);

  const generateRacksForZone = useCallback((zoneId) => {
    const zone = zones.find(z => z.id === zoneId);
    const config = zoneConfigs[zoneId] || { columns: 1, rows: 1 };

    if (!zone || !config.columns || !config.rows) return;

    const rackWidth = zone.width / config.columns;
    const rackHeight = zone.height / config.rows;

    const newRacks = [];
    for (let row = 0; row < config.rows; row++) {
      for (let col = 0; col < config.columns; col++) {
        const rackId = `${zoneId}-rack-${row}-${col}`;
        newRacks.push({
          id: rackId,
          name: `Rack ${row + 1}-${col + 1}`,
          zoneId: zoneId,
          x: zone.x + col * rackWidth,
          y: zone.y + row * rackHeight,
          width: rackWidth,
          height: rackHeight,
          row: row + 1,
          column: col + 1
        });
      }
    }

    setRacks(prev => {
      // Remove existing racks for this zone
      const filtered = prev.filter(r => r.zoneId !== zoneId);
      // Add new racks
      return [...filtered, ...newRacks];
    });
  }, [zones, zoneConfigs]);

  const updateZoneConfig = (zoneId, field, value) => {
    setZoneConfigs(prev => ({
      ...prev,
      [zoneId]: {
        ...prev[zoneId],
        [field]: parseInt(value) || 1
      }
    }));

    // Regenerate racks when config changes
    setTimeout(() => generateRacksForZone(zoneId), 0);
  };

  const deleteRack = (rackId) => {
    setRacks(prev => prev.filter(r => r.id !== rackId));
    setSelectedElement(null);
  };

  const handleZoneClick = (zoneId) => {
    setSelectedZone(zoneId);
    setShowZoneModal(true);
  };

  const handleZoneHover = (zoneId) => {
    setHoveredZone(zoneId);
  };

  const handleZoneLeave = () => {
    setHoveredZone(null);
  };

  const handleModalOk = () => {
    if (selectedZone) {
      generateRacksForZone(selectedZone);
    }
    setShowZoneModal(false);
  };

  const handleModalCancel = () => {
    setShowZoneModal(false);
  };

  // Notify parent of layout changes
  React.useEffect(() => {
    onLayoutChange?.({
      zones: zones.map(z => ({
        id: z.id,
        name: z.name,
        x: z.originalX,
        y: z.originalY,
        width: z.originalWidth,
        height: z.originalHeight
      })),
      tiers: zones.map(z => ({
        id: z.id,
        name: z.name,
        racks: racks.filter(r => r.zoneId === z.id).length,
        bins: racks.filter(r => r.zoneId === z.id).length * 18, // Assuming 18 bins per rack
        empty: racks.filter(r => r.zoneId === z.id).length * 18,
        full: 0,
        damaged: 0,
      })),
      racks: racks.map(r => ({
        id: r.id,
        name: r.name,
        x: r.x / SCALE_FACTOR,
        y: r.y / SCALE_FACTOR,
        width: r.width / SCALE_FACTOR,
        height: r.height / SCALE_FACTOR,
        zoneId: r.zoneId,
        row: r.row,
        column: r.column
      }))
    });
  }, [zones, racks, onLayoutChange, SCALE_FACTOR]);

  return (
    <div className="space-y-4">
      {/* Upload Section */}
      <div className="flex items-center space-x-4">
        <input
          ref={fileInputRef}
          type="file"
          accept=".svg"
          onChange={handleFileUpload}
          className="hidden"
        />
        <Button
          icon={<UploadOutlined />}
          onClick={() => fileInputRef.current?.click()}
        >
          Upload A4 SVG Layout
        </Button>
        {uploadedImage && (
          <span className="text-green-600">✓ A4 SVG loaded</span>
        )}
        <span className="text-sm text-gray-500">
          Expected size: A4 ({A4_WIDTH}×{A4_HEIGHT}px at 96 DPI)
        </span>
      </div>

      {/* Tools */}
      <div className="text-sm text-gray-600">
        <p className="mb-2"><strong>Instructions:</strong></p>
        <ul className="list-disc list-inside space-y-1">
          <li>Upload an SVG with zone boundaries (use class="zone" or data-type="zone" on elements)</li>
          <li><strong>Hover</strong> over zones to highlight them</li>
          <li><strong>Click</strong> on a zone to open the configuration popup</li>
          <li>Set the number of columns and rows to generate racks automatically</li>
          <li>Click on individual racks to select and delete them if needed</li>
        </ul>
      </div>

      {/* Canvas */}
      <div className="border rounded-lg overflow-auto bg-gray-50 max-h-96">
        <div style={{ width: CANVAS_WIDTH, height: CANVAS_HEIGHT }}>
          <Stage
            width={CANVAS_WIDTH}
            height={CANVAS_HEIGHT}
          >
          <Layer>
            {/* Background */}
            <Rect x={0} y={0} width={CANVAS_WIDTH} height={CANVAS_HEIGHT} fill="#F9FAFB" />

            {/* Uploaded SVG Image */}
            {uploadedImage && (
              <KonvaImage
                image={uploadedImage}
                x={0}
                y={0}
                width={CANVAS_WIDTH}
                height={CANVAS_HEIGHT}
              />
            )}

            {/* Zones */}
            {zones.map((zone) => (
              <Group key={zone.id}>
                <Rect
                  x={zone.x}
                  y={zone.y}
                  width={zone.width}
                  height={zone.height}
                  fill={
                    hoveredZone === zone.id
                      ? "rgba(59, 130, 246, 0.4)"
                      : selectedZone === zone.id
                      ? "rgba(59, 130, 246, 0.3)"
                      : "rgba(59, 130, 246, 0.1)"
                  }
                  stroke="#3B82F6"
                  strokeWidth={hoveredZone === zone.id || selectedZone === zone.id ? 3 : 2}
                  onClick={() => handleZoneClick(zone.id)}
                  onMouseEnter={() => handleZoneHover(zone.id)}
                  onMouseLeave={handleZoneLeave}
                  onMouseOver={() => handleZoneHover(zone.id)}
                />
                <Text
                  x={zone.x + 5}
                  y={zone.y + 20}
                  text={zone.name}
                  fontSize={14}
                  fill="#1E40AF"
                  fontStyle="bold"
                />
                <Text
                  x={zone.x + 5}
                  y={zone.y + 40}
                  text={`${racks.filter(r => r.zoneId === zone.id).length} racks`}
                  fontSize={10}
                  fill="#1E40AF"
                />
              </Group>
            ))}

            {/* Racks */}
            {racks.map((rack) => (
              <Group key={rack.id}>
                <Rect
                  x={rack.x}
                  y={rack.y}
                  width={rack.width}
                  height={rack.height}
                  fill={selectedElement?.id === rack.id ? "rgba(245, 158, 11, 0.4)" : "rgba(245, 158, 11, 0.2)"}
                  stroke="#F59E0B"
                  strokeWidth={selectedElement?.id === rack.id ? 3 : 2}
                  onClick={() => setSelectedElement({ ...rack, type: 'rack' })}
                />
                <Text
                  x={rack.x + rack.width / 2}
                  y={rack.y + rack.height / 2}
                  text={`${rack.row}-${rack.column}`}
                  fontSize={10}
                  fill="#92400E"
                  fontStyle="bold"
                  align="center"
                  verticalAlign="middle"
                />
              </Group>
            ))}
          </Layer>
        </Stage>
        </div>
      </div>

      {/* Zone Configuration */}
      {selectedZone && !showZoneModal && (
        <div className="border rounded-lg p-4 bg-blue-50">
          <h4 className="font-medium mb-2">{zones.find(z => z.id === selectedZone)?.name} Selected</h4>
          <p className="text-sm text-gray-600">Click on the zone again or use the popup to configure rows and columns.</p>
        </div>
      )}

      {/* Rack Properties */}
      {selectedElement && selectedElement.type === 'rack' && (
        <div className="border rounded-lg p-4 bg-orange-50">
          <h4 className="font-medium mb-2">Rack: {selectedElement.name}</h4>
          <Space>
            <span className="text-sm text-gray-600">
              Position: Row {selectedElement.row}, Column {selectedElement.column}
            </span>
            <Button
              danger
              icon={<DeleteOutlined />}
              onClick={() => deleteRack(selectedElement.id)}
            >
              Delete Rack
            </Button>
          </Space>
        </div>
      )}

      {/* Zone Configuration Modal */}
      <Modal
        title={`Configure ${zones.find(z => z.id === selectedZone)?.name || 'Zone'}`}
        open={showZoneModal}
        onOk={handleModalOk}
        onCancel={handleModalCancel}
        okText="Generate Racks"
      >
        {selectedZone && (
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Number of Columns
                </label>
                <Input
                  type="number"
                  min={1}
                  max={50}
                  value={zoneConfigs[selectedZone]?.columns || 1}
                  onChange={(e) => updateZoneConfig(selectedZone, 'columns', e.target.value)}
                  placeholder="e.g., 5"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Number of Rows
                </label>
                <Input
                  type="number"
                  min={1}
                  max={50}
                  value={zoneConfigs[selectedZone]?.rows || 1}
                  onChange={(e) => updateZoneConfig(selectedZone, 'rows', e.target.value)}
                  placeholder="e.g., 3"
                />
              </div>
            </div>
            <div className="text-sm text-gray-600">
              <p>This will create {((zoneConfigs[selectedZone]?.columns || 1) * (zoneConfigs[selectedZone]?.rows || 1))} racks in a grid layout.</p>
              <p>Each rack will have 18 bins by default.</p>
            </div>
          </div>
        )}
      </Modal>

      {/* Summary */}
      <div className="text-sm text-gray-600">
        <p>Zones: {zones.length} | Racks: {racks.length}</p>
        {selectedZone && (
          <p>Selected Zone: {zones.find(z => z.id === selectedZone)?.name} ({racks.filter(r => r.zoneId === selectedZone).length} racks)</p>
        )}
      </div>
    </div>
  );
}