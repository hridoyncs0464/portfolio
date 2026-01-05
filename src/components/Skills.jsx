import React from 'react'
import htmlIcon from '../assets/skills/html.svg'
import jsIcon from '../assets/skills/js.svg'
import reactIcon from '../assets/skills/react.svg'
import nodeIcon from '../assets/skills/node.svg'
import nextjsIcon from '../assets/skills/nextjs.svg'
import mongoIcon from '../assets/skills/mongo.svg'
import gitIcon from '../assets/skills/git.svg'
import firebaseIcon from '../assets/skills/firebase.svg'
import figmaIcon from '../assets/skills/figma.svg'

const skillGroups = {
  Frontend: [
    {name:'HTML/CSS', lvl:95, icon:htmlIcon},
    {name:'JavaScript', lvl:93, icon:jsIcon},
    {name:'React', lvl:92, icon:reactIcon}
  ],
  Backend: [
    {name:'Node.js', lvl:88, icon:nodeIcon},
    {name:'Next.js', lvl:87, icon:nextjsIcon},
    {name:'MongoDB', lvl:89, icon:mongoIcon}
  ],
  Tools: [
    {name:'Git', lvl:90, icon:gitIcon},
    {name:'Firebase', lvl:86, icon:firebaseIcon},
    {name:'Figma', lvl:85, icon:figmaIcon}
  ]
}

export default function Skills(){
  return (
    <section className="section container reveal" id="skills">
      <h3>Skills</h3>
      <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(280px,1fr))',gap:16}}>
        {Object.entries(skillGroups).map(([group,skills])=> (
          <div className="card skill-card" key={group}>
            <h4>{group}</h4>
            {skills.map(s=> (
              <div className="skill" key={s.name} data-lvl={s.lvl} style={{display:'grid',gap:6}}>
                <div style={{display:'flex',justifyContent:'space-between',alignItems:'center'}}>
                  <div style={{display:'flex',alignItems:'center',gap:8}}>
                    <img src={s.icon} alt={s.name} style={{width:22,height:22}}/>
                    <div>{s.name}</div>
                  </div>
                  <div style={{color:'var(--muted)'}}>{s.lvl}%</div>
                </div>
                <div className="bar"><i></i></div>
              </div>
            ))}
          </div>
        ))}
      </div>
    </section>
  )
}
