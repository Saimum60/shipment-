import { FiSearch, FiMoreHorizontal } from "react-icons/fi";
import { HiOutlineAdjustmentsHorizontal } from "react-icons/hi2";
import ShipmentTable from "./ShipmentTable";


export default function RecentShipments() {
  return (
    <div className="bg-white rounded-3xl p-5 shadow-sm h-full">

      {/* Header */}
      <div className="flex items-center justify-between mb-5">

        <h2 className="text-2xl font-semibold text-[#222]">
          Recent Shipments
        </h2>

        <div className="flex items-center gap-3">

          {/* Search */}
          <div className="relative">

            <FiSearch
              className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
              size={18}
            />

            <input
              type="text"
              placeholder="Search shipment"
              className="w-64 h-11 bg-[#F6F6F8] rounded-xl pl-11 pr-4 text-sm outline-none placeholder:text-gray-400"
            />

          </div>

          {/* Filter */}
          <button className="w-11 h-11 rounded-xl bg-[#F6F6F8] flex items-center justify-center hover:bg-gray-200 transition">

            <HiOutlineAdjustmentsHorizontal
              size={20}
              className="text-gray-600"
            />

          </button>

          {/* More */}
          <button className="w-11 h-11 rounded-xl bg-[#F6F6F8] flex items-center justify-center hover:bg-gray-200 transition">

            <FiMoreHorizontal
              size={20}
              className="text-gray-600"
            />

          </button>

        </div>

      </div>

      {/* Table */}
      <ShipmentTable/>

    </div>
  );
}