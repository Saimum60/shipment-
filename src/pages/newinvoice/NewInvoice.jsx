import React from 'react'
import Footer from '../../components/Footer'
import Sidebar from '../../components/SideBar'
import NewItem from './NewItem'

const NewInvoice = () => {
  return (
    <section className=" max-w-[1440px] mx-auto  ">
      <div className="grid grid-cols-12  ">
        {/* Left */}
        <div className="col-span-2">
          <Sidebar />
        </div>

        {/* Right */}
        <div className="col-span-10 px-5 bg-[#F8F8FA]">
          <NewItem/>
          <Footer/>
        </div>
      </div>
    </section>
  )
}

export default NewInvoice