// =======================
// Data (unchanged from original)
// =======================
const projectData = {
  "Expense Tracker": { desc: "An app that can help you to track your daily/weekly/monthly expenses.", link: "https://spentnest.vercel.app", repo: "https://github.com/stavanpathare/expense-tracker-frontend", tech: ["HTML","JS","CSS","Node.js","MongoDB"], img: "assets/images/project4.png" },
  "UniSummarizer": { desc: "An app that can help you to find answers of your university questions quickly.", link: "https://unisummarizer.netlify.app", repo: "https://github.com/stavanpathare/unisummarizer-frontend", tech: ["HTML","JS","CSS","Node.js","MongoDB"], img: "assets/images/project5.png" },
  "College Finder": { desc: "Tool to help students find suitable colleges.", link: "https://collegefind.netlify.app", repo: "https://github.com/stavanpathare/collegefind", tech: ["HTML","JS","CSS"], img: "assets/images/project2.png" },
  "Food IQ": { desc: "An app that can help you to Analyze the label of the products.", link: "https://foodiq.netlify.app", repo: "https://github.com/stavanpathare/foodiq-frontend", tech: ["HTML","JS","CSS"], img: "assets/images/project5.jpeg" },
  "Weather App": { desc: "A weather forecasting app with real-time data.", link: "https://humiweather.netlify.app", repo: "https://github.com/stavanpathare/weather", tech: ["HTML","JS","CSS"], img: "assets/images/project3.png" },
  "To-Do list": { desc: "An app that can help you to write your daily tasks.", link: "https://planitlist.netlify.app", repo: "https://github.com/stavanpathare/To-Do-list", tech: ["HTML","JS","CSS"], img: "assets/images/project1.png" },
  "College Items": { desc: "An app that can help you to find items lost in your college campus.", link: "https://founddesk.netlify.app", repo: "https://github.com/stavanpathare/collegeitem-frontend", tech: ["HTML","JS","CSS","Node.js","MongoDB"], img: "assets/images/project6.png" },
  "Nextralis": { desc: "A revolutionary app for seamless navigation.", link: "https://nextralis.netlify.app", repo: "https://github.com/stavanpathare/nextralis-frontend", tech: ["HTML","JS","CSS","Node.js","MongoDB"], img: "assets/images/project7.png" }
};

const certData = {
  "HTML": { label: "HTML", img: "assets/certificatesImg/cert_html.jpg", download: "assets/certificatesPdf/html.pdf" },
  "C++": { label: "C++", img: "assets/certificatesImg/cert_cpp.jpg", download: "assets/certificatesPdf/cpp.pdf" },
  "Github": { label: "GitHub", img: "assets/certificatesImg/github.png", download: "assets/certificatesPdf/GitHub.pdf" },
  "CSS": { label: "CSS", img: "assets/certificatesImg/cert_css.jpg", download: "assets/certificatesPdf/css.pdf" },
  "Ecommerce": { label: "E-commerce", img: "assets/certificatesImg/e-commerce.png", download: "assets/certificatesPdf/e-commerce.png" },
  "District1": { label: "Inter College Third Prize", img: "assets/certificatesImg/district1.png", download: "assets/certificatesPdf/district1.pdf" },
  "District2": { label: "Inter College Second Prize 1", img: "assets/certificatesImg/district2.jpeg", download: "assets/certificatesPdf/district2.pdf" },
  "District3": { label: "Inter College Second Prize 2", img: "assets/certificatesImg/district3.jpeg", download: "assets/certificatesPdf/district3.pdf" },
  "District4": { label: "Inter College First Prize 1", img: "assets/certificatesImg/district4.jpeg", download: "assets/certificatesPdf/district4.pdf" }
};

const $ = (id) => document.getElementById(id);
const COLORS = ['#6be0ff', '#8b6cff', '#ff9f6b'];

// =======================
// Render cards (keeps HTML small, data stays the single source of truth)
// =======================
function makeCard(title, sub, i, onClick) {
  const b = document.createElement('button');
  b.className = 'glass tilt card';
  b.style.setProperty('--c', COLORS[i % 3]);
  b.innerHTML = '<span class="dot"></span><h3></h3><p></p>';
  b.querySelector('h3').textContent = title;
  b.querySelector('p').textContent = sub;
  b.addEventListener('click', onClick);
  return b;
}
Object.entries(projectData).forEach(([name, d], i) =>
  $('projectGrid').appendChild(makeCard(name, d.tech.join(' · '), i, () => openProject(name))));
Object.entries(certData).forEach(([key, d], i) =>
  $('certGrid').appendChild(makeCard(d.label, 'View certificate', i, () => openCert(key))));

// =======================
// Modals
// =======================
let lastFocus = null;
function openModal(m) {
  lastFocus = document.activeElement;
  m.style.display = 'flex';
  m.style.animation = 'fadeIn .3s ease forwards';
  m.querySelector('.modal-content').style.animation = 'popIn .4s cubic-bezier(.2,.9,.3,1.2) forwards';
  document.body.style.overflow = 'hidden';
  m.querySelector('.close').focus({ preventScroll: true });
}
function closeModal(m) {
  if (m.style.display !== 'flex' || m.dataset.closing) return;
  m.dataset.closing = '1';
  m.style.animation = 'fadeOut .3s ease forwards';
  m.querySelector('.modal-content').style.animation = 'popOut .3s ease forwards';
  setTimeout(() => {
    m.style.display = 'none';
    m.style.animation = '';
    delete m.dataset.closing;
    if (![...document.querySelectorAll('.modal')].some(x => x.style.display === 'flex')) document.body.style.overflow = '';
    if (lastFocus && !m.dataset.skipFocus) lastFocus.focus({ preventScroll: true });
    delete m.dataset.skipFocus;
    if (m.dataset.goto) {
      const t = document.querySelector(m.dataset.goto);
      delete m.dataset.goto;
      if (t) t.scrollIntoView({ behavior: 'smooth' });
    }
  }, 300);
}
const modals = [$('modal'), $('projectModal'), $('certModal')];
modals.forEach(m => {
  m.querySelector('.close').addEventListener('click', () => closeModal(m));
  m.addEventListener('click', e => { if (e.target === m) closeModal(m); });
});
document.addEventListener('keydown', e => { if (e.key === 'Escape') modals.forEach(closeModal); });

$('journeyBtn').addEventListener('click', () => openModal($('modal')));
$('modal').querySelectorAll('.dest a').forEach(a => a.addEventListener('click', e => {
  e.preventDefault();
  $('modal').dataset.goto = a.getAttribute('href');
  $('modal').dataset.skipFocus = '1';
  closeModal($('modal'));
}));

function openProject(name) {
  const d = projectData[name];
  $('projectTitle').textContent = name;
  $('projectDesc').textContent = d.desc;
  $('projectLink').href = d.link || '#';
  $('projectRepo').href = d.repo || '#';
  $('projectRepo').style.display = d.repo ? 'inline-block' : 'none';
  $('projectImg').src = d.img;
  $('projectImg').alt = name + ' screenshot';
  $('projectTech').innerHTML = '';
  d.tech.forEach(t => {
    const s = document.createElement('span');
    s.className = 'tech-badge';
    s.textContent = t;
    $('projectTech').appendChild(s);
  });
  openModal($('projectModal'));
}
function openCert(key) {
  const d = certData[key];
  $('certTitle').textContent = d.label + ' Certificate';
  $('certImg').src = d.img;
  $('certImg').alt = d.label + ' certificate';
  $('certDownload').href = d.download;
  openModal($('certModal'));
}

// =======================
// Nav (mobile menu + footer year)
// =======================
const burger = $('burger'), menu = $('menu');
burger.addEventListener('click', () => {
  const open = menu.classList.toggle('open');
  burger.setAttribute('aria-expanded', open);
});
menu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
  menu.classList.remove('open');
  burger.setAttribute('aria-expanded', false);
}));
$('year').textContent = new Date().getFullYear();

// =======================
// Scroll reveal
// =======================
const io = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
}), { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach(el => io.observe(el));

// =======================
// 3D tilt on cards (mouse only) + hero planet follows pointer
// =======================
const fine = matchMedia('(hover:hover) and (pointer:fine)').matches;
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
if (fine && !calm) {
  document.addEventListener('pointermove', e => {
    const t = e.target.closest && e.target.closest('.tilt');
    if (t) {
      const r = t.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
      t.style.setProperty('--ty', (x * 14) + 'deg');
      t.style.setProperty('--tx', (-y * 14) + 'deg');
    }
    const s = $('system');
    s.style.setProperty('--rx', (e.clientX / innerWidth - .5) * 30);
    s.style.setProperty('--ry', -(e.clientY / innerHeight - .5) * 24);
  });
  document.addEventListener('pointerout', e => {
    const t = e.target.closest && e.target.closest('.tilt');
    if (t && !t.contains(e.relatedTarget)) { t.style.setProperty('--tx', '0deg'); t.style.setProperty('--ty', '0deg'); }
  });
}

// =======================
// 3D starfield: stars fly through depth; scrolling accelerates warp
// =======================
(function () {
  const c = $('space'), g = c.getContext('2d');
  let w, h, stars = [], speed = 0.4, target = 0.4, mx = 0, my = 0, lastY = scrollY;
  const dpr = Math.min(devicePixelRatio || 1, 2);
  function size() {
    w = c.width = innerWidth * dpr; h = c.height = innerHeight * dpr;
    const n = Math.min(380, Math.floor(innerWidth * innerHeight / 5500));
    stars = Array.from({ length: n }, () => spawn(true));
  }
  function spawn(any) {
    return { x: (Math.random() - .5) * 2, y: (Math.random() - .5) * 2, z: any ? Math.random() : 1, hue: Math.random() < .2 ? 270 : 195 };
  }
  addEventListener('resize', size);
  addEventListener('scroll', () => { target = Math.min(0.4 + Math.abs(scrollY - lastY) * 0.05, 5); lastY = scrollY; }, { passive: true });
  addEventListener('pointermove', e => { mx = e.clientX / innerWidth - .5; my = e.clientY / innerHeight - .5; });
  size();
  function frame() {
    speed += (target - speed) * .08; target += (0.4 - target) * .05;
    g.clearRect(0, 0, w, h);
    const cx = w / 2 - mx * 60 * dpr, cy = h / 2 - my * 60 * dpr, f = Math.max(w, h) * .6;
    for (const s of stars) {
      const pz = s.z;
      s.z -= speed * .004;
      if (s.z <= .02) Object.assign(s, spawn(false));
      const x = cx + s.x / s.z * f * .35, y = cy + s.y / s.z * f * .35;
      const px = cx + s.x / pz * f * .35, py = cy + s.y / pz * f * .35;
      if (x < 0 || x > w || y < 0 || y > h) { Object.assign(s, spawn(false)); continue; }
      const a = Math.min(1, (1 - s.z) * 1.4 + .15), r = (1 - s.z) * 1.8 * dpr + .3;
      g.strokeStyle = g.fillStyle = `hsla(${s.hue},90%,85%,${a})`;
      if (speed > 1.2) { g.lineWidth = r; g.beginPath(); g.moveTo(px, py); g.lineTo(x, y); g.stroke(); }
      else { g.beginPath(); g.arc(x, y, r, 0, 6.283); g.fill(); }
    }
    requestAnimationFrame(frame);
  }
  if (calm) { speed = 0; target = 0; frame = function () {}; size(); stars.forEach(s => { g.fillStyle = '#cfe8ff'; g.fillRect(w / 2 + s.x * w / 2, h / 2 + s.y * h / 2, dpr, dpr); }); }
  else frame();
})();
