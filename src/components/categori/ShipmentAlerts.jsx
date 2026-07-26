import {
  HiOutlineDotsHorizontal,
  HiOutlineDocumentText,
} from "react-icons/hi";

import { IoCloseCircleOutline } from "react-icons/io5";
import { LuCloudLightning } from "react-icons/lu";
import { FiArrowUpRight } from "react-icons/fi";

const stats = [
  {
    number: 5,
    title: "Customs\nClearance\nDelay",
  },
  {
    number: 4,
    title: "Incorrect\nAddress\nProvided",
  },
  {
    number: 3,
    title: "Weather-\nRelated\nHold",
  },
];

const alerts = [
  {
    icon: <HiOutlineDocumentText />,
    title: "Customs Clearance Delay",
    id: "#SH8743921",
    type: "Ocean Freight",
    date: "Mar 20",
  },
  {
    icon: <IoCloseCircleOutline />,
    title: "Incorrect Address Provided",
    id: "#SH8725810",
    type: "Road Freight",
    date: "Mar 20",
  },
  {
    icon: <LuCloudLightning />,
    title: "Weather-Related Hold",
    id: "#SH8790043",
    type: "Air Freight",
    date: "Mar 19",
  },
  {
    icon: <HiOutlineDocumentText />,
    title: "Incorrect Address Provided",
    id: "#SH8716654",
    type: "Rail Freight",
    date: "Mar 18",
  },
];

const ShipmentAlerts=()=> {
  return (
    <div className="bg-white rounded-3xl p-5 shadow-sm">

      {/* Header */}

      <div className="flex justify-between items-center">

        <h2 className="text-xl font-nunito font-semibold">
          Shipment Alerts
        </h2>

        <button className="w-10 h-10 rounded-xl bg-gray-100 flex items-center justify-center">
          <HiOutlineDotsHorizontal size={22} />
        </button>

      </div>

      {/* Count */}

      <div className="mt-6 flex items-end gap-2">

        <h1 className="text-2xl font-nunito font-bold">
          12
        </h1>

        <p className="text-[#757575] font-nunito text-sm mb-1">
          Delays Detected
        </p>

      </div>

      {/* Stats */}

      <div className="grid grid-cols-3 gap-3 mt-6">

        {stats.map((item) => (

          <div
            key={item.number}
            className="bg-[#E9E1FF] rounded-2xl  py-6 text-center"
          >

            <h2 className="text-2xl font-nunito font-bold">
              {item.number}
            </h2>

            <p className="text-sm font-nunito font-normal text-gray-700 whitespace-pre-line mt-2">
              {item.title}
            </p>

          </div>

        ))}

      </div>

      {/* Alert List */}

      <div className="mt-5 space-y-5">

        {alerts.map((item) => (

          <div
            key={item.id}
            className="flex justify-between items-start"
          >

            <div className="flex gap-3">

              <div className="w-12 h-12 rounded-xl bg-gray-100 flex items-center justify-center text-xl text-gray-700">

                {item.icon}

              </div>

              <div>

                <h3 className="font-semibold font-nunito text-lg">
                  {item.title}
                </h3>

                <p className="text-sm font-nunito mt-1">

                  <span className="text-[#7C5CFC] font-medium">
                    {item.id}
                  </span>

                  <span className="text-gray-400 font-nunito">
                    {" "}
                    • {item.type} • {item.date}
                  </span>

                </p>

              </div>

            </div>

            <button className="text-gray-400 hover:text-[#7C5CFC]">

              <FiArrowUpRight size={20} />

            </button>

          </div>

        ))}

      </div>

    </div>
  );
}

export default ShipmentAlerts