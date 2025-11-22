export async function deleteProject(id) {
  const res = await fetch(`http://localhost:4000/api/projects/${id}`, {
    method: 'DELETE'
  });
  return res.json();
}
