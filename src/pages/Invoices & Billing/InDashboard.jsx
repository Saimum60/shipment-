
import React from 'react'
import Footer from '../../components/Footer'
import SideBar from '../../components/SideBar'
import Invoice from './Invoice'
const InDashboard = () => {
  return (
     <section className=" max-w-[1440px] mx-auto  ">
      <div className="grid grid-cols-12  ">
        {/* Left */}
        <div className="col-span-2">
          <SideBar/>
        </div>

        {/* Right */}
        <div className="col-span-10 px-5 bg-[#F8F8FA]">
          <Invoice/>
          <Footer/>
        </div>
      </div>
    </section>
    
  )
}

export default InDashboard