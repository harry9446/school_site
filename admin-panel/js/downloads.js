requireAuth();bindCommon();
view.innerHTML=`<section class='card'><h3>Downloads Management</h3><form id='df' class='form-row'><input required placeholder='Title'><input type='file' accept='.pdf'><button class='btn btn-primary'>Upload PDF</button></form><ul>${mock.downloads.map(d=>`<li>${d.title} <button class='btn btn-danger'>Delete</button></li>`).join('')}</ul></section>`;
document.getElementById('df').onsubmit=e=>{e.preventDefault();toast('PDF uploaded');};
