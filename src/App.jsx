import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './pages/Home'
import ProjectDetailPage from './pages/ProjectDetailPage'
import { useEffect } from 'react'
import { initReveal } from './scrollReveal'

export default function App(){
  useEffect(()=>{
    initReveal()
  },[])
  return (
    <div className="app-root">
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<Home/>} />
          <Route path="/about" element={<Home/>} />
          <Route path="/skills" element={<Home/>} />
          <Route path="/projects" element={<Home/>} />
          <Route path="/contact" element={<Home/>} />
          <Route path="/projects/:id" element={<ProjectDetailPage/>} />
        </Routes>
      </main>
      <Footer />
    </div>
  )
}

