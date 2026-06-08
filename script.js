// ===== DESIGN 1 JS =====

// Tag cloud data
const tags = [
  'Norris Electronics','Vertiv Systems','Rack Installation',
  'Asset Tracking','Site Commissioning','Client Communication',
  'Problem Solving','Industrial Electronics','Data Centre','Service Engineer'
];

// Render tag cloud
const tagCloud = document.getElementById('tagCloud');
tags.forEach((t, i) => {
  const el = document.createElement('span');
  el.className = 'tag';
  el.textContent = t;
  el.style.animationDelay = `${i * 0.08}s`;
  tagCloud.appendChild(el);
});

// Skills data
const skills = [
  { name: 'Norris Installation', icon: '⚡', level: 95 },
  { name: 'Vertiv Systems', icon: '🖥', level: 90 },
  { name: 'Rack & Stack', icon: '🗄', level: 92 },
  { name: 'Asset Tracking', icon: '📍', level: 88 },
  { name: 'Client Communication', icon: '💬', level: 95 },
  { name: 'Problem Solving', icon: '🔧', level: 93 },
];

const grid = document.getElementById('skillsGrid');
skills.forEach(s => {
  const card = document.createElement('div');
  card.className = 'skill-card reveal';
  card.innerHTML = `
    <div class="sk-icon">${s.icon}</div>
    <div class="sk-name">${s.name}</div>
    <div class="sk-bar-bg"><div class="sk-bar" data-level="${s.level}" style="width:0%"></div></div>
  `;
  grid.appendChild(card);
});

// Intersection Observer for reveals + skill bars
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      // Animate skill bar if present
      const bar = entry.target.querySelector('.sk-bar');
      if (bar) {
        setTimeout(() => {
          bar.style.width = bar.dataset.level + '%';
        }, 200);
      }
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });

document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

// Nav active highlight on scroll
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-links a');

window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(sec => {
    if (window.scrollY >= sec.offsetTop - 120) current = sec.id;
  });
  navLinks.forEach(link => {
    link.style.color = link.getAttribute('href') === '#' + current ? 'var(--blue)' : '';
  });
});
const lenis = new Lenis({
  duration:1.2,
  smoothWheel:true
});

function raf(time){
  lenis.raf(time);
  requestAnimationFrame(raf);
}

requestAnimationFrame(raf);
