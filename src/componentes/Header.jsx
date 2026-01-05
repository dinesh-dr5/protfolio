import React, { useState } from 'react'
import { Bars3Icon, H1Icon } from '@heroicons/react/24/solid'

const Header = () => {

    const [menu, setmenu] = useState(false)

    return (
        <div id='home' className='flex justify-between px-4 py-4 bg-black text-white'>
            <a className='font-bold text-xl' href="#">DINESH KUMAR A</a>
            <nav className='hidden md:block'>
                <ul className='flex gap-x-6'>
                    <li><a href="#home" className='hover:underline'>Home</a></li>
                    <li><a href="#about" className='hover:underline'>About</a></li>
                    <li><a href="#projects" className='hover:underline'>Projects</a></li>
                    <li><a href="#resume" className='hover:underline'>Resume</a></li>
                    <li><a href="#contact" className='hover:underline'>Contact</a></li>
                </ul>
            </nav>
            {
                menu && <nav className='md:hidden block fixed z-50 top-0 left-0 bg-gray-600  w-full '>
                  <div className='flex '>
                    <div  className='w-1/2'>
                          <ul className='flex flex-col gap-y-4 p-3'>
                        <li><a href="#home" className='hover:underline'>Home</a></li>
                        <li><a href="#about" className='hover:underline'>About</a></li>
                        <li><a href="#projects" className='hover:underline'>Projects</a></li>
                        <li><a href="#resume" className='hover:underline'>Resume</a></li>
                        <li><a href="#contact" className='hover:underline'>Contact</a></li>
                    </ul>
                    </div>
                    <div  className='w-1/2 text-end p-3'>
                        <button  onClick={() => setmenu(!menu)} >{menu?<h1 className='font-bold text-4xl'>X</h1>:""}</button>
                    </div>
                  </div>
                </nav>
            }
            <button onClick={() => setmenu(!menu)} className='block md:hidden'>{menu ? '' : <Bars3Icon className='text-white h-5' />}</button>
        </div>
    )
}

export default Header