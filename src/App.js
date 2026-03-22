import React, { useState, useEffect } from 'react'
import { supabase } from './supabase'
import './style.css'

export default function App() {
  const [session, setSession] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session)
      setLoading(false)
    })

    supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session)
    })
  }, [])

  if (loading) return <div style={{color:'white',padding:'40px'}}>Loading...</div>

  if (!session) return <Login />

  return <div style={{color:'white',padding:'40px'}}>
    <h1>Welcome to BOXD</h1>
    <p>Logged in as {session.user.email}</p>
    <button onClick={() => supabase.auth.signOut()}>Sign out</button>
  </div>
}

function Login() {
  const [email, setEmail] = useState('')
  const [sent, setSent] = useState(false)
  const [loading, setLoading] = useState(false)

  const handleLogin = async (e) => {
    e.preventDefault()
    setLoading(true)
    const { error } = await supabase.auth.signInWithOtp({ email })
    if (error) alert(error.message)
    else setSent(true)
    setLoading(false)
  }

  if (sent) return (
    <div style={{color:'white',padding:'40px',fontFamily:'monospace'}}>
      <h2>Check your email</h2>
      <p style={{marginTop:'10px',color:'#888'}}>We sent a magic link to {email} — click it to sign in.</p>
    </div>
  )

  return (
    <div style={{
      minHeight:'100vh',background:'#07080B',display:'flex',
      alignItems:'center',justifyContent:'center',fontFamily:'monospace'
    }}>
      <div style={{width:'320px'}}>
        <h1 style={{color:'#F0B429',fontSize:'48px',fontWeight:'900',marginBottom:'8px'}}>BOXD</h1>
        <p style={{color:'#666',fontSize:'12px',letterSpacing:'3px',marginBottom:'32px'}}>FANTASY BOX OFFICE</p>
        <form onSubmit={handleLogin}>
          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={e => setEmail(e.target.value)}
            required
            style={{
              width:'100%',background:'#12141A',border:'1px solid #2A2F3C',
              color:'white',borderRadius:'8px',padding:'12px',
              fontSize:'13px',fontFamily:'monospace',marginBottom:'10px'
            }}
          />
          <button type="submit" disabled={loading} style={{
            width:'100%',background:'#F0B429',color:'#000',border:'none',
            borderRadius:'8px',padding:'12px',fontSize:'12px',
            fontWeight:'700',cursor:'pointer',letterSpacing:'1px'
          }}>
            {loading ? 'SENDING...' : 'SEND MAGIC LINK'}
          </button>
        </form>
      </div>
    </div>
  )
}