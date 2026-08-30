// Mobile menu
const burger = document.getElementById('burger');
const nav = document.getElementById('nav');

burger.addEventListener('click', () => {
  burger.classList.toggle('active');
  nav.classList.toggle('open');
  burger.setAttribute('aria-expanded', nav.classList.contains('open'));
});

nav.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    burger.classList.remove('active');
    nav.classList.remove('open');
    burger.setAttribute('aria-expanded', 'false');
  });
});

// Header scroll effect
const header = document.getElementById('header');
window.addEventListener('scroll', () => {
  header.classList.toggle('scrolled', window.scrollY > 50);
});

// Reviews slider
const track = document.getElementById('reviewsTrack');
const dotsContainer = document.getElementById('reviewsDots');
const cards = track.querySelectorAll('.review-card');
let currentSlide = 0;
let slidesPerView = 1;

function getSlidesPerView() {
  if (window.innerWidth >= 1100) return 3;
  if (window.innerWidth >= 769) return 2;
  return 1;
}

function getMaxSlide() {
  return Math.max(0, cards.length - slidesPerView);
}

function createDots() {
  dotsContainer.innerHTML = '';
  const totalDots = getMaxSlide() + 1;
  for (let i = 0; i < totalDots; i++) {
    const dot = document.createElement('button');
    dot.setAttribute('aria-label', `Відгук ${i + 1}`);
    if (i === currentSlide) dot.classList.add('active');
    dot.addEventListener('click', () => goToSlide(i));
    dotsContainer.appendChild(dot);
  }
}

function goToSlide(index) {
  currentSlide = Math.min(index, getMaxSlide());
  const cardWidth = cards[0].offsetWidth;
  const gap = 24;
  track.style.transform = `translateX(-${currentSlide * (cardWidth + gap)}px)`;
  dotsContainer.querySelectorAll('button').forEach((dot, i) => {
    dot.classList.toggle('active', i === currentSlide);
  });
}

function initSlider() {
  slidesPerView = getSlidesPerView();
  currentSlide = Math.min(currentSlide, getMaxSlide());
  createDots();
  goToSlide(currentSlide);
}

initSlider();
window.addEventListener('resize', initSlider);

// Auto-advance reviews
setInterval(() => {
  currentSlide = currentSlide >= getMaxSlide() ? 0 : currentSlide + 1;
  goToSlide(currentSlide);
}, 5000);
