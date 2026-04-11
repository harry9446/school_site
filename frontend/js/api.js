const API_BASE = localStorage.getItem('schoolApiBase') || 'http://localhost:5000/api';
async function apiRequest(path, options={}){
  const loader = document.getElementById('loader');
  try {
    if(loader) loader.style.display='block';
    const res = await fetch(`${API_BASE}${path}`, { headers: {'Content-Type':'application/json'}, ...options });
    const data = await res.json().catch(()=>({}));
    if(!res.ok) throw new Error(data.message || 'Request failed');
    return data;
  } finally {
    if(loader) loader.style.display='none';
  }
}
