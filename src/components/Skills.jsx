import React from 'react'

const skillGroups = {
  Frontend: [
    {name:'HTML/CSS', lvl:95, icon:'/src/assets/skills/html.svg'},
    {name:'JavaScript', lvl:93, icon:'/src/assets/skills/js.svg'},
    {name:'React', lvl:92, icon:'/src/assets/skills/react.svg'}
  ],
  Backend: [
    {name:'Node.js', lvl:88, icon:'/src/assets/skills/node.svg'},
    {name:'Next.js', lvl:87, icon:'/src/assets/skills/nextjs.svg'},
    {name:'MongoDB', lvl:89, icon:'/src/assets/skills/mongo.svg'}
  ],
  Tools: [
    {name:'Git', lvl:90, icon:'/src/assets/skills/git.svg'},
    {name:'Firebase', lvl:86, icon:'/src/assets/skills/firebase.svg'},
    {name:'Figma', lvl:85, icon:'/src/assets/skills/figma.svg'}
  ]
}

export default function Skills(){
  return (
    <section className="section container reveal" id="skills">
      <h3>Skills</h3>
      <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(220px,1fr))',gap:16}}>
        {Object.entries(skillGroups).map(([group,skills])=> (
          <div className="card skill-card" key={group}>
            <h4>{group}</h4>
            {skills.map(s=> (
              <div className="skill" key={s.name} data-lvl={s.lvl} style={{display:'grid',gap:6}}>
                <div style={{display:'flex',justifyContent:'space-between',alignItems:'center'}}>
                  <div style={{display:'flex',alignItems:'center',gap:8}}>
                    <img src={s.icon} alt="" style={{width:22,height:22}}/>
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
