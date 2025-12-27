"use client";
import { useState } from "react";
import Rack from "@/components/warehouse/RackItem";

export default function WarehouseLayoutCreator() {
  const [tiers, setTiers] = useState([]);
  const [selectionType, setSelectionType] = useState("row");
  const [selectedRacks, setSelectedRacks] = useState([]);

  const addTier = () => {
    const tierCode = `T${String(tiers.length + 1).padStart(2, "0")}`;
    setTiers([
      ...tiers,
      {
        tierCode,
        columns: 5,
        rows: 6,
        gapX: 12,
        gapY: 12,
        racks: [],
        aisles: [],
        generated: false,
      },
    ]);
  };

  const updateTier = (index, field, value) => {
    const updated = [...tiers];
    updated[index][field] = value;
    setTiers(updated);
  };

  const buildRacks = ({ columns, rows }) => {
    const racks = [];
    for (let y = 1; y <= rows; y++) {
      for (let x = 1; x <= columns; x++) {
        racks.push({
          id: `${x}-${y}`,
          x,
          y,
          isAisle: false,
          isVacant: false,
          isDeleted: false,
          rackCode: "",
        });
      }
    }
    return racks;
  };

  const generateRacks = (tierIndex) => {
    const updated = [...tiers];
    const tier = updated[tierIndex];
    tier.racks = buildRacks({
      columns: Number(tier.columns),
      rows: Number(tier.rows),
    });
    tier.generated = true;
    setTiers(updated);
  };
 
  const exportLayout = () => {
    const dataStr = JSON.stringify(tiers, null, 2);
    const dataBlob = new Blob([dataStr], { type: "application/json" });
    const url = URL.createObjectURL(dataBlob);
    
    const link = document.createElement("a");
    link.href = url;
    link.download = "warehouse-layout.json";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const renumberItems = (tierIndex) => {
    const updated = [...tiers];
    const tier = updated[tierIndex];

    const generateSnakeSequence = (items) => {
      const columnsMap = items.reduce((acc, item) => {
        if (!acc[item.x]) acc[item.x] = [];
        acc[item.x].push(item);
        return acc;
      }, {});

      const sortedColKeys = Object.keys(columnsMap).sort((a, b) => Number(a) - Number(b));

      let sequence = [];
      sortedColKeys.forEach((colKey, index) => {
        const columnItems = columnsMap[colKey];
        // Snake logic: Even columns Bottom-to-Top, Odd columns Top-to-Bottom
        const sortedColumn = columnItems.sort((a, b) => {
          return index % 2 === 0 ? b.y - a.y : a.y - b.y;
        });
        sequence = [...sequence, ...sortedColumn];
      });
      return sequence;
    };

    const activeRacks = tier.racks.filter((r) => !r.isAisle && !r.isVacant && !r.isDeleted);
    const vacantRacks = tier.racks.filter((r) => r.isVacant && !r.isDeleted);

    const snakeRacks = generateSnakeSequence(activeRacks);
    const snakeFSAs = generateSnakeSequence(vacantRacks);

    tier.racks = tier.racks.map((rack) => {
      const rackIdx = snakeRacks.findIndex((s) => s.id === rack.id);
      const fsaIdx = snakeFSAs.findIndex((s) => s.id === rack.id);

      let code = "";
      if (rackIdx !== -1) code = `R${String(rackIdx + 1).padStart(2, "0")}`;
      if (fsaIdx !== -1) code = `FSA ${String(fsaIdx + 1).padStart(2, "0")}`;

      return { ...rack, rackCode: code };
    });

    setTiers(updated);
  };

  const handleRackClick = (tierIndex, rack) => {
    const updated = [...tiers];
    const tier = updated[tierIndex];

    if (selectionType === "delete") {
      tier.racks = tier.racks.map((r) =>
        r.id === rack.id
          ? { ...r, isDeleted: !r.isDeleted, isVacant: false, isAisle: false }
          : r
      );
      setTiers(updated);
      return;
    }

    if (selectionType === "vacant") {
      tier.racks = tier.racks.map((r) =>
        r.id === rack.id
          ? { ...r, isVacant: !r.isVacant, isDeleted: false, isAisle: false }
          : r
      );
      setTiers(updated);
      return;
    }

    if (rack.isAisle || rack.isVacant || rack.isDeleted) return;

    let racksToSelect = [];
    if (selectionType === "row") {
      racksToSelect = tier.racks.filter((r) => r.y === rack.y && !r.isAisle && !r.isVacant && !r.isDeleted);
    } else if (selectionType === "col") {
      racksToSelect = tier.racks.filter((r) => r.x === rack.x && !r.isAisle && !r.isVacant && !r.isDeleted);
    }
    setSelectedRacks(racksToSelect.map((r) => r.id));
  };

  const convertSelectionToAisle = (tierIndex) => {
    if (selectedRacks.length === 0) return;
    const updated = [...tiers];
    const tier = updated[tierIndex];
    const firstRack = tier.racks.find((r) => r.id === selectedRacks[0]);

    tier.racks = tier.racks.map((r) =>
      selectedRacks.includes(r.id) ? { ...r, isAisle: true, isVacant: false, rackCode: "" } : r
    );

    tier.aisles.push({
      name: `Aisle ${tier.aisles.length + 1}`,
      type: selectionType,
      index: selectionType === "row" ? firstRack.y : firstRack.x,
    });

    setTiers(updated);
    setSelectedRacks([]);
  };

  return (
    <div className="p-6 space-y-6 bg-gray-50 min-h-screen">
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-2xl font-bold">Warehouse Layout Creator</h1>
        <button onClick={addTier} className="px-4 py-2 bg-blue-600 text-white rounded-lg shadow hover:bg-blue-700 transition">
          + Add Tier
        </button>
      </div>
      

      {tiers.map((tier, tierIndex) => (
        <div key={tier.tierCode} className="border rounded-xl p-6 bg-white shadow-sm space-y-4">
          <div className="flex justify-between items-center border-b pb-2">
            <h2 className="text-lg font-semibold">Tier: {tier.tierCode}</h2>
            {tier.generated && (
              <button onClick={() => renumberItems(tierIndex)} className="px-4 py-2 bg-emerald-600 text-white rounded-md text-sm hover:bg-emerald-700">
                Generate Numbers (Snake Flow)
              </button>
            )}
          </div>

          <div className="flex gap-4 flex-wrap items-end">
            {["columns", "rows", "gapX", "gapY"].map((field) => (
              <div key={field} className="flex flex-col">
                <label className="text-[10px] font-bold text-gray-400 uppercase">{field}</label>
                <input type="number" value={tier[field]} onChange={(e) => updateTier(tierIndex, field, e.target.value)} className="border rounded px-2 py-1 w-20 outline-none focus:border-blue-500" />
              </div>
            ))}
            {!tier.generated && (
              <button onClick={() => generateRacks(tierIndex)} className="bg-blue-500 text-white rounded px-4 py-1 h-8.5">Generate Grid</button>
            )}
          </div>

          {tier.generated && (
            <div className="flex gap-3 items-end p-3 bg-gray-50 rounded-lg border">
              <div className="flex flex-col">
                <label className="text-[10px] font-bold text-gray-400 uppercase mb-1">Toolbox</label>
                <select value={selectionType} onChange={(e) => {setSelectionType(e.target.value); setSelectedRacks([]);}} className="border rounded px-3 py-1.5 bg-white text-sm">
                  <option value="row">Aisle: Row</option>
                  <option value="col">Aisle: Column</option>
                  <option value="vacant">FSA: Vacant Space</option>
                  <option value="delete">Delete: Remove Entirely</option>
                </select>
              </div>
              {(selectionType === "row" || selectionType === "col") && (
                <button onClick={() => convertSelectionToAisle(tierIndex)} className="bg-indigo-600 text-white px-4 py-1.5 rounded text-sm disabled:opacity-50" disabled={selectedRacks.length === 0}>
                  Confirm Aisle
                </button>
              )}
            </div>
          )}

          {tier.generated && (
            <div
              className="grid mt-4 relative border p-6 bg-white overflow-auto rounded-lg"
              style={{
                display: "grid",
                gridTemplateColumns: `repeat(${tier.columns}, 80px)`,
                gridTemplateRows: `repeat(${tier.rows}, 120px)`,
                columnGap: `${tier.gapX}px`,
                rowGap: `${tier.gapY}px`,
                width: "fit-content",
              }}
            >
              {tier.racks.map((rack) => {
                if (rack.isDeleted) {
                  return <div key={rack.id} onClick={() => handleRackClick(tierIndex, rack)} style={{ gridColumn: rack.x, gridRow: rack.y }} className="w-full h-full cursor-pointer hover:bg-red-50" />;
                }

                if (rack.isVacant) {
                  return (
                    <div 
                      key={rack.id} 
                      onClick={() => handleRackClick(tierIndex, rack)}
                      style={{ 
                        gridColumn: rack.x, 
                        gridRow: rack.y,
                        width: "55px",
                       
                      }}
                      className="h-full flex flex-col items-center justify-center border-2 border-gray-100 bg-gray-50/50 rounded-lg cursor-pointer"
                    >
                      <span className="text-[10px] font-bold text-gray-400 uppercase">FSA</span>
                      <span className="text-xs font-mono text-gray-600">{rack.rackCode}</span>
                    </div>
                  );
                }

                if (rack.isAisle) {
                  return <div key={rack.id} onClick={() => handleRackClick(tierIndex, rack)} style={{ gridColumn: rack.x, gridRow: rack.y }} className="w-full h-full cursor-pointer hover:bg-blue-50" />;
                }

                return (
                  <div key={rack.id} style={{ gridColumn: rack.x, gridRow: rack.y }}>
                    <Rack rack={rack} isSelected={selectedRacks.includes(rack.id)} onSelect={() => handleRackClick(tierIndex, rack)} />
                  </div>
                );
              })}

              {tier.aisles.map((aisle, i) => (
                <div
                  key={`aisle-${i}`}
                  className="border-2 border-dashed border-blue-300 bg-blue-50/10 flex items-center justify-center text-blue-500 font-bold text-[10px] rounded-lg pointer-events-none"
                  style={{
                    gridRow: aisle.type === "row" ? aisle.index : `1 / span ${tier.rows}`,
                    gridColumn: aisle.type === "col" ? aisle.index : `1 / span ${tier.columns}`,
                    zIndex: 5,
                  }}
                >
                  {aisle.name}
                </div>
              ))}
            </div>
            
          )}
          <div className="flex gap-2">
  <button
    onClick={exportLayout}
    className="px-4 py-2 bg-emerald-600 text-white rounded-lg shadow hover:bg-emerald-700 transition"
  >
    Create Warehouse (Export JSON)
  </button>
  
</div>
        </div>
        
      ))}
    </div>
  );
}