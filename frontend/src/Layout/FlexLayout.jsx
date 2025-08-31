import React from 'react'
import Navbar from './Navbar'
import Footer from './Footer'
import { Outlet, useLocation } from 'react-router-dom';


const FlexLayout = () => {
    const location = useLocation();
  
  // Hangi sayfalarda footer ve navbar gösterilmesin istiyoruz?
  const noFooterRoutes = ['/login', '/signup'];
  const noNavbarRoutes = ['/profile', '/checkout'];

  const showFooter = !noFooterRoutes.includes(location.pathname);
  const showNavbar = !noNavbarRoutes.includes(location.pathname);

  return (
    <>
      {showNavbar && <Navbar />}
      <Outlet />
      {showFooter && <Footer />}
    </>
  );
};
export default FlexLayout