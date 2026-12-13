document.documentElement.classList.add('js');
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;

const burger = document.getElementById('burger');
const setMenu = open => { document.body.classList.toggle('open', open); burger.setAttribute('aria-expanded', open); };
burger.addEventListener('click', () => setMenu(!document.body.classList.contains('open')));
document.querySelectorAll('#menu a').forEach(a => a.addEventListener('click', () => setMenu(false)));
const cv = document.getElementById('cv');
document.querySelectorAll('[data-cv]').forEach(b => b.addEventListener('click', () => { setMenu(false); cv.showModal(); }));
document.getElementById('close').addEventListener('click', () => cv.close());
cv.addEventListener('click', e => { if (e.target === cv) cv.close(); });

const watcher = new IntersectionObserver(entries => entries.forEach(e => {
  if (e.intersectionRatio > 0.12) e.target.classList.add('in');
  else if (!e.isIntersecting) e.target.classList.remove('in');
}), { threshold: [0, 0.15] });
document.querySelectorAll('.reveal').forEach(el => watcher.observe(el));

const typed = document.getElementById('typed');
const phrases = [
  'Je développe avec Java et Spring Boot.',
  'Je bâtis des backends clairs et robustes.',
  'Je modélise des données bien organisées.',
  'Je livre avec Docker et Git.',
  "J'apprends vite et je partage ce que j'apprends.",
  'Je suis prêt à rejoindre votre équipe.',
];
if (!calm) {
  let index = 0, size = 0, erasing = false;
  const type = () => {
    size += erasing ? -1 : 1;
    typed.textContent = phrases[index].slice(0, size);
    let delay = erasing ? 30 : 65;
    if (!erasing && size === phrases[index].length) { erasing = true; delay = 2200; }
    else if (erasing && size === 0) { erasing = false; index = (index + 1) % phrases.length; delay = 400; }
    setTimeout(type, delay);
  };
  typed.textContent = '';
  setTimeout(type, 600);
}

const canvas = document.getElementById('waves');
const ctx = canvas.getContext('2d');
let w, h;
const resize = () => {
  const nw = Math.ceil(canvas.clientWidth / 2), nh = Math.ceil(canvas.clientHeight / 2);
  if (nw !== w || nh !== h) { w = canvas.width = nw; h = canvas.height = nh; }
};
const gap = matchMedia('(pointer: coarse)').matches ? 32 : 0;let last = 0;
const layers = [
  { y: .30, amp: .10, len: 1.3, speed: .16, color: '76,29,149', alpha: .42 },
  { y: .47, amp: .13, len: 1.0, speed: -.12, color: '109,40,217', alpha: .34 },
  { y: .63, amp: .09, len: 1.6, speed: .22, color: '139,92,246', alpha: .26 },
  { y: .80, amp: .11, len: 1.1, speed: -.18, color: '88,28,135', alpha: .5 },
];
const draw = time => {
  if (!calm && time - last < gap) { requestAnimationFrame(draw); return; }
  last = time;
  const t = time / 1000, shift = scrollY / 2400;
  ctx.clearRect(0, 0, w, h);
  for (const [i, l] of layers.entries()) {
    const wave = x => h * (l.y + l.amp * Math.sin((x / Math.max(w, h * 1.4)) * l.len * 6.283 + t * l.speed * 4 + i * 2 + shift * 6)
      + l.amp * .45 * Math.sin((x / Math.max(w, h * 1.4)) * l.len * 13 - t * l.speed * 6 + i));
    ctx.beginPath();
    ctx.moveTo(0, h);
    for (let x = 0; x <= w + 8; x += 8) ctx.lineTo(x, wave(x));
    ctx.lineTo(w, h);
    ctx.closePath();
    const fill = ctx.createLinearGradient(0, h * (l.y - l.amp), 0, h);
    fill.addColorStop(0, `rgba(${l.color},${l.alpha})`);
    fill.addColorStop(1, 'rgba(5,3,10,0)');
    ctx.fillStyle = fill;
    ctx.fill();
    ctx.beginPath();
    for (let x = 0; x <= w + 8; x += 8) ctx.lineTo(x, wave(x));
    ctx.strokeStyle = `rgba(167,139,250,${l.alpha})`;
    ctx.stroke();
  }
  if (!calm) requestAnimationFrame(draw);
};
addEventListener('resize', () => { resize(); if (calm) draw(0); });
resize();
requestAnimationFrame(draw);
