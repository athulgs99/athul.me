import { useState } from 'react'
import Tabs from '../src/components/Tabs'
import ResumeToggle from '../src/components/ResumeToggle'

export default function Home() {
  const [tab, setTab] = useState('About')
  return (
    <div style={{fontFamily: 'Inter, system-ui, -apple-system, Segoe UI, Roboto, sans-serif', maxWidth: 900, margin: '40px auto', padding: 20}}>
      <header style={{display:'flex', alignItems:'center', gap:20}}>
        <div style={{width:80, height:80, borderRadius:12, background:'#ddd'}} />
        <div>
          <h1 style={{margin:0}}>Athul Sreedhara</h1>
          <p style={{margin:'4px 0 0', color:'#555'}}>Backend Engineer · AI · RevOps · Sports & Tech writer</p>
        </div>
      </header>

      <main style={{marginTop:28}}>
        <Tabs tab={tab} setTab={setTab} tabs={['About','Writing','Experience','Sports','Tech']} />

        <section style={{marginTop:18}}>
          {tab === 'About' && (
            <div>
              <h2>About</h2>
              <p>Hello — I'm Athul. I build scalable backend systems, AI agents for RevOps automation, and I write about sports and technology.</p>
              <p>LinkedIn: <a href="https://www.linkedin.com/in/athul-sreedhara-13b130202/" target="_blank" rel="noreferrer">athul-sreedhara</a></p>
            </div>
          )}

          {tab === 'Writing' && (
            <div>
              <h2>Writing</h2>
              <p>Articles you write will appear here. For now this is a placeholder list.</p>
              <ul>
                <li>How AI can automate RevOps — draft</li>
                <li>Why sports analytics is the next frontier — draft</li>
              </ul>
            </div>
          )}

          {tab === 'Experience' && (
            <div>
              <h2>Experience</h2>
              <p>I'll pull your LinkedIn details into this section. For now, add quick bullets here:</p>
              <ul>
                <li>Backend Engineer — AI startup — 2024–Present</li>
                <li>Software Engineer — PreviousCompany — 2021–2024</li>
              </ul>
            </div>
          )}

          {tab === 'Sports' && (
            <div>
              <h2>Sports</h2>
              <p>Personal takes on cricket, soccer, and analytics.</p>
            </div>
          )}

          {tab === 'Tech' && (
            <div>
              <h2>Tech</h2>
              <p>Notes about scalable systems, Go, Java, and agentic AI.</p>
            </div>
          )}

        </section>

        <aside style={{marginTop:28}}>
          <ResumeToggle />
        </aside>

      </main>
    </div>
  )
}
