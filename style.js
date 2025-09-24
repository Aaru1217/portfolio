// Smooth scroll for nav
document.querySelectorAll('.site-nav a').forEach(a=>{
  a.addEventListener('click', e=>{
    e.preventDefault();
    const id = a.getAttribute('href').slice(1);
    scrollToSection(id);
  });
});

// scroll helper
function scrollToSection(id){
  const el = document.getElementById(id);
  if(!el) return;
  el.scrollIntoView({behavior:'smooth', block:'center'});
}

// Print button opens print dialog (user can save as PDF, paper=A4)
document.getElementById('printBtn').addEventListener('click', e=>{
  window.print();
});

// fill year in footer
document.getElementById('year').textContent = new Date().getFullYear();
