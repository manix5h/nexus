import { useState } from 'react'

import './App.css'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Portfolio from './components/Portfolio'
import Services from './components/Service'
import Testimonials from './components/Testimonials'
import Contact from './components/Contact'
import Footer from './components/Footer'
import SocialProofCounter from './components/SocialProofCounter'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
function App() {
  const [count, setCount] = useState(0)

  return (
    <>
   <Router>
     <Navbar/>
    <Hero/>
        {/* Add these new sections */}
      <section className="py-16 bg-gray-50">
        <div className="container-custom">
          <SocialProofCounter />
        </div>
      </section>
    <About/>
    <Portfolio/>
    <Services/>
    <Testimonials/>
    <Contact/>
    <Footer/>
   
   </Router>
    </>
  )
}

export default App
