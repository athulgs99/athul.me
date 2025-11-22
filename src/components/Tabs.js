export default function Tabs({ tab, setTab, tabs }) {
  return (
    <div style={{display:'flex', gap:8, flexWrap:'wrap'}}>
      {tabs.map(t => (
        <button
          key={t}
          onClick={() => setTab(t)}
          style={{
            padding:'8px 12px',
            borderRadius:8,
            border: tab===t ? '2px solid black' : '1px solid #ddd',
            background: tab===t ? '#000' : '#fff',
            color: tab===t ? '#fff' : '#111',
            cursor: 'pointer'
          }}
        >
          {t}
        </button>
      ))}
    </div>
  )
}
