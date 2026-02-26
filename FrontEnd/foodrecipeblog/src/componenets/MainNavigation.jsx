
import React from 'react'
import {Navbar} from './NavBar';
// import Footer from './Footer';
import { Outlet } from 'react-router-dom';
export const MainNavigation = () => {
  return (
    <>
     <Navbar></Navbar>
     <Outlet></Outlet>
     {/* <Footer></Footer> */}
    </>
  )
}
