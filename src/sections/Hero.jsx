import React from 'react'
import './hero.css'
import { Link, useNavigate } from 'react-router-dom'
import Contact from './Contact'

import profile from '../assets/image/image.png'
import line from '../assets/image/line.png'


import html from '../assets/image/html.png'
import css from '../assets/image/css.png'
import bootstrap from '../assets/image/bootstrap.png'
import js from '../assets/image/js.png'
import sass from '../assets/image/sass.png'
import reactimg from '../assets/image/React.png'
import redux from '../assets/image/redux.png'
import figma from '../assets/image/figma.png'
import mysql from '../assets/image/mysql.png'

const Hero = () => {
  const navagate=useNavigate();

 const handleButtonClick =()=>{
   navagate('/contact')
 }
  return (
   <>
   
   
    <main>
      <h1 className='name'>Myo min khaing</h1>
      
      <div className="img-group">

    <img src={profile} className='profile' alt="profile image" />
      <img src={line} className='line' alt="" />
      </div>


      <div className="basicInfo">
    <h3 className='skill'>web developer & ui/ux designer</h3>

    <div className="logoGroup">

     <img src={html} alt=""/>
     <img src={css} alt=""/>
     <img src={bootstrap} alt=""/>
     <img src={js} alt=""/>
     <img src={reactimg} alt=""/>
     <img src={redux} alt=""/>
     <img src={sass} alt=""/>
     <img src={mysql} alt=""/>
     <img src={figma} alt=""/>


    </div>

    <div className="cta">
      <button className='btn' onClick={handleButtonClick}>let's connect <span><i class="fal fa-arrow-right fa-lg"></i></span></button>
    </div>
      </div>

    </main>
    
   </>
  )
}

export default Hero
