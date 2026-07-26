import { FaSortUp } from "react-icons/fa";

const shipments = [
  {
    id: "#SH9283746",
    company: "TechGear Inc.",
    category: "Electronics",
    carrier: "FedEx",
    route: "Los Angeles, CA → Chicago, IL",
    date: "Mar 20, 2035",
    status: "In Transit",
  },
  {
    id: "#SH9182635",
    company: "StyleHub Co.",
    category: "Apparel",
    carrier: "DHL",
    route: "New York, NY → Atlanta, GA",
    date: "Mar 19, 2035",
    status: "Out for Delivery",
  },
  {
    id: "#SH9037821",
    company: "FreshNest",
    category: "Home & Kitchen",
    carrier: "UPS",
    route: "Dallas, TX → Miami, FL",
    date: "Mar 18, 2035",
    status: "Delivered",
  },
  {
    id: "#SH9374652",
    company: "FitPlus Gear",
    category: "Sports & Outdoors",
    carrier: "USPS",
    route: "Seattle, WA → Denver, CO",
    date: "Mar 21, 2035",
    status: "Processing",
  },
  {
    id: "#SH9457830",
    company: "AutoParts Pro",
    category: "Automotive",
    carrier: "Aramex",
    route: "Detroit, MI → San Diego, CA",
    date: "Mar 20, 2035",
    status: "In Transit",
  },
];

const badgeStyle = {
  "In Transit": "bg-gray-100 text-gray-700",
  "Out for Delivery": "bg-purple-100 text-purple-600",
  Delivered: "bg-green-100 text-green-600",
  Processing: "bg-blue-100 text-blue-600",
};

export default function ShipmentTable() {
  return (
    <div className="overflow-x-auto">

      <table className="w-full border-separate border-spacing-0">

        {/* Header */}

        <thead>

          <tr className="bg-[#EEE8FF] text-[#555] text-sm">

            <th className="text-left py-4 px-5 rounded-l-xl">
              <div className="flex items-center gap-2">
                <input type="checkbox" />
                Shipping ID
                <FaSortUp className="rotate-180 text-xs mt-1" />
              </div>
            </th>

            <th className="text-left">
              <div className="flex items-center gap-1">
                Company
                <FaSortUp className="rotate-180 text-xs mt-1" />
              </div>
            </th>

            <th className="text-left">
              <div className="flex items-center gap-1">
                Carriers
                <FaSortUp className="rotate-180 text-xs mt-1" />
              </div>
            </th>

            <th className="text-left">
              <div className="flex items-center gap-1">
                Route
                <FaSortUp className="rotate-180 text-xs mt-1" />
              </div>
            </th>

            <th className="text-left">
              <div className="flex items-center gap-1">
                Shipping Date
                <FaSortUp className="rotate-180 text-xs mt-1" />
              </div>
            </th>

            <th className="text-center rounded-r-xl">
              <div className="flex items-center justify-center gap-1">
                Status
                <FaSortUp className="rotate-180 text-xs mt-1" />
              </div>
            </th>

          </tr>

        </thead>

        {/* Body */}

        <tbody>

          {shipments.map((item) => (

            <tr
              key={item.id}
              className="hover:bg-gray-50 transition border-b"
            >

              {/* Shipping ID */}

              <td className="py-5 px-5 border-b border-gray-100">

                <div className="flex items-center gap-3">

                  <input type="checkbox" />

                  <span className="text-[#7C5CFC] font-medium">
                    {item.id}
                  </span>

                </div>

              </td>

              {/* Company */}

              <td className="border-b border-gray-100">

                <h3 className="font-medium text-gray-800">
                  {item.company}
                </h3>

                <p className="text-xs text-gray-400 mt-1">
                  {item.category}
                </p>

              </td>

              {/* Carrier */}

              <td className="border-b border-gray-100">
                {item.carrier}
              </td>

              {/* Route */}

              <td className="border-b border-gray-100 text-gray-700">
                {item.route}
              </td>

              {/* Date */}

              <td className="border-b border-gray-100">
                {item.date}
              </td>

              {/* Status */}

              <td className="border-b border-gray-100 text-center">

                <span
                  className={`inline-block px-4 py-2 rounded-full text-xs font-semibold ${badgeStyle[item.status]}`}
                >
                  {item.status}
                </span>

              </td>

            </tr>

          ))}

        </tbody>

      </table>

    </div>
  );
}