import React, { useEffect, useState } from 'react'
import DropDownComponents from '../update/DropDown.components'
import { Button } from "@/components/ui/button"
import { BsCircleHalf, BsBrightnessHighFill, BsMoonStarsFill, BsSearch, BsFillGrid3X3GapFill } from "react-icons/bs";
import { Input } from "@/components/ui/input"
import { FaRightToBracket } from "react-icons/fa6";
import { NavLink } from 'react-router-dom';
import { useTheme } from '../../contexts/themecontext';

const primaryNavClass = ({ isActive }) =>
  `px-3 py-2 rounded-md transition-colors ${
    isActive
      ? 'bg-blue-100 text-blue-700 dark:bg-[#8e85e61a] dark:text-blue-400'
      : 'text-slate-600 dark:text-white hover:text-blue-600'
  }`

const NavContactComponents = () => {
  const [fixedNav, setFixedNav] = useState(false);
  const { theme, setTheme } = useTheme()

  useEffect(() => {
    const waypoint = new window.Waypoint({
      element: document.getElementById('wy'),
      handler: function (direction) {
        if (direction === "down") {
          setFixedNav(true)
        } else {
          setFixedNav(false)
        }
      }
    })


    return () => waypoint.destroy()
  }, [])
  return (
    <section className={`${fixedNav && "fixed-nav"} w-full py-2  bg-white  dark:bg-darkBg z-[100]`}>
      <div className={`container mx-auto `}>
        <div className='flex items-center justify-between w-full'>
          <div className=''>
            {theme === "dark" ?
              <img className='w-32' src='logo-light.svg' /> : <img className='w-32' src="logo.svg" />}

          </div>
          <div className='hidden xl:flex flex-grow justify-center items-center gap-x-2'>
            <NavLink end to="/" className={primaryNavClass}>Hotel Home</NavLink>
            <NavLink to="/hotel-chain" className={primaryNavClass}>Hotel Chain</NavLink>
            <NavLink to="/contact" className={primaryNavClass}>Contact</NavLink>
            <NavLink to="/team" className={primaryNavClass}>Our Team</NavLink>
          </div>

          <div className=''>
            <div className='flex items-center gap-x-4'>
              <span className='xl:hidden'>
                <DropDownComponents button={<BsFillGrid3X3GapFill className='text-xl' />}>
                  <NavLink to="/"><Button className="w-full justify-start">Hotel Home</Button></NavLink>
                  <NavLink to="/hotel-chain"><Button className="w-full justify-start">Hotel Chain</Button></NavLink>
                  <NavLink to="/contact"><Button className="w-full justify-start">Contact</Button></NavLink>
                  <NavLink to="/team"><Button className="w-full justify-start">Our Team</Button></NavLink>
                </DropDownComponents>
              </span>
              <DropDownComponents className="max-w-[5rem]" button={
                <BsCircleHalf className='text-warning text-xl' />} >
                <Button onClick={() => setTheme("light")} className={`bg-white inline-flex gap-x-2 text-slate-800 ${theme === "light" && "bg-accent text-blue-500"} hover:bg-accent hover:text-blue-600 w-full text-base dark:bg-opacity-0 dark:text-gray-300 dark:hover:text-blue-400`}>
                  <BsBrightnessHighFill />
                  Light
                </Button>
                <Button onClick={() => setTheme("dark")} className={`bg-white inline-flex gap-x-2 text-slate-800 hover:bg-accent hover:text-blue-600 ${theme === "dark" && "bg-accent text-blue-400"} w-full text-base dark:hover:text-blue-400 `}>
                  <BsMoonStarsFill />
                  Dark
                </Button>
                <Button onClick={() => setTheme("system")} className={`bg-white inline-flex gap-x-2 text-slate-800 hover:bg-accent hover:text-blue-600 ${theme === "system" && "bg-accent text-blue-500"} w-full text-base dark:bg-opacity-0 dark:text-gray-300 dark:hover:text-blue-400`}>
                  <BsCircleHalf />
                  Auto
                </Button>
              </DropDownComponents>
              <DropDownComponents button={<BsSearch className='text-xl text-gray-500 active:text-blue-700 hover:text-blue-700 duration-200' />} >
                <div className="flex w-full max-w-sm items-center">
                  <Input type="text" placeholder="Search..." className="border dark:border-blue-400 border-blue-700 rounded-r-none text-base rounded-l-lg focus-visible:ring-0" />
                  <Button type="submit" className="rounded-l-none dark:bg-blue-400 dark:text-white bg-blue-700 font-bold dark:hover:bg-blue-500 rounded-r-lg text-base">Search</Button>
                </div>

              </DropDownComponents>
              <Button className="h-9 bg-blue-700 dark:text-white font-bold dark:bg-blue-400 dark:hover:bg-blue-500 gap-x-2">
                <FaRightToBracket /> <span className='hidden xl:inline'>Sign up</span>
              </Button>
            </div>
          </div>
        </div>
      </div>

    </section>
  )
}

export default NavContactComponents
