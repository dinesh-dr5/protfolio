import React from 'react'
import resume from '../assets/resume.jpg'

const Resume = () => {

  return (
    <section id='resume' className='flex flex-col md:flex-row bg-blue-500 px-5'>
      <div className='md:w-1/2 p-5 flex justify-center'>
        <img className='w-[300px] rounded-md' src={resume} alt="resume" />
      </div>
      <div className='md:w-1/2 flex justify-center '>
        <div className='flex flex-col justify-center text-white gap-y-5 '>
          <h1 className='text-4xl  underline mb-5 '>Resume</h1>
          <p className='pb-5'>You can view my resume <a href="https://drive.google.com/file/d/1IM0atcpLYSs04KmQIJ0VMVLXldDp_9YO/view?usp=drivesdk" className=' p-1 font-bold bg-blue-800 rounded hover:border-black hover:bg-black hover:text-white'>Download</a></p>
          <p className='pb-5'>You can view my cover letter <a href="https://drive.google.com/file/d/1NORCKLbh_sXWx5p_st1TGjoBI2NEVe7P/view?usp=drivesdk" className='p-1 font-bold bg-blue-800  rounded hover:border-black hover:bg-black hover:text-white'>Download</a></p>

        </div>
      </div>
    </section>
  )
}

export default Resume