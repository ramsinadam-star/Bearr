// Inject shared header & footer
(async function injectLayout(){
  const headerHost = document.querySelector('#_header');
  const footerHost = document.querySelector('#_footer');
  if (headerHost) {
    const h = await fetch('/partials/header.html'); headerHost.innerHTML = await h.text();
  }
  if (footerHost) {
    const f = await fetch('/partials/footer.html'); footerHost.innerHTML = await f.text();
  }
  // After injection, wire up features
  wireTheme();
  wireSearch();
})();

// Theme toggle using bear button
function wireTheme(){
  const btn = document.querySelector('#theme-toggle');
  const root = document.documentElement;
  // Persist choice
  const saved = localStorage.getItem('theme');
  if (saved === 'light') root.classList.add('light');
  btn && btn.addEventListener('click', () => {
    root.classList.toggle('light');
    localStorage.setItem('theme', root.classList.contains('light') ? 'light' : 'dark');
  });
}

// Simple client-side search across declared tools
function wireSearch(){
  const input = document.querySelector('#site-search');
  if(!input) return;
  // Index of tools: {name, path, tags}
  const idx = window.BEARR_INDEX || [];
  const go = (q) => {
    q = q.trim().toLowerCase();
    if (!q) return;
    // naive: first match navigates, otherwise go to results page
    const first = idx.find(i => (i.name + ' ' + (i.tags||'')).toLowerCase().includes(q));
    if (first) location.href = first.path + (first.hash || '');
    else location.href = '/index.html#results?q=' + encodeURIComponent(q);
  };
  input.addEventListener('keydown', (e)=>{
    if(e.key==='Enter') go(input.value);
  });
}

window.BEARR_INDEX = [
  {name:'Wire Sizing Calculator', path:'/pages/electrical.html', hash:'#wire-sizing', tags:'awg nec ampacity copper aluminum'},
  {name:'Voltage Drop Calculator', path:'/pages/electrical.html', hash:'#voltage-drop', tags:'single-phase three-phase feeder branch'},
  {name:'Circuit Breaker Spec Sheet (app)', path:'/pages/documents.html', tags:'document app pdf'},
  {name:'Proposal (app)', path:'/pages/documents.html', tags:'proposal pdf app'},
  {name:'Civil Tools', path:'/pages/civil.html', tags:'concrete earthwork'},
  {name:'Structural Tools', path:'/pages/structural.html', tags:'steel foundation aisc'},
  {name:'Blog', path:'/pages/bonus.html', tags:'bonus articles'}
];