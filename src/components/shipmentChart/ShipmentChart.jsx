import {
  ResponsiveContainer,
  ComposedChart,
  Bar,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";

const data = [
  { month: "Jan", shipment: 1200, line: 1200 },
  { month: "Feb", shipment: 2000, line: 1800 },
  { month: "Mar", shipment: 900, line: 1500 },
  { month: "Apr", shipment: 1800, line: 2200 },
  { month: "May", shipment: 3124, line: 2800 },
  { month: "Jun", shipment: 2400, line: 3000 },
  { month: "Jul", shipment: 3600, line: 3600 },
  { month: "Aug", shipment: 4200, line: 4200 },
];

const ShipmentChart=()=> {
  return (
    <div className="bg-white rounded-3xl p-6 shadow-sm">

      {/* Header */}

      <div className="flex justify-between items-start">

        <div>

          <h2 className="text-xl font-semibold font-nunito">
            Shipment Statistic
          </h2>

          <div className="flex items-center gap-3 mt-3">

            <h1 className="text-2xl font-bold font-nunito">
              4,352
            </h1>

            <span className="bg-green-100 text-green-600 px-3 py-1 rounded-full text-sm">
              +8.7%
            </span>

          </div>

        </div>

        <select className="bg-gray-100 rounded-lg px-4 py-2">
          <option>Last Year</option>
          <option>1 month</option>
        </select>

      </div>

      {/* Chart */}

      <div className="h-52 mt-6">

        <ResponsiveContainer width="100%" height="100%">

          <ComposedChart data={data}>

            <CartesianGrid
              vertical={false}
              strokeDasharray="4 4"
            />

            <XAxis
              dataKey="month"
              tickLine={false}
              axisLine={false}
            />

            <YAxis
              tickLine={false}
              axisLine={false}
            />

            <Tooltip />

            {/* Grey Bars */}

            <Bar
              dataKey="shipment"
              radius={[6, 6, 0, 0]}
            >
              {data.map((entry, index) => (
                <cell
                  key={index}
                  fill={index === 4 ? "#7C5CFC" : "#E9E9E9"}
                />
              ))}
            </Bar>

            {/* Black Trend Line */}

            <Line
              type="monotone"
              dataKey="line"
              stroke="#222"
              strokeWidth={3}
              dot={{
                r: 6,
                fill: "#222",
              }}
            />

          </ComposedChart>

        </ResponsiveContainer>

      </div>

    </div>
  );
}

export default ShipmentChart