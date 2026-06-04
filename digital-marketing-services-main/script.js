// ---- Mobile nav ----
const toggle = document.querySelector('.nav__toggle');
const menu = document.querySelector('.nav__menu');
toggle?.addEventListener('click', () => {
  const open = menu.classList.toggle('open');
  toggle.setAttribute('aria-expanded', open);
});
menu?.querySelectorAll('a').forEach(a => a.addEventListener('click', () => menu.classList.remove('open')));

// ---- Generic slider (responsive, arrows, dots, autoplay, swipe) ----
function initSlider(root, { autoplay = 0 } = {}) {
  const track = root.querySelector('.slider__track');
  const slides = Array.from(track.children);
  const prev = root.querySelector('.slider__arrow--prev');
  const next = root.querySelector('.slider__arrow--next');
  const dotsWrap = root.querySelector('.slider__dots');
  let index = 0, timer = null;

  const perView = () => {
    const w = window.innerWidth;
    if (root.dataset.slider === 'quotes') return 1;
    if (w <= 760) return 1;
    if (w <= 980) return 2;
    return 3;
  };
  const maxIndex = () => Math.max(0, slides.length - perView());

  function buildDots() {
    dotsWrap.innerHTML = '';
    for (let i = 0; i <= maxIndex(); i++) {
      const b = document.createElement('button');
      b.setAttribute('role', 'tab');
      b.setAttribute('aria-label', `Slide ${i + 1}`);
      b.addEventListener('click', () => go(i));
      dotsWrap.appendChild(b);
    }
  }
  function render() {
    const slideW = 100 / perView();
    track.style.transform = `translateX(-${index * slideW}%)`;
    dotsWrap.querySelectorAll('button').forEach((d, i) => d.classList.toggle('is-active', i === index));
  }
  function go(i) {
    index = Math.min(Math.max(i, 0), maxIndex());
    render();
  }
  function step(dir) {
    index += dir;
    if (index > maxIndex()) index = 0;
    if (index < 0) index = maxIndex();
    render();
  }
  prev?.addEventListener('click', () => { step(-1); restart(); });
  next?.addEventListener('click', () => { step(1); restart(); });

  // swipe
  let startX = 0, dragging = false;
  const vp = root.querySelector('.slider__viewport');
  vp.addEventListener('touchstart', e => { startX = e.touches[0].clientX; dragging = true; }, { passive: true });
  vp.addEventListener('touchend', e => {
    if (!dragging) return;
    const dx = e.changedTouches[0].clientX - startX;
    if (Math.abs(dx) > 40) step(dx < 0 ? 1 : -1);
    dragging = false; restart();
  });

  function restart() { if (!autoplay) return; clearInterval(timer); timer = setInterval(() => step(1), autoplay); }
  function rebuild() { if (index > maxIndex()) index = maxIndex(); buildDots(); render(); }
  window.addEventListener('resize', rebuild);

  buildDots(); render(); restart();
}
document.querySelectorAll('[data-slider="services"]').forEach(s => initSlider(s, { autoplay: 5000 }));
document.querySelectorAll('[data-slider="quotes"]').forEach(s => initSlider(s, { autoplay: 6000 }));

// ---- Plan buy buttons -> prefill form ----
document.querySelectorAll('[data-plan]').forEach(btn => {
  btn.addEventListener('click', () => {
    const sel = document.getElementById('plan');
    if (sel) sel.value = btn.dataset.plan;
  });
});

// ---- Inquiry form validation ----
const form = document.getElementById('inquiry-form');
form?.addEventListener('submit', e => {
  e.preventDefault();
  let ok = true;
  const setErr = (id, msg) => {
    const field = document.getElementById(id).closest('.field');
    field.classList.toggle('invalid', !!msg);
    field.querySelector('.error').textContent = msg || '';
    if (msg) ok = false;
  };
  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  const msg = document.getElementById('message').value.trim();
  setErr('name', name ? '' : 'Please enter your name');
  setErr('email', /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ? '' : 'Enter a valid email');
  setErr('message', msg ? '' : 'Tell us a bit about your goals');
  if (!ok) return;
  form.querySelector('.form__success').hidden = false;
  form.reset();
});

// ---- Reveal on scroll ----
const io = new IntersectionObserver(entries => {
  entries.forEach(en => { if (en.isIntersecting) { en.target.style.opacity = 1; en.target.style.transform = 'none'; io.unobserve(en.target); } });
}, { threshold: .12 });
document.querySelectorAll('.section__head, .pain, .vcard, .plan, .result, .service').forEach(el => {
  el.style.opacity = 0; el.style.transform = 'translateY(18px)'; el.style.transition = 'opacity .6s ease, transform .6s ease';
  io.observe(el);
});
