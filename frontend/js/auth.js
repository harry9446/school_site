const SESSION_MINUTES = 30;
function startSession(role='staff'){
  localStorage.setItem('schoolSession', JSON.stringify({role, expiresAt: Date.now()+SESSION_MINUTES*60*1000}));
}
function checkSession(){
  const data = JSON.parse(localStorage.getItem('schoolSession') || 'null');
  if(!data) return false;
  if(Date.now()>data.expiresAt){ localStorage.removeItem('schoolSession'); return false; }
  return data;
}
function logout(){ localStorage.removeItem('schoolSession'); location.href='login.html'; }
