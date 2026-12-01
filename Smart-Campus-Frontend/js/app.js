const MODULES = {
  latecomer: {
    title:"Latecomer Management", subtitle:"Track student late arrivals and understand arrival patterns.", icon:"🕒", key:"sc_latecomers",
    fields:[
      ["studentId","Student ID","text","Example: E25AI140",true],
      ["studentName","Student Name","text","Enter student name",true],
      ["department","Department","select",["Computer Science with AI","Computer Science","Commerce","Mathematics","English","Other"],true],
      ["date","Arrival Date","date","",true],
      ["time","Arrival Time","time","",true],
      ["reason","Reason for Late Arrival","select",["Transport delay","Medical reason","Family reason","Personal reason","Other"],true]
    ], columns:["Student ID","Student Name","Department","Date","Time","Reason"]
  },
  classroom: {
    title:"Classroom Management", subtitle:"Manage rooms, seating capacity and availability.", icon:"🏫", key:"sc_classrooms",
    fields:[
      ["roomNumber","Room Number","text","Example: A101",true],
      ["building","Building / Block","select",["Block A","Block B","Block C","Main Block"],true],
      ["department","Department","select",["Computer Science with AI","Computer Science","Commerce","Mathematics","English","General"],true],
      ["capacity","Seating Capacity","number","Example: 60",true],
      ["roomType","Room Type","select",["Classroom","Laboratory","Seminar Hall","Computer Lab"],true],
      ["status","Room Status","select",["Available","Occupied","Maintenance"],true]
    ], columns:["Room Number","Building","Department","Capacity","Room Type","Status"]
  },
  "hall-booking": {
    title:"Hall Booking", subtitle:"Request and manage bookings for campus halls.", icon:"📅", key:"sc_hallbookings",
    fields:[
      ["requester","Requester Name","text","Enter requester name",true],
      ["department","Department","select",["Computer Science with AI","Computer Science","Commerce","Mathematics","English","Other"],true],
      ["hall","Select Hall","select",["Auditorium","Seminar Hall","Conference Hall","Mini Hall"],true],
      ["date","Booking Date","date","",true],
      ["start","Start Time","time","",true],
      ["end","End Time","time","",true],
      ["attendees","Expected Attendees","number","Example: 100",true],
      ["purpose","Booking Purpose","select",["Workshop","Meeting","Seminar","Cultural Event","Other"],true]
    ], columns:["Requester","Department","Hall","Date","Time","Attendees","Purpose","Status"]
  },
  "gate-pass": {
    title:"Gate Pass Management", subtitle:"Submit and review student and staff gate pass requests.", icon:"🚪", key:"sc_gatepasses",
    fields:[
      ["personName","Name","text","Enter full name",true],
      ["personId","Student / Staff ID","text","Enter ID",true],
      ["department","Department","select",["Computer Science with AI","Computer Science","Commerce","Mathematics","English","Other"],true],
      ["passDate","Date","date","",true],
      ["outTime","Out Time","time","",true],
      ["returnTime","Expected Return Time","time","",true],
      ["reason","Reason","textarea","Explain the reason",true]
    ], columns:["Name","ID","Department","Date","Out Time","Return","Reason","Status"]
  },
  events: {
    title:"Event Management", subtitle:"Organise campus events and keep event information in one place.", icon:"🎉", key:"sc_events",
    fields:[
      ["eventName","Event Name","text","Enter event name",true],
      ["organizer","Organizer","text","Club / department / staff",true],
      ["department","Department","select",["Computer Science with AI","Computer Science","Commerce","Mathematics","English","Other"],true],
      ["eventDate","Event Date","date","",true],
      ["venue","Venue","text","Enter venue",true],
      ["attendees","Expected Participants","number","Example: 100",true],
      ["description","Event Description","textarea","Brief event details",true]
    ], columns:["Event","Organizer","Department","Date","Venue","Participants","Status"]
  },
  complaints: {
    title:"Complaint Management", subtitle:"Record campus issues and follow their resolution.", icon:"💬", key:"sc_complaints",
    fields:[
      ["complainant","Reported By","text","Enter your name",true],
      ["department","Department","select",["Computer Science with AI","Computer Science","Commerce","Mathematics","English","Other"],true],
      ["category","Complaint Category","select",["Infrastructure","Cleanliness","Electrical","Internet / Wi-Fi","Classroom","Other"],true],
      ["location","Location","text","Building / room / area",true],
      ["priority","Priority","select",["Low","Medium","High"],true],
      ["description","Complaint Details","textarea","Describe the issue",true]
    ], columns:["Reported By","Department","Category","Location","Priority","Details","Status"]
  }
};
const $ = id => document.getElementById(id);
const read = key => { try{return JSON.parse(localStorage.getItem(key)||"[]")}catch{return []} };
const write = (key,data) => localStorage.setItem(key,JSON.stringify(data));
function toast(message){const old=$("toast");if(old)old.remove();const el=document.createElement("div");el.id="toast";el.className="toast";el.textContent=message;document.body.appendChild(el);setTimeout(()=>el.remove(),2800)}
function currentUser(){return localStorage.getItem("sc_user")||"Campus User"}
function sidebar(active){const links=[["dashboard.html","▦","Dashboard"],["modules/latecomer.html","🕒","Latecomer Management"],["modules/classroom.html","🏫","Classroom Management"],["modules/hall-booking.html","📅","Hall Booking"],["modules/gate-pass.html","🚪","Gate Pass"],["modules/events.html","🎉","Event Management"],["modules/complaints.html","💬","Complaint Management"]];return `<aside class="sidebar"><div class="brand"><div class="brand-mark">S</div><span>SMART CAMPUS</span></div><div class="side-label">CAMPUS WORKSPACE</div><nav class="nav-list">${links.map(([href,icon,label])=>`<a class="nav-link ${active===label?"active":""}" href="${href}"><span class="nav-icon">${icon}</span>${label}</a>`).join("")}</nav><div class="sidebar-bottom"><a class="logout" href="login.html" id="logoutLink">↪ &nbsp; Sign out</a></div></aside>`}
function shell(active,title){return `<div class="app-shell">${sidebar(active)}<main class="main"><header class="topbar"><div><h2>${title}</h2><p>Smart Campus Management System</p></div><div class="user-chip"><div class="avatar">${currentUser().charAt(0).toUpperCase()}</div><div><strong>${escapeHtml(currentUser())}</strong><br><small style="color:var(--muted)">Campus user</small></div></div></header><div class="content" id="pageContent"></div></main></div>`}
function escapeHtml(s){return String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
function loginInit(){const form=$("loginForm");if(!form)return;form.addEventListener("submit",e=>{e.preventDefault();const name=$("loginName").value.trim();const email=$("loginEmail").value.trim();const pass=$("loginPassword").value;if(!name||!email||!pass){toast("Please complete all login fields.");return}localStorage.setItem("sc_user",name);location.href="dashboard.html"})}
function logoutInit(){const link=$("logoutLink");if(link)link.addEventListener("click",()=>localStorage.removeItem("sc_user"))}
function dashboardInit(){document.body.innerHTML=shell("Dashboard","Dashboard");logoutInit();const totals=Object.values(MODULES).map(m=>read(m.key).length);const names=["Latecomers","Classrooms","Hall bookings","Gate passes","Events","Complaints"];const count=(key)=>read(key).length;const content=$("pageContent");content.innerHTML=`<section class="hero"><div><span class="eyebrow">CAMPUS OVERVIEW</span><h1>One Campus. One Smart Experience.</h1><p>Your campus services, connected in one simple workspace.</p></div><div class="hero-symbol">✦</div></section><div class="stats-grid"><div class="stat-card"><div class="stat-top">Total records <span class="stat-icon">▤</span></div><div class="stat-value">${totals.reduce((a,b)=>a+b,0)}</div></div><div class="stat-card"><div class="stat-top">Classrooms <span class="stat-icon">🏫</span></div><div class="stat-value">${count(MODULES.classroom.key)}</div></div><div class="stat-card"><div class="stat-top">Hall bookings <span class="stat-icon">📅</span></div><div class="stat-value">${count(MODULES["hall-booking"].key)}</div></div><div class="stat-card"><div class="stat-top">Open complaints <span class="stat-icon">💬</span></div><div class="stat-value">${read(MODULES.complaints.key).filter(x=>x.status!=="Resolved").length}</div></div></div><div class="section-heading"><div><h2>Campus Services</h2><p>Choose a module to manage its records.</p></div></div><div class="service-grid">${Object.entries(MODULES).map(([id,m])=>`<a class="service-card" href="modules/${id}.html"><span class="service-icon">${m.icon}</span><h3>${m.title}</h3><p>${m.subtitle}</p><strong>Open module →</strong></a>`).join("")}</div><div class="footer">Smart Campus Management System · Frontend demonstration</div>`}
function fieldHtml(f){const [id,label,type,options,required]=f;let input="";if(type==="select")input=`<select id="${id}" ${required?"required":""}><option value="">Select ${label.toLowerCase()}</option>${options.map(v=>`<option>${v}</option>`).join("")}</select>`;else if(type==="textarea")input=`<textarea id="${id}" placeholder="${options}" ${required?"required":""}></textarea>`;else input=`<input id="${id}" type="${type}" placeholder="${type==="date"||type==="time"?"":options}" ${type==="number"?'min="1"':""} ${required?"required":""}>`;return `<div class="field"><label for="${id}">${label}</label>${input}</div>`}
function moduleInit(id){const m=MODULES[id];if(!m)return;document.body.innerHTML=shell(m.title,m.title);logoutInit();const content=$("pageContent");content.innerHTML=`<section class="module-hero"><div class="hero"><div><span class="eyebrow">SMART CAMPUS SERVICES</span><h1>${m.title}</h1><p>${m.subtitle}</p></div><div class="hero-symbol">${m.icon}</div></div></section><div class="module-stats" id="moduleStats"></div><section class="panel"><div class="panel-heading"><div><h2>${id==="hall-booking"?"Request Hall Booking":id==="classroom"?"Add New Classroom":id==="latecomer"?"Record Late Arrival":id==="gate-pass"?"Create Gate Pass":id==="events"?"Create Event":"Submit a Complaint"}</h2><p>Enter the information below. Fields marked by the browser as required must be completed.</p></div><span class="tag">NEW ENTRY</span></div><form id="recordForm"><div class="form-grid">${m.fields.map(fieldHtml).join("")}</div><div class="form-actions"><button class="secondary-btn" type="reset">Clear form</button><button class="primary-btn" type="submit">＋ Save record</button></div></form></section><section class="panel"><div class="panel-heading"><div><h2>${m.title} Records</h2><p>Saved records on this browser</p></div><div class="table-tools"><input class="search-box" id="recordSearch" type="search" placeholder="Search records..."></div></div><div class="table-wrap"><table><thead><tr>${m.columns.map(c=>`<th>${c}</th>`).join("")}<th>Action</th></tr></thead><tbody id="recordRows"></tbody></table></div></section><div class="footer">Smart Campus Management System · Frontend demonstration</div>`;
const form=$("recordForm");form.addEventListener("submit",e=>{e.preventDefault();const record={id:crypto.randomUUID?crypto.randomUUID():String(Date.now()),createdAt:new Date().toISOString()};m.fields.forEach(([key])=>record[key]=$(key).value.trim());if(id==="hall-booking"&&record.end<=record.start){toast("End time must be later than start time.");return}if(id==="gate-pass"&&record.returnTime<=record.outTime){toast("Return time must be later than out time.");return}record.status=id==="hall-booking"?"Pending":id==="gate-pass"?"Pending":id==="events"?"Scheduled":id==="complaints"?"Open":id==="classroom"?record.status:"Recorded";const records=read(m.key);if(id==="classroom"&&records.some(r=>r.roomNumber.toLowerCase()===record.roomNumber.toLowerCase())){toast("That room number already exists.");return}records.unshift(record);write(m.key,records);form.reset();renderRows();toast("Record saved successfully.")});$("recordSearch").addEventListener("input",renderRows);renderRows();function renderRows(){const records=read(m.key);const q=$("recordSearch").value.toLowerCase();const filtered=records.filter(r=>Object.values(r).some(v=>String(v).toLowerCase().includes(q)));$("recordRows").innerHTML=filtered.length?filtered.map(r=>{const vals=rowValues(id,r);return `<tr>${vals.map((v,i)=>`<td>${i===vals.length-1&&["Pending","Open","Scheduled","Available","Occupied","Maintenance","Resolved","Rejected","Recorded"].includes(v)?`<span class="status ${["Pending","Open"].includes(v)?"pending":v==="Rejected"?"rejected":v==="Occupied"?"occupied":""}">${escapeHtml(v)}</span>`:escapeHtml(v)}</td>`).join("")}<td><button class="small-btn delete" data-delete="${r.id}">Delete</button></td></tr>`}).join(""):`<tr><td colspan="${m.columns.length+1}" class="empty">No records yet. Add your first record using the form above.</td></tr>`;document.querySelectorAll("[data-delete]").forEach(btn=>btn.addEventListener("click",()=>{if(confirm("Delete this record?")){write(m.key,read(m.key).filter(r=>r.id!==btn.dataset.delete));renderRows();toast("Record deleted.")}}));updateStats()}
}
function rowValues(id,r){switch(id){case"latecomer":return[r.studentId,r.studentName,r.department,r.date,r.time,r.reason];case"classroom":return[r.roomNumber,r.building,r.department,r.capacity,r.roomType,r.status];case"hall-booking":return[r.requester,r.department,r.hall,r.date,`${r.start}–${r.end}`,r.attendees,r.purpose,r.status];case"gate-pass":return[r.personName,r.personId,r.department,r.passDate,r.outTime,r.returnTime,r.reason,r.status];case"events":return[r.eventName,r.organizer,r.department,r.eventDate,r.venue,r.attendees,r.status];case"complaints":return[r.complainant,r.department,r.category,r.location,r.priority,r.description,r.status]}}
function updateStats(){const records=read(MODULES[currentModule].key);let items=[];if(currentModule==="classroom")items=[["Total classrooms",records.length],["Available rooms",records.filter(r=>r.status==="Available").length],["Total seating capacity",records.reduce((a,r)=>a+Number(r.capacity||0),0)]];else if(currentModule==="hall-booking")items=[["Total bookings",records.length],["Approved bookings",records.filter(r=>r.status==="Approved").length],["Pending bookings",records.filter(r=>r.status==="Pending").length]];else if(currentModule==="latecomer")items=[["Total records",records.length],["Today's latecomers",records.filter(r=>r.date===new Date().toISOString().slice(0,10)).length],["Departments",new Set(records.map(r=>r.department)).size]];else if(currentModule==="gate-pass")items=[["Total requests",records.length],["Pending requests",records.filter(r=>r.status==="Pending").length],["Approved requests",records.filter(r=>r.status==="Approved").length]];else if(currentModule==="events")items=[["Total events",records.length],["Scheduled",records.filter(r=>r.status==="Scheduled").length],["Participants",records.reduce((a,r)=>a+Number(r.attendees||0),0)]];else items=[["Total complaints",records.length],["Open complaints",records.filter(r=>r.status==="Open").length],["Resolved",records.filter(r=>r.status==="Resolved").length]];$("moduleStats").innerHTML=items.map(([label,value],i)=>`<div class="stat-card"><div class="stat-top">${label}<span class="stat-icon">${["▤","✓","◷"][i]}</span></div><div class="stat-value">${value}</div></div>`).join("")}
let currentModule="";
document.addEventListener("DOMContentLoaded",()=>{loginInit();const page=document.body.dataset.page;if(page==="dashboard")dashboardInit();if(page==="module"){currentModule=document.body.dataset.module;moduleInit(currentModule)}});
