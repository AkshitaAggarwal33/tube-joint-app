import React, { useState, useEffect } from 'react'

const defaultTube = {
  type: 'rect',
  width: 40,
  height: 20,
  thickness: 2,
  length: 200,
  position: { x: 0, y: 0, z: 0 },
  rotation: { x: 0, y: 0, z: 0 },
  angle: 0,
  wireframe: false
}

export default function TubeControls({ onAdd, selected, onUpdate }) {
  const [form, setForm] = useState(defaultTube)
  useEffect(()=>{ if (selected) setForm(s=>({ ...s, ...selected })) }, [selected])
  const handleChange = (field, val) => setForm(f=> ({ ...f, [field]: val }))
  const handleAdd = () => {
    onAdd(form)
    setForm(defaultTube)
  }
  const updateSelected = (patch) => { if (selected) onUpdate(selected.id, patch) }

  return (
    <div>
      <div className="control">
        <label>Type</label>
        <select className="input" value={form.type} onChange={e=>handleChange('type', e.target.value)}>
          <option value="rect">Rectangular</option>
          <option value="square">Square</option>
        </select>
      </div>

      <div className="control">
        <label>Width (mm)</label>
        <input className="input" type="number" value={form.width} onChange={e=>handleChange('width', +e.target.value)} />
      </div>

      <div className="control">
        <label>Height (mm)</label>
        <input className="input" type="number" value={form.height} onChange={e=>handleChange('height', +e.target.value)} />
      </div>

      <div className="control">
        <label>Thickness (mm)</label>
        <input className="input" type="number" value={form.thickness} onChange={e=>handleChange('thickness', +e.target.value)} />
      </div>

      <div className="control">
        <label>Length (mm)</label>
        <input className="input" type="number" value={form.length} onChange={e=>handleChange('length', +e.target.value)} />
      </div>

      <div className="control">
        <label>Angle (deg)</label>
        <input className="input" type="range" min="-179" max="179" value={form.angle} onChange={e => handleChange('angle', +e.target.value)} />
        <div style={{display:'flex', justifyContent:'space-between'}}><small>{form.angle}°</small><small>Snap: 45/90</small></div>
      </div>

      <div style={{display:'flex', gap:8, marginTop:10}}>
        <button className="btn" onClick={handleAdd}>Add Tube</button>
        <button className="btn" onClick={()=>updateSelected({ angle: form.angle })} disabled={!selected}>Apply to Selected</button>
      </div>
    </div>
  )
}
