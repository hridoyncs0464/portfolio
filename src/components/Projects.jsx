import React from 'react'
import projects from '../data/projects'
import ProjectCard from './ProjectCard'

export default function Projects(){
  return (
    <section className="section container" id="projects">
      <h3>Projects</h3>
      <div className="projects-grid">
        {projects.map(p => <ProjectCard key={p.id} p={p} />)}
      </div>
    </section>
  )
}
