import { FiMoreHorizontal } from "react-icons/fi";

const categories = [
  {
    name: "Electronics",
    color: "bg-[#7C5CFC]",
    products: 240,
    percent: 24,
    dot: "bg-[#7C5CFC]",
  },
  {
    name: "Home & Kitchen",
    color: "bg-[#DDD5FF]",
    products: 200,
    percent: 20,
    dot: "bg-[#DDD5FF]",
  },
  {
    name: "Apparel",
    color: "bg-[#222222]",
    products: 180,
    percent: 18,
    dot: "bg-[#222222]",
  },
  {
    name: "Beauty & Health",
    color: "bg-[#808080]",
    products: 140,
    percent: 14,
    dot: "bg-[#808080]",
  },
  {
    name: "Sports & Outdoors",
    color: "bg-[#DDDDDD]",
    products: 120,
    percent: 12,
    dot: "bg-[#DDDDDD]",
  },
  {
    name: "Automotive",
    color: "bg-[#F0F0F0]",
    products: 120,
    percent: 12,
    dot: "bg-[#F0F0F0]",
  },
];

const ProductCategories=()=> {
  return (
    <div className="bg-white rounded-3xl p-6 shadow-sm ">

      {/* Header */}

      <div className="flex justify-between items-center">

        <h2 className="text-2xl font-nunito font-semibold">
          Product Categories
        </h2>

        <button className="w-10 h-10 rounded-xl bg-gray-100 flex items-center justify-center">
          <FiMoreHorizontal />
        </button>

      </div>

      {/* Total */}

      <div className="flex justify-between items-end mt-8">

        <div>
          <p className="text-[#757575] font-nunito text-sm font-normal">
            Total Products
          </p>
        </div>

        <h1 className="text-2xl font-nunito font-bold">
          1,000
        </h1>

      </div>

      {/* Top Color Bar */}

      <div className="flex mt-8 overflow-hidden rounded-xl h-14">

        {categories.map((item) => (
          <div
            key={item.name}
            className={`${item.color} h-full`}
            style={{ width: `${item.percent}%` }}
          />
        ))}

      </div>

      {/* List */}

      <div className="mt-8 space-y-8 ">

        {categories.map((item) => (
          <div
            key={item.name}
            className="flex items-center justify-between"
          >

            <div className="flex items-center gap-3">

              <span
                className={`w-3 h-3 rounded-full ${item.dot}`}
              />

              <span className="font-medium">
                {item.name}
              </span>

            </div>

            <div className="flex items-center gap-3">

              <span className="bg-gray-100 px-3 py-1 rounded-md text-sm text-gray-500">
                {item.products} products
              </span>

              <span className="font-semibold">
                {item.percent}%
              </span>

            </div>

          </div>
        ))}

      </div>

    </div>
  );
}

export default ProductCategories