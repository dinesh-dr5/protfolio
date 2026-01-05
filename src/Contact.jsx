import React from 'react'

const Contact = () => {
  return (
   <section id='contact' className='flex flex-col bg-blue-800 px-5 py-5 text-white'>
    <div className='flex flex-col items-center'>
        <h1 className='font-bold text-4xl underline'>Contact </h1>
        <p className='p-2'>If you want discuss more in details , please contact me.</p>
        <p className='py-2'><span className='font-bold'>Email : </span> dineshcode01@gmail.com</p>
        <p className='py-2'><span className='font-bold'>Phone :</span> 9345663723</p>
    </div>
   </section>
  )
}

export default Contact