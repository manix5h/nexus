
import { Routes, Route, BrowserRouter } from 'react-router-dom';
import './App.css'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Portfolio from './components/Portfolio'
import Services from './components/Service'
import Testimonials from './components/Testimonials'
import Contact from './components/Contact'
import Footer from './components/Footer'


function App() {
 

  return (
      <BrowserRouter>
      <div className="min-h-screen bg-gray-50">
        <Navbar />
        
        <Routes>
          <Route 
            path="/" 
            element={
              <>
                <Hero />
               
                <About />
                
                <Services />
                <Testimonials />
               
                <Contact />
                
              </>
            } 
          />
       
          
          
          
        </Routes>
        
        <Footer />
      </div>
    </BrowserRouter>
  );
}
  


export default App
