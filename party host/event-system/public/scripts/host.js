// Host-specific UI logic (static demo)
document.addEventListener('DOMContentLoaded', ()=>{
  const list = document.getElementById('guestList');
  // show placeholder guests
  const guests = ['Alice', 'Bob', 'Charlie'];
  guests.forEach(g=>{ const li = document.createElement('li'); li.textContent = g; list.appendChild(li); });

  // fetch events and show count
  fetch('/api/events').then(r=>r.json()).then(events=>{
    const header = document.querySelector('header');
    const el = document.createElement('div'); el.style.marginTop='8px'; el.style.fontSize='14px'; el.textContent = `You have ${events.length} events`;
  const a = document.createElement('a'); a.href='create-event.html'; a.textContent='Create event'; a.style.marginLeft='12px'; a.className='btn host';
    el.appendChild(a);
    header.appendChild(el);
  }).catch(()=>{});
});