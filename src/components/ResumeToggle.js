import { useState } from 'react'
export default function ResumeToggle(){
  const [open, setOpen] = useState(false)
  return (
    <div style={{marginTop:10}}>
      <button onClick={() => setOpen(!open)} style={{padding:'10px 14px', borderRadius:8, border:'1px solid #ccc', cursor:'pointer'}}>
        {open ? 'Hide Resume' : 'Show Resume'}
      </button>

      {open && (
        <div style={{marginTop:12, padding:12, border:'1px solid #eee', borderRadius:8, background:'#fafafa'}}>
          <h3 style={{marginTop:0}}>Resume — Athul Sreedhara</h3>
          <p><strong>Backend Engineer</strong> — AI startup<br/>3+ years experience · Java, Go, Python · Microservices · OAuth & CRM integrations</p>
          <h4>Experience</h4>
          <ul>
            <li>AI Startup — Backend Engineer (2024–Present) — Built RevOps automation</li>
            <li>PreviousCompany — Software Engineer (2021–2024)</li>
          </ul>
          <h4>Education</h4>
          <p>Degree — University — Year</p>
        </div>
      )}
    </div>
  )
}
