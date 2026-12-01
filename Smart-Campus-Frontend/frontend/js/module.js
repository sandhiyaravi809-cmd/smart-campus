
const cfg=window.MODULE_CONFIG;
const form=document.getElementById('moduleForm');
const body=document.getElementById('recordsBody');
const search=document.getElementById('recordSearch');
let records=JSON.parse(localStorage.getItem(cfg.storage)||'[]');
const value=id=>document.getElementById(id)?.value?.trim()??'';
function save(){localStorage.setItem(cfg.storage,JSON.stringify(records));}
function render(query=''){
  body.innerHTML='';
  const q=query.toLowerCase();
  const filtered=records.filter(r=>Object.values(r).some(v=>String(v).toLowerCase().includes(q)));
  if(!filtered.length){body.innerHTML=`<tr><td class="empty" colspan="${cfg.columns.length+1}">${records.length?'No matching records found.':'No records yet.'}</td></tr>`;}
  filtered.forEach(record=>{
    const tr=document.createElement('tr');
    cfg.columns.forEach(([key])=>{
      const td=document.createElement('td');
      if(key==='status'){const span=document.createElement('span');span.className='status '+record[key];span.textContent=record[key]||'Pending';td.appendChild(span);}
      else td.textContent=record[key]??'';
      tr.appendChild(td);
    });
    const action=document.createElement('td');
    const del=document.createElement('button');del.className='btn btn-danger';del.type='button';del.textContent='Delete';
    del.addEventListener('click',()=>{if(confirm('Delete this record?')){records=records.filter(x=>x.id!==record.id);save();render(search.value);updateStats();}});
    action.appendChild(del);tr.appendChild(action);body.appendChild(tr);
  });
  updateStats();
}
function updateStats(){
  const today=new Date().toISOString().slice(0,10);
  const stats=cfg.stats;
  const vals=stats.map(([label,key])=>{
    if(key==='total')return records.length;
    if(key==='available')return records.filter(r=>r.roomStatus==='Available').length;
    if(key==='capacity')return records.reduce((s,r)=>s+(Number(r.capacity)||0),0);
    if(key==='approved')return records.filter(r=>r.status==='Approved').length;
    if(key==='pending')return records.filter(r=>!r.status||r.status==='Pending').length;
    if(key==='today')return records.filter(r=>r.arrivalDate===today).length;
    if(key==='departments')return new Set(records.map(r=>r.department).filter(Boolean)).size;
    if(key==='upcoming')return records.filter(r=>r.eventDate>=today).length;
    if(key==='open')return records.filter(r=>r.status!=='Resolved').length;
    if(key==='resolved')return records.filter(r=>r.status==='Resolved').length;
    return 0;
  });
  vals.forEach((v,i)=>{const el=document.getElementById('stat'+i);if(el)el.textContent=v;});
}
form.addEventListener('submit',e=>{
  e.preventDefault();
  const record={id:Date.now()};
  cfg.fields.forEach(id=>record[id]=value(id));
  if(cfg.slug==='hall-booking'){
    if(record.endTime<=record.startTime){alert('End time must be later than start time.');return;}
    const conflict=records.some(r=>r.hallName===record.hallName&&r.bookingDate===record.bookingDate&&r.status!=='Rejected'&&record.startTime<r.endTime&&record.endTime>r.startTime);
    if(conflict){alert('This hall already has a booking during that time.');return;}
    record.status='Pending';
  }
  if(cfg.slug==='gate-pass')record.status='Pending';
  if(cfg.slug==='complaints')record.status='Open';
  if(cfg.slug==='classroom'&&records.some(r=>r.roomNumber.toLowerCase()===record.roomNumber.toLowerCase())){alert('This room number already exists.');return;}
  records.push(record);save();form.reset();render(search.value);alert('Record saved successfully!');
});
search.addEventListener('input',()=>render(search.value));
render();
