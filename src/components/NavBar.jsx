import React from "react";
import { FaPlus } from "react-icons/fa";
import { FiSearch } from "react-icons/fi";

const NavBar = () => {
  return (
    <div className="bg-white p-4 md:p-6">
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5">
        {/* Left */}
        <div>
          <h2 className="font-nunito text-sm md:text-base text-gray-500">
            Hello John!
          </h2>

          <h1 className="font-nunito text-2xl md:text-3xl font-bold text-gray-800">
            Good Morning
          </h1>
        </div>

        {/* Right */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 w-full lg:w-auto">
          {/* Search */}
          <div className="relative flex-1 lg:w-80">
            <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-lg text-gray-500" />

            <input
              type="text"
              placeholder="Search anything..."
              className="w-full h-12 pl-11 pr-4 rounded-xl border border-gray-200 bg-white text-sm outline-none focus:ring-2 focus:ring-violet-300 focus:border-violet-500"
            />
          </div>

          {/* Button */}
          <button className="flex items-center justify-center gap-2 h-12 px-6 rounded-xl bg-[#333333] text-white hover:bg-black transition w-full sm:w-auto">
            <FaPlus size={14} />
            <span className="font-medium whitespace-nowrap">
              Add New Shipping
            </span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default NavBar;