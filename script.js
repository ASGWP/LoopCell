// Light / dark switch. Light is always the default; the page starts light on every load.
(function () {
  var root = document.documentElement;
  var sw = document.getElementById('theme-switch');
  if (!sw) return;
  function set(mode) {
    root.setAttribute('data-lc-theme', mode);
    sw.setAttribute('aria-checked', mode === 'dark' ? 'true' : 'false');
  }
  set('light');
  sw.addEventListener('click', function () {
    set(root.getAttribute('data-lc-theme') === 'dark' ? 'light' : 'dark');
  });
})();

// Mobile menu
const btn = document.querySelector('.menu-btn');
const menu = document.getElementById('menu');
btn.addEventListener('click', () => {
  const open = menu.classList.toggle('open');
  btn.setAttribute('aria-expanded', open);
});
menu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => menu.classList.remove('open')));

// Simulated live telemetry dashboard
const canvas = document.getElementById('chart');
const ctx = canvas.getContext('2d');
const data = Array.from({ length: 60 }, () => 48.2);
let t = 0;

function draw() {
  const w = canvas.width, h = canvas.height;
  ctx.clearRect(0, 0, w, h);
  const min = 47.2, max = 49.2;
  ctx.strokeStyle = 'rgba(255,255,255,.12)';
  ctx.lineWidth = 1;
  for (let i = 1; i < 4; i++) {
    ctx.beginPath(); ctx.moveTo(0, h * i / 4); ctx.lineTo(w, h * i / 4); ctx.stroke();
  }
  ctx.beginPath();
  data.forEach((v, i) => {
    const x = i / (data.length - 1) * w;
    const y = h - (v - min) / (max - min) * h;
    i ? ctx.lineTo(x, y) : ctx.moveTo(x, y);
  });
  ctx.strokeStyle = '#3ddc84';
  ctx.lineWidth = 2.5;
  ctx.stroke();
  ctx.lineTo(w, h); ctx.lineTo(0, h); ctx.closePath();
  ctx.fillStyle = 'rgba(61,220,132,.12)';
  ctx.fill();
}

function tick() {
  t += 1;
  const volt = 48.2 + Math.sin(t / 4) * 0.4 + (Math.random() - 0.5) * 0.25;
  const temp = 32.4 + Math.sin(t / 9) * 1.2 + (Math.random() - 0.5) * 0.4;
  data.push(volt); data.shift();
  document.getElementById('volt').textContent = volt.toFixed(1) + ' V';
  document.getElementById('temp').textContent = temp.toFixed(1) + ' \u00B0C';
  draw();
}
draw();
if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  setInterval(tick, 900);
}

// Contact form: opens the visitor's email app (no backend needed on GitHub Pages)
// TODO: replace with your real email address
const CONTACT_EMAIL = 'waselabdelrahman+loopcell@gmail.com';
document.getElementById('form').addEventListener('submit', e => {
  e.preventDefault();
  const f = new FormData(e.target);
  const body = [
    'Name: ' + f.get('name'),
    'Company/fleet: ' + f.get('company'),
    'Fleet size: ' + f.get('fleet'),
    'Email: ' + f.get('email'),
    '',
    f.get('message')
  ].join('\n');
  window.location.href = 'mailto:' + CONTACT_EMAIL +
    '?subject=' + encodeURIComponent('LoopCell pilot enquiry') +
    '&body=' + encodeURIComponent(body);
});
