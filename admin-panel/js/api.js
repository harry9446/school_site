const mock = {
 admissions:[...Array(27)].map((_,i)=>({id:i+1,name:`Student ${i+1}`,status:i%3?'pending':'approved',date:`2026-03-${(i%28+1).toString().padStart(2,'0')}`})),
 notices:[{id:1,title:'PTM Notice',date:'2026-04-06'},{id:2,title:'Holiday Circular',date:'2026-04-01'}],
 messages:[{id:1,name:'Parent A',status:'new'},{id:2,name:'Parent B',status:'read'}],
 blogs:[{id:1,title:'Science Fair'},{id:2,title:'Sports Meet'}], downloads:[{id:1,title:'Admission Form.pdf'}], gallery:[{id:1,file:'img1.jpg'}]
};
function paginated(list,page=1,limit=10){ const total=list.length,start=(page-1)*limit; return {data:list.slice(start,start+limit),total,totalPages:Math.ceil(total/limit)}; }
