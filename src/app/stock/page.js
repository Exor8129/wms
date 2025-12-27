'use client';

import { useState, useMemo } from 'react';
import { ChevronUpIcon, ChevronDownIcon, MagnifyingGlassIcon, FunnelIcon } from '@heroicons/react/24/outline';
import { DocumentArrowDownIcon, AdjustmentsHorizontalIcon } from '@heroicons/react/24/solid';
import { warehouses } from '../../data/warehouse';
import { stockData } from '../../data/stock';

const getStatusColor = (status) => {
  switch (status) {
    case 'low-stock':
      return 'bg-red-100 text-red-800 border-red-200';
    case 'near-expiry':
      return 'bg-yellow-100 text-yellow-800 border-yellow-200';
    default:
      return 'bg-green-100 text-green-800 border-green-200';
  }
};

const getStatusText = (status) => {
  switch (status) {
    case 'low-stock':
      return 'Low Stock';
    case 'near-expiry':
      return 'Near Expiry';
    default:
      return 'Normal';
  }
};

export default function StockView() {
  const [selectedWarehouse, setSelectedWarehouse] = useState('');
  const [productSearch, setProductSearch] = useState('');
  const [batchFilter, setBatchFilter] = useState('');
  const [sortConfig, setSortConfig] = useState({ key: null, direction: 'asc' });

  // Filter data
  const filteredData = useMemo(() => {
    return stockData.filter(item => {
      const matchesWarehouse = !selectedWarehouse || item.warehouse === selectedWarehouse;
      const matchesProduct = !productSearch || item.product.toLowerCase().includes(productSearch.toLowerCase());
      const matchesBatch = !batchFilter || item.batch.toLowerCase().includes(batchFilter.toLowerCase());

      return matchesWarehouse && matchesProduct && matchesBatch;
    });
  }, [selectedWarehouse, productSearch, batchFilter]);

  // Sort data
  const sortedData = useMemo(() => {
    if (!sortConfig.key) return filteredData;

    return [...filteredData].sort((a, b) => {
      const aValue = a[sortConfig.key];
      const bValue = b[sortConfig.key];

      if (aValue < bValue) {
        return sortConfig.direction === 'asc' ? -1 : 1;
      }
      if (aValue > bValue) {
        return sortConfig.direction === 'asc' ? 1 : -1;
      }
      return 0;
    });
  }, [filteredData, sortConfig]);

  const handleSort = (key) => {
    setSortConfig(prevConfig => ({
      key,
      direction: prevConfig.key === key && prevConfig.direction === 'asc' ? 'desc' : 'asc'
    }));
  };

  const exportToCSV = () => {
    const headers = ['Warehouse', 'Rack', 'Bin', 'Product', 'Batch', 'Qty', 'Expiry', 'Status'];
    const csvContent = [
      headers.join(','),
      ...sortedData.map(item => [
        item.warehouse,
        item.rack,
        item.bin,
        item.product,
        item.batch,
        item.quantity,
        item.expiry,
        getStatusText(item.status)
      ].join(','))
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);
    link.setAttribute('download', 'stock_data.csv');
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const exportToPDF = () => {
    // Basic PDF export simulation - in a real app, you'd use a library like jsPDF
    alert('PDF export functionality would be implemented with a PDF generation library like jsPDF');
  };

  const adjustStock = (item) => {
    // In a real app, this would open a modal or navigate to an adjustment form
    alert(`Adjust stock for ${item.product} in ${item.bin}`);
  };

  return (
    <div className="p-6">
      <div className="mb-6">
        <h1 className="text-3xl font-bold">Stock View / Bin View</h1>
        <p className="text-gray-600 mt-1">Monitor and manage inventory across all warehouses and bins</p>
      </div>

      {/* Filter Section */}
      <div className="bg-white rounded-lg shadow p-6 mb-6">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1">
            <label className="block text-sm font-medium text-gray-700 mb-1">Warehouse</label>
            <select
              value={selectedWarehouse}
              onChange={(e) => setSelectedWarehouse(e.target.value)}
              className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="">All Warehouses</option>
              {warehouses.map(warehouse => (
                <option key={warehouse.id} value={warehouse.name}>
                  {warehouse.name} - {warehouse.location}
                </option>
              ))}
            </select>
          </div>

          <div className="flex-1">
            <label className="block text-sm font-medium text-gray-700 mb-1">Product Search</label>
            <div className="relative">
              <MagnifyingGlassIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search products..."
                value={productSearch}
                onChange={(e) => setProductSearch(e.target.value)}
                className="w-full pl-10 border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>

          <div className="flex-1">
            <label className="block text-sm font-medium text-gray-700 mb-1">Batch Filter</label>
            <input
              type="text"
              placeholder="Filter by batch..."
              value={batchFilter}
              onChange={(e) => setBatchFilter(e.target.value)}
              className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex justify-between items-center mb-4">
        <div className="text-sm text-gray-600">
          Showing {sortedData.length} of {stockData.length} items
        </div>
        <div className="flex gap-2">
          <button
            onClick={exportToCSV}
            className="flex items-center gap-2 bg-green-600 text-white px-4 py-2 rounded-md hover:bg-green-700 transition-colors"
          >
            <DocumentArrowDownIcon className="h-4 w-4" />
            Export CSV
          </button>
          <button
            onClick={exportToPDF}
            className="flex items-center gap-2 bg-red-600 text-white px-4 py-2 rounded-md hover:bg-red-700 transition-colors"
          >
            <DocumentArrowDownIcon className="h-4 w-4" />
            Export PDF
          </button>
        </div>
      </div>

      {/* Stock Table */}
      <div className="bg-white rounded-lg shadow overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full">
            <thead className="bg-gray-50">
              <tr>
                {[
                  { key: 'warehouse', label: 'Warehouse' },
                  { key: 'rack', label: 'Rack' },
                  { key: 'bin', label: 'Bin' },
                  { key: 'product', label: 'Product' },
                  { key: 'batch', label: 'Batch' },
                  { key: 'quantity', label: 'Qty' },
                  { key: 'expiry', label: 'Expiry' },
                  { key: 'status', label: 'Status' },
                  { key: 'actions', label: 'Actions' }
                ].map(({ key, label }) => (
                  <th
                    key={key}
                    className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer hover:bg-gray-100"
                    onClick={() => key !== 'actions' && handleSort(key)}
                  >
                    <div className="flex items-center gap-1">
                      {label}
                      {sortConfig.key === key && (
                        sortConfig.direction === 'asc' ?
                          <ChevronUpIcon className="h-4 w-4" /> :
                          <ChevronDownIcon className="h-4 w-4" />
                      )}
                    </div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {sortedData.map((item) => (
                <tr
                  key={item.id}
                  className={`hover:bg-gray-50 ${
                    item.status === 'low-stock' ? 'bg-red-50' :
                    item.status === 'near-expiry' ? 'bg-yellow-50' : ''
                  }`}
                >
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                    {item.warehouse}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {item.rack}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {item.bin}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {item.product}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {item.batch}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {item.quantity}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {item.expiry}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`px-2 py-1 text-xs font-medium rounded-full border ${getStatusColor(item.status)}`}>
                      {getStatusText(item.status)}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    <button
                      onClick={() => adjustStock(item)}
                      className="flex items-center gap-1 text-blue-600 hover:text-blue-800"
                    >
                      <AdjustmentsHorizontalIcon className="h-4 w-4" />
                      Adjust
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {sortedData.length === 0 && (
          <div className="text-center py-8 text-gray-500">
            No items found matching the current filters.
          </div>
        )}
      </div>
    </div>
  );
}