setMeta('Gallery | St. Xaviers','Photo gallery of school activities');
const imgs = [1,2,3,4,5,6].map(i=>`https://picsum.photos/seed/school${i}/400/250`);
document.querySelector('main').insertAdjacentHTML('beforeend',`<section class='grid grid-3 section'>${imgs.map(s=>`<figure class='card'><img loading='lazy' src='${s}' alt='School gallery image' style='width:100%;border-radius:10px;'><figcaption>Activity Snapshot</figcaption></figure>`).join('')}</section>`);
