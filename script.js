
// Annapurna Connect - script.js
document.addEventListener('DOMContentLoaded',()=>{
  // Load data from data.json (embedded below via fetch)
  fetch('data.json').then(r=>r.json()).then(data=>{
    initLeaderboards(data.leaderboards);
    initCounters(data.counters);
    initCaseStudies(data.caseStudies);
  });

  // Demo flow button
  const demoBtn = document.getElementById('demoFlow');
  if(demoBtn){
    demoBtn.addEventListener('click', runDemoFlow);
  }

  // modal handling
  document.querySelectorAll('[data-modal]').forEach(btn=>{
    btn.addEventListener('click', e=>{
      const id = btn.getAttribute('data-modal');
      const modal = document.getElementById(id);
      if(modal) modal.style.display='flex';
    });
  });
  document.querySelectorAll('.modal .close').forEach(x=>x.addEventListener('click',()=>x.closest('.modal').style.display='none'));

});

function initLeaderboards(lb){
  // Restaurants
  const rtbody = document.getElementById('restBody');
  rtbody.innerHTML='';
  lb.restaurants.forEach((r,idx)=>{
    const tr = document.createElement('tr');
    tr.innerHTML = `<td>${idx+1}</td><td>${r.name}</td><td>${r.meals.toLocaleString()}</td><td>${r.co2}</td><td><span class="badge ${r.badge}">${r.badgeLabel}</span></td>`;
    rtbody.appendChild(tr);
  });
  // Volunteers
  const vtbody = document.getElementById('volBody');
  vtbody.innerHTML='';
  lb.volunteers.forEach((v,idx)=>{
    const tr = document.createElement('tr');
    tr.innerHTML = `<td>${idx+1}</td><td>${v.name}</td><td>${v.pickups}</td><td>${v.mealsDelivered.toLocaleString()}</td><td><span class="badge ${v.badge}">${v.badgeLabel}</span></td>`;
    vtbody.appendChild(tr);
  });
}

function initCounters(c){
  document.getElementById('mealsSaved').innerText = c.mealsSaved.toLocaleString();
  document.getElementById('foodDonated').innerText = c.foodDonated.toLocaleString();
  document.getElementById('co2Reduced').innerText = c.co2Reduced.toLocaleString();
  // Simple counter animation (increment)
  [ ['mealsSaved', c.mealsSaved], ['foodDonated', c.foodDonated], ['co2Reduced', c.co2Reduced] ].forEach(pair=>{
    const el = document.getElementById(pair[0]);
    animateCount(el, pair[1]);
  });
}

function animateCount(el, target){
  let start = 0; const step = Math.max(1, Math.round(target/80));
  const iv = setInterval(()=>{
    start += step;
    if(start >= target){ el.innerText = target.toLocaleString(); clearInterval(iv); }
    else el.innerText = start.toLocaleString();
  },18);
}

function initCaseStudies(cs){
  const container = document.getElementById('caseList');
  container.innerHTML='';
  cs.forEach((c,i)=>{
    const div = document.createElement('div');
    div.className='card'; div.style.marginBottom='10px';
    div.innerHTML = `<h4 style="margin:0">${c.city}</h4><p class="small">${c.summary}</p><button class="btn" data-modal="caseModal${i}">Read</button>
    <div id="caseModal${i}" class="modal"><div class="box"><button class="close btn alt">Close</button><h3>${c.city} Case Study</h3><p>${c.detail}</p></div></div>`;
    container.appendChild(div);
  });
}


function runDemoFlow(){
  const seq = [
    'Restaurant posts surplus: 50 meals (12:30 PM)',
    'Website matches verified NGO: SevaSathi',
    'Volunteer assigned: Pickup in 15 mins',
    'Pickup confirmed → En route',
    'Delivered → Beneficiaries fed → CSR certificate generated'
  ];
  let i=0;
  const el = document.getElementById('demoOutput');
  el.innerHTML='';
  const iv = setInterval(()=>{
    if(i>=seq.length){ clearInterval(iv); el.innerHTML += '<p><strong>Demo complete — check dashboard for details.</strong></p>'; return; }
    const p = document.createElement('p'); p.textContent = seq[i]; el.appendChild(p); i++;
  },900);
}
