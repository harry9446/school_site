function sanitizeText(v=''){ return v.replace(/[<>]/g,'').trim(); }
function validateEmail(email){ return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email); }
function validatePhone(phone){ return /^\d{10}$/.test(phone); }
function showFieldError(el,msg){
  const e = el.parentElement.querySelector('.error') || Object.assign(document.createElement('small'),{className:'error'});
  e.style.color='#c62828'; e.textContent = msg; el.style.borderColor='#c62828'; el.parentElement.appendChild(e);
}
function clearErrors(form){ form.querySelectorAll('.error').forEach(e=>e.remove()); form.querySelectorAll('input,textarea,select').forEach(i=>i.style.borderColor='#ccd8e6'); }
