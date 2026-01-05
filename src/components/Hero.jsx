import React from 'react'
import profilePhoto from '../assets/hridoyFormalPhoto.jpeg'

export default function Hero(){
  return (
    <section className="hero container reveal" id="home">
      <div className="left">
        <h1>Md. Rashedul Islam</h1>
        <h2 style={{color:'var(--accent)'}}>Full Stack Web Developer</h2>
        <p>Motivated BSc CSE student building production-ready web apps with React, Node.js, MongoDB, and Firebase. Focused on clean code, scalable systems, and great UX.</p>

        <div className="cta">
          <a className="btn" href="https://drive.google.com/file/d/1Q7uY_Y_wDJz3c2E1MJcsaoLDzhJWXbyP/view" target="_blank" rel="noreferrer"> Resume</a>
          <a className="btn" href="#projects">View Projects</a>
        </div>

        <div style={{marginTop:16,display:'flex',gap:10}}>
          <a className="card" href="https://github.com/hridoyncs0464" target="_blank" rel="noreferrer" style={{padding:'8px 12px',cursor:'pointer'}}>GitHub</a>
          <a className="card" href="https://www.linkedin.com/in/rashedul-islam-hridoy/" target="_blank" rel="noreferrer" style={{padding:'8px 12px',cursor:'pointer'}}>LinkedIn</a>
          <a className="card" href="https://www.facebook.com/rashedul.islam.hridoy.832257" target="_blank" rel="noreferrer" style={{padding:'8px 12px',cursor:'pointer'}}>FacebookB</a>
        </div>
      </div>

      <aside className="card hero-aside" style={{textAlign:'center'}}>
        <img src={profilePhoto} alt="Profile" style={{width:220,height:220,borderRadius:12,objectFit:'cover'}}/>
        <div style={{marginTop:10}}>
          <div style={{fontWeight:700}}>Rangpur, Bangladesh</div>
          <div style={{color:'var(--muted)'}}>rashedulislam13@niter.edu.bd</div>
        </div>
      </aside>
    </section>
  )
}
