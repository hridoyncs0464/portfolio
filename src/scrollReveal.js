// Simple scroll reveal + skill bar animation utility
export function initReveal(){
  if(typeof window === 'undefined' || !window.IntersectionObserver) return

  const io = new IntersectionObserver((entries)=>{
    entries.forEach(entry=>{
      if(entry.isIntersecting){
        entry.target.classList.add('in-view')

        // If it's a skill element, animate its bar to data-lvl
        if(entry.target.classList.contains('skill')){
          const bar = entry.target.querySelector('.bar > i')
          const lvl = entry.target.getAttribute('data-lvl')
          if(bar && lvl){
            bar.style.width = lvl + '%'
          }
        }

        // If it's a projects container, reveal child project cards
        if(entry.target.classList.contains('projects-grid')){
          const cards = entry.target.querySelectorAll('.project-card.reveal')
          cards.forEach((c,i)=> setTimeout(()=> c.classList.add('in-view'), i*80))
        }

        io.unobserve(entry.target)
      }
    })
  },{threshold:0.12})

  document.querySelectorAll('.reveal, .skill, .projects-grid, .hero-aside').forEach(el=> io.observe(el))
}

export default initReveal
