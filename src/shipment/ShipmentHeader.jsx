import React, { useState, useMemo } from 'react';
import { 
  Plus, 
  Search, 
  Filter, 
  Plane, 
  Truck, 
  Anchor, 
  Train, 
  ChevronDown, 
  ChevronLeft, 
  ChevronRight,
  Cpu,
  Shirt,
  Home,
  Dumbbell,
  Zap,
  Car,
  ShieldAlert,
  Sun,
  Wrench,
  UtensilsCrossed,
  Sparkles
} from 'lucide-react';
import { Link } from 'react-router-dom';

// Sample shipment data
const shipmentsData = [
  {
    id: "#SH9283746",
    status: "In Transit",
    company: "TechGear Inc.",
    category: "Electronics",
    origin: { city: "Los Angeles, CA", date: "Mar 20, 2035 – 10:00 AM" },
    destination: { city: "Chicago, IL", date: "Mar 23, 2035 – 03:00 PM" },
    progress: 60,
    carrier: "FedEx",
    mode: "plane",
    CompanyIcon: Cpu
  },
  {
    id: "#SH9182635",
    status: "Out for Delivery",
    company: "StyleHub Co.",
    category: "Apparel",
    origin: { city: "New York, NY", date: "Mar 19, 2035 – 11:30 AM" },
    destination: { city: "Atlanta, GA", date: "Mar 22, 2035 – 01:00 PM" },
    progress: 75,
    carrier: "DHL",
    mode: "truck",
    CompanyIcon: Shirt
  },
  {
    id: "#SH9037821",
    status: "Delivered",
    company: "FreshNest",
    category: "Home & Kitchen",
    origin: { city: "Dallas, TX", date: "Mar 18, 2035 – 09:00 AM" },
    destination: { city: "Miami, FL", date: "Mar 21, 2035 – 06:00 PM" },
    progress: 100,
    carrier: "UPS",
    mode: "ship",
    CompanyIcon: Home
  },
  {
    id: "#SH9374652",
    status: "Processing",
    company: "FitPlus Gear",
    category: "Sports & Outdoors",
    origin: { city: "Seattle, WA", date: "Mar 21, 2035 – 08:45 AM" },
    destination: { city: "Denver, CO", date: "Mar 25, 2035 – 04:30 PM" },
    progress: 40,
    carrier: "USPS",
    mode: "train",
    CompanyIcon: Dumbbell
  },
  {
    id: "#SH8821349",
    status: "Out for Delivery",
    company: "EcoLights",
    category: "Electronics",
    origin: { city: "Austin, TX", date: "Mar 19, 2035 – 12:00 PM" },
    destination: { city: "Phoenix, AZ", date: "Mar 21, 2035 – 05:00 PM" },
    progress: 90,
    carrier: "FedEx",
    mode: "truck",
    CompanyIcon: Zap
  },
  {
    id: "#SH9457830",
    status: "Delivered",
    company: "AutoParts Pro",
    category: "Automotive",
    origin: { city: "Detroit, MI", date: "Mar 20, 2035 – 07:15 AM" },
    destination: { city: "San Diego, CA", date: "Mar 26, 2035 – 02:00 PM" },
    progress: 100,
    carrier: "Aramex",
    mode: "plane",
    CompanyIcon: Car
  },
  {
    id: "#SH8967432",
    status: "In Transit",
    company: "GreenHaven",
    category: "Home & Garden",
    origin: { city: "Portland, OR", date: "Mar 18, 2035 – 02:45 PM" },
    destination: { city: "Salt Lake City, UT", date: "Mar 22, 2035 – 11:00 AM" },
    progress: 65,
    carrier: "USPS",
    mode: "truck",
    CompanyIcon: ShieldAlert
  },
  {
    id: "#SH8893247",
    status: "Out for Delivery",
    company: "ModaWear",
    category: "Apparel",
    origin: { city: "Boston, MA", date: "Mar 20, 2035 – 01:00 PM" },
    destination: { city: "Charlotte, NC", date: "Mar 23, 2035 – 08:00 AM" },
    progress: 80,
    carrier: "DHL",
    mode: "truck",
    CompanyIcon: Shirt
  },
  {
    id: "#SH9018723",
    status: "Processing",
    company: "SunCore Panels",
    category: "Electronics",
    origin: { city: "San Diego, CA", date: "Mar 21, 2035 – 09:30 AM" },
    destination: { city: "Reno, NV", date: "Mar 24, 2035 – 01:30 PM" },
    progress: 30,
    carrier: "UPS",
    mode: "train",
    CompanyIcon: Sun
  },
  {
    id: "#SH9113471",
    status: "In Transit",
    company: "QuickParts",
    category: "Automotive",
    origin: { city: "Tampa, FL", date: "Mar 20, 2035 – 04:00 PM" },
    destination: { city: "Houston, TX", date: "Mar 23, 2035 – 12:00 PM" },
    progress: 90,
    carrier: "Aramex",
    mode: "truck",
    CompanyIcon: Wrench
  },
  {
    id: "#SH8881190",
    status: "Out for Delivery",
    company: "VitaFresh",
    category: "Food & Beverage",
    origin: { city: "Nashville, TN", date: "Mar 21, 2035 – 06:00 AM" },
    destination: { city: "Jacksonville, FL", date: "Mar 22, 2035 – 10:00 AM" },
    progress: 85,
    carrier: "Local Courier",
    mode: "truck",
    CompanyIcon: UtensilsCrossed
  },
  {
    id: "#SH8776103",
    status: "In Transit",
    company: "StyleDepot",
    category: "Fashion",
    origin: { city: "Minneapolis, MN", date: "Mar 19, 2035 – 10:15 AM" },
    destination: { city: "Kansas City, MO", date: "Mar 22, 2035 – 03:30 PM" },
    progress: 60,
    carrier: "FedEx",
    mode: "plane",
    CompanyIcon: Sparkles
  }
];

export default function ShipmentsDashboard() {
  const [activeTab, setActiveTab] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  // Status Badge Colors Mapping
  const getStatusStyle = (status) => {
    switch (status) {
      case 'In Transit':
        return 'bg-purple-100 text-purple-700';
      case 'Out for Delivery':
        return 'bg-amber-100 text-amber-700';
      case 'Delivered':
        return 'bg-emerald-100 text-emerald-700';
      case 'Processing':
        return 'bg-amber-100 text-amber-800';
      default:
        return 'bg-gray-100 text-gray-700';
    }
  };

  // Mode Icon Renderer
  const renderModeIcon = (mode) => {
    const iconClass = "w-5 h-5 text-gray-600";
    switch (mode) {
      case 'plane': return <Plane className={iconClass} />;
      case 'truck': return <Truck className={iconClass} />;
      case 'ship': return <Anchor className={iconClass} />;
      case 'train': return <Train className={iconClass} />;
      default: return <Truck className={iconClass} />;
    }
  };

  // Filter Logic
  const filteredShipments = useMemo(() => {
    return shipmentsData.filter((item) => {
      const matchesTab = activeTab === 'All' || item.status === activeTab;
      const matchesSearch = 
        item.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.company.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.carrier.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.origin.city.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.destination.city.toLowerCase().includes(searchQuery.toLowerCase());

      return matchesTab && matchesSearch;
    });
  }, [activeTab, searchQuery]);

  return (
    <div className="min-h-screen bg-[#f3f3f5] p-3 sm:p-6 text-slate-800 font-sans">
      <div className="space-y-5 sm:space-y-6">
        
        {/* Header Section */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-xl sm:text-2xl font-bold text-slate-900">Shipments</h1>
            <p className="text-xs text-slate-400 mt-0.5">
              <span className="cursor-pointer hover:underline">Dashboard</span> / <span className="text-slate-600">Shipments</span>
            </p>
          </div>
          <Link className="w-full sm:w-auto flex items-center justify-center gap-2 bg-[#23272e] hover:bg-black text-white px-4 py-2.5 rounded-lg text-sm font-medium transition-all shadow-sm" to='/newshipment'>
            <Plus className="w-4 h-4" />
            <span>New Shipment</span>
          </Link>
        </div>

        {/* Filter Bar */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          
          {/* Status Tabs (Scrollable on small devices) */}
          <div className="w-full lg:w-auto overflow-x-auto pb-1 lg:pb-0 scrollbar-none">
            <div className="flex items-center gap-1 bg-white p-1 rounded-full shadow-sm border border-slate-200/60 min-w-max">
              {['All', 'Delivered', 'In Transit', 'Processing', 'Out for Delivery'].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`px-3.5 sm:px-4 py-1.5 rounded-full text-xs font-semibold transition-all whitespace-nowrap ${
                    activeTab === tab
                      ? 'bg-[#23272e] text-white shadow-sm'
                      : 'text-slate-500 hover:text-slate-900'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>

          {/* Search, Filter & Sort */}
          <div className="flex flex-wrap items-center gap-2.5 sm:gap-3 w-full lg:w-auto">
            
            {/* Search Box */}
            <div className="relative flex-1 sm:flex-initial min-w-[200px] sm:w-60">
              <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                placeholder="Search Shipment"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-4 py-2 bg-white rounded-lg text-xs border border-slate-200 focus:outline-none focus:ring-1 focus:ring-slate-400 shadow-sm"
              />
            </div>

            {/* Filter Button */}
            <button className="flex items-center justify-center gap-2 bg-white px-3 py-2 rounded-lg text-xs font-medium border border-slate-200 text-slate-700 shadow-sm hover:bg-slate-50">
              <Filter className="w-3.5 h-3.5" />
              <span>Filter</span>
              <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
            </button>

            {/* Sort Dropdown */}
            <div className="flex items-center gap-2 text-xs text-slate-500 ml-auto sm:ml-0">
              <span className="hidden sm:inline">Sort by:</span>
              <button className="flex items-center gap-1.5 bg-white px-3 py-2 rounded-lg font-semibold text-slate-800 border border-slate-200 shadow-sm hover:bg-slate-50">
                <span>Newest</span>
                <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
              </button>
            </div>
          </div>
        </div>

        {/* Shipment Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-5">
          {filteredShipments.map((item) => {
            const Icon = item.CompanyIcon;
            return (
              <div 
                key={item.id} 
                className="bg-white rounded-2xl p-4 sm:p-5 border border-slate-100 shadow-sm flex flex-col justify-between hover:shadow-md transition-shadow"
              >
                <div>
                  {/* Top Header */}
                  <div className="flex justify-between items-start mb-4 gap-2">
                    <div className="min-w-0">
                      <h3 className="font-bold text-slate-900 text-base truncate">{item.id}</h3>
                      <span className={`inline-block px-2.5 py-0.5 rounded-full text-[10px] font-semibold mt-1 ${getStatusStyle(item.status)}`}>
                        {item.status}
                      </span>
                    </div>
                    <div className="w-10 h-10 rounded-xl bg-slate-100 flex items-center justify-center shrink-0">
                      {renderModeIcon(item.mode)}
                    </div>
                  </div>

                  {/* Company Info */}
                  <div className="flex items-center gap-3 mb-5">
                    <div className="w-9 h-9 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center shrink-0">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div className="min-w-0">
                      <h4 className="text-xs font-bold text-slate-900 truncate">{item.company}</h4>
                      <p className="text-[11px] text-slate-400 truncate">{item.category}</p>
                    </div>
                  </div>

                  {/* Timeline / Route */}
                  <div className="bg-[#f8f9fa] rounded-xl p-3.5 space-y-3 relative mb-5">
                    {/* Vertical Connecting Line */}
                    <div className="absolute left-[18px] top-[24px] bottom-[24px] w-[1px] bg-indigo-200 border-l border-dashed border-indigo-300"></div>

                    {/* Origin */}
                    <div className="flex justify-between items-start text-xs relative z-10 gap-2">
                      <div className="flex items-start gap-2.5 shrink-0">
                        <span className="w-2 h-2 rounded-full bg-indigo-500 mt-1 ring-4 ring-indigo-100"></span>
                        <div>
                          <span className="text-[11px] text-slate-400 block leading-tight">Origin</span>
                        </div>
                      </div>
                      <div className="text-right min-w-0">
                        <span className="font-bold text-slate-800 block text-xs truncate">{item.origin.city}</span>
                        <span className="text-[10px] text-slate-400 block truncate">{item.origin.date}</span>
                      </div>
                    </div>

                    {/* Destination */}
                    <div className="flex justify-between items-start text-xs relative z-10 gap-2">
                      <div className="flex items-start gap-2.5 shrink-0">
                        <span className="w-2 h-2 rounded-full bg-indigo-500 mt-1 ring-4 ring-indigo-100"></span>
                        <div>
                          <span className="text-[11px] text-slate-400 block leading-tight">Destination</span>
                        </div>
                      </div>
                      <div className="text-right min-w-0">
                        <span className="font-bold text-slate-800 block text-xs truncate">{item.destination.city}</span>
                        <span className="text-[10px] text-slate-400 block truncate">{item.destination.date}</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Progress Bar & Carrier */}
                <div>
                  <div className="flex justify-between text-xs mb-1.5 gap-2">
                    <span className="text-slate-400 text-[11px] truncate">
                      Progress <strong className="text-slate-800 font-bold ml-0.5">{item.progress}%</strong>
                    </span>
                    <span className="text-slate-400 text-[11px] truncate">
                      Carrier <strong className="text-slate-800 font-bold ml-0.5">{item.carrier}</strong>
                    </span>
                  </div>

                  {/* Progress Line */}
                  <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                    <div 
                      className="bg-indigo-600 h-full rounded-full transition-all duration-300"
                      style={{ width: `${item.progress}%` }}
                    />
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Empty State */}
        {filteredShipments.length === 0 && (
          <div className="bg-white rounded-2xl p-12 text-center border border-slate-100">
            <p className="text-slate-500 text-sm">No shipments found matching your filters.</p>
          </div>
        )}

        {/* Footer Pagination */}
        <div className="flex flex-col sm:flex-row justify-between items-center gap-4 pt-2 text-xs text-slate-500">
          <div className="flex items-center gap-2">
            <span>Show</span>
            <div className="relative">
              <select className="bg-white border border-slate-200 rounded-lg px-2 py-1 text-slate-800 font-medium appearance-none pr-6 focus:outline-none shadow-sm cursor-pointer">
                <option>12</option>
                <option>24</option>
                <option>48</option>
              </select>
              <ChevronDown className="w-3 h-3 absolute right-1.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
            </div>
            <span>of {filteredShipments.length} results</span>
          </div>

          <div className="flex items-center gap-1">
            <button className="w-7 h-7 flex items-center justify-center rounded-lg bg-white border border-slate-200 text-slate-400 hover:bg-slate-50">
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button className="w-7 h-7 flex items-center justify-center rounded-lg bg-indigo-600 text-white font-medium">
              1
            </button>
            <button className="w-7 h-7 flex items-center justify-center rounded-lg bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 font-medium">
              2
            </button>
            <button className="w-7 h-7 flex items-center justify-center rounded-lg bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 font-medium">
              3
            </button>
            <span className="px-1 text-slate-400">...</span>
            <button className="w-7 h-7 flex items-center justify-center rounded-lg bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 font-medium">
              16
            </button>
            <button className="w-7 h-7 flex items-center justify-center rounded-lg bg-white border border-slate-200 text-slate-700 hover:bg-slate-50">
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}