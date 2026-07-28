import React, { useState } from 'react';
import { 
  Search, 
  Plus, 
  SlidersHorizontal, 
  CheckSquare, 
  XSquare, 
  Clock, 
  AlertCircle,
  Copy,
  ChevronDown,
  ArrowUpDown,
  FileText
} from 'lucide-react';

const Invoice =() => {
  const [selectedInvoice, setSelectedInvoice] = useState('INV-1008');

  // Summary Metrics Data
  const metrics = [
    { label: 'Paid Invoices', amount: '$28,890', count: '350', color: 'bg-indigo-500', icon: CheckSquare },
    { label: 'Unpaid Invoices', amount: '$16,700', count: '120', color: 'bg-indigo-500', icon: XSquare },
    { label: 'Pending Invoices', amount: '$8,050', count: '80', color: 'bg-indigo-500', icon: Clock },
    { label: 'Overdue Invoices', amount: '$22,110', count: '245', color: 'bg-indigo-500', icon: AlertCircle },
  ];

  // Invoices List Data
  const invoices = [
    { id: 'INV-1001', company: 'TechGear Inc.', shippingId: '#SH9283746', issued: 'Mar 15, 2035', due: 'Mar 22, 2035', amount: '$1,250.00', status: 'Paid' },
    { id: 'INV-1002', company: 'StyleHub Co.', shippingId: '#SH9182635', issued: 'Mar 16, 2035', due: 'Mar 23, 2035', amount: '$980.00', status: 'Unpaid' },
    { id: 'INV-1003', company: 'FreshNest', shippingId: '#SH9037821', issued: 'Mar 14, 2035', due: 'Mar 21, 2035', amount: '$1,320.00', status: 'Paid' },
    { id: 'INV-1004', company: 'FitPlus Gear', shippingId: '#SH9374652', issued: 'Mar 17, 2035', due: 'Mar 24, 2035', amount: '$1,150.00', status: 'Unpaid' },
    { id: 'INV-1005', company: 'AutoParts Pro', shippingId: '#SH9457830', issued: 'Mar 15, 2035', due: 'Mar 22, 2035', amount: '$1,480.00', status: 'Overdue' },
    { id: 'INV-1006', company: 'EcoLights', shippingId: '#SH8821349', issued: 'Mar 13, 2035', due: 'Mar 20, 2035', amount: '$790.00', status: 'Paid' },
    { id: 'INV-1007', company: 'GreenHaven', shippingId: '#SH8967432', issued: 'Mar 14, 2035', due: 'Mar 21, 2035', amount: '$875.00', status: 'Paid' },
    { id: 'INV-1008', company: 'ModaWear', shippingId: '#SH8893247', issued: 'Mar 16, 2035', due: 'Mar 23, 2035', amount: '$910.00', status: 'Unpaid' },
    { id: 'INV-1009', company: 'SunCore Panels', shippingId: '#SH9018723', issued: 'Mar 17, 2035', due: 'Mar 24, 2035', amount: '$1,600.00', status: 'Unpaid' },
    { id: 'INV-1010', company: 'VitaFresh', shippingId: '#SH8881190', issued: 'Mar 15, 2035', due: 'Mar 22, 2035', amount: '$1,120.00', status: 'Overdue' },
    { id: 'INV-1011', company: 'SmartAppliance', shippingId: '#SH8923752', issued: 'Mar 18, 2035', due: 'Mar 25, 2035', amount: '$1,050.00', status: 'Paid' },
  ];

  const getStatusBadge = (status) => {
    switch (status) {
      case 'Paid':
        return <span className="px-3 py-1 rounded-full text-xs font-medium bg-emerald-100 text-emerald-700">Paid</span>;
      case 'Unpaid':
        return <span className="px-3 py-1 rounded-full text-xs font-medium bg-purple-100 text-purple-700">Unpaid</span>;
      case 'Overdue':
        return <span className="px-3 py-1 rounded-full text-xs font-medium bg-gray-200 text-gray-700">Overdue</span>;
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen  p-4 md:p-8 font-sans text-gray-800">
      
      {/* Header Section */}
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-6 gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Invoices & Billing</h1>
          <p className="text-xs text-gray-500 mt-1">
            <span className="text-indigo-600 hover:underline cursor-pointer">Dashboard</span> / Invoices & Billing
          </p>
        </div>

        {/* Top Global Search */}
        <div className="relative w-full md:w-80">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input
            type="text"
            placeholder="Search anything"
            className="w-full bg-white border border-transparent focus:border-gray-300 rounded-lg pl-9 pr-4 py-2 text-sm text-gray-700 shadow-sm focus:outline-none"
          />
        </div>
      </div>

      {/* Metrics Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {metrics.map((item, index) => {
          const Icon = item.icon;
          return (
            <div key={index} className="bg-white p-5 rounded-2xl shadow-sm flex items-center space-x-4">
              <div className="w-12 h-12 rounded-xl bg-indigo-500 text-white flex items-center justify-center shrink-0">
                <Icon className="w-6 h-6" />
              </div>
              <div className="flex-1">
                <p className="text-xs text-gray-400 font-medium text-right">{item.label}</p>
                <h3 className="text-2xl font-bold text-gray-900 text-right my-0.5">{item.amount}</h3>
                <p className="text-xs text-gray-400 text-right">
                  from <span className="text-emerald-500 font-semibold bg-emerald-50 px-1.5 py-0.5 rounded">{item.count}</span> Invoices
                </p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Main Content Layout (Table + Invoice Details Split) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left Side: Invoice List Table (Takes 7 cols on desktop) */}
        <div className="lg:col-span-7 bg-white rounded-2xl p-5 shadow-sm border border-gray-100 flex flex-col justify-between">
          <div>
            {/* Table Header Controls */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5">
              <h2 className="text-lg font-bold text-gray-900">Invoices</h2>
              <div className="flex items-center space-x-2">
                <div className="relative flex-1 sm:w-60">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Search invoices"
                    className="w-full bg-gray-100 rounded-lg pl-9 pr-4 py-1.5 text-xs text-gray-700 border-none focus:outline-none"
                  />
                </div>
                <button className="p-2 border border-gray-200 rounded-lg text-gray-600 hover:bg-gray-50">
                  <SlidersHorizontal className="w-4 h-4" />
                </button>
                <button className="flex items-center space-x-1 bg-gray-900 text-white text-xs px-3 py-2 rounded-lg hover:bg-gray-800 transition">
                  <Plus className="w-4 h-4" />
                  <span className="font-medium">New Invoice</span>
                </button>
              </div>
            </div>

            {/* Invoices Table */}
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-gray-100 text-gray-400 font-medium">
                    <th className="py-3 px-2 w-8"><input type="checkbox" className="rounded text-indigo-600 border-gray-300" /></th>
                    <th className="py-3 px-2">
                      <div className="flex items-center space-x-1 cursor-pointer">
                        <span>Invoice ID</span>
                        <ArrowUpDown className="w-3 h-3" />
                      </div>
                    </th>
                    <th className="py-3 px-2">
                      <div className="flex items-center space-x-1 cursor-pointer">
                        <span>Company</span>
                        <ArrowUpDown className="w-3 h-3" />
                      </div>
                    </th>
                    <th className="py-3 px-2">
                      <div className="flex items-center space-x-1 cursor-pointer">
                        <span>Shipping ID</span>
                        <ArrowUpDown className="w-3 h-3" />
                      </div>
                    </th>
                    <th className="py-3 px-2">
                      <div className="flex items-center space-x-1 cursor-pointer">
                        <span>Date</span>
                        <ArrowUpDown className="w-3 h-3" />
                      </div>
                    </th>
                    <th className="py-3 px-2 text-right">
                      <div className="flex items-center justify-end space-x-1 cursor-pointer">
                        <span>Amount</span>
                        <ArrowUpDown className="w-3 h-3" />
                      </div>
                    </th>
                    <th className="py-3 px-2 text-center">
                      <div className="flex items-center justify-center space-x-1 cursor-pointer">
                        <span>Status</span>
                        <ArrowUpDown className="w-3 h-3" />
                      </div>
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {invoices.map((inv) => {
                    const isSelected = selectedInvoice === inv.id;
                    return (
                      <tr 
                        key={inv.id} 
                        onClick={() => setSelectedInvoice(inv.id)}
                        className={`hover:bg-purple-50/50 cursor-pointer transition ${isSelected ? 'bg-purple-50/70 font-medium' : ''}`}
                      >
                        <td className="py-3.5 px-2" onClick={(e) => e.stopPropagation()}>
                          <input 
                            type="checkbox" 
                            checked={isSelected}
                            onChange={() => setSelectedInvoice(inv.id)}
                            className="rounded text-indigo-600 border-gray-300 focus:ring-indigo-500" 
                          />
                        </td>
                        <td className="py-3.5 px-2 font-medium text-indigo-600">
                          <div className="flex items-center space-x-1">
                            <span>{inv.id}</span>
                            <Copy className="w-3 h-3 text-gray-400 hover:text-gray-600 cursor-pointer" />
                          </div>
                        </td>
                        <td className="py-3.5 px-2 text-gray-700 font-semibold">{inv.company}</td>
                        <td className="py-3.5 px-2 text-gray-500">{inv.shippingId}</td>
                        <td className="py-3.5 px-2 text-gray-500 leading-tight">
                          <div>{inv.issued} <span className="text-[10px] text-gray-400">(Issued)</span></div>
                          <div className="text-gray-400">{inv.due} <span className="text-[10px] text-gray-400">(Due)</span></div>
                        </td>
                        <td className="py-3.5 px-2 text-right font-semibold text-gray-900">{inv.amount}</td>
                        <td className="py-3.5 px-2 text-center">{getStatusBadge(inv.status)}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Right Side: Detailed Invoice Preview (Takes 5 cols on desktop) */}
        <div className="lg:col-span-5 bg-white rounded-2xl p-6 shadow-sm border border-gray-100 flex flex-col justify-between">
          <div>
            {/* Header with action buttons */}
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-lg font-bold text-gray-900">Invoice Details</h2>
              <div className="flex items-center space-x-2">
                <button className="px-3 py-1.5 text-xs font-semibold bg-gray-100 hover:bg-gray-200 rounded-md text-gray-700">Edit</button>
                <button className="px-3 py-1.5 text-xs font-semibold bg-gray-100 hover:bg-gray-200 rounded-md text-gray-700">Hold</button>
                <button className="px-3 py-1.5 text-xs font-semibold bg-gray-900 hover:bg-gray-800 rounded-md text-white">Send Invoice</button>
              </div>
            </div>

            {/* Inner Details Container */}
            <div className="border border-gray-100 rounded-xl p-5 mb-6">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="text-base font-bold text-gray-900">Invoice <span className="text-indigo-600">#INV-1008</span></h3>
                  <span className="inline-block mt-1 px-2.5 py-0.5 rounded-md text-[11px] font-semibold bg-purple-100 text-purple-700">
                    Unpaid
                  </span>
                </div>
                <div className="text-right text-xs">
                  <p className="text-gray-400">Issue Date <span className="text-gray-700 font-semibold ml-1">Mar 16, 2035</span></p>
                  <p className="text-gray-400 mt-0.5">Due Date <span className="text-gray-700 font-semibold ml-1">Mar 23, 2035</span></p>
                </div>
              </div>

              {/* Bill From / Bill To Info Box */}
              <div className="bg-gray-50 rounded-lg p-4 grid grid-cols-2 gap-4 text-xs">
                <div>
                  <p className="text-[10px] uppercase tracking-wider text-gray-400 font-bold mb-1">Bill From</p>
                  <p className="font-bold text-gray-900 text-sm">ModaWear</p>
                  <p className="text-gray-500 text-[11px]">billing@modawear.com</p>
                  <p className="text-gray-500 mt-2 text-[11px]">89 Franklin St, Boston,<br />MA 02110, USA</p>
                  <p className="text-gray-500 mt-1 text-[11px]">+1 617-555-2290</p>
                </div>
                <div className="text-right">
                  <p className="text-[10px] uppercase tracking-wider text-gray-400 font-bold mb-1">Bill To</p>
                  <p className="font-bold text-gray-900 text-sm">ShipNow Logistics</p>
                  <p className="text-gray-500 text-[11px]">accounts@shipnow.com</p>
                  <p className="text-gray-500 mt-2 text-[11px]">901 Distribution Ave, Charlotte, NC<br />28217, USA</p>
                  <p className="text-gray-500 mt-1 text-[11px]">+1 704-555-9911</p>
                </div>
              </div>

              {/* Package Summary Table */}
              <div className="mt-6">
                <h4 className="text-xs font-bold text-gray-800 mb-3">Package Summary</h4>
                <div className="border border-gray-100 rounded-lg overflow-hidden">
                  <table className="w-full text-left text-[11px]">
                    <thead className="bg-gray-50 text-gray-500 border-b border-gray-100">
                      <tr>
                        <th className="py-2 px-3 font-medium">Description</th>
                        <th className="py-2 px-2 font-medium">Shipment Type</th>
                        <th className="py-2 px-2 font-medium text-right">Price</th>
                        <th className="py-2 px-2 font-medium text-center">Qty</th>
                        <th className="py-2 px-3 font-medium text-right">Amount</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100 text-gray-700">
                      <tr>
                        <td className="py-3 px-3 font-medium">Lightweight Hoodie Pack</td>
                        <td className="py-3 px-2">
                          <div className="font-medium">Road Freight</div>
                          <div className="text-[9px] text-gray-400">Express</div>
                        </td>
                        <td className="py-3 px-2 text-right">$120.00</td>
                        <td className="py-3 px-2 text-center">3</td>
                        <td className="py-3 px-3 text-right font-medium">$360.00</td>
                      </tr>
                      <tr>
                        <td className="py-3 px-3 font-medium">Autumn Jacket Set</td>
                        <td className="py-3 px-2">
                          <div className="font-medium">Road Freight</div>
                          <div className="text-[9px] text-gray-400">Standard</div>
                        </td>
                        <td className="py-3 px-2 text-right">$180.00</td>
                        <td className="py-3 px-2 text-center">2</td>
                        <td className="py-3 px-3 text-right font-medium">$360.00</td>
                      </tr>
                      <tr>
                        <td className="py-3 px-3 font-medium">Lightweight Hoodie Pack</td>
                        <td className="py-3 px-2">
                          <div className="font-medium">Road Freight</div>
                          <div className="text-[9px] text-gray-400">Express</div>
                        </td>
                        <td className="py-3 px-2 text-right">$95.00</td>
                        <td className="py-3 px-2 text-center">2</td>
                        <td className="py-3 px-3 text-right font-medium">$190.00</td>
                      </tr>
                    </tbody>
                  </table>

                  {/* Calculations breakdown */}
                  <div className="border-t border-gray-100 p-3 bg-white text-xs space-y-1.5">
                    <div className="flex justify-between text-gray-500">
                      <span>Sub Total</span>
                      <span className="font-semibold text-gray-800">$910.00</span>
                    </div>
                    <div className="flex justify-between text-gray-500">
                      <span>Tax (8%)</span>
                      <span className="font-semibold text-gray-800">$72.80</span>
                    </div>
                    <div className="flex justify-between text-gray-500">
                      <span>Fee</span>
                      <span className="font-semibold text-gray-800">$10.00</span>
                    </div>
                    <div className="flex justify-between text-gray-900 font-bold pt-2 border-t border-gray-100 text-sm">
                      <span>Total</span>
                      <span>$992.80</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Note Footer */}
            <div className="text-[11px] text-gray-400">
              <span className="font-semibold text-gray-500">Note</span>
              <p className="mt-0.5 leading-normal">
                Please process payment by the due date to avoid delivery disruption. Late fees may apply after 3 business days past due.
              </p>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}


export default Invoice