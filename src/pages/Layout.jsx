import React from 'react'
import NavBar from '../components/NavBar'
import { Outlet } from 'react-router-dom'
import Footer from '../components/Footer'
import Home from '../components/Home'
import Dashboard from './Dashboard'
import Sidebar from '../components/SideBar'

const Layout = () => {
  return (
    <div>
       <Home/>
       

    </div>
  )
}

export default Layout