import React from "react";
import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
} from "recharts";
import { FiMoreHorizontal } from "react-icons/fi";

const data = [
  {
    name: "Road Freight",
    value: 40,
    color: "#7C5CFC",
    shipments: "1,150",
  },
  {
    name: "Rail Freight",
    value: 18,
    color: "#E0E0E0",
    shipments: "225",
  },
  {
    name: "Ocean Freight",
    value: 17,
    color: "#8A8A8A",
    shipments: "425",
  },
  {
    name: "Air Freight",
    value: 25,
    color: "#222222",
    shipments: "700",
  },
];

const ShipmentType = () => {
  return (
    <div className="w-full bg-white rounded-2xl shadow-sm p-4 sm:p-5 lg:p-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h2 className="text-lg sm:text-xl font-bold text-gray-800">
          Shipment Type
        </h2>

        <button className="w-9 h-9 rounded-lg bg-gray-100 hover:bg-gray-200 transition flex items-center justify-center">
          <FiMoreHorizontal className="text-lg text-gray-600" />
        </button>
      </div>

      {/* Chart */}
      <div className="relative mt-6 h-64 sm:h-72 lg:h-80">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              dataKey="value"
              innerRadius="60%"
              outerRadius="80%"
              paddingAngle={3}
              stroke="none"
            >
              {data.map((item, index) => (
                <Cell
                  key={index}
                  fill={item.color}
                />
              ))}
            </Pie>
          </PieChart>
        </ResponsiveContainer>

        {/* Center Text */}
        <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
          <p className="text-xs sm:text-sm text-gray-500">
            Total Shipment
          </p>

          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-800">
            2,500
          </h2>
        </div>
      </div>

      {/* Legend */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-6">
        {data.map((item) => (
          <div
            key={item.name}
            className="flex items-center gap-3"
          >
            <div
              className="w-10 h-10 rounded-lg flex items-center justify-center text-xs font-bold text-white shrink-0"
              style={{
                backgroundColor: item.color,
              }}
            >
              {item.value}%
            </div>

            <div>
              <h4 className="font-semibold text-gray-800 text-sm sm:text-base">
                {item.name}
              </h4>

              <p className="text-xs sm:text-sm text-gray-500">
                {item.shipments} Shipments
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ShipmentType;