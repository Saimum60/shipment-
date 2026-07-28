import React from 'react'
import Sidebar from '../components/SideBar'
import ShipmentHeader from './ShipmentHeader'
import Footer from '../components/Footer'



const AllShipment = () => {
  return (
     <section className=" h-screen max-w-[1440px] mx-auto  bg-[#F8F8FA]">
      <div className="grid grid-cols-12 ">
        {/* Left */}
        <div className="col-span-2">
          <Sidebar />
        </div>

        {/* Right */}
        <div className="col-span-10 px-5">
          <ShipmentHeader/>
          <Footer/>
        </div>
      </div>
    </section>
  )
}

export default AllShipment