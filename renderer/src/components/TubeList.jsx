import React from 'react'

export default function TubeList({ tubes, setSelected, removeTube }) {
  if (!tubes.length) return <div style={{color:'#aaa'}}>No tubes yet</div>
  return (
    <div>
      {tubes.map(t => (
        <div key={t.id} style={{display:'flex', justifyContent:'space-between', alignItems:'center', padding:'6px 0'}}>
          <div style={{cursor:'pointer'}} onClick={()=>setSelected(t.id)}>
            <strong>{t.type}</strong> • L:{t.length} • {t.width}x{t.height}
          </div>
          <div>
            <button className="btn" onClick={()=>removeTube(t.id)}>Delete</button>
          </div>
        </div>
      ))}
    </div>
  )
}
