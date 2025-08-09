import React, { useState } from 'react'
import { BiSearch } from 'react-icons/bi'
import { BsSearchHeart } from 'react-icons/bs'
import { IoMdMenu } from 'react-icons/io'
import { Link, NavLink, useNavigate } from 'react-router-dom'
const Header = () => {

  const [showDropdown, setShowDropdown] = useState(false);
  const [showImageDropdown, setShowImageDropdown] = useState(false);



  return (
    <nav className=' h-[100px] bg-white/80 backdrop-blur-md shadow-sm z-50 w-full 
     text-black'>

      <div className='flex h-full items-center justify-between ml-20 mr-20 '>
        <div className='logo lg:w-18 w-18 py-2'>
          <img className='w-full h-full object-cover' src='https://www.agasaresidences.com/_next/image?url=%2F_next%2Fstatic%2Fmedia%2FnavLogo.ec2d1bbd.png&w=640&q=75' alt="" />
        </div>

        <div className=' gap-12 ml-30 flex items-center justify-around'>
          <p className='font-semibold text-gray-800 opacity-80 cursor-pointer text-md hover:opacity-100'>Home</p>
          <p className='font-semibold text-gray-800 opacity-80 cursor-pointer text-md hover:opacity-100'>Services</p>
          <p className='font-semibold text-gray-800 opacity-80 cursor-pointer text-md hover:opacity-100'>Projects</p>
          <p className='font-semibold text-gray-800 opacity-80 cursor-pointer text-md hover:opacity-100'>Why Agasa</p>
          <p className='font-semibold text-gray-800 opacity-80 cursor-pointer text-md hover:opacity-100'>Events</p>
          <p className='font-semibold text-gray-800 opacity-80 cursor-pointer text-md hover:opacity-100'>Blogs</p>
          <p className='font-semibold text-gray-z800 opacity-80 cursor-pointer text-md hover:opacity-100'>Contact Us</p>
        </div>


        <p className='block text-white bg-[#433639] ml-7 py-2 px-7 rounded-lg hover:bg-red-600 transition-all 300s ease-in-out' >Book free Consulting</p>


      </div>
    </nav>
  )
}

export default Header
