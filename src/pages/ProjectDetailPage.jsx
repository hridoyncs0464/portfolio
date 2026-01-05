import React from 'react'
import { useParams, Link } from 'react-router-dom'
import projects from '../data/projects'

function techIcon(name){
  const key = name.toLowerCase().replace(/[^a-z0-9]/g,'')
  return `/src/assets/skills/${key}.svg`
}

export default function ProjectDetailPage(){
  const { id } = useParams()
  const project = projects.find(p => p.id === id)
  if(!project) return <div className="container">Project not found</div>

  return (
    <section className="section container reveal" style={{paddingTop:8}}>
      <Link to="/" className="btn">← Back</Link>
      <div style={{display:'grid',gridTemplateColumns:'1fr 320px',gap:20,marginTop:12,alignItems:'start'}}>
        <div>
          <h2>{project.name}</h2>
          <img className="detail-image reveal" src={project.image} alt={project.name} style={{width:'100%',borderRadius:8}}/>

          <h4>Main Tech Stack</h4>
          <div style={{display:'flex',gap:8,flexWrap:'wrap'}}>
            {project.tech.map(t=> (
              <div key={t} style={{display:'flex',alignItems:'center',gap:8,background:'rgba(0,0,0,0.03)',padding:'6px 8px',borderRadius:8}}>
                <img src={techIcon(t)} alt={t} style={{width:20,height:20}}/>
                <div style={{fontSize:14}}>{t}</div>
              </div>
            ))}
          </div>

          <h4>Description</h4>
          <p>{project.brief}</p>
          <h4>Challenges</h4>
          <p>{project.challenges}</p>
          <h4>Future Plans</h4>
          <p>{project.improvements}</p>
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
            {project.tech.map(t=> (
              <li key={t} style={{display:'flex',alignItems:'center',gap:8}}>
                <img src={techIcon(t)} alt={t} style={{width:22,height:22}}/>
                <span>{t}</span>
              </li>
            ))}
          </ul>
        </aside>
      </div>
    </section>
  )
}
