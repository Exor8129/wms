'use client';

import { useState, useEffect } from 'react';
import { Home, Package } from 'lucide-react';
import Link from 'next/link';

export default function Sidebar({ collapsed, toggleCollapsed }) {
  return (
    <aside className={`bg-gray-800 text-white p-4 transition-all duration-300 ${collapsed ? 'w-16' : 'w-64'}`}>
      <div className="flex items-center justify-between mb-4">
        {!collapsed && <h2 className="text-xl font-bold">WMS</h2>}
        <button
          onClick={toggleCollapsed}
          className="p-1 rounded hover:bg-gray-700 text-white"
        >
          {collapsed ? '<' : '>'}
        </button>
      </div>
      <nav>
        <ul>
          <li className="mb-2 relative">
            <Link href="/" className="flex items-center p-2 rounded hover:bg-gray-700 group">
              <Home size={collapsed ? 32 : 24} className="mr-2" />
              {!collapsed && <span>Dashboard</span>}
              {collapsed && (
                <span className="absolute left-full ml-2 bg-gray-700 text-white px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                  Dashboard
                </span>
              )}
            </Link>
          </li>
          <li className="mb-2 relative">
            <Link href="/warehouse" className="flex items-center p-2 rounded hover:bg-gray-700 group">
              <Package size={collapsed ? 32 : 24} className="mr-2" />
              {!collapsed && <span>Warehouses</span>}
              {collapsed && (
                <span className="absolute left-full ml-2 bg-gray-700 text-white px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                  Warehouses
                </span>
              )}
            </Link>
          </li>
        </ul>
      </nav>
    </aside>
  );
}