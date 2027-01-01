import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
// import App from './App.jsx'
import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import SearchBar from './components/SearchBar.jsx'
import About from './components/About.jsx'
import Residences from './components/Residences.jsx'
import Testimonials from './components/Testimonals.jsx'
import Contact from './components/Contact.jsx'
import Footer from './components/Footer.jsx'



createRoot(document.getElementById('root')).render(
  <StrictMode>
    {/* <App /> */}
    <Navbar />
    <Hero />
    <SearchBar />
    <About />
    <Residences />
    <Testimonials />
    <Contact />
    <Footer />
  </StrictMode>,
)
