import React from 'react'
import Navbar from './components/Navbar/Navbar'
import Hero from './components/Hero/Hero'
import Services from './components/Services/Services'
import Achievements from './components/Achievements/Achievements'
import Contact from './components/Contact/Contact'
import Footer from './components/Footer/Footer'
import FloatingWhatsApp from './components/FloatingWhatsApp/FloatingWhatsApp';

const App = () => {
  return (
    <div>
      <Navbar />
      <Hero />
      <Services />
      <Achievements />
      <Contact />
      <Footer />
      <FloatingWhatsApp />
    </div>
  )
}

export default App
