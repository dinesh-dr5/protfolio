import React from 'react'
import profile from '../assets/profile.jpg'
import { AiOutlineTwitter, AiOutlineFacebook, AiOutlineLinkedin } from "react-icons/ai";

const Hero = () => {
  return (
    <section id='hero' className='flex flex-col md:flex-row px-5 py-24 max-md:py-8 bg-[#2b2d77] justify-center'>
      <div className='md:w-1/2 flex flex-col'>
        <h1 className=' text-white text-4xl font-hero-font'>Hi , <br /> I'm Dinesh kumar
          <p className='text-2xl'>I am  a mernstack developer and designer</p>
        </h1>
        <div className='flex gap-x-3 py-10'>
          <a href="https://x.com/dineshcode01"><AiOutlineTwitter className='hover:text-white' size={50} /></a>
          <a href="https://www.facebook.com/share/14WGy95nUdS"><AiOutlineFacebook className='hover:text-white' size={50} /></a>
          <a href="https://www.linkedin.com/in/dinesh-code01"><AiOutlineLinkedin className='hover:text-white' size={50} /></a>
        </div>
      </div>

      <img src={profile} className='md:w-1/3 border rounded-full' />
    </section>
  )
}

export default Hero