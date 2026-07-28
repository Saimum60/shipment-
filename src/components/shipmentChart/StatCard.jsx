import React from "react";
import { HiOutlineTruck } from "react-icons/hi";

const StatCard = () => {
  return (
    <div className="w-full bg-white rounded-2xl shadow-sm hover:shadow-md transition-all duration-300 p-4 sm:p-5 lg:p-6">
      <div className="flex items-center justify-between">
        {/* Left */}
        <div className="flex-1">
          <p className="text-xs sm:text-sm text-gray-500 font-medium">
            Active Shipments
          </p>

          <h2 className="mt-2 text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-800">
            1,284
          </h2>

          <div className="mt-3 flex items-center gap-2">
            <span className="text-green-500 font-semibold text-sm">
              +8.7%
            </span>

            <span className="text-xs text-gray-400">
              vs last month
            </span>
          </div>
        </div>

        {/* Right */}
        <div className="flex items-center justify-center w-12 h-12 sm:w-14 sm:h-14 lg:w-16 lg:h-16 rounded-xl bg-violet-500 text-white">
          <HiOutlineTruck className="text-2xl sm:text-3xl" />
        </div>
      </div>
    </div>
  );
};

export default StatCard;