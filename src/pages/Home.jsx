import React, { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import Hero from '../components/Hero'
import About from '../components/About'
import Skills from '../components/Skills'
import Education from '../components/Education'
import Experience from '../components/Experience'
import Projects from '../components/Projects'
import Contact from '../components/Contact'

export default function Home(){
  const location = useLocation()

  useEffect(()=>{
    // scroll to relevant section based on pathname
    const path = location.pathname.replace('/', '')
    if(!path){
      window.scrollTo({top:0,behavior:'smooth'})
      return
    }
    const el = document.getElementById(path)
    if(el){
      el.scrollIntoView({behavior:'smooth',block:'start'})
    } else {
      // if not found, scroll to top
      window.scrollTo({top:0,behavior:'smooth'})
    }
  },[location.pathname])

  return (
    <div>
      <Hero />
      <About />
      <Skills />
      <Education />
      <Experience />
      <Projects />
      <Contact />
    </div>
  )
}
