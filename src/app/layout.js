'use client';

import "./globals.css";
import { useState, useEffect } from 'react';
import { Home, Package, Package2, TruckIcon, ArrowRight } from 'lucide-react';
import Link from 'next/link';

export default function RootLayout({ children }) {
  const [collapsed, setCollapsed] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem('sidebarCollapsed');
    if (saved !== null) {
      setCollapsed(JSON.parse(saved));
    }
  }, []);

  const toggleCollapsed = () => {
    const newCollapsed = !collapsed;
    setCollapsed(newCollapsed);
    localStorage.setItem('sidebarCollapsed', JSON.stringify(newCollapsed));
  };

  return (
    <html lang="en">
      <body className="bg-gray-100">
        <div className="min-h-screen flex">
          {/* Sidebar */}
          <aside className={`bg-gray-800 text-white p-4 transition-all duration-300 ${collapsed ? 'w-16' : 'w-64'}`}>
            <div className="flex items-center justify-between mb-4">
              {!collapsed && <h2 className="text-xl font-bold">WMS</h2>}
              <button
                onClick={toggleCollapsed}
                className="p-1 rounded hover:bg-gray-700 text-white"
              >
                {collapsed ? '>' : '<'}
              </button>
            </div>
            <nav>
              <ul>
                <li className="mb-2 relative">
                  <Link href="/" className="flex items-center p-2 rounded hover:bg-gray-700 group">
                    <Package2 size={collapsed ? 32 : 24} className="mr-2" />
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
                <li className="mb-2 relative">
                  <Link href="/stock" className="flex items-center p-2 rounded hover:bg-gray-700 group">
                    <Package2 size={collapsed ? 32 : 24} className="mr-2" />
                    {!collapsed && <span>Stock View</span>}
                    {collapsed && (
                      <span className="absolute left-full ml-2 bg-gray-700 text-white px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                        Stock View
                      </span>
                    )}
                  </Link>
                </li>
                <li className="mb-2 relative">
                  <Link href="/goods-receipt" className="flex items-center p-2 rounded hover:bg-gray-700 group">
                    <TruckIcon size={collapsed ? 32 : 24} className="mr-2" />
                    {!collapsed && <span>Goods Receipt</span>}
                    {collapsed && (
                      <span className="absolute left-full ml-2 bg-gray-700 text-white px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                        Goods Receipt
                      </span>
                    )}
                  </Link>
                </li>
                <li className="mb-2 relative">
                  <Link href="/put-away" className="flex items-center p-2 rounded hover:bg-gray-700 group">
                    <ArrowRight size={collapsed ? 32 : 24} className="mr-2" />
                    {!collapsed && <span>Put-Away</span>}
                    {collapsed && (
                      <span className="absolute left-full ml-2 bg-gray-700 text-white px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                        Put-Away
                      </span>
                    )}
                  </Link>
                </li>
              </ul>
            </nav>
          </aside>

          {/* Main content */}
          <div className="flex-1 flex flex-col">
            {/* Header */}
            <header className="bg-white shadow p-4">
              <h1 className="text-lg font-semibold">Warehouse Management System</h1>
            </header>

            {/* Content */}
            <main className="flex-1 p-4 overflow-auto">
              {children}
            </main>
          </div>
        </div>
      </body>
    </html>
  );
}