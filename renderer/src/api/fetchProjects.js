export async function fetchProjects() {
  const res = await fetch('http://localhost:4000/api/projects');
  const list = await res.json();
  return list;
}
