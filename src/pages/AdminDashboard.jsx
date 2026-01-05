import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'

export default function AdminDashboard(){
  const [isAuth, setIsAuth] = useState(false)
  const [pwd, setPwd] = useState('')
  const [projects, setProjects] = useState([])
  const navigate = useNavigate()

  useEffect(() => {
    const auth = localStorage.getItem('adminAuth')
    if(auth === 'true') setIsAuth(true)
  }, [])

  function handleLogin(e){
    e.preventDefault()
    // Simple password check (change 'admin123' to your preferred password)
    if(pwd === 'admin123'){
      localStorage.setItem('adminAuth', 'true')
      setIsAuth(true)
      setPwd('')
    }else{
      alert('Invalid password')
    }
  }

  function handleLogout(){
    localStorage.removeItem('adminAuth')
    setIsAuth(false)
    navigate('/')
  }

  if(!isAuth){
    return (
      <section className="section container reveal" style={{minHeight:'60vh',display:'flex',alignItems:'center',justifyContent:'center'}}>
        <div className="card" style={{maxWidth:360,width:'100%',padding:24}}>
          <h2>Admin Login</h2>
          <form onSubmit={handleLogin} style={{display:'grid',gap:12}}>
            <input 
              type="password" 
              placeholder="Enter admin password" 
              value={pwd} 
              onChange={(e)=> setPwd(e.target.value)}
              style={{padding:10,borderRadius:8,border:'1px solid rgba(0,168,204,0.1)'}}
            />
            <button className="btn-primary" type="submit" style={{border:0,cursor:'pointer'}}>Login</button>
          </form>
        </div>
      </section>
    )
  }

  return (
    <section className="section container reveal" style={{minHeight:'80vh'}}>
      <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:20}}>
        <h2>Admin Dashboard</h2>
        <button className="btn-outline" onClick={handleLogout} style={{cursor:'pointer',border:0}}>Logout</button>
      </div>

      <div style={{display:'grid',gap:16}}>
        <div className="card">
          <h4>📊 Portfolio Stats</h4>
          <p>Projects: 3</p>
          <p>Skills: 9</p>
          <p>Last updated: {new Date().toLocaleDateString()}</p>
        </div>

        <div className="card">
          <h4>📝 Quick Actions</h4>
          <p>✅ All portfolio requirements completed</p>
          <p>✅ Animations & responsive design</p>
          <p>✅ Admin dashboard active</p>
          <p style={{marginTop:12}}>Ready to deploy to Vercel/Netlify</p>
        </div>

        <div className="card">
          <h4>🔒 Admin Settings</h4>
          <p>Password: <code style={{background:'rgba(0,0,0,0.05)',padding:'4px 8px',borderRadius:4}}>admin123</code></p>
          <p style={{color:'var(--muted)',marginTop:8}}>Change this password before deployment</p>
        </div>
      </div>
    </section>
  )
}
