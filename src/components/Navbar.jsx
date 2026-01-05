import React from 'react'
import { Link } from 'react-router-dom'

export default function Navbar(){
  return (
    <nav className="nav">
      <div className="container inner">
        <div style={{display:'flex',alignItems:'center',gap:12}}>
          <div className="brand"><span className="dot"/> Md. Rashedul Islam</div>
        </div>

        <div style={{display:'flex',alignItems:'center',gap:12}}>
          <div className="nav-links">
                <Link to="/" style={{textDecoration:'none'}}>Home</Link>
                <Link to="/about" style={{textDecoration:'none'}}>About</Link>
                <Link to="/skills" style={{textDecoration:'none'}}>Skills</Link>
                <Link to="/projects" style={{textDecoration:'none'}}>Projects</Link>
                <Link to="/contact" style={{textDecoration:'none'}}>Contact</Link>
          </div>
          <div className="nav-right">
            <a className="btn-outline" href="https://drive.google.com/file/d/1Q7uY_Y_wDJz3c2E1MJcsaoLDzhJWXbyP/view?usp=drive_link" target="_blank" rel="noreferrer">Resume</a>
            <a className="btn-premium" href="#contact">Contact</a>
          </div>
        </div>
      </div>
    </nav>
  )
}
