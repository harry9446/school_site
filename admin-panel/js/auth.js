function getSession(){ return JSON.parse(localStorage.getItem('schoolSession')||'null'); }
function requireAuth(){ const s=getSession(); if(!s) location.href='../../frontend/pages/login.html'; return s; }
function can(roleNeeded){ const rank={staff:1,admin:2,super_admin:3}; const s=getSession(); return s && rank[s.role]>=rank[roleNeeded]; }
function doLogout(){ localStorage.removeItem('schoolSession'); location.href='../../frontend/pages/login.html'; }
