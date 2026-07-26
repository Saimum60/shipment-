import React from 'react'
import Sidebar from './SideBar'
import NavBar from './NavBar'




const Home = () => {
  return (
    <section className=" w-full  bg-[#F8F8FA]">
        <div className="grid grid-cols-12 ">
  {/* Left */}
  <div className="col-span-2">
    <Sidebar/>
  </div>

  {/* Right */}
  <div className="col-span-10">
   <NavBar/>
  </div>
</div>
    </section>
  )
}

export default Home