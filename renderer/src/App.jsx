import React, { useState, useEffect } from 'react'
import ThreeScene from './components/ThreeScene'
import TubeControls from './components/TubeControls'
import TubeList from './components/TubeList'
import { saveProject } from './api/saveProject';
import { fetchProjects } from './api/fetchProjects';
import LoadModal from "./components/LoadModal";
import { fetchProjectsSorted } from "./api/fetchProjectsSorted";
import { deleteProject } from "./api/deleteProject";
import { updateProject } from "./api/updateProject";
import { saveAsProject } from "./api/saveAsProject";


export default function App() {
  const [tubes, setTubes] = useState([]) // list of tube descriptors
  const [selectedId, setSelectedId] = useState(null)
  const [projects, setProjects] = useState([]);
  const [showModal, setShowModal] = useState(false);


  const addTube = (tube) => {
    const id = Date.now().toString()
    setTubes(prev => [...prev, { ...tube, id }])
    setSelectedId(id)
  }
  const updateTube = (id, patch) => {
    setTubes(prev => prev.map(t => t.id === id ? { ...t, ...patch } : t))
  }
  const removeTube = (id) => setTubes(prev => prev.filter(t => t.id !== id))

  const handleSave = async () => {
    const project = {
      name: "Project " + new Date().toISOString(),
      tubes: tubes, 
      meta: { createdBy: "Akshita" }
    };

    const response = await saveProject(project);
    console.log("Saved Project ID:", response._id);
    alert("Project Saved Successfully!");
  };

  const loadProjects = async () => {
    const list = await fetchProjects();
    setProjects(list);
    console.log("Loaded projects:", list);
  };

  const applyProject = (project) => {
    setTubes(project.tubes);
    alert("Project loaded!");
  };

  const openLoadModal = async () => {
    const list = await fetchProjectsSorted();
    setProjects(list);
    setShowModal(true);
  };

  const handleDelete = async (id) => {
    await deleteProject(id);
    const list = await fetchProjectsSorted();
    setProjects(list);
    alert("Deleted!");
  };

  const handleRename = async (project) => {
    const newName = prompt("Enter new name:", project.name);
    if (!newName) return;

    await updateProject(project._id, { name: newName });
    setProjects(await fetchProjectsSorted());
  };

  const handleSaveAs = async (project) => {
    const newName = prompt("Save As name:", project.name + " Copy");
    if (!newName) return;

    await saveAsProject({
      name: newName,
      tubes: project.tubes,
      meta: project.meta
    });

    setProjects(await fetchProjectsSorted());
  };

  useEffect(() => {
    const autoload = async () => {
      const list = await fetchProjectsSorted();
      if (list.length > 0) {
        applyProject(list[0]); // newest project
      }
    };
    autoload();
  }, []);

  return (
    

    <div className="app">
      <div className="sidebar">
        <h2>Tube Joints</h2>
        <TubeControls onAdd={addTube} selected={tubes.find(t=>t.id===selectedId)} onUpdate={updateTube}/>
        <div className="control tubelist">
          <h3>Tubes</h3>
          <TubeList tubes={tubes} setSelected={setSelectedId} removeTube={removeTube}/>
        </div>
        <button onClick={handleSave} className="controlbtn" style={{ marginBottom: "10px" }}>Save Project</button>
        <button onClick={loadProjects} className="controlbtn" style={{ marginBottom: "10px" }}>Load Projects</button>
        <button onClick={openLoadModal} className="controlbtn" style={{ marginBottom: "10px" }}>Manage Projects</button>
        <div className="control project-list">
          <h3>Saved Projects</h3>
          {projects.map(p => (
            <button 
              key={p._id} 
              onClick={() => applyProject(p)}
              className="controlbtn"
              style={{ marginBottom: "5px" }}
            >
              {p.name}
            </button>
          ))}
        </div>

        <div style={{marginTop:20}}>
          <p style={{fontSize:12, color:'#aaa'}}>Tips: Drag a tube to move. Use the angle slider to rotate. When two tubes intersect a highlight shows the joint region. Snap toggles to nearest 45°/90°.</p>
        </div>
      </div>
      <div className="canvas">
        <ThreeScene tubes={tubes} onUpdateTube={updateTube} selectedId={selectedId} setSelectedId={setSelectedId}/>
      </div>

      {showModal && (
        <LoadModal 
          projects={projects}
          onSelect={(p) => { applyProject(p); setShowModal(false); }}
          onDelete={(id) => handleDelete(id)}
          onRename={(p) => handleRename(p)}
          onSaveAs={(p) => handleSaveAs(p)}
          onClose={() => setShowModal(false)}
        />
      )}
    </div>
  )
}
