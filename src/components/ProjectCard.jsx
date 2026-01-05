import React from 'react'
import { Link } from 'react-router-dom'
import { getTechIcon } from '../utils/techIcons'

export default function ProjectCard({p}){
  return (
    <div className="card project-card reveal">
      <div style={{position:'relative'}}>
        <img src={p.image} alt={p.name} />
        <div style={{position:'absolute',right:10,top:10,display:'flex',gap:8}}>
          {p.tech.slice(0,3).map(t=> {
            const icon = getTechIcon(t)
            return icon ? (
              <img key={t} src={icon} alt={t} style={{width:28,height:28,background:'white',padding:4,borderRadius:6}}/>
            ) : null
          })}
        </div>
      </div>
      <h4 style={{marginTop:12}}>{p.name}</h4>
      <p style={{color:'var(--muted)'}}>{p.brief}</p>
      <div className="tech-chips">
        {p.tech.map(t=> <span className="tech-chip" key={t}>{t}</span>)}
      </div>
      <div className="project-cta">
        <a className="btn-primary" href={p.live || '#'} target="_blank" rel="noreferrer"><span style={{marginRight:6}}>🔗</span>Live</a>
        {p.clientRepo && <a className="btn-outline" href={p.clientRepo} target="_blank" rel="noreferrer"><span style={{marginRight:6}}>📁</span>Client</a>}
        {p.serverRepo && p.serverRepo.length>0 && <a className="btn-outline" href={p.serverRepo} target="_blank" rel="noreferrer"><span style={{marginRight:6}}>🖥️</span>Server</a>}
        <Link to={`/projects/${p.id}`} className="btn-premium"><span style={{marginRight:6}}>ℹ️</span>Details</Link>
      </div>
    </div>
  )
}
