let state = JSON.parse(localStorage.getItem('ayursutraData') || '{"patients":[],"appointments":[],"therapies":[],"prescriptions":[],"invoices":[]}');

function saveState(){ localStorage.setItem('ayursutraData', JSON.stringify(state)); }

document.querySelectorAll('.menu-btn').forEach(btn=>{
  btn.addEventListener('click', ()=>{
    if(btn.id==='logoutBtn'){ localStorage.removeItem('loggedIn'); location.href='login.html'; return;}
    document.querySelectorAll('.menu-btn').forEach(b=>b.classList.remove('active'));
    btn.classList.add('active');
    const target=btn.getAttribute('data-target');
    document.querySelectorAll('.panel').forEach(p=>p.classList.remove('active'));
    document.getElementById(target).classList.add('active');
    renderPanel(target);
  });
});

function updateSummary(){
  document.getElementById('summaryPatients').innerText=`Patients: ${state.patients.length}`;
  document.getElementById('summaryAppointments').innerText=`Appointments: ${state.appointments.length}`;
  let revenue=state.invoices.reduce((a,b)=>a+Number(b.amount||0),0);
  document.getElementById('summaryRevenue').innerText=`Revenue: ₹${revenue}`;
}

// --- MODULES ---

// PATIENTS
function renderPatients(){
  const container=document.getElementById('patients');
  container.innerHTML=`
  <div class="card">
    <h3>Patients</h3>
    <form class="inline-form" id="patientForm">
      <input type="text" id="pname" placeholder="Patient Name" required>
      <input type="number" id="page" placeholder="Age" required>
      <button type="submit" class="btn">Add</button>
    </form>
    <table>
      <thead><tr><th>Name</th><th>Age</th><th>Actions</th></tr></thead>
      <tbody>
        ${state.patients.map((p,i)=>`<tr>
          <td>${p.name}</td><td>${p.age}</td>
          <td>
            <button onclick="editPatient(${i})">Edit</button>
            <button onclick="deletePatient(${i})">Delete</button>
          </td>
        </tr>`).join('')}
      </tbody>
    </table>
  </div>`;
  document.getElementById('patientForm').addEventListener('submit', function(e){
    e.preventDefault();
    const name=document.getElementById('pname').value.trim();
    const age=document.getElementById('page').value.trim();
    if(name && age){ state.patients.push({name,age}); saveState(); renderPatients(); updateSummary(); }
  });
}
window.editPatient=function(i){
  const name=prompt('Edit name', state.patients[i].name);
  const age=prompt('Edit age', state.patients[i].age);
  if(name && age){state.patients[i]={name,age}; saveState(); renderPatients(); updateSummary();}
}
window.deletePatient=function(i){
  if(confirm('Delete?')){ state.patients.splice(i,1); saveState(); renderPatients(); updateSummary();}
}

// APPOINTMENTS
function renderAppointments(){
  const container=document.getElementById('appointments');
  container.innerHTML=`
  <div class="card">
    <h3>Appointments</h3>
    <form class="inline-form" id="appointmentForm">
      <select id="apatient" required>
        <option value="">Select Patient</option>
        ${state.patients.map((p,i)=>`<option value="${i}">${p.name}</option>`).join('')}
      </select>
      <input type="date" id="adate" required>
      <input type="time" id="atime" required>
      <button type="submit" class="btn">Add</button>
    </form>
    <table>
      <thead><tr><th>Patient</th><th>Date</th><th>Time</th><th>Actions</th></tr></thead>
      <tbody>
        ${state.appointments.map((a,i)=>`<tr>
          <td>${state.patients[a.patient].name}</td><td>${a.date}</td><td>${a.time}</td>
          <td>
            <button onclick="editAppointment(${i})">Edit</button>
            <button onclick="deleteAppointment(${i})">Delete</button>
          </td>
        </tr>`).join('')}
      </tbody>
    </table>
  </div>`;
  document.getElementById('appointmentForm').addEventListener('submit', function(e){
    e.preventDefault();
    const patient=document.getElementById('apatient').value;
    const date=document.getElementById('adate').value;
    const time=document.getElementById('atime').value;
    if(patient!=="" && date && time){ state.appointments.push({patient:parseInt(patient),date,time}); saveState(); renderAppointments(); updateSummary(); }
  });
}
window.editAppointment=function(i){
  const a=state.appointments[i];
  const patient=prompt('Patient Index', a.patient);
  const date=prompt('Date', a.date);
  const time=prompt('Time', a.time);
  if(patient!=="" && date && time){ state.appointments[i]={patient:parseInt(patient),date,time}; saveState(); renderAppointments(); updateSummary();}
}
window.deleteAppointment=function(i){ if(confirm('Delete?')){state.appointments.splice(i,1); saveState(); renderAppointments(); updateSummary();}}

// THERAPIES
function renderTherapies(){
  const container=document.getElementById('therapies');
  container.innerHTML=`
  <div class="card">
    <h3>Therapies</h3>
    <form class="inline-form" id="therapyForm">
      <select id="tpatient" required>
        <option value="">Select Patient</option>
        ${state.patients.map((p,i)=>`<option value="${i}">${p.name}</option>`).join('')}
      </select>
      <input type="text" id="tname" placeholder="Therapy Name" required>
      <button type="submit" class="btn">Add</button>
    </form>
    <table>
      <thead><tr><th>Patient</th><th>Therapy</th><th>Actions</th></tr></thead>
      <tbody>
        ${state.therapies.map((t,i)=>`<tr>
          <td>${state.patients[t.patient].name}</td><td>${t.name}</td>
          <td>
            <button onclick="editTherapy(${i})">Edit</button>
            <button onclick="deleteTherapy(${i})">Delete</button>
          </td>
        </tr>`).join('')}
      </tbody>
    </table>
  </div>`;
  document.getElementById('therapyForm').addEventListener('submit', function(e){
    e.preventDefault();
    const patient=document.getElementById('tpatient').value;
    const name=document.getElementById('tname').value.trim();
    if(patient!=="" && name){ state.therapies.push({patient:parseInt(patient),name}); saveState(); renderTherapies(); updateSummary();}
  });
}
window.editTherapy=function(i){
  const name=prompt('Edit Therapy', state.therapies[i].name);
  if(name){state.therapies[i].name=name; saveState(); renderTherapies(); updateSummary();}
}
window.deleteTherapy=function(i){ if(confirm('Delete?')){state.therapies.splice(i,1); saveState(); renderTherapies(); updateSummary();}}

// PRESCRIPTIONS
function renderPrescriptions(){
  const container=document.getElementById('prescriptions');
  container.innerHTML=`
  <div class="card">
    <h3>Prescriptions</h3>
    <form class="inline-form" id="prescriptionForm">
      <select id="ppatient" required>
        <option value="">Select Patient</option>
        ${state.patients.map((p,i)=>`<option value="${i}">${p.name}</option>`).join('')}
      </select>
      <input type="text" id="meds" placeholder="Medicine / Notes" required>
      <button type="submit" class="btn">Add</button>
    </form>
    <table>
      <thead><tr><th>Patient</th><th>Prescription</th><th>Actions</th></tr></thead>
      <tbody>
        ${state.prescriptions.map((p,i)=>`<tr>
          <td>${state.patients[p.patient].name}</td><td>${p.meds}</td>
          <td>
            <button onclick="editPrescription(${i})">Edit</button>
            <button onclick="deletePrescription(${i})">Delete</button>
          </td>
        </tr>`).join('')}
      </tbody>
    </table>
  </div>`;
  document.getElementById('prescriptionForm').addEventListener('submit', function(e){
    e.preventDefault();
    const patient=document.getElementById('ppatient').value;
    const meds=document.getElementById('meds').value.trim();
    if(patient!=="" && meds){ state.prescriptions.push({patient:parseInt(patient),meds}); saveState(); renderPrescriptions(); updateSummary();}
  });
}
window.editPrescription=function(i){
  const meds=prompt('Edit Prescription', state.prescriptions[i].meds);
  if(meds){state.prescriptions[i].meds=meds; saveState(); renderPrescriptions(); updateSummary();}
}
window.deletePrescription=function(i){ if(confirm('Delete?')){state.prescriptions.splice(i,1); saveState(); renderPrescriptions(); updateSummary();}}

// BILLING
function renderBilling(){
  const container=document.getElementById('billing');
  container.innerHTML=`
  <div class="card">
    <h3>Billing</h3>
    <form class="inline-form" id="billingForm">
      <select id="bpatient" required>
        <option value="">Select Patient</option>
        ${state.patients.map((p,i)=>`<option value="${i}">${p.name}</option>`).join('')}
      </select>
      <input type="number" id="amount" placeholder="Amount" required>
      <button type="submit" class="btn">Add</button>
    </form>
    <table>
      <thead><tr><th>Patient</th><th>Amount</th><th>Actions</th></tr></thead>
      <tbody>
        ${state.invoices.map((b,i)=>`<tr>
          <td>${state.patients[b.patient].name}</td><td>₹${b.amount}</td>
          <td>
            <button onclick="editBilling(${i})">Edit</button>
            <button onclick="deleteBilling(${i})">Delete</button>
          </td>
        </tr>`).join('')}
      </tbody>
    </table>
  </div>`;
  document.getElementById('billingForm').addEventListener('submit', function(e){
    e.preventDefault();
    const patient=document.getElementById('bpatient').value;
    const amount=document.getElementById('amount').value;
    if(patient!=="" && amount){ state.invoices.push({patient:parseInt(patient),amount}); saveState(); renderBilling(); updateSummary();}
  });
}
window.editBilling=function(i){
  const amount=prompt('Edit Amount', state.invoices[i].amount);
  if(amount){state.invoices[i].amount=amount; saveState(); renderBilling(); updateSummary();}
}
window.deleteBilling=function(i){ if(confirm('Delete?')){state.invoices.splice(i,1); saveState(); renderBilling(); updateSummary();}}

// ANALYTICS
function renderAnalytics(){
  const container=document.getElementById('analytics');
  container.innerHTML=`
  <div class="card">
    <h3>Analytics</h3>
    <canvas id="chart" height="150"></canvas>
  </div>`;
  const ctx=document.getElementById('chart').getContext('2d');
  const chart = new Chart(ctx, {
    type:'bar',
    data:{
      labels:['Patients','Appointments','Therapies','Prescriptions','Revenue'],
      datasets:[{
        label:'Counts / Revenue',
        data:[
          state.patients.length,
          state.appointments.length,
          state.therapies.length,
          state.prescriptions.length,
          state.invoices.reduce((a,b)=>a+Number(b.amount||0),0)
        ],
        backgroundColor:['#43a047','#66bb6a','#a5d6a7','#c8e6c9','#1b5e20']
      }]
    },
    options:{responsive:true,plugins:{legend:{display:false}}}
  });
}

// INITIAL LOAD
renderPanel('patients');
