"use client";

export default function RackItem({
  rack,
  isSelected,
  orientation,
  onSelect,
}) {
  // Rack dimensions based on orientation
  const rackSize =
    orientation === "horizontal"
      ? "w-24 h-14"
      : "w-14 h-28";

  // Vacant space
  if (rack.isVacant) {
    return <div className={rackSize} />;
  }

  return (
    <div
      onClick={onSelect}
      className={`
        ${rackSize}
        flex items-center justify-center
        cursor-pointer
        rounded-sm
        text-sm font-semibold
        transition-all duration-150

        ${
          isSelected
            ? "bg-blue-100 shadow-md ring-2 ring-blue-300 text-blue-800"
            : "bg-gray-100 shadow-sm hover:shadow-md text-gray-700"
        }
      `}
    >
      {rack.rackCode}
    </div>
  );
}
