import React from 'react'
import Header from './componentes/Header'
import Hero from './componentes/Hero'
import About from './componentes/About'
import Projects from './componentes/Projects'
import Contact from './Contact.jsx'
import Footer from './componentes/Footer.jsx'
import Resume from './componentes/Resume.jsx'

const App = () => {
  return (
    <>
      <Header/>
      <Hero/>
      <About/>
      <Projects/>
      <Resume />
      <Contact />
      <Footer />

    </>
  )
}

export default App