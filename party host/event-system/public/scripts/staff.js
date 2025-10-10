// Staff UI demo
document.addEventListener('DOMContentLoaded', ()=>{
  const list = document.getElementById('taskList');
  const user = JSON.parse(localStorage.getItem('user') || '{}');
  const staffId = user.id || null;
  fetch('/api/tasks' + (staffId?('?staff_id='+staffId):'')).then(r=>r.json()).then(tasks=>{
    tasks.forEach(t=>{
      const li = document.createElement('li');
      li.textContent = t.description + (t.status==='completed' ? ' (done)' : '');
      if(t.status !== 'completed'){
        const btn = document.createElement('button'); btn.textContent='Complete'; btn.style.marginLeft='10px';
        btn.addEventListener('click', async ()=>{
          const res = await fetch(`/api/tasks/${t.id}/complete`, {method:'POST'});
          if(res.ok){ li.textContent = t.description + ' (done)'; }
        });
        li.appendChild(btn);
      }
      list.appendChild(li);
    });
  }).catch(err=>{ console.error(err); });
});