import React from 'react'
import Sidebar from './SideBar'
import NavBar from './NavBar'
import ChartDeshbord from './shipmentChart/ChartDeshbord'
import Categori from './categori/Categori'
import MainData from './recrentshipment/MainData'
import Footer from './Footer'





const Home = () => {
  return (
    <section className=" max-w-[1440px] mx-auto  ">
      <div className="grid grid-cols-12  ">
        {/* Left */}
        <div className="col-span-2">
          <Sidebar />
        </div>

        {/* Right */}
        <div className="col-span-10 px-5 bg-[#F8F8FA]">
          <NavBar />
          <ChartDeshbord />
          <Categori />
          <MainData />
          <Footer/>
        </div>
      </div>
    </section>
    

  )
}

export default Home