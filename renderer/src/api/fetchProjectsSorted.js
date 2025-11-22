export async function fetchProjectsSorted() {
  const res = await fetch('http://localhost:4000/api/projects');
  const list = await res.json();
  
  // newest first
  return list.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
}
