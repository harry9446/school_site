function setActiveNav() {
  const page = location.pathname.split('/').pop();
  document.querySelectorAll('[data-nav]').forEach(a => {
    if (a.getAttribute('href').includes(page)) a.classList.add('active');
  });
}
function setMeta(title, description){
  document.title = title;
  const desc = document.querySelector('meta[name="description"]');
  if (desc) desc.setAttribute('content', description);
}
function showToast(msg, isError=false){
  const t = document.getElementById('toast');
  if(!t) return;
  t.style.background = isError ? '#c62828' : '#0f4c81';
  t.textContent = msg;
  t.style.display = 'block';
  setTimeout(()=> t.style.display='none', 2500);
}
document.addEventListener('DOMContentLoaded', setActiveNav);
