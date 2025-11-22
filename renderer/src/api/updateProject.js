export async function updateProject(id, data) {
  const res = await fetch(`http://localhost:4000/api/projects/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data)
  });
  return res.json();
}
