import {
  BsThreeDots,
  BsFileText,
} from "react-icons/bs";

import {
  FiTag,
  FiRefreshCw,
  FiCheckCircle,
} from "react-icons/fi";

const activities = [
  {
    id: 1,
    icon: <BsFileText />,
    bg: "bg-[#EEE8FF]",
    iconColor: "text-[#7C5CFC]",
    user: "@TechGuru99",
    text: "submitted a bulk shipment request",
    time: "12:00 PM",
  },
  {
    id: 2,
    icon: <FiTag />,
    bg: "bg-gray-100",
    iconColor: "text-gray-700",
    user: "@SupportKen",
    text: "added a priority tag to Order ID 77889JKL",
    time: "11:30 AM",
  },
  {
    id: 3,
    icon: <FiRefreshCw />,
    bg: "bg-[#EEE8FF]",
    iconColor: "text-[#7C5CFC]",
    user: "@SallyMae88",
    text: "initiated a return process for Order ID 44556GHI",
    time: "11:00 AM",
  },
  {
    id: 4,
    icon: <FiCheckCircle />,
    bg: "bg-gray-100",
    iconColor: "text-gray-700",
    user: "@AdminLisa",
    text: "resolved a delivery issue for Order ID 12345XYZ",
    time: "10:15 AM",
  },
];

export default function RecentActivity() {
  return (
    <div className="bg-white rounded-3xl p-6 shadow-sm h-full">

      {/* Header */}
      <div className="flex items-center justify-between mb-8">

        <h2 className="text-2xl font-bold">
          Recent Activity
        </h2>

        <button className="w-10 h-10 rounded-xl bg-gray-100 flex items-center justify-center">
          <BsThreeDots size={20} />
        </button>

      </div>

      {/* Timeline */}
      <div className="relative">

        {/* Vertical Line */}
        <div className="absolute left-5 top-2 bottom-2 w-[2px] bg-gray-200"></div>

        {activities.map((item) => (
          <div
            key={item.id}
            className="relative flex gap-4 pb-8"
          >
            {/* Icon */}
            <div
              className={`relative z-10 w-10 h-10 rounded-full ${item.bg} flex items-center justify-center ${item.iconColor}`}
            >
              {item.icon}
            </div>

            {/* Content */}
            <div className="flex-1">

              <p className="text-sm leading-6 text-gray-700">
                <span className="text-[#4F46E5] font-semibold">
                  {item.user}
                </span>{" "}
                {item.text}
              </p>

              <p className="text-xs text-gray-400 mt-2">
                {item.time}
              </p>

            </div>

          </div>
        ))}

      </div>

    </div>
  );
}