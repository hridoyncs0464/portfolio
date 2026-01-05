import React from 'react'

export default function Footer(){
  return (
    <footer className="section" style={{borderTop:'1px solid rgba(6,32,40,0.04)',marginTop:12,background:'var(--footer-bg)',paddingTop:12}}>
      <div className="container" style={{display:'grid',gridTemplateColumns:'2fr 1fr',gap:24,alignItems:'start'}}>
        <div>
          <h4>I'm Hridoy — Warm welcome to my profile!</h4>
          <p>I’m a Computer Science & Engineering student passionate about AI, Machine Learning, and Web Development. Currently on a focused 6-month AI engineering mission while growing as a full-stack developer.</p>
          <p style={{marginTop:8}}>I am just like YOU. 🤝 I want to learn more, share more, and achieve more. 🚀 I am an ordinary person who is working hard.</p>
        </div>

        <div style={{display:'grid',gap:8}}>
          <div>
            <strong>Services</strong>
            <ul>
              <li>Full Stack Web Development (MERN)</li>
              <li>UI/UX Implementation with Tailwind/Figma</li>
              <li>AI/ML Prototyping & Integration</li>
            </ul>
          </div>

          <div>
            <strong>Social</strong>
            <div style={{display:'flex',gap:8,marginTop:6}}>
              <a href="https://github.com/hridoyncs0464" target="_blank" rel="noreferrer">GitHub</a>
              <a href="https://www.linkedin.com/in/rashedul-islam-hridoy/" target="_blank" rel="noreferrer">LinkedIn</a>
              <a href="https://www.facebook.com/hridoyncs0464" target="_blank" rel="noreferrer">FB</a>
            </div>
          </div>
        </div>

      </div>

      <div style={{marginTop:20,borderTop:'1px solid rgba(6,32,40,0.04)',paddingTop:16}} className="container">
        <div style={{display:'flex',justifyContent:'space-between',alignItems:'center'}}>
          <div>© {new Date().getFullYear()} Md. Rashedul Islam — Full Stack Web Developer</div>
          <div style={{color:'var(--muted)'}}>Built with React & Vite</div>
        </div>
      </div>
    </footer>
  )
}
