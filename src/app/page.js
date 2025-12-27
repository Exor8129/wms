'use client';

import Link from 'next/link';
import { useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { warehouses } from '../data/warehouse';
import { products, stockAlerts, nearExpiryAlerts, recentTransactions } from '../data/dashboard';

function calculateUtil(warehouse) {
  const totalBins = warehouse.tiers.reduce((sum, tier) => sum + tier.bins, 0);
  const fullBins = warehouse.tiers.reduce((sum, tier) => sum + tier.full, 0);
  return totalBins > 0 ? Math.round((fullBins / totalBins) * 100) : 0;
}

export default function Dashboard() {
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;

  const totalWarehouses = warehouses.length;
  const totalProducts = products.length;
  const totalStockAlerts = stockAlerts.length;
  const totalNearExpiryAlerts = nearExpiryAlerts.length;

  // Prepare chart data
  const warehouseStockData = warehouses.map(warehouse => {
    const totalBins = warehouse.tiers.reduce((sum, tier) => sum + tier.bins, 0);
    const fullBins = warehouse.tiers.reduce((sum, tier) => sum + tier.full, 0);
    const utilization = totalBins > 0 ? Math.round((fullBins / totalBins) * 100) : 0;
    return {
      name: warehouse.name,
      utilization: utilization,
      location: warehouse.location
    };
  });

  const lowStockData = stockAlerts.map(alert => ({
    product: alert.product,
    current: alert.currentStock,
    minimum: alert.minStock,
    warehouse: alert.warehouse
  }));

  // Pagination logic
  const totalPages = Math.ceil(recentTransactions.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const currentTransactions = recentTransactions.slice(startIndex, endIndex);

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-8">Warehouse Management Dashboard</h1>

      {/* Top Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-lg font-semibold text-gray-600">Total Warehouses</h3>
          <p className="text-3xl font-bold text-blue-600">{totalWarehouses}</p>
        </div>
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-lg font-semibold text-gray-600">Total Products</h3>
          <p className="text-3xl font-bold text-green-600">{totalProducts}</p>
        </div>
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-lg font-semibold text-gray-600">Stock Alerts</h3>
          <p className="text-3xl font-bold text-red-600">{totalStockAlerts}</p>
        </div>
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-lg font-semibold text-gray-600">Near-Expiry Alerts</h3>
          <p className="text-3xl font-bold text-orange-600">{totalNearExpiryAlerts}</p>
        </div>
      </div>

      {/* Middle Section: Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-xl font-semibold mb-4">Stock per Warehouse</h2>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={warehouseStockData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis label={{ value: 'Utilization %', angle: -90, position: 'insideLeft' }} />
              <Tooltip
                formatter={(value, name) => [`${value}%`, 'Utilization']}
                labelFormatter={(label) => `${label} (${warehouseStockData.find(d => d.name === label)?.location})`}
              />
              <Bar dataKey="utilization" fill="#3B82F6" />
            </BarChart>
          </ResponsiveContainer>
        </div>
        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-xl font-semibold mb-4">Low Stock Items</h2>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={lowStockData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="product" />
              <YAxis label={{ value: 'Quantity', angle: -90, position: 'insideLeft' }} />
              <Tooltip
                formatter={(value, name) => [value, name === 'current' ? 'Current Stock' : 'Minimum Stock']}
                labelFormatter={(label) => `${label} (${lowStockData.find(d => d.product === label)?.warehouse})`}
              />
              <Bar dataKey="current" fill="#EF4444" name="current" />
              <Bar dataKey="minimum" fill="#F59E0B" name="minimum" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Bottom Section: Recent Transactions Table */}
      <div className="bg-white rounded-lg shadow p-6">
        <h2 className="text-xl font-semibold mb-4">Recent Transactions</h2>
        <div className="overflow-x-auto">
          <table className="min-w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Date</th>
                <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Product</th>
                <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Batch</th>
                <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Qty</th>
                <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Operation</th>
                <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">User</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {currentTransactions.map((transaction) => (
                <tr key={transaction.id} className="hover:bg-gray-50">
                  <td className="px-4 py-2 text-sm text-gray-900">{transaction.date}</td>
                  <td className="px-4 py-2 text-sm text-gray-900">{transaction.product}</td>
                  <td className="px-4 py-2 text-sm text-gray-500">{transaction.batch}</td>
                  <td className="px-4 py-2 text-sm text-gray-900">{transaction.quantity}</td>
                  <td className="px-4 py-2 text-sm">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                      transaction.operation === 'Inbound'
                        ? 'bg-green-100 text-green-800'
                        : 'bg-blue-100 text-blue-800'
                    }`}>
                      {transaction.operation}
                    </span>
                  </td>
                  <td className="px-4 py-2 text-sm text-gray-500">{transaction.user}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="flex items-center justify-between mt-4">
          <div className="text-sm text-gray-700">
            Showing {startIndex + 1} to {Math.min(endIndex, recentTransactions.length)} of {recentTransactions.length} transactions
          </div>
          <div className="flex space-x-2">
            <button
              onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
              disabled={currentPage === 1}
              className="px-3 py-1 border border-gray-300 rounded-md text-sm disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50"
            >
              Previous
            </button>
            <span className="px-3 py-1 text-sm text-gray-700">
              Page {currentPage} of {totalPages}
            </span>
            <button
              onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
              disabled={currentPage === totalPages}
              className="px-3 py-1 border border-gray-300 rounded-md text-sm disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50"
            >
              Next
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
