import React from 'react'
import {FaBars,FaTimes} from 'react-icons/fa'
import { useRef ,useEffect} from 'react'
import './Nabar.css' // Assuming you have a CSS file for styling
import Logowhite from '../assets/image/coffee cap white.jpg' // Import your logo image
import logoblack from '../assets/image/coffee cap.jpg'

import { Link } from 'react-router-dom' // Import Link for navigation
const Navbar = () => {

  const navRef=useRef()

  const showNavbar=()=>{
    navRef.current.classList.toggle('responsive-nav')
  }
   useEffect(() => {
    const handleScroll = () => {
      const navbar = document.querySelector(".navbar");
      if (window.scrollY > 50) {
        navbar.classList.add("scrolled");
      } else {
        navbar.classList.remove("scrolled");
      }
    };

    window.addEventListener("scroll", handleScroll);

    // Clean up the event listener when the component unmounts
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []); // The empty array ensures this effect runs only once

  return (
    <div className="navbar">
      <div className="header-logo">
      <h1 className='back-text'>jm <span></span></h1>
       
      </div>
      <nav ref={navRef} className='responsive-nav'>
        <h1 className='back-text'>jm <span></span></h1>
        <ul>
        
          <Link to="/" className='custom-link'>Home</Link>
             
          <Link to="/about" className='custom-link'>About Me</Link>
          <Link to="/projects" className='custom-link'>My Project</Link>
          <Link to="/contact" className='custom-link'>Contact</Link>
        </ul>


<i class="fas fa-sun"></i>
<button className='nav-btn nav-close-btn' onClick={showNavbar}>
  <FaTimes/>
</button>

        
      </nav>
      <button className='nav-btn' onClick={showNavbar}><FaBars/></button>
    
    </div>
  )
}

export default Navbar
