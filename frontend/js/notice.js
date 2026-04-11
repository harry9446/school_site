setMeta('Notice Board | St. Xaviers','Latest academic and holiday notices');
const notices=[{t:'PTM Circular',d:'2026-04-07',f:'ptm.pdf'},{t:'Annual Day Practice',d:'2026-04-02',f:'annual-day.pdf'}];
document.querySelector('main').insertAdjacentHTML('beforeend',`<section class='table-wrap section'><table><thead><tr><th>Title</th><th>Date</th><th>File</th></tr></thead><tbody>${notices.map(n=>`<tr><td>${n.t}</td><td>${n.d}</td><td><a href='../assets/files/${n.f}'>Download</a></td></tr>`).join('')}</tbody></table></section>`);
