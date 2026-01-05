import React from 'react'
import mail from '../assets/mail.png'
import weather from '../assets/weather.png'
import crickets from '../assets/crickets.png'

const Projects = () => {

  const items = [{
    img: mail,
    tittle:"Bulk Mail",
    para:"We can help your business with sending multiple emails at once",
    link:"https://github.com/dinesh-dr5/bulkmail-frontend"
  },
  {
    img:crickets ,
    tittle:"Cricket notes",
    para:"A Cricket notes . it's use as calculate the points of cricket",
    link:"https://github.com/dinesh-dr5/cricket-frontend"
  },
  {
    img:weather ,
    tittle:"Weather Reporter",
    para:"The weather reporter use to check your weather ",
    link:"https://weather-application-nu-five.vercel.app"
  }]

  return (
    <section id='projects' className='flex flex-col p-5 justify-center text-white  bg-blue-800'>
      <div className='w-full'>
        <div className='flex flex-col px-10 py-5 '>
          <h1 className='text-4xl underline   mb-5 font-bold'>Projects</h1>
          <p>These are some of my best projects. I have built these with React , MERN and Tailwind css. Check them out.</p>
        </div>
      </div>


      <div className='w-full'>
        <div className='flex flex-col justify-between md:flex-row px-10 gap-5'>
          {
            items.map(function (item, ind) {
              return (
                <a target='_blank' href={item.link}> <div className='relative' key={ind}>
                  <img className=" h-[200px] w-[450px] md:h-[200px] md:w-[350px]" src={item.img} />
                  <div className='absolute left-0 right-0 bottom-0 p-5  opacity-0 hover:opacity-100 duration-500 top-0 bg-[#2b2d77]'>
                    <h1 className='font-bold text-xl text-center underline'>{item.tittle}</h1>
                    <p>{item.para}</p>
                  </div>
                </div>
                </a>
              )
            })}
        </div>

      </div>


    </section>
  )
}

export default Projects

