import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
} from "recharts";
import { FiMoreHorizontal } from "react-icons/fi";

const data = [
  { name: "Road Freight", value: 46, color: "#7C5CFC", shipments: "1,150" },
  { name: "Ocean Freight", value: 17, color: "#8A8A8A", shipments: "425" },
  { name: "Air Freight", value: 28, color: "#222222", shipments: "700" },
  { name: "Rail Freight", value: 9, color: "#E0E0E0", shipments: "225", text:"#333333" },
];

const ShipmentType= () => {
  return (
    <div className="bg-white rounded-2xl p-5 shadow-sm ">
      {/* Header */}
      <div className="flex justify-between items-center">
        <h2 className="text-xl font-semibold">Shipment Type</h2>

        <button className="w-9 h-9 rounded-lg bg-gray-100 flex items-center justify-center">
          <FiMoreHorizontal />
        </button>
      </div>

      {/* Chart */}
      <div className="relative w-full h-75 mt-5">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              innerRadius={70}
              outerRadius={95}
              dataKey="value"
              stroke="none"
            >
              {data.map((item, index) => (
                <Cell key={index} fill={item.color} />
              ))}
            </Pie>
          </PieChart>
        </ResponsiveContainer>

        {/* Center Text */}
        <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
          <p className="text-gray-400 text-sm">Total Shipment</p>
          <h2 className="text-4xl font-bold">2,500</h2>
        </div>
      </div>

      {/* Legend */}
      <div className="grid grid-cols-2 gap-4 mt-4">
        {data.map((item) => (
          <div key={item.name} className="flex items-start gap-3">
            <div
              className="w-8 h-8 rounded-md flex items-center justify-center text-xs font-semibold text-white"
              style={{ backgroundColor: item.color }}
            >
              {item.value}%
            </div>

            <div>
              <h4 className="font-medium">{item.name}</h4>
              <p className="text-sm text-gray-500">
                {item.shipments} shipments
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}


export default ShipmentType