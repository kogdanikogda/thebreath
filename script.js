var TData = [
  { q: "I came expecting a yoga class. I left having remembered something about myself I had forgotten existed.", name: "Arjun M.", loc: "Mumbai, India", tag: "Private session", av: "A", color: "#5A6950" },
  { q: "There is something rare about the way Nafisa holds space. You feel seen — not performed at.", name: "Sara K.", loc: "Berlin, Germany", tag: "Group class", av: "S", color: "#7D8C72" },
  { q: "I walked in carrying the weight of the week. I walked out feeling like I had finally exhaled.", name: "Lena R.", loc: "Amsterdam, Netherlands", tag: "Breathwork", av: "L", color: "#6B7A60" },
  { q: "The breathwork sessions unlocked something I did not know was locked. I left lighter than I have felt in years.", name: "Priya N.", loc: "Bangalore, India", tag: "Breathwork", av: "P", color: "#5A6950" },
  { q: "I have practiced yoga for years. This is the first teacher who made me feel like the practice was actually mine.", name: "Marco T.", loc: "Milan, Italy", tag: "Private session", av: "M", color: "#7D8C72" },
  { q: "Nafisa holds the room with a warmth that is impossible to manufacture. You feel it the moment you walk in.", name: "Jamie O.", loc: "London, UK", tag: "Workshop", av: "J", color: "#6B7A60" }
];

/* ── NAV SCROLL BEHAVIOUR ── */
(function(){
  var nav       = document.getElementById('main-nav');
  var lastY     = 0;
  var heroH     = 0;

  function getHeroH() {
    var hero = document.querySelector('.hero');
    heroH = hero ? hero.offsetHeight : window.innerHeight;
  }
  getHeroH();
  window.addEventListener('resize', getHeroH);

  window.addEventListener('scroll', function(){
    var y   = window.scrollY;
    var dir = y > lastY ? 'down' : 'up';
    lastY   = y;

    if (y < heroH * 0.15) {
      /* near top — transparent over hero */
      nav.className = 'nav--hero';
    } else if (dir === 'down') {
      /* scrolling down — slide out */
      nav.className = 'nav--hidden';
    } else {
      /* scrolling up — slide in solid */
      nav.className = 'nav--solid';
    }
  }, { passive: true });
})();

/* ── VARIANT B ── */
var vbIdx = 0;
(function(){
  var track = document.getElementById('vb-track');
  var prog  = document.getElementById('vb-prog');

  TData.forEach(function(d){
    track.innerHTML +=
      '<div style="flex:0 0 calc(50% - 8px);background:#312C30;border:1px solid #3E383C;padding:32px 28px 26px;display:flex;flex-direction:column;gap:14px;min-height:240px;">'
      +'<span style="font-family:var(--serif);font-size:2.6rem;line-height:1;color:#3E383C;font-weight:300;margin-bottom:-4px;display:block;">"</span>'
      +'<p style="font-family:var(--serif);font-size:1em;font-style:italic;font-weight:300;color:#F0EDE8;line-height:1.65;flex-grow:1;">'+d.q+'</p>'
      +'<span style="font-size:0.58em;letter-spacing:0.1em;text-transform:uppercase;padding:4px 11px;border:1px solid #3E383C;color:#8F887F;align-self:flex-start;">'+d.tag+'</span>'
      +'<div style="display:flex;align-items:center;gap:12px;padding-top:16px;border-top:1px solid #3E383C;margin-top:auto;">'
        +'<div style="width:36px;height:36px;border-radius:50%;background:'+d.color+';display:flex;align-items:center;justify-content:center;font-family:var(--serif);font-size:0.9em;color:#FDFCFA;flex-shrink:0;">'+d.av+'</div>'
        +'<div>'
          +'<p style="font-size:0.78em;font-weight:500;color:#F0EDE8;line-height:1.3;">'+d.name+'</p>'
          +'<p style="font-size:0.68em;color:#8F887F;margin-top:2px;">'+d.loc+'</p>'
        +'</div>'
      +'</div>'
    +'</div>';
  });

  /* one bar per slide */
  TData.forEach(function(_,i){
    var p = document.createElement('div');
    p.style.cssText = 'height:2px;flex:1;border-radius:1px;transition:background 0.25s;background:'+(i===0?'#9BB088':'#3E383C');
    prog.appendChild(p);
  });
})();

function vbMov(dir){
  vbIdx = Math.max(0, Math.min(TData.length - 2, vbIdx + dir));
  var wrap  = document.getElementById('vb-track').parentElement;
  var cardW = (wrap.offsetWidth - 16) / 2;
  document.getElementById('vb-track').style.transform = 'translateX(-' + (vbIdx * (cardW + 16)) + 'px)';
  document.getElementById('vb-counter').textContent = (vbIdx + 1) + ' / ' + TData.length;
  var bars = document.getElementById('vb-prog').children;
  for(var i = 0; i < bars.length; i++)
    bars[i].style.background = i === vbIdx ? '#9BB088' : '#3E383C';
}

  const fabMain    = document.getElementById('fabMain');
  const iconChat   = `<svg class="icon-chat" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M21 15C21 15.5304 20.7893 16.0391 20.4142 16.4142C20.0391 16.7893 19.5304 17 19 17H7L3 21V5C3 4.46957 3.21071 3.96086 3.58579 3.58579C3.96086 3.21071 4.46957 3 5 3H19C19.5304 3 20.0391 3.21071 20.4142 3.58579C20.7893 3.96086 21 4.46957 21 5V15Z" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
    <line x1="8" y1="9" x2="16" y2="9" stroke="white" stroke-width="1.75" stroke-linecap="round"/>
    <line x1="8" y1="13" x2="13" y2="13" stroke="white" stroke-width="1.75" stroke-linecap="round"/>
  </svg>`;
  const iconClose  = `<svg class="icon-close" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <line x1="18" y1="6" x2="6" y2="18" stroke="white" stroke-width="2" stroke-linecap="round"/>
    <line x1="6" y1="6" x2="18" y2="18" stroke="white" stroke-width="2" stroke-linecap="round"/>
  </svg>`;

  function openFab() {
    fabOptions.classList.add('open');
    fabMain.classList.add('open');
    fabMain.setAttribute('aria-expanded', 'true');
    fabOptions.setAttribute('aria-hidden', 'false');
    fabMain.innerHTML = iconClose;
  }

  function closeFab() {
    fabOptions.classList.remove('open');
    fabMain.classList.remove('open');
    fabMain.setAttribute('aria-expanded', 'false');
    fabOptions.setAttribute('aria-hidden', 'true');
    fabMain.innerHTML = iconChat;
  }

  fabMain.addEventListener('click', (e) => {
    e.stopPropagation();
    fabOptions.classList.contains('open') ? closeFab() : openFab();
  });

  document.addEventListener('click', (e) => {
    if (!e.target.closest('.fab-wrap')) closeFab();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeFab();
  });