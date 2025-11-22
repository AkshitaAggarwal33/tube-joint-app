import React from "react";

export default function LoadModal({ projects, onSelect, onDelete, onRename, onSaveAs, onClose }) {
  return (
    <div className="modal-backdrop">
      <div className="modal">
        <h2>Load Project</h2>

        {projects.length === 0 && <p>No Projects Saved</p>}

        {projects.map(p => (
          <div key={p._id} className="modal-item">
            <span>{p.name}</span>

            <div>
              <button onClick={() => onSelect(p)}>Load</button>
              <button onClick={() => onRename(p)}>Rename</button>
              <button onClick={() => onSaveAs(p)}>Save As</button>
              <button onClick={() => onDelete(p._id)} style={{ color: "red" }}>Delete</button>
            </div>
          </div>
        ))}

        <button onClick={onClose} className="close-btn">Close</button>
      </div>
    </div>
  );
}
