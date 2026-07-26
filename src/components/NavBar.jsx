import React from 'react'
import { CiSearch } from 'react-icons/ci'
import { FaPlus } from 'react-icons/fa'
import { FiSearch } from 'react-icons/fi'

const NavBar = () => {
    return (
        <div className='p-5'>
            <div className='flex justify-between'>
                <div>
                    <h2 className='font-nunito text-lg font-normal text-[#757575]'>  Hello John!  </h2>
                    <h1 className='font-nunito text-2xl font-bold text-[#333333]'>Good Morning</h1>
                </div>

                <div className='flex gap-5 items-center '>

                    <div className="relative w-80">
                        <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-xl text-gray-500" />

                        <input
                            type="text"
                            placeholder="Search anything"
                            className="w-full h-12 pl-12 pr-4 rounded-xl border border-gray-200 bg-white text-gray-700 placeholder:text-gray-400 outline-none focus:border-violet-500 focus:ring-2 focus:ring-violet-200 transition"
                        />
                    </div>

                    <button className='flex items-center bg-[#333333] text-white gap-1 px-8 py-3 rounded-2xl '><FaPlus /><span >Add New Shipping</span></button>
                </div>
            </div>
        </div>
    )
}

export default NavBar