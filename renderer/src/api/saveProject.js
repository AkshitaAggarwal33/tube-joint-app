// saveProject.js
export async function saveProject(project) {
  const res = await fetch('http://localhost:4000/api/projects', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(project)
  });
  return res.json();
}
