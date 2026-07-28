import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Logo from '../assets/sym.png';
import Man from '../assets/man.png';
import Bg from '../assets/ban.png';

// Icons
import { FiChevronDown, FiLogOut } from 'react-icons/fi';
import { RxDashboard } from 'react-icons/rx';
import { MdOutlineLocalShipping, MdOutlineNotificationsActive } from 'react-icons/md';
import { IoAnalytics, IoCalendarOutline } from 'react-icons/io5';
import { TbDeviceAnalytics } from 'react-icons/tb';
import { PiWarehouse } from 'react-icons/pi';
import { BsTruckFront } from 'react-icons/bs';
import { FcBusinessman } from 'react-icons/fc';
import { LiaFileInvoiceSolid } from 'react-icons/lia';
import { RiMessage2Line } from 'react-icons/ri';
import { CiSettings } from 'react-icons/ci';

const Sidebar = () => {
  const [showLogout, setShowLogout] = useState(false);
  const navigate = useNavigate();

  const handleLogout = () => {
    setShowLogout(false);
    navigate('/'); // Redirect to login page
  };

  return (
    <aside className="hidden md:block bg-white  justify-between  font-nunito">
      <div>
        {/* Logo */}
        <div className="px-7 py-6 border-b">
          <h1 className="flex items-center gap-2">
            <img src={Logo} alt="ShipNow Logo" className="w-6 h-6 object-contain" />
            <span className="font-nunito font-black text-xl italic text-gray-900">
              SHIPNOW
            </span>
          </h1>
        </div>

        {/* User Section with Arrow Logout Button */}
        <div className="relative border-b bg-[#F0F0F0]">
          <div className="flex items-center gap-3 px-6 py-5">
            <img src={Man} alt="User Avatar" className="w-10 h-10 rounded-full object-cover" />

            <div className="flex-1">
              <h3 className="font-semibold text-gray-800 text-sm">John Doe</h3>
              <p className="text-xs text-gray-400">Admin</p>
            </div>

            {/* Clickable Arrow Button */}
            <button
              type="button"
              onClick={() => setShowLogout(!showLogout)}
              className="p-1.5 rounded-full hover:bg-gray-300/60 transition-colors focus:outline-none cursor-pointer"
              title="Toggle Menu"
            >
              <FiChevronDown
                className={`text-gray-700 text-lg transition-transform duration-200 ${
                  showLogout ? 'rotate-180' : ''
                }`}
              />
            </button>
          </div>

          {/* Logout Popup Menu */}
          {showLogout && (
            <div className="absolute right-4 top-full mt-1 w-36 bg-white border border-gray-200 rounded-lg shadow-lg z-50 overflow-hidden">
              <button
                type="button"
                onClick={handleLogout}
                className="w-full text-left px-4 py-2.5 text-sm text-red-600 font-semibold hover:bg-red-50 flex items-center gap-2 transition-colors cursor-pointer"
              >
                <FiLogOut className="text-base" />
                <Link to='/logout'>Logout</Link>
              </button>
            </div>
          )}
        </div>

        {/* Menu Links */}
        <div className="px-4 mt-5">
          <ul className="flex flex-col gap-2 font-nunito font-semibold border-b border-[#F0F0F0]">
            <li className=''>
              <Link
                className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-violet-100 hover:text-[#2A1298] transition-colors"
                to="/dashboard"
              >
                <RxDashboard className="text-lg" />
                <span>Dashboard</span>
              </Link>
            </li>
            <li>
              <Link
                className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-violet-100 hover:text-[#2A1298] transition-colors"
                to="/analytics"
              >
                <TbDeviceAnalytics className="text-lg" />
                <span>Analytics</span>
              </Link>
            </li>
            <li>
              <Link
                className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-violet-100 hover:text-[#2A1298] transition-colors"
                to="/calendar"
              >
                <IoCalendarOutline className="text-lg" />
                <span>Calendar</span>
              </Link>
            </li>
            <li>
              <Link
                className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-violet-100 hover:text-[#2A1298] transition-colors"
                to="/shipments"
              >
                <MdOutlineLocalShipping className="text-lg" />
                <span>Shipments</span>
              </Link>
            </li>
            <li>
              <Link
                className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-violet-100 hover:text-[#2A1298] transition-colors"
                to="/tracking"
              >
                <IoAnalytics className="text-lg" />
                <span>Tracking</span>
              </Link>
            </li>
            <li>
              <Link
                className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-violet-100 hover:text-[#2A1298] transition-colors"
                to="/warehouse"
              >
                <PiWarehouse className="text-lg" />
                <span>Warehouse</span>
              </Link>
            </li>
            <li>
              <Link
                className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-violet-100 hover:text-[#2A1298] transition-colors"
                to="/fleets"
              >
                <BsTruckFront className="text-lg" />
                <span>Fleets</span>
              </Link>
            </li>
            <li>
              <Link
                className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-violet-100 hover:text-[#2A1298] transition-colors"
                to="/drivers"
              >
                <FcBusinessman className="text-lg" />
                <span>Drivers</span>
              </Link>
            </li>
            <li>
              <Link
                className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-violet-100 hover:text-[#2A1298] transition-colors"
                to="/invoices"
              >
                <LiaFileInvoiceSolid className="text-lg" />
                <span>Invoices & Billing</span>
              </Link>
            </li>
          </ul>





          <ul className='pt-8'>
            <li>
                <Link  className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-violet-100 hover:text-[#2A1298] transition-colors"><RiMessage2Line /><span>Message</span></Link>
                <Link className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-violet-100 hover:text-[#2A1298] transition-colors"><MdOutlineNotificationsActive /><span>Notification</span></Link>
                <Link className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-violet-100 hover:text-[#2A1298] transition-colors"><CiSettings /><span>Settings</span></Link>
            </li>
          </ul>
        </div>
      </div>

      {/* Upgrade Card */}
      <div className="p-5 ">
        <div className="relative rounded-3xl bg-[linear-gradient(135deg,#333333_33%,#000000_100%)] p-6 text-white overflow-hidden shadow-lg">
          <div className="absolute right-0 top-0 opacity-80 pointer-events-none">
            <img className="h-24 w-16 object-cover" src={Bg} alt="Card Background" />
          </div>

          <h2 className="text-xl pr-25  font-bold font-nunito leading-snug">
            Loving ShipNow Free?
          </h2>

          <p className="text-xs font-normal pr-2 text-gray-300 mt-2 font-nunito leading-relaxed">
            Go Pro to access priority support, real-time tracking, and full analytics.
          </p>

          <button
            type="button"
            className="w-full mt-4 bg-white text-base font-nunito text-black py-2.5 rounded-xl font-semibold hover:bg-gray-100 transition shadow cursor-pointer"
          >
            Go Pro Today
          </button>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;