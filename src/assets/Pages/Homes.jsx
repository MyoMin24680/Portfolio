import React from 'react'
import { useEffect ,useRef} from 'react';
import Hero from '../../sections/Hero'
import About from '../../sections/About'
import Projects from '../../sections/Projects'
import Contact from '../../sections/Contact'



const Homes = ({section}) => {
    const refs={
        home: useRef(null),
        about: useRef(null),
        projects: useRef(null),
        contact: useRef(null)

    }
    useEffect(()=>{
        const activeSection = refs[section];
        if (activeSection && activeSection.current) {
            activeSection.current.scrollIntoView({ behavior: 'smooth' });
        }
    }, [section]);
  return (
    <div>
      <section ref={refs.home} className={section === 'home' ? 'active' : ''} id='home'><Hero/></section>
        <section ref={refs.about} className={section === 'about' ? 'active' : ''} id='about'><About/></section>
        <section ref={refs.projects} className={section === 'projects' ? 'active' : ''} id='projects'><Projects/></section>
        <section ref={refs.contact} className={section === 'contact' ? 'active' : ''} id='contact'><Contact/></section>
    </div>
  )
}

export default Homes
