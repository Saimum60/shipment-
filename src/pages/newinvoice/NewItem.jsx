import React, { useState } from 'react';
import { 
  ArrowLeft, 
  ChevronDown, 
  Calendar, 
  Trash2, 
  Send 
} from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';

export default function CreateShipmentForm() {
  const [freightType, setFreightType] = useState('road');
  const [formData, setFormData] = useState({
    senderCompany: '',
    senderEmail: '',
    senderPhone: '',
    senderAddress: '',
    
    recipientCompany: '',
    recipientEmail: '',
    recipientPhone: '',
    recipientAddress: '',

    itemDescription: '',
    quantity: '',
    value: '',
    weight: '',
    units: '',
    length: '',
    width: '',
    height: '',

    carrier: 'FedEx',
    shippingMethod: '',
    shipmentId: '',
    shipmentDate: '',
    notes: '',

    insuranceCoverage: true,
    signatureOnDelivery: true,
    temperatureControl: true,
    fragileItemHandling: false,
    notifyRecipient: true
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const navigate = useNavigate();

  return (
    <div className="min-h-screen  p-4 sm:p-6 lg:p-8 font-sans text-slate-800">
      <div className="max-w-7xl mx-auto space-y-6">
        
        {/* Header & Breadcrumbs */}
        <div>
          <div className="flex items-center gap-2 mb-1 text-slate-900 font-bold text-xl sm:text-2xl">
              <ArrowLeft className="w-6 h-6 cursor-pointer hover:opacity-75 transition" onClick={() => navigate(-1)} />
            <h1>Create New Shipment</h1>
          </div>
          <nav className="text-xs sm:text-sm text-slate-500 font-medium">
            <Link to='/dashboard'  className="text-indigo-600 hover:underline cursor-pointer">Dashboard</Link>
            <span className="mx-1.5">/</span>
            <Link to='/shipments' className="text-indigo-600 hover:underline cursor-pointer">Shipments</Link>
            <span className="mx-1.5">/</span>
            <span className="text-slate-400">Create New Shipment</span>
          </nav>
        </div>

        {/* Form Container */}
        <div className="bg-white rounded-2xl shadow-sm border border-slate-200/80 p-5 sm:p-8 space-y-8">
          <h2 className="text-lg font-bold text-slate-800">Shipment Form</h2>

          {/* Top Section: Sender & Recipient Info */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            
            {/* Sender Info Card */}
            <div className="bg-[#F8F9FA] rounded-xl p-5 space-y-4 border border-slate-100">
              <h3 className="font-semibold text-slate-800 text-sm">Sender Info</h3>
              
              <div>
                <label className="block text-xs font-medium text-slate-500 mb-1">Company</label>
                <input
                  type="text"
                  name="senderCompany"
                  value={formData.senderCompany}
                  onChange={handleChange}
                  className="w-full bg-white border border-slate-200 rounded-lg px-3 py-2 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-slate-500 mb-1">Email</label>
                  <input
                    type="email"
                    name="senderEmail"
                    value={formData.senderEmail}
                    onChange={handleChange}
                    className="w-full bg-white border border-slate-200 rounded-lg px-3 py-2 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-500 mb-1">Phone Number</label>
                  <div className="flex bg-white border border-slate-200 rounded-lg overflow-hidden focus-within:ring-2 focus-within:ring-indigo-500/20 focus-within:border-indigo-500">
                    <div className="flex items-center gap-1 bg-slate-50 border-r border-slate-200 px-2 text-xs text-slate-600 font-medium cursor-pointer">
                      <span>🇺🇸</span>
                      <span>+1</span>
                      <ChevronDown className="w-3 h-3 text-slate-400" />
                    </div>
                    <input
                      type="text"
                      name="senderPhone"
                      value={formData.senderPhone}
                      onChange={handleChange}
                      className="w-full px-3 py-2 text-sm text-slate-800 focus:outline-none"
                    />
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-500 mb-1">Pickup Address</label>
                <input
                  type="text"
                  name="senderAddress"
                  value={formData.senderAddress}
                  onChange={handleChange}
                  className="w-full bg-white border border-slate-200 rounded-lg px-3 py-2 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
                />
              </div>
            </div>

            {/* Recipient Info Card */}
            <div className="bg-[#F8F9FA] rounded-xl p-5 space-y-4 border border-slate-100">
              <h3 className="font-semibold text-slate-800 text-sm">Recipient Info</h3>
              
              <div>
                <label className="block text-xs font-medium text-slate-500 mb-1">Company</label>
                <input
                  type="text"
                  name="recipientCompany"
                  value={formData.recipientCompany}
                  onChange={handleChange}
                  className="w-full bg-white border border-slate-200 rounded-lg px-3 py-2 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-slate-500 mb-1">Email</label>
                  <input
                    type="email"
                    name="recipientEmail"
                    value={formData.recipientEmail}
                    onChange={handleChange}
                    className="w-full bg-white border border-slate-200 rounded-lg px-3 py-2 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-500 mb-1">Phone Number</label>
                  <div className="flex bg-white border border-slate-200 rounded-lg overflow-hidden focus-within:ring-2 focus-within:ring-indigo-500/20 focus-within:border-indigo-500">
                    <div className="flex items-center gap-1 bg-slate-50 border-r border-slate-200 px-2 text-xs text-slate-600 font-medium cursor-pointer">
                      <span>🇺🇸</span>
                      <span>+1</span>
                      <ChevronDown className="w-3 h-3 text-slate-400" />
                    </div>
                    <input
                      type="text"
                      name="recipientPhone"
                      value={formData.recipientPhone}
                      onChange={handleChange}
                      className="w-full px-3 py-2 text-sm text-slate-800 focus:outline-none"
                    />
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-500 mb-1">Delivery Address</label>
                <input
                  type="text"
                  name="recipientAddress"
                  placeholder="Street address, city, state/province, ZIP code"
                  value={formData.recipientAddress}
                  onChange={handleChange}
                  className="w-full bg-white border border-indigo-400 rounded-lg px-3 py-2 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500/30"
                />
                <p className="text-[11px] text-indigo-600 mt-1 font-medium">Address is required.</p>
              </div>
            </div>

          </div>

          {/* Bottom Section: Package Details & Shipping Details */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-4">
            
            {/* Left Column: Package Details */}
            <div className="lg:col-span-4 space-y-4">
              <h3 className="font-semibold text-slate-800 text-sm">Package Details</h3>

              <div>
                <label className="block text-xs font-medium text-slate-500 mb-1">Item Description</label>
                <input
                  type="text"
                  name="itemDescription"
                  value={formData.itemDescription}
                  onChange={handleChange}
                  className="w-full bg-[#F3F4F6] border-none rounded-lg px-3 py-2 text-sm text-slate-800 focus:ring-2 focus:ring-indigo-500/20"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-slate-500 mb-1">Quantity</label>
                  <input
                    type="number"
                    name="quantity"
                    value={formData.quantity}
                    onChange={handleChange}
                    className="w-full bg-[#F3F4F6] border-none rounded-lg px-3 py-2 text-sm text-slate-800 focus:ring-2 focus:ring-indigo-500/20"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-500 mb-1">Value</label>
                  <div className="relative">
                    <span className="absolute left-3 top-2 text-sm text-slate-500">$</span>
                    <input
                      type="text"
                      name="value"
                      value={formData.value}
                      onChange={handleChange}
                      className="w-full bg-[#F3F4F6] border-none rounded-lg pl-7 pr-3 py-2 text-sm text-slate-800 focus:ring-2 focus:ring-indigo-500/20"
                    />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-slate-500 mb-1">Weight</label>
                  <input
                    type="text"
                    name="weight"
                    value={formData.weight}
                    onChange={handleChange}
                    className="w-full bg-[#F3F4F6] border-none rounded-lg px-3 py-2 text-sm text-slate-800 focus:ring-2 focus:ring-indigo-500/20"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-500 mb-1">Units</label>
                  <div className="relative">
                    <select
                      name="units"
                      value={formData.units}
                      onChange={handleChange}
                      className="w-full bg-[#F3F4F6] border-none rounded-lg px-3 py-2 text-sm text-slate-800 appearance-none focus:ring-2 focus:ring-indigo-500/20 cursor-pointer"
                    >
                      <option value="Kg">Kg</option>
                      <option value="Lbs">Lbs</option>
                    </select>
                    <ChevronDown className="w-4 h-4 text-slate-500 absolute right-2.5 top-2.5 pointer-events-none" />
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-500 mb-1">Dimensions</label>
                <div className="grid grid-cols-3 gap-2">
                  <div className="relative">
                    <input
                      type="text"
                      name="length"
                      value={formData.length}
                      onChange={handleChange}
                      className="w-full bg-[#F3F4F6] border-none rounded-lg pr-7 pl-3 py-2 text-sm text-slate-800"
                    />
                    <span className="absolute right-2 top-2 text-xs text-slate-400">cm</span>
                  </div>
                  <div className="relative">
                    <input
                      type="text"
                      name="width"
                      value={formData.width}
                      onChange={handleChange}
                      className="w-full bg-[#F3F4F6] border-none rounded-lg pr-7 pl-3 py-2 text-sm text-slate-800"
                    />
                    <span className="absolute right-2 top-2 text-xs text-slate-400">cm</span>
                  </div>
                  <div className="relative">
                    <input
                      type="text"
                      name="height"
                      placeholder="ex. 20"
                      value={formData.height}
                      onChange={handleChange}
                      className="w-full bg-[#F3F4F6] border-none rounded-lg pr-7 pl-3 py-2 text-sm text-slate-800 placeholder-slate-400"
                    />
                    <span className="absolute right-2 top-2 text-xs text-slate-400">cm</span>
                  </div>
                </div>
                <div className="grid grid-cols-3 gap-2 text-[11px] text-slate-400 mt-1 text-left">
                  <span>Length</span>
                  <span>Width</span>
                  <span>Height</span>
                </div>
              </div>
            </div>

            {/* Vertical Separator for Desktop */}
            <div className="hidden lg:block border-r border-slate-100 -my-2" />

            {/* Right Column: Shipping Details */}
            <div className="lg:col-span-7 space-y-5">
              <h3 className="font-semibold text-slate-800 text-sm">Shipping Details</h3>

              {/* Freight Type Radio Buttons */}
              <div>
                <label className="block text-xs font-medium text-slate-500 mb-2">Freight Type</label>
                <div className="flex flex-wrap gap-4 sm:gap-6">
                  {[
                    { id: 'road', label: 'Road Freight' },
                    { id: 'rail', label: 'Rail Freight' },
                    { id: 'ocean', label: 'Ocean Freight' },
                    { id: 'air', label: 'Air Freight' }
                  ].map((item) => (
                    <label key={item.id} className="flex items-center gap-2 cursor-pointer text-xs sm:text-sm text-slate-700 font-medium">
                      <input
                        type="radio"
                        name="freightType"
                        checked={freightType === item.id}
                        onChange={() => setFreightType(item.id)}
                        className="w-4 h-4 text-indigo-600 accent-indigo-600 focus:ring-indigo-500 cursor-pointer"
                      />
                      {item.label}
                    </label>
                  ))}
                </div>
              </div>

              {/* Carrier, Method, ID, Date Row */}
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-3">
                <div>
                  <label className="block text-xs font-medium text-slate-500 mb-1">Carrier</label>
                  <div className="relative">
                    <select
                      name="carrier"
                      value={formData.carrier}
                      onChange={handleChange}
                      className="w-full bg-[#F3F4F6] border-none rounded-lg px-3 py-2 text-sm text-slate-800 appearance-none cursor-pointer"
                    >
                      <option value="FedEx">FedEx</option>
                      <option value="DHL">DHL</option>
                      <option value="UPS">UPS</option>
                    </select>
                    <ChevronDown className="w-4 h-4 text-slate-500 absolute right-2.5 top-2.5 pointer-events-none" />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-500 mb-1">Shipping Method</label>
                  <div className="relative">
                    <select
                      name="shippingMethod"
                      value={formData.shippingMethod}
                      onChange={handleChange}
                      className="w-full bg-indigo-50/50 border border-indigo-200 rounded-lg px-3 py-2 text-sm text-slate-500 appearance-none cursor-pointer focus:outline-none"
                    >
                      <option value="">Select Method</option>
                      <option value="express">Express</option>
                      <option value="standard">Standard</option>
                    </select>
                    <ChevronDown className="w-4 h-4 text-indigo-400 absolute right-2.5 top-2.5 pointer-events-none" />
                  </div>
                  <p className="text-[11px] text-indigo-600 mt-1 font-medium">Shipping method is required.</p>
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-500 mb-1">Shipment ID</label>
                  <input
                    type="text"
                    disabled
                    value={formData.shipmentId}
                    className="w-full bg-[#E5E7EB] border-none rounded-lg px-3 py-2 text-sm text-slate-500 cursor-not-allowed"
                  />
                  <p className="text-[11px] text-slate-400 mt-1">Auto-generated</p>
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-500 mb-1">Shipment Date</label>
                  <div className="relative">
                    <input
                      type="text"
                      name="shipmentDate"
                      value="March 21, 2035"
                      readOnly
                      className="w-full bg-[#F3F4F6] border-none rounded-lg pl-3 pr-8 py-2 text-sm text-slate-800"
                    />
                    <Calendar className="w-4 h-4 text-slate-500 absolute right-2.5 top-2.5 pointer-events-none" />
                  </div>
                </div>
              </div>

              {/* Notes */}
              <div>
                <label className="block text-xs font-medium text-slate-500 mb-1">Notes</label>
                <textarea
                  name="notes"
                  rows={3}
                  placeholder="Add special delivery notes (optional)"
                  value={formData.notes}
                  onChange={handleChange}
                  className="w-full bg-[#F3F4F6] border-none rounded-xl p-3 text-sm text-slate-800 placeholder-slate-400 focus:ring-2 focus:ring-indigo-500/20 resize-none"
                />
              </div>

              <div className="border-t border-slate-100 pt-4 grid grid-cols-1 md:grid-cols-12 gap-6">
                
                {/* Additional Services */}
                <div className="md:col-span-7 space-y-3">
                  <label className="block text-xs font-medium text-slate-500">Additional Services</label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs font-medium text-slate-700">
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="checkbox"
                        name="insuranceCoverage"
                        checked={formData.insuranceCoverage}
                        onChange={handleChange}
                        className="w-4 h-4 text-indigo-600 rounded border-slate-300 accent-indigo-600"
                      />
                      Insurance Coverage
                    </label>
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="checkbox"
                        name="temperatureControl"
                        checked={formData.temperatureControl}
                        onChange={handleChange}
                        className="w-4 h-4 text-indigo-600 rounded border-slate-300 accent-indigo-600"
                      />
                      Temperature Control
                    </label>
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="checkbox"
                        name="signatureOnDelivery"
                        checked={formData.signatureOnDelivery}
                        onChange={handleChange}
                        className="w-4 h-4 text-indigo-600 rounded border-slate-300 accent-indigo-600"
                      />
                      Signature on Delivery
                    </label>
                    <label className="flex items-center gap-2 cursor-pointer text-slate-500">
                      <input
                        type="checkbox"
                        name="fragileItemHandling"
                        checked={formData.fragileItemHandling}
                        onChange={handleChange}
                        className="w-4 h-4 text-indigo-600 rounded border-slate-300 accent-indigo-600"
                      />
                      Fragile Item Handling
                    </label>
                  </div>
                </div>

                {/* Tracking & Status Updates Toggle */}
                <div className="md:col-span-5 space-y-3">
                  <label className="block text-xs font-medium text-slate-500">Tracking & Status Updates</label>
                  <label className="flex items-center gap-3 cursor-pointer text-xs font-medium text-slate-700">
                    <input
                      type="checkbox"
                      name="notifyRecipient"
                      checked={formData.notifyRecipient}
                      onChange={handleChange}
                      className="sr-only peer"
                    />
                    <div className="w-9 h-5 bg-slate-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-indigo-600 relative"></div>
                    Notify Recipient via Email/SMS
                  </label>
                </div>

              </div>

            </div>
          </div>

          {/* Action Buttons */}
          <div className="pt-6 border-t  border-slate-100 flex items-center justify-end gap-3">
            <button
              type="button"
              className="px-5 py-2.5 cursor-pointer rounded-lg text-xs sm:text-sm font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 transition"
            >
              Delete Form
            </button>
            <button
              type="submit"
              className="px-5 py-2.5 cursor-pointer rounded-lg text-xs sm:text-sm font-semibold text-white bg-[#22252A] hover:bg-black transition shadow-sm"
            >
              Submit Shipment
            </button>
          </div>

        </div>
      </div>
    </div>
  );
}