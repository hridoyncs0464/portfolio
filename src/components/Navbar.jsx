import React, { useState } from 'react'
import { Link } from 'react-router-dom'

export default function Navbar(){
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <nav className="nav">
      <div className="container inner">
        <div style={{display:'flex',alignItems:'center',gap:12}}>
          <div className="brand"><span className="dot"/> Md. Rashedul Islam</div>
        </div>

        <button 
          className="nav-toggle" 
          onClick={() => setMenuOpen(!menuOpen)}
          style={{display:'none',background:'none',border:'none',cursor:'pointer',fontSize:'1.5rem'}}
        >
          ☰
        </button>

        <div className={`nav-menu ${menuOpen ? 'open' : ''}`} style={{display:'flex',alignItems:'center',gap:12}}>
          <div className="nav-links">
                <Link to="/" style={{textDecoration:'none'}} onClick={() => setMenuOpen(false)}>Home</Link>
                <Link to="/about" style={{textDecoration:'none'}} onClick={() => setMenuOpen(false)}>About</Link>
                <Link to="/skills" style={{textDecoration:'none'}} onClick={() => setMenuOpen(false)}>Skills</Link>
                <Link to="/projects" style={{textDecoration:'none'}} onClick={() => setMenuOpen(false)}>Projects</Link>
                <Link to="/contact" style={{textDecoration:'none'}} onClick={() => setMenuOpen(false)}>Contact</Link>
          </div>
          <div className="nav-right">
            <a className="btn-outline" href="https://drive.google.com/file/d/1Q7uY_Y_wDJz3c2E1MJcsaoLDzhJWXbyP/view?usp=drive_link" target="_blank" rel="noreferrer">Resume</a>
            <a className="btn-premium" href="#contact" onClick={() => setMenuOpen(false)}>Contact</a>
          </div>
        </div>
      </div>
    </nav>
  )
}
