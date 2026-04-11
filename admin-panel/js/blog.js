requireAuth();bindCommon();
view.innerHTML=`<section class='card'><h3>Blog Management</h3><form id='bf'><div class='form-row'><input required placeholder='Title'><input type='file' accept='image/*'></div><textarea rows='4' required placeholder='Content'></textarea><button class='btn btn-primary'>Publish</button><small id='draftMsg'></small></form><ul>${mock.blogs.map(b=>`<li>${b.title} ${rowActions(b.id,['edit','delete'])}</li>`).join('')}</ul></section>`;
const area=document.querySelector('textarea'); area.addEventListener('input',()=>{localStorage.setItem('draftBlog',area.value);document.getElementById('draftMsg').textContent='Draft autosaved';}); area.value=localStorage.getItem('draftBlog')||'';
document.getElementById('bf').onsubmit=e=>{e.preventDefault();toast('Blog published');};
