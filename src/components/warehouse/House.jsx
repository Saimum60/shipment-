import React, { useState } from 'react';
import { 
  TrendingUp, 
  MoreHorizontal, 
  Filter, 
  ChevronDown, 
  ArrowUpDown, 
  Truck, 
  Train, 
  Ship, 
  Plane,
  PackageCheck,
  PackagePlus,
  PackageX,
  FileText,
  CheckCircle2,
  Package,
  Clock
} from 'lucide-react';

export default function WarehouseDashboard() {
  const [selectedTransport, setSelectedTransport] = useState('Road Freight');
  const [selectedFloor, setSelectedFloor] = useState('Floor 1');
  const [selectedPackageFilter, setSelectedPackageFilter] = useState('All');

  // Stats Data
  const stats = [
    { label: 'Total SKU', value: '285', change: '+2.58%' },
    { label: 'Quantity on Hand', value: '12,450', unit: 'units', change: '+4.37%' },
    { label: 'Capacity Usage', value: '62.5%', unit: 'Full', change: '+1.54%' },
  ];

  // Inventory Categories Data
  const inventoryData = [
    { name: 'Electronics', percentage: 25, count: '2,500', color: 'bg-indigo-500', striped: false },
    { name: 'Apparel', percentage: 20, count: '2,000', color: 'bg-indigo-500', striped: true },
    { name: 'Home & Kitchen', percentage: 18, count: '1,800', color: 'bg-zinc-800', striped: false },
    { name: 'Beauty & Health', percentage: 15, count: '1,500', color: 'bg-zinc-800', striped: true },
    { name: 'Automotive Parts', percentage: 12, count: '1,200', color: 'bg-zinc-600', striped: false },
    { name: 'Sports Equipment', percentage: 10, count: '1,000', color: 'bg-zinc-500', striped: true },
  ];

  // Table Data
  const storageData = [
    { floor: '1', section: 'A1 – A10', category: 'Electronics', used: 80, color: 'bg-indigo-500', avail: '20' },
    { floor: '2', section: 'B1 – B10', category: 'Apparel', used: 60, color: 'bg-indigo-500', avail: '40' },
    { floor: '1', section: 'C1 – C10', category: 'Home & Kitchen', used: 90, color: 'bg-indigo-500', avail: '10' },
    { floor: '3', section: 'D1 – D10', category: 'Automotive Parts', used: 50, color: 'bg-indigo-500', avail: '50' },
    { floor: '2', section: 'E1 – E10', category: 'Beauty & Health', used: 70, color: 'bg-indigo-500', avail: '30' },
  ];

  // Package Status Data
  const packages = [
    { id: 'PKG-HK77420', time: 'March 20, 2035 – 05:30 PM', status: 'Sent', style: 'bg-purple-100 text-purple-700' },
    { id: 'PKG-A50812', time: 'March 21, 2035 – 01:45 PM', status: 'Received', style: 'bg-emerald-100 text-emerald-700' },
    { id: 'PKG-E10293', time: 'March 22, 2035 – 09:00 AM', status: 'Expected', style: 'bg-zinc-100 text-zinc-700' },
  ];

  // Activity Log Data
  const activities = [
    {
      user: 'Leo Fernandez',
      action: 'confirmed receipt of 40 units of Winter Jacket Series in Section B3 (Apparel)',
      time: '01:45 PM',
      icon: CheckCircle2,
      bgColor: 'bg-zinc-800 text-white',
    },
    {
      user: 'Ava Martinez',
      action: 'added 25 units of Smart Router Kit to Section A1 (Electronics)',
      time: '09:15 AM',
      icon: PackagePlus,
      bgColor: 'bg-indigo-500 text-white',
    },
    {
      user: 'Oscar Liem',
      action: 'dispatched 18 units of Stainless Steel Cookware Set from Section C5 (Home & Kitchen)',
      time: '05:30 PM',
      icon: Truck,
      bgColor: 'bg-zinc-800 text-white',
    },
    {
      user: 'Dina Choi',
      action: 'created a shipment entry for Brake Pad Sets in Section D2 (Automotive Parts)',
      time: '04:10 PM',
      icon: FileText,
      bgColor: 'bg-indigo-500 text-white',
    },
  ];

  return (
    <div className="min-h-screen  p-4 md:p-8 font-sans text-zinc-800">
      
      {/* Top Header */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl font-bold text-zinc-900">Warehouse</h1>
          <p className="text-xs text-zinc-500 mt-1">
            <span className="text-indigo-600 cursor-pointer hover:underline">Dashboard</span> / Warehouse
          </p>
        </div>

        {/* Transport Tabs */}
        <div className="flex flex-wrap items-center bg-white p-1.5 rounded-xl shadow-sm border border-zinc-100 text-xs font-medium text-zinc-600 gap-1 self-start lg:self-auto">
          {[
            { label: 'Road Freight', icon: Truck },
            { label: 'Rail Freight', icon: Train },
            { label: 'Ocean Freight', icon: Ship },
            { label: 'Air Freight', icon: Plane },
          ].map((item) => {
            const Icon = item.icon;
            const active = selectedTransport === item.label;
            return (
              <button
                key={item.label}
                onClick={() => setSelectedTransport(item.label)}
                className={`flex items-center space-x-2 px-3 py-2 rounded-lg transition-all ${
                  active ? 'bg-zinc-800 text-white shadow-sm' : 'hover:bg-zinc-50 text-zinc-600'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Grid Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left / Center Major Column (Takes 8 of 12 cols) */}
        <div className="lg:col-span-8 flex flex-col gap-6">
          
          {/* Top Row: Quick Stats + Inventory Bar Chart */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
            
            {/* Stat Cards Column */}
            <div className="md:col-span-4 flex flex-col justify-between gap-3">
              {stats.map((s, idx) => (
                <div key={idx} className="bg-white p-4 rounded-2xl shadow-sm border border-zinc-100 flex-1 flex flex-col justify-between">
                  <p className="text-xs font-medium text-zinc-400">{s.label}</p>
                  <div className="flex items-baseline justify-between mt-2">
                    <div className="flex items-baseline space-x-1">
                      <span className="text-2xl font-bold text-zinc-900">{s.value}</span>
                      {s.unit && <span className="text-xs text-zinc-400 font-medium">{s.unit}</span>}
                    </div>
                    <span className="flex items-center text-[10px] font-semibold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-100">
                      <TrendingUp className="w-3 h-3 mr-0.5" />
                      {s.change}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            {/* Warehouse Inventory Chart Block */}
            <div className="md:col-span-8 bg-white p-5 rounded-2xl shadow-sm border border-zinc-100 flex flex-col justify-between">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h3 className="text-base font-bold text-zinc-900">Warehouse Inventory</h3>
                  <div className="flex items-baseline space-x-2 mt-1">
                    <span className="text-2xl font-bold text-zinc-900">10,000</span>
                    <span className="text-xs text-zinc-400">packages</span>
                  </div>
                </div>
                <button className="text-zinc-400 hover:text-zinc-600">
                  <MoreHorizontal className="w-5 h-5" />
                </button>
              </div>

              {/* Custom Bar Visualizer */}
              <div className="grid grid-cols-6 gap-3 items-end pt-4 border-t border-dashed border-zinc-100 h-44">
                {inventoryData.map((item, i) => (
                  <div key={i} className="flex flex-col items-center h-full justify-end group">
                    <span className="text-[10px] text-zinc-400 text-center mb-2 line-clamp-1">{item.name}</span>
                    <div className="w-full bg-zinc-100 rounded-t-lg h-28 relative overflow-hidden flex items-end">
                      <div
                        style={{ height: `${item.percentage * 3.5}%` }}
                        className={`w-full ${item.color} transition-all rounded-t-md relative ${
                          item.striped
                            ? 'bg-[linear-gradient(135deg,rgba(255,255,255,0.2)_25%,transparent_25%,transparent_50%,rgba(255,255,255,0.2)_50%,rgba(255,255,255,0.2)_75%,transparent_75%,transparent)] bg-[length:12px_12px]'
                            : ''
                        }`}
                      />
                    </div>
                    <div className="mt-2 text-center">
                      <p className="text-xs font-bold text-zinc-800">{item.percentage}%</p>
                      <p className="text-[10px] text-zinc-400">{item.count}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>

          {/* Warehouse Storage Table Section */}
          <div className="bg-white rounded-2xl p-5 h-112 shadow-sm border border-zinc-100">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5">
              <h3 className="text-base font-bold text-zinc-900">Warehouse Storage</h3>
              <div className="flex items-center space-x-2">
                <button className="flex items-center space-x-1 px-3 py-1.5 text-xs font-medium text-zinc-600 bg-zinc-100 rounded-lg hover:bg-zinc-200">
                  <Filter className="w-3.5 h-3.5 mr-1" />
                  <span>Filter</span>
                  <ChevronDown className="w-3 h-3 ml-1" />
                </button>
                <div className="flex items-center space-x-1 text-xs text-zinc-400">
                  <span>Sort by:</span>
                  <button className="flex items-center text-zinc-700 font-medium bg-zinc-100 px-3 py-1.5 rounded-lg">
                    <span>Section</span>
                    <ChevronDown className="w-3 h-3 ml-1" />
                  </button>
                </div>
              </div>
            </div>

            {/* Storage Table */}
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="text-zinc-400 border-b border-zinc-100 font-medium">
                    <th className="py-3 px-2">Floor <ArrowUpDown className="w-3 h-3 inline ml-0.5" /></th>
                    <th className="py-3 px-2">Section <ArrowUpDown className="w-3 h-3 inline ml-0.5" /></th>
                    <th className="py-3 px-2">Category <ArrowUpDown className="w-3 h-3 inline ml-0.5" /></th>
                    <th className="py-3 px-2">Storage Used <ArrowUpDown className="w-3 h-3 inline ml-0.5" /></th>
                    <th className="py-3 px-2">Percentage <ArrowUpDown className="w-3 h-3 inline ml-0.5" /></th>
                    <th className="py-3 px-2 text-right">Available Space <ArrowUpDown className="w-3 h-3 inline ml-0.5" /></th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-100 text-zinc-700">
                  {storageData.map((row, idx) => (
                    <tr key={idx} className="hover:bg-zinc-50/80 transition">
                      <td className="py-3.5 px-2 font-medium text-zinc-800">{row.floor}</td>
                      <td className="py-3.5 px-2 font-medium text-zinc-800">{row.section}</td>
                      <td className="py-3.5 px-2 text-zinc-600">{row.category}</td>
                      <td className="py-3.5 px-2 w-36">
                        <div className="w-full bg-zinc-100 h-2.5 rounded-full overflow-hidden">
                          <div style={{ width: `${row.used}%` }} className={`h-full ${row.color} rounded-full`} />
                        </div>
                      </td>
                      <td className="py-3.5 px-2 font-bold text-zinc-800">{row.used}%</td>
                      <td className="py-3.5 px-2 text-right font-medium text-zinc-800">
                        {row.avail}<span className="text-zinc-400 font-normal">/100</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Warehouse Map Visualization Section */}
          <div className="bg-white rounded-2xl p-5 shadow-sm border border-zinc-100">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
              <h3 className="text-base font-bold text-zinc-900">Warehouse Map</h3>
              <div className="flex items-center bg-zinc-100 p-1 rounded-xl text-xs font-medium text-zinc-600">
                {['Floor 1', 'Floor 2', 'Floor 3'].map((fl) => (
                  <button
                    key={fl}
                    onClick={() => setSelectedFloor(fl)}
                    className={`px-3 py-1.5 rounded-lg transition ${
                      selectedFloor === fl ? 'bg-zinc-800 text-white' : 'hover:bg-zinc-200/60'
                    }`}
                  >
                    {fl}
                  </button>
                ))}
              </div>
            </div>

            {/* Map Grid Boxes */}
            <div className=" md:grid-cols-2 gap-4 bg-zinc-50 p-2 rounded-xl">
              
              {/* Electronics Block */}
              <div className='flex gap-2'>
                <div className="bg-white p-2 rounded-xl border border-zinc-100">
                <h4 className="text-xs font-bold text-zinc-800 mb-3">Electronics</h4>
                <div className="flex items-center space-x-2">
                  <span className="px-3 py-2 bg-indigo-100 text-indigo-700 text-xs font-bold rounded-lg border border-indigo-200">A1</span>
                  <span className="px-3 py-2 bg-zinc-100 text-zinc-500 text-xs font-bold rounded-lg">A2</span>
                  <span className="px-3 py-2 bg-indigo-100 text-indigo-700 text-xs font-bold rounded-lg border border-indigo-200">A3</span>
                </div>
                <p className="text-[11px] text-zinc-400 mt-4">Available Space <span className="text-zinc-800 font-bold">20/100</span></p>
              </div>

              {/* Home & Kitchen Block */}
              <div className="bg-white p-3 rounded-xl border border-zinc-100">
                <h4 className="text-xs font-bold text-zinc-800 mb-3">Home & Kitchen</h4>
                <div className="flex items-center space-x-2">
                  <span className="px-3 py-2 bg-indigo-100 text-indigo-700 text-xs font-bold rounded-lg border border-indigo-200">C1</span>
                  <span className="px-3 py-2 bg-zinc-100 text-zinc-500 text-xs font-bold rounded-lg">C2</span>
                  <span className="px-3 py-2 bg-zinc-100 text-zinc-500 text-xs font-bold rounded-lg">C3</span>
                </div>
                <p className="text-[11px] text-zinc-400 mt-4">Available Space <span className="text-zinc-800 font-bold">10/100</span></p>
              </div>

              {/* Automotive Parts Block */}
              <div className="bg-white p-3 rounded-xl border border-zinc-100">
                <h4 className="text-xs font-bold text-zinc-800 mb-3">Automotive Parts</h4>
                <div className="flex items-center space-x-2">
                  <span className="px-3 py-2 bg-indigo-100 text-indigo-700 text-xs font-bold rounded-lg border border-indigo-200">D1</span>
                  <span className="px-3 py-2 bg-indigo-100 text-indigo-700 text-xs font-bold rounded-lg border border-indigo-200">D2</span>
                  <span className="px-3 py-2 bg-indigo-100 text-indigo-700 text-xs font-bold rounded-lg border border-indigo-200">D3</span>
                </div>
                <p className="text-[11px] text-zinc-400 mt-4">Available Space <span className="text-zinc-800 font-bold">50/100</span></p>
              </div>

              {/* Sports Equipment Block */}
              <div className="bg-white p-3 rounded-xl border border-zinc-100">
                <h4 className="text-xs font-bold text-zinc-800 mb-3">Sports Equipment</h4>
                <div className="flex items-center space-x-2">
                  <span className="px-3 py-2 bg-indigo-100 text-indigo-700 text-xs font-bold rounded-lg border border-indigo-200">F1</span>
                  <span className="px-3 py-2 bg-indigo-100 text-indigo-700 text-xs font-bold rounded-lg border border-indigo-200">F2</span>
                  <span className="px-3 py-2 bg-zinc-100 text-zinc-500 text-xs font-bold rounded-lg">F3</span>
                </div>
                <p className="text-[11px] text-zinc-400 mt-4">Available Space <span className="text-zinc-800 font-bold">45/100</span></p>
              </div>
              </div>

              {/* Apparel Full Block */}
              <div className='flex gap-2 pt-4'>
                <div className="bg-white p-2 rounded-xl border border-zinc-100">
                <h4 className="text-xs font-bold text-zinc-800 mb-3">Apparel</h4>
                <div className="flex items-center space-x-1">
                  <span className="px-3 py-2 bg-indigo-100 text-indigo-700 text-xs font-bold rounded-lg border border-indigo-200">B1</span>
                  <span className="px-3 py-2 bg-indigo-100 text-indigo-700 text-xs font-bold rounded-lg border border-indigo-200">B2</span>
                  <span className="px-3 py-2 bg-zinc-100 text-zinc-500 text-xs font-bold rounded-lg">B3</span>
                  <span className="px-3 py-2 bg-indigo-100 text-indigo-700 text-xs font-bold rounded-lg border border-indigo-200">B4</span>
                  <span className="px-3 py-2 bg-indigo-100 text-indigo-700 text-xs font-bold rounded-lg border border-indigo-200">B5</span>
                  <span className="px-3 py-2 bg-zinc-100 text-zinc-500 text-xs font-bold rounded-lg">B6</span>
                  <span className="px-3 py-2 bg-indigo-100 text-indigo-700 text-xs font-bold rounded-lg border border-indigo-200">B7</span>
                  <span className="px-3 py-2 bg-indigo-100 text-indigo-700 text-xs font-bold rounded-lg border border-indigo-200">B8</span>
                  <span className="px-3 py-2 bg-zinc-100 text-zinc-500 text-xs font-bold rounded-lg">B9</span>
                  <span className="px-3 py-2 bg-zinc-100 text-zinc-500 text-xs font-bold rounded-lg">B10</span>
                </div>
                <p className="text-[11px] text-zinc-400 mt-4">Available Space <span className="text-zinc-800 font-bold">20/100</span></p>
              </div>

              <div className="bg-white p-2 rounded-xl border border-zinc-100">
                 <h4 className="text-xs font-bold text-zinc-800 mb-3">Beauty & Health</h4>
                <div className="flex items-center space-x-2">
                  <span className="px-3 py-2 bg-indigo-100 text-indigo-700 text-xs font-bold rounded-lg border border-indigo-200">E1</span>
                  <span className="px-3 py-2 bg-indigo-100 text-indigo-700 text-xs font-bold rounded-lg border border-indigo-200">E2</span>
                  <span className="px-3 py-2 bg-zinc-100 text-zinc-500 text-xs font-bold rounded-lg">E3</span>
                  <span className="px-3 py-2 bg-indigo-100 text-indigo-700 text-xs font-bold rounded-lg border border-indigo-200">E4</span>
                  </div>
                    <p className="text-[11px] text-zinc-400 mt-4">Available Space <span className="text-zinc-800 font-bold">30/100</span></p>
              </div>
              </div>

            </div>

            {/* Map Legend */}
            <div className="flex items-center space-x-6  mt-4 text-xs text-zinc-500">
              <div className="flex items-center space-x-2">
                <span className="w-3 h-3 rounded-sm bg-indigo-100 border border-indigo-300" />
                <span>Available</span>
              </div>
              <div className="flex items-center space-x-2">
                <span className="w-3 h-3 rounded-sm bg-zinc-200" />
                <span>Full</span>
              </div>
            </div>
          </div>

        </div>

        {/* Right Sidebar Column (Takes 4 of 12 cols) */}
        <div className="lg:col-span-4  flex flex-col gap-6">
          
          {/* Dark Donut Chart: Capacity Usage */}
          <div className="bg-[#1E1E22] text-white p-6 rounded-2xl shadow-sm flex flex-col justify-between">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-base font-bold text-white">Capacity Usage</h3>
              <button className="text-zinc-400 hover:text-white">
                <MoreHorizontal className="w-5 h-5" />
              </button>
            </div>

            {/* Donut Chart Simulation */}
            <div className="relative w-48 h-48 mx-auto my-4 flex items-center justify-center">
              <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                {/* Background Ring */}
                <circle cx="50" cy="50" r="38" stroke="#313136" strokeWidth="10" fill="transparent" />
                {/* Progress Arc */}
                <circle
                  cx="50"
                  cy="50"
                  r="38"
                  stroke="#7C3AED"
                  strokeWidth="10"
                  strokeDasharray="238"
                  strokeDashoffset="89"
                  strokeLinecap="round"
                  fill="transparent"
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                <p className="text-[10px] text-zinc-400 uppercase tracking-wider font-medium">Total Usage</p>
                <p className="text-3xl font-extrabold text-white mt-0.5">62.5%</p>
              </div>
            </div>

            {/* Shelf Counts Breakdown */}
            <div className="grid grid-cols-2 gap-4 border-t border-zinc-800 pt-4 mt-2">
              <div>
                <p className="text-[11px] text-zinc-400">Loaded</p>
                <p className="text-lg font-bold text-white mt-0.5">40 <span className="text-xs font-normal text-zinc-400">shelves</span></p>
              </div>
              <div className="text-right">
                <p className="text-[11px] text-zinc-400">Empty</p>
                <p className="text-lg font-bold text-white mt-0.5">24 <span className="text-xs font-normal text-zinc-400">shelves</span></p>
              </div>
            </div>
          </div>

          {/* Package Status List */}
          <div className="bg-white p-5 rounded-2xl shadow-sm border border-zinc-100">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-base font-bold text-zinc-900">Package Status</h3>
              <button className="text-zinc-400 hover:text-zinc-600">
                <MoreHorizontal className="w-5 h-5" />
              </button>
            </div>

            {/* Filter Pills */}
            <div className="flex items-center bg-zinc-100 p-1 rounded-xl text-xs font-medium text-zinc-500 mb-4">
              {['All', 'Expected', 'Received', 'Sent'].map((st) => (
                <button
                  key={st}
                  onClick={() => setSelectedPackageFilter(st)}
                  className={`flex-1 py-1.5 rounded-lg text-center transition ${
                    selectedPackageFilter === st ? 'bg-zinc-800 text-white font-semibold' : 'hover:text-zinc-800'
                  }`}
                >
                  {st}
                </button>
              ))}
            </div>

            {/* Package Rows */}
            <div className="space-y-3">
              {packages.map((pkg) => (
                <div key={pkg.id} className="flex items-center justify-between p-3 rounded-xl border border-zinc-100 hover:bg-zinc-50 transition">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 rounded-xl bg-purple-50 text-indigo-600 flex items-center justify-center shrink-0">
                      <Package className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-zinc-900">{pkg.id}</p>
                      <p className="text-[10px] text-zinc-400 mt-0.5">{pkg.time}</p>
                    </div>
                  </div>
                  <span className={`px-2.5 py-1 rounded-md text-[10px] font-semibold ${pkg.style}`}>
                    {pkg.status}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Warehouse Activity Log */}
          <div className="bg-white p-5 h-100 rounded-2xl shadow-sm border border-zinc-100">
            <div className="flex items-center justify-between mb-5">
              <h3 className="text-base font-bold text-zinc-900">Warehouse Activity Log</h3>
              <button className="text-zinc-400 hover:text-zinc-600">
                <MoreHorizontal className="w-5 h-5" />
              </button>
            </div>

            {/* Activity Timeline List */}
            <div className="space-y-5">
              {activities.map((act, i) => {
                const Icon = act.icon;
                return (
                  <div key={i} className="flex space-x-3 items-start">
                    <div className={`w-8 h-8 rounded-xl ${act.bgColor} flex items-center justify-center shrink-0 mt-0.5`}>
                      <Icon className="w-4 h-4" />
                    </div>
                    <div className="flex-1">
                      <p className="text-xs text-zinc-700 leading-snug">
                        <span className="font-bold text-indigo-600 cursor-pointer hover:underline">{act.user}</span>{' '}
                        {act.action}
                      </p>
                      <span className="text-[10px] text-zinc-400 mt-1 block">{act.time}</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}