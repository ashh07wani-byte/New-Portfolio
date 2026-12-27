import React from 'react'
import Navbar from './layout/Navbar'
import Hero from './sections/Hero'
import Skills from './sections/Skills'
import About from './sections/About'
import Projects from './sections/Projects'
import Contact from './sections/Contact'
import Footer from './sections/Footer'

const App = () => {
  return (
    <div >
      
      <main  className="min-h-screen flex flex-col overflow-x-hidden">
        <Navbar />
        <Hero />
        <Skills />
        <About />
        <Projects/>
        <Contact/>
        <Footer/>
      </main>
      
    </div>
  )
}

export default App
