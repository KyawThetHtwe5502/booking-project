import React from 'react'
import DropDownComponents from '../update/DropDown.components';
import { Button } from '../ui/button';
import { BsCircleHalf, BsBrightnessHighFill, BsMoonStarsFill } from "react-icons/bs";
import { useTheme } from '../../contexts/themecontext'
import { Link, NavLink } from 'react-router-dom';

const primaryNavClass = ({ isActive }) =>
  `px-3 py-2 rounded-md transition-colors ${
    isActive
      ? 'bg-blue-100 text-blue-700 dark:bg-[#8e85e61a] dark:text-blue-400'
      : 'text-slate-700 dark:text-white hover:text-blue-600'
  }`



const NavChainComponents = () => {
  const { theme, setTheme } = useTheme()

  return (
    <section>
      <div className='container mx-auto py-3'>
        <div className='flex justify-between items-center'>
          <Link to={"/"}>
          <img className='dark:hidden h-[60px]' src="logo-hotel.svg" alt="" />
          <img className='hidden dark:inline-block h-[60px]' src="hotel-light.svg" alt="" />
          </Link>
          <nav className='hidden xl:flex items-center gap-x-2'>
            <NavLink end to="/" className={primaryNavClass}>Hotel Home</NavLink>
            <NavLink to="/hotel-chain" className={primaryNavClass}>Hotel Chain</NavLink>
            <NavLink to="/contact" className={primaryNavClass}>Contact</NavLink>
            <NavLink to="/team" className={primaryNavClass}>Our Team</NavLink>
          </nav>
          <div className=''>
            <div className='flex items-center gap-x-5'>
              <DropDownComponents className="max-w-[5rem]" button={
                <BsCircleHalf className='text-warning text-xl' />} >
                <Button onClick={() => setTheme("light")} className={`bg-white inline-flex gap-x-2 text-slate-800 hover:bg-accent hover:text-blue-600 w-full   dark:hover:text-blue-400 dark:text-white  dark:bg-opacity-0 dark:hover:bg-[#8e85e61a] ${theme === "light" && "bg-accent text-blue-700"}`}>
                  <BsBrightnessHighFill/>
                  Light
                </Button>
                <Button onClick={() => setTheme("dark")} className={`bg-white inline-flex gap-x-2 text-slate-800 hover:bg-accent hover:text-blue-600 w-full   dark:hover:text-blue-400 dark:text-white  dark:bg-opacity-0 dark:hover:bg-[#8e85e61a] ${theme === "dark" && "bg-accent dark:text-blue-700"}`}>
                  <BsMoonStarsFill/>
                  Dark
                </Button>
                <Button onClick={() => setTheme("system")} className={`bg-white inline-flex gap-x-2 text-slate-800 hover:bg-accent hover:text-blue-600 w-full   dark:hover:text-blue-400 dark:text-white  dark:bg-opacity-0 dark:hover:bg-[#8e85e61a] ${theme === "system" && "bg-accent text-blue-700"}`}>
                  <BsCircleHalf/>
                  Auto
                </Button>
              </DropDownComponents>
            </div>

            <div>
              
              
              
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default NavChainComponents
