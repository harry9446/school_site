requireAuth();bindCommon();
const role=(getSession()||{}).role||'staff';
view.innerHTML=`<section class='card'><h3>Settings</h3><form id='sf'><div class='form-row'><input placeholder='School Name' value="St. Xavier\'s Modern English School"><input placeholder='Location' value='Basantpur, Siwan, Bihar'><input type='file'></div><div class='form-row'><input type='password' placeholder='New Password'><select id='roleSel'><option>staff</option><option>admin</option><option>super_admin</option></select></div><button class='btn btn-primary'>Save Changes</button></form><p>RBAC: staff = view only, admin = add/edit, super_admin = full control.</p></section>`;
document.getElementById('roleSel').value=role; if(role==='staff') document.querySelectorAll('.btn-danger,.btn-primary').forEach(b=>b.disabled=true);
document.getElementById('sf').onsubmit=e=>{e.preventDefault();toast('Settings saved')};
