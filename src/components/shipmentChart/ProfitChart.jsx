import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";

const data = [
  { month: "Jan", revenue: 45000, cost: 30000 },
  { month: "Feb", revenue: 38000, cost: 25000 },
  { month: "Mar", revenue: 55000, cost: 42000 },
  { month: "Apr", revenue: 73000, cost: 35000 },
  { month: "May", revenue: 87524, cost: 45680 },
  { month: "Jun", revenue: 61000, cost: 45000 },
  { month: "Jul", revenue: 72000, cost: 50000 },
  { month: "Aug", revenue: 35000, cost: 25000 },
];

const ProfitSummary = () => {
  return (
    <div className="bg-white rounded-3xl p-6 shadow-sm">

      {/* Header */}

      <div className="flex justify-between items-start">

        <div>

          <h2 className="text-xl font-nunito font-semibold">
            Profit Summary
          </h2>

          <div className="flex items-center gap-3 mt-3">

            <h1 className="text-2xl font-bold font-nunito">
              $624,550
            </h1>

            <span className="px-3 py-1 rounded-full bg-green-100 text-green-600 text-sm">
               5.62%
            </span>

          </div>

        </div>

        <select className="bg-gray-100 px-4 py-2 rounded-lg outline-none">
          <option>Last 8 Months</option>
          <option>1 year</option>
        </select>

      </div>

      {/* Legend */}

      <div className="flex justify-end gap-6 mt-6 text-sm">

        <div className="flex items-center gap-2">
          <span className="w-3 h-3 rounded-full bg-violet-500"></span>
          Revenue
        </div>

        <div className="flex items-center gap-2">
          <span className="w-3 h-3 rounded-full bg-black"></span>
          Cost
        </div>

      </div>

      {/* Chart */}

      <div className="h-44 mt-4">

        <ResponsiveContainer width="100%" height="100%">

          <BarChart
            data={data}
            barGap={8}
          >

            <CartesianGrid
              vertical={false}
              strokeDasharray="3 3"
            />

            <XAxis
              dataKey="month"
              axisLine={false}
              tickLine={false}
            />

            <YAxis
              axisLine={false}
              tickLine={false}
              tickFormatter={(value) => `$${value / 1000}K`}
            />

            <Tooltip />

            <Bar
              dataKey="revenue"
              fill="#7C5CFC"
              radius={[6, 6, 0, 0]}
            />

            <Bar
              dataKey="cost"
              fill="#222222"
              radius={[6, 6, 0, 0]}
            />

          </BarChart>

        </ResponsiveContainer>

      </div>

    </div>
  );
}

export default ProfitSummary