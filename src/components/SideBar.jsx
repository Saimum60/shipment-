
import Logo from '../assets/sym.png'
import Man from '../assets/man.png'
import Bg from '../assets/ban.png'
import { FiChevronDown } from 'react-icons/fi';
import { Link } from 'react-router-dom';
import { RxDashboard } from 'react-icons/rx';
import { MdOutlineLocalShipping } from 'react-icons/md';
import { IoAnalytics, IoCalendarOutline } from 'react-icons/io5';
import { TbDeviceAnalytics } from 'react-icons/tb';
import { PiWarehouse } from 'react-icons/pi';
import { BsTruckFront } from 'react-icons/bs';
import { FcBusinessman } from 'react-icons/fc';
import { LiaFileInvoiceSolid } from 'react-icons/lia';


const Sidebar = () => {

    return (
        <aside className="w-72 h-screen bg-white  flex flex-col justify-between">

            {/* Logo */}
            <div>

                <div className="px-7 py-6 border-b">
                    <h1 className="flex gap-2">
                        <img className="" src={Logo} alt="" />
                        <span className="font-nunito font-black text-xl italic">SHIPNOW</span>
                    </h1>
                </div>

                {/* User */}

                <div className="flex items-center gap-3 px-6 py-5 border-b bg-[#F0F0F0]">

                    <img src={Man} alt="" />

                    <div className="flex-1">
                        <h3 className="font-semibold text-gray-800">
                            John Doe
                        </h3>

                        <p className="text-sm text-gray-400">
                            Admin
                        </p>
                    </div>

                    <FiChevronDown />
                </div>

                {/* Menu */}

                <div className="px-4 mt-5">
                    <ul className="flex flex-col gap-4 font-nunito font-semibold ">
                        <li><Link  className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-violet-100 hover:text-[#2A1298]" to="/dashboard"><RxDashboard /><span>Dashboard</span></Link></li>
                        <li><Link className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-violet-100 hover:text-[#2A1298]" to="/analytics"><TbDeviceAnalytics /><span>Analytics</span></Link></li>
                        <li><Link className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-violet-100 hover:text-[#2A1298]" to="/calendar"><IoCalendarOutline /><span>Calendar</span></Link></li>
                        <li><Link className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-violet-100 hover:text-[#2A1298]" to="/shipments"><MdOutlineLocalShipping /><span>Shipments</span></Link></li>
                        <li><Link className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-violet-100 hover:text-[#2A1298]" to="/tracking"><IoAnalytics /><span>Tracking</span></Link></li>
                        <li><Link className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-violet-100 hover:text-[#2A1298]" to="/warehouse"><PiWarehouse /><span>Warehouse</span></Link></li>
                        <li><Link className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-violet-100 hover:text-[#2A1298]" to="/fleets"><BsTruckFront /><span>Fleets</span></Link></li>
                        <li><Link className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-violet-100 hover:text-[#2A1298]" to="/drivers"><FcBusinessman /><span>Drivers</span></Link></li>
                        <li><Link className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-violet-100 hover:text-[#2A1298]" to="/invoices"><LiaFileInvoiceSolid /><span>Invoices & Billing</span></Link></li>
                    </ul>

                </div>

                {/* Bottom */}

                <div className="px-4 mt-6">



                </div>

            </div>

            {/* Upgrade Card */}

            <div className="p-5 bottom-0 " >

                <div className='relative rounded-3xl  bg-[linear-gradient(135deg,#333333_33%,#000000_100%)] p-6 text-white'>

                    <div className="absolute right-0 top-0">
                        <img className="h-25 w-16" src={Bg} alt="" />
                    </div>



                    <h2 className="text-2xl pr-8  font-bold  font-nunito">
                        Loving ShipNow Free?
                    </h2>

                    <p className="text-sm font-normal pr-5 text-gray-300 mt-3 font-nunito">
                        Go Pro to access priority support, real-time tracking, and full analytics.
                    </p>

                    <button className="w-full mt-5 bg-white text-xl font-nunito text-black py-3 rounded-xl font-semibold hover:bg-gray-100">
                        Go Pro Today
                    </button>

                </div>

            </div>

        </aside>
    );
}


export default Sidebar