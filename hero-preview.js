/* Shared reveal-on-scroll utility (sections 1 & 3) */
function revealOnScroll(el, className, threshold = 0.3){
  const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) { el.classList.add(className); io.disconnect(); }
    });
  }, { threshold });
  io.observe(el);
}

const stack = document.getElementById('stack');
revealOnScroll(stack, 'entered', 0.3);

function openStack(){ stack.classList.add('open'); stack.setAttribute('aria-expanded','true'); }
stack.addEventListener('mouseenter', openStack);
stack.addEventListener('focusin', openStack);
stack.addEventListener('click', openStack);

revealOnScroll(document.getElementById('ctaPanel'), 'revealed', 0.25);

/* SECTION 2 — Node-based workflow animation */
const svgNS = 'http://www.w3.org/2000/svg';
const wfCanvas = document.getElementById('wfCanvas');
const wfZoom   = document.getElementById('wfZoom');
const wfSvg    = document.getElementById('wfSvg');
const wfDots   = document.getElementById('wfDots');
const nodes    = ['n1','n2','n3','n4'].map(id => document.getElementById(id));

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

function centerOf(el){
  const r = el.getBoundingClientRect();
  const s = wfSvg.getBoundingClientRect();
  return { x: r.left - s.left + r.width / 2, y: r.top - s.top + r.height / 2 };
}

function showNode(el){ el.classList.add('show'); }

function setZoom(scale){
  wfZoom.style.transition = 'transform 900ms cubic-bezier(0.22,1,0.36,1)';
  wfZoom.style.transform = `scale(${scale})`;
}

function drawConnection(fromEl, toEl){
  return new Promise((resolve) => {
    const p1 = centerOf(fromEl);
    const p2 = centerOf(toEl);
    const dx = p2.x - p1.x, dy = p2.y - p1.y;
    const c1 = { x: p1.x + dx * 0.5, y: p1.y + dy * 0.15 };
    const c2 = { x: p1.x + dx * 0.5, y: p2.y - dy * 0.15 };
    const d = `M ${p1.x} ${p1.y} C ${c1.x} ${c1.y} ${c2.x} ${c2.y} ${p2.x} ${p2.y}`;

    const path = document.createElementNS(svgNS, 'path');
    path.setAttribute('d', d);
    path.setAttribute('class', 'wf-link');
    wfSvg.appendChild(path);

    const len = path.getTotalLength();
    path.style.strokeDasharray = len;
    path.style.strokeDashoffset = len;

    requestAnimationFrame(() => requestAnimationFrame(() => {
      path.style.transition = 'stroke-dashoffset 650ms cubic-bezier(0.65,0,0.35,1)';
      path.style.strokeDashoffset = '0';
    }));

    const dot = document.createElement('div');
    dot.className = 'wf-dot';
    dot.style.offsetPath = `path('${d}')`;
    wfDots.appendChild(dot);

    setTimeout(() => {
      dot.classList.add('active');

      [p1, p2].forEach((p) => {
        const anchor = document.createElement('div');
        anchor.className = 'wf-anchor';
        anchor.style.transform = `translate(${p.x}px, ${p.y}px)`;
        wfDots.appendChild(anchor);
      });

      resolve();
    }, 680);
  });
}

function resetScene(){
  wfSvg.innerHTML = '';
  wfDots.innerHTML = '';
  nodes.forEach((n) => n.classList.remove('show'));
  wfZoom.style.transition = 'none';
  wfZoom.style.opacity = '1';
  wfZoom.style.transform = 'scale(1)';
  void wfZoom.offsetWidth;
  wfZoom.style.transition = '';
}

async function fadeOutScene(){
  wfZoom.style.transition = 'opacity 600ms ease';
  wfZoom.style.opacity = '0';
  await sleep(600);
}

async function runWorkflowSequence(){
  resetScene();
  await sleep(400);

  showNode(nodes[0]);
  await sleep(700);

  await drawConnection(nodes[0], nodes[1]);
  setZoom(0.94);
  showNode(nodes[1]);
  await sleep(750);

  await drawConnection(nodes[1], nodes[2]);
  setZoom(0.9);
  showNode(nodes[2]);
  await sleep(750);

  await drawConnection(nodes[2], nodes[3]);
  setZoom(0.86);
  showNode(nodes[3]);

  await sleep(2200);
  await fadeOutScene();
  await sleep(300);

  runWorkflowSequence();
}

revealOnScroll(wfCanvas, 'wf-started', 0.2);
const wfObserver = new MutationObserver(() => {
  if (wfCanvas.classList.contains('wf-started')) {
    runWorkflowSequence();
    wfObserver.disconnect();
  }
});
wfObserver.observe(wfCanvas, { attributes: true });

/* SECTION 3 — UGC AD CAROUSEL */
const UGC_ADS = [
  { product: 'Daily Glow Serum',   caption: '"My skin literally glows now."',        cta: 'Shop Now →', video: 'https://assets.mixkit.co/videos/44541/44541-360.mp4' },
  { product: 'Hydro Boost Cream',  caption: '"Completely changed my routine."',       cta: 'Shop Now →', video: 'https://assets.mixkit.co/videos/809/809-360.mp4' },
  { product: 'Vitamin C Complex',  caption: '"Results in just two weeks — wow."',     cta: 'Shop Now →', video: 'https://assets.mixkit.co/videos/805/805-360.mp4' },
  { product: 'Night Repair Oil',   caption: '"Best investment I\'ve ever made."',     cta: 'Shop Now →', video: 'https://assets.mixkit.co/videos/50641/50641-360.mp4' },
  { product: 'Peptide Eye Cream',  caption: '"I\'m completely obsessed. 10/10."',     cta: 'Shop Now →', video: 'https://assets.mixkit.co/videos/49381/49381-360.mp4' },
  { product: 'Radiance Night Mask',caption: '"Wakes my skin up like nothing else."',  cta: 'Shop Now →', video: 'https://assets.mixkit.co/videos/52055/52055-360.mp4' },
];

const ugcCarousel = document.getElementById('ugcCarousel');
const ugcTrack    = document.getElementById('ugcTrack');
const ugcPrev     = document.getElementById('ugcPrev');
const ugcNext     = document.getElementById('ugcNext');

function buildCard(ad, index, total, hidden){
  const li = document.createElement('li');
  li.className = 'ugc-card';
  li.setAttribute('role', 'listitem');
  if (hidden) {
    li.setAttribute('aria-hidden', 'true');
  } else {
    li.setAttribute('aria-label', `Ad ${index + 1} of ${total}: ${ad.product}`);
  }
  li.innerHTML = `
    <div class="ugc-media">
      <video src="${ad.video}" muted loop playsinline preload="metadata" tabindex="-1"></video>
      <div class="vignette2"></div>
      <button class="ugc-mute" aria-label="Unmute ${ad.product} video" aria-pressed="false" ${hidden ? 'tabindex="-1"' : ''}>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M11 5 6 9H2v6h4l5 4V5zM23 9l-6 6M17 9l6 6"/></svg>
      </button>
    </div>
    <div class="ugc-info">
      <span class="ugc-product">${ad.product}</span>
      <span class="ugc-caption">${ad.caption}</span>
      <button class="ugc-cta" ${hidden ? 'tabindex="-1"' : ''}>${ad.cta}</button>
    </div>
  `;
  return li;
}

UGC_ADS.forEach((ad, i) => ugcTrack.appendChild(buildCard(ad, i, UGC_ADS.length, false)));
UGC_ADS.forEach((ad, i) => ugcTrack.appendChild(buildCard(ad, i, UGC_ADS.length, true)));

ugcTrack.querySelectorAll('.ugc-card').forEach((card) => {
  const video = card.querySelector('video');
  const muteBtn = card.querySelector('.ugc-mute');
  if (muteBtn) {
    muteBtn.addEventListener('click', () => {
      video.muted = !video.muted;
      muteBtn.setAttribute('aria-pressed', String(!video.muted));
    });
  }
});

const ugcPlaybackObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    const video = entry.target.querySelector('video');
    if (!video) return;
    if (entry.isIntersecting) video.play().catch(() => {});
    else video.pause();
  });
}, { root: ugcCarousel.querySelector('.ugc-viewport'), threshold: 0.25 });
ugcTrack.querySelectorAll('.ugc-card').forEach((card) => ugcPlaybackObserver.observe(card));

const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
const CARD_STEP = 208;
const SET_WIDTH = CARD_STEP * UGC_ADS.length;
let ugcPos = 0;
let ugcPaused = reduceMotion;
let ugcTweening = false;
const DRIFT_SPEED = 1.3;

function applyUgcTransform(){ ugcTrack.style.transform = `translateX(${ugcPos}px)`; }

function ugcTick(){
  if (!ugcPaused && !ugcTweening) {
    ugcPos -= DRIFT_SPEED;
    if (ugcPos <= -SET_WIDTH) ugcPos += SET_WIDTH;
    applyUgcTransform();
  }
  requestAnimationFrame(ugcTick);
}
requestAnimationFrame(ugcTick);

function ugcJump(direction){
  if (ugcTweening) return;
  ugcTweening = true;
  const start = ugcPos;
  let target = ugcPos - direction * CARD_STEP;
  const t0 = performance.now();
  const duration = reduceMotion ? 1 : 420;

  function step(now){
    const t = Math.min((now - t0) / duration, 1);
    const eased = 1 - Math.pow(1 - t, 3);
    ugcPos = start + (target - start) * eased;
    if (ugcPos <= -SET_WIDTH) { ugcPos += SET_WIDTH; target -= SET_WIDTH; }
    applyUgcTransform();
    if (t < 1) requestAnimationFrame(step);
    else ugcTweening = false;
  }
  requestAnimationFrame(step);
}

ugcPrev.addEventListener('click', () => ugcJump(-1));
ugcNext.addEventListener('click', () => ugcJump(1));

ugcCarousel.addEventListener('mouseenter', () => { ugcPaused = true; });
ugcCarousel.addEventListener('mouseleave', () => { ugcPaused = reduceMotion; });
ugcCarousel.addEventListener('focusin', () => { ugcPaused = true; });
ugcCarousel.addEventListener('focusout', (e) => {
  if (!ugcCarousel.contains(e.relatedTarget)) ugcPaused = reduceMotion;
});

ugcCarousel.addEventListener('keydown', (e) => {
  if (e.key === 'ArrowRight') { e.preventDefault(); ugcJump(1); }
  if (e.key === 'ArrowLeft')  { e.preventDefault(); ugcJump(-1); }
});

document.addEventListener('DOMContentLoaded', () => {
  const videos = document.querySelectorAll('#stack video');

  videos.forEach((video) => {
    // Explicitly set muted to satisfy browser autoplay policies
    video.muted = true;
    
    // Play promise handler to catch autoplay rejections gracefully
    const playPromise = video.play();
    if (playPromise !== undefined) {
      playPromise.catch((error) => {
        console.warn('Autoplay prevented by browser:', error);
      });
    }
  });
});
