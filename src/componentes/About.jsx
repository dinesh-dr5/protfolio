import React from 'react'
import about from '../assets/about.png'
import back from '../assets/back1.png'


const About = () => {

  const config = {
    subtittle: "About Me",
    line1: "Hello , My Name is dinesh kumar and I am a mernstack developer passionate about building robust and Scalable web applications.",
    line2: "I am proficient in frontend skills like React.js , Redux Tool kit , Axios , Tailwind CSS , SASS , CSS3 and many more.In backend i know Node.js , Express.js , MongoDB and Mangoose."
  }
  return (
    <section id='about' className='flex flex-col md:flex-row bg-blue-500 px-5'>
      <div className='md:w-1/2 p-5'>
        <img src={about} />
        <img src={back} />
      </div>
      <div className='md:w-1/2 flex justify-center '>
        <div className='flex flex-col justify-center text-white '>
          <h1 className='text-4xl  underline mb-5 '>{config.subtittle}</h1>
          <p className='pb-5'>{config.line1}</p>
          <p className='pb-5'>{config.line2}</p>

        </div>
      </div>
    </section>
  )
}

export default About