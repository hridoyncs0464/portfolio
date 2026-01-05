import React, { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import projects from '../data/projects'
import { getTechIcon } from '../utils/techIcons'

export default function ProjectDetailPage(){
  const { id } = useParams()
  const [loading, setLoading] = useState(true)
  const [project, setProject] = useState(null)

  useEffect(() => {
    // Simulate loading delay and find project
    const timer = setTimeout(() => {
      const foundProject = projects.find(p => p.id === id)
      setProject(foundProject)
      setLoading(false)
    }, 500)
    return () => clearTimeout(timer)
  }, [id])

  if(loading) return (
    <div className="container" style={{display:'flex',justifyContent:'center',alignItems:'center',minHeight:'400px'}}>
      <div className="loader"></div>
    </div>
  )
  
  if(!project) return (
    <div className="container" style={{paddingTop:40,textAlign:'center'}}>
      <h2>Project not found</h2>
      <Link to="/" className="btn" style={{marginTop:16}}>← Back to Home</Link>
    </div>
  )

  // Remove duplicates from tech array
  const uniqueTech = [...new Set(project.tech)]

  return (
    <section className="section container reveal" style={{paddingTop:8}}>
      <Link to="/" className="btn">← Back</Link>
      <div style={{display:'grid',gridTemplateColumns:'1fr 320px',gap:20,marginTop:12,alignItems:'start'}}>
        <div>
          <h2>{project.name}</h2>
          <img className="detail-image reveal" src={project.image} alt={project.name} style={{width:'100%',borderRadius:8}}/>

          <h4>Technologies</h4>
          <div style={{display:'flex',gap:8,flexWrap:'wrap'}}>
            {uniqueTech.map(t=> {
              const icon = getTechIcon(t)
              return (
                <div key={t} style={{display:'flex',alignItems:'center',gap:8,background:'rgba(0,168,204,0.06)',padding:'8px 12px',borderRadius:8,border:'1px solid rgba(0,168,204,0.12)'}}>
                  {icon && <img src={icon} alt={t} style={{width:20,height:20}}/>}
                  <div style={{fontSize:14,fontWeight:500}}>{t}</div>
                </div>
              )
            })}
          </div>

          <h4>About This Project</h4>
          <p>{project.brief}</p>
          <p style={{marginTop:8,fontSize:'0.95rem',color:'var(--muted)',lineHeight:'1.6'}}>
            This project demonstrates expertise in building comprehensive full-stack applications with modern technologies. It showcases best practices in UI/UX design, database architecture, and API development.
          </p>
          
          <h4>Key Features</h4>
          <ul style={{paddingLeft:20,color:'var(--muted)',lineHeight:'1.8'}}>
            <li>User-friendly interface with responsive design</li>
            <li>Secure authentication and authorization systems</li>
            <li>Real-time data synchronization and updates</li>
            <li>Scalable backend infrastructure</li>
            <li>Comprehensive error handling and validation</li>
          </ul>
          
          <h4>Technical Challenges & Solutions</h4>
          <p>{project.challenges}</p>
          <p style={{marginTop:8,fontSize:'0.95rem',color:'var(--muted)'}}>These challenges were overcome through careful planning, iterative development, and continuous testing to ensure code quality and performance.</p>
          
          <h4>Future Enhancements</h4>
          <p>{project.improvements}</p>
          <p style={{marginTop:8,fontSize:'0.95rem',color:'var(--muted)'}}>The project is designed with scalability and future growth in mind, allowing for easy integration of new features and improvements.</p>
          <div style={{display:'flex',gap:8,marginTop:8}}>
            <a className="btn-primary" href={project.live || '#'} target="_blank" rel="noreferrer">Live Site</a>
            {project.clientRepo && <a className="btn-outline" href={project.clientRepo} target="_blank" rel="noreferrer">Client Repo</a>}
            {project.serverRepo && project.serverRepo.length>0 && <a className="btn-outline" href={project.serverRepo} target="_blank" rel="noreferrer">Server Repo</a>}
          </div>
        </div>
        <aside className="card reveal">
          <h4>Project Info</h4>
          <p><strong>Technologies:</strong></p>
          <ul style={{listStyle:'none',padding:0,display:'grid',gap:8}}>
            {uniqueTech.map(t=> {
              const icon = getTechIcon(t)
              return (
                <li key={t} style={{display:'flex',alignItems:'center',gap:8}}>
                  {icon && <img src={icon} alt={t} style={{width:22,height:22}}/>}
                  <span>{t}</span>
                </li>
              )
            })}
          </ul>
        </aside>
      </div>
    </section>
  )
}
