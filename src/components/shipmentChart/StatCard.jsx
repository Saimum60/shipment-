import React from 'react'
import { HiOutlineTruck } from 'react-icons/hi'

const StatCard = () => {
  return (
     <div className="bg-white rounded-2xl p-5 shadow-sm">

      <div className="flex justify-between">

        <div>
          <p className="text-gray-500 text-sm">
            Active Shipments
          </p>

          <h2 className="text-4xl font-bold mt-2">
            1,284
          </h2>

          <p className="text-green-500 mt-3 text-sm">
            +8.7%
          </p>
        </div>

        <div className="w-14 h-14 rounded-xl bg-violet-500 flex items-center justify-center text-white text-2xl">
          <HiOutlineTruck />
        </div>

      </div>

    </div>
  )
}

export default StatCard