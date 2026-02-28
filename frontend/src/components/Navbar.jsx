import {SearchIcon } from 'lucide-react'
import React from 'react'
import Logo from "../assets/logo.png"
import { Link } from 'react-router'

const Navbar = () => {
    return (
        <nav className='bg-black flex text-white justify-between items-center p-4 text-sm md:text-md font-medium text-nowrap'>
            <Link to={"/"}>
            <img src={Logo} alt="Netflix" className='w-24 cursor-pointer'/>
            </Link>

            <ul className='hidden xl:flex space-x-4'>
                <li className='cursor-pointer hover:text-red-500'>Home</li>
                <li className='cursor-pointer hover:text-red-500'>TV Shows</li>
                <li className='cursor-pointer hover:text-red-500'>Movies</li>
                <li className='cursor-pointer hover:text-red-500'>Anime</li>
                <li className='cursor-pointer hover:text-red-500'>Games</li>
                <li className='cursor-pointer hover:text-red-500'>New & Popular</li>
                <li className='cursor-pointer hover:text-red-500'>Upcoming</li>
            </ul>

            <div className='flex justify-between gap-4 relative'>
                <div className='relative hidden md:inline-flex'>
                <input type="text" className = 'bg-gray-600 px-4  py-2 rounded-full min-w-72 pr-10 outline-none' placeholder='Search...'/>
                <SearchIcon className='absolute top-2 right-4 w-5 h-5'/>
                </div>
                <Link to = {"/signin"}>
                    <button className='bg-red-500 text-white rounded-full px-4 py-2 cursor-pointer hover:bg-red-700'>Sign In</button>
                </Link>
            </div>
        </nav>
    )
}

export default Navbar 