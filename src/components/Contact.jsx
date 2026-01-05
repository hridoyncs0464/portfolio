import React, { useState } from 'react'
import emailjs from '@emailjs/browser'

const SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID || ''
const TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID || ''
const PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY || ''

export default function Contact(){
  const [form, setForm] = useState({name:'', email:'', message:''})
  const [status, setStatus] = useState('')

  function handleChange(e){
    setForm(prev => ({...prev, [e.target.name]: e.target.value}))
  }

  async function handleSubmit(e){
    e.preventDefault()
    setStatus('sending')
    if(SERVICE_ID && TEMPLATE_ID && PUBLIC_KEY){
      try{
        await emailjs.send(SERVICE_ID, TEMPLATE_ID, form, PUBLIC_KEY)
        setStatus('sent')
        setForm({name:'',email:'',message:''})
      }catch(err){
        console.error(err)
        setStatus('error')
      }
    }else{
      // fallback: open mail client
      const mailto = `mailto:rashedulislam13@niter.edu.bd?subject=${encodeURIComponent('Portfolio contact from '+form.name+' <'+form.email+'>')}&body=${encodeURIComponent(form.message)}`
      window.location.href = mailto
      setStatus('mailclient')
    }
  }

  return (
    <section className="section container reveal" id="contact">
      <h3>Contact</h3>
      <div className="contact-grid">
        <div className="contact-info card">
          <h4>Get in touch</h4>
          <p><strong>Email:</strong> rashedulislam13@niter.edu.bd</p>
          <p><strong>Phone:</strong> +8801584018487</p>
          <p><strong>WhatsApp:</strong> +8801584018487</p>
          <p style={{marginTop:8}}>You can also message me on LinkedIn or GitHub (links in the header).</p>
        </div>

        <div className="contact-form">
          <h4>Send a message</h4>
          <form onSubmit={handleSubmit} style={{display:'grid',gap:8}}>
            <input name="name" placeholder="Your name" value={form.name} onChange={handleChange} required style={{padding:10,borderRadius:6,border:'1px solid rgba(6,32,40,0.04)'}} />
            <input name="email" type="email" placeholder="Your email" value={form.email} onChange={handleChange} required style={{padding:10,borderRadius:6,border:'1px solid rgba(6,32,40,0.04)'}} />
            <textarea name="message" placeholder="Message" value={form.message} onChange={handleChange} required rows={6} style={{padding:10,borderRadius:6,border:'1px solid rgba(6,32,40,0.04)'}} />
            <div style={{display:'flex',gap:8,alignItems:'center'}}>
              <button className="btn-primary" type="submit">Send Message</button>
              <div style={{color:'var(--muted)'}}>
                {status === 'sending' && 'Sending...'}
                {status === 'sent' && 'Message sent — thank you!'}
                {status === 'error' && 'Error sending message.'}
                {status === 'mailclient' && 'Opened mail client as fallback.'}
              </div>
            </div>
          </form>
        </div>
      </div>
    </section>
  )
}
