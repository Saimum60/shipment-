
import React from 'react'
import Sidebar from '../SideBar'
import House from './House'
import Footer from '../Footer'

const WareHouse = () => {
  return (
    <section className=" max-w-[1440px] mx-auto  ">
      <div className="grid grid-cols-12  ">
        {/* Left */}
        <div className="col-span-2">
          <Sidebar />
        </div>

        {/* Right */}
        <div className="col-span-10 px-5 bg-[#F8F8FA]">
          <House/>
          <Footer/>
        </div>
      </div>
    </section>
  )
}

export default WareHouse