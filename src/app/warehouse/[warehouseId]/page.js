import { notFound } from "next/navigation";
import WarehouseLayoutViewer from "@/components/warehouse/WarehouseLayoutViewer";

// IMPORTANT: map warehouse IDs to layout files
const layoutsMap = {
  WH01: () => import("@/data/layouts/WH01.json"),
  // WH02: () => import("@/data/layouts/WH02.json"),
};

export default async function WarehousePage({ params }) {
  const { warehouseId } = params;

  const loadLayout = layoutsMap[warehouseId];

  if (!loadLayout) {
    notFound();
  }

  const layoutModule = await loadLayout();
  const warehouseLayout = layoutModule.default;

  return (
    <div className="p-6 space-y-4">
      <h1 className="text-2xl font-bold">
        Warehouse: {warehouseLayout.name} ({warehouseId})
      </h1>

      {/* Render saved layout */}
      <WarehouseLayoutViewer layout={warehouseLayout} />
    </div>
  );
}
