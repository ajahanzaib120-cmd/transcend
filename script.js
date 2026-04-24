/* --- Navbar scroll effect --- */
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 60);
});

/* --- Sidebar open / close --- */
const menuToggle  = document.getElementById('menuToggle');
const sidebar     = document.getElementById('sidebar');
const sidebarClose= document.getElementById('sidebarClose');
const overlayBg   = document.getElementById('overlayBg');

function openSidebar()  { sidebar.classList.add('open'); overlayBg.classList.add('show'); document.body.style.overflow = 'hidden'; }
function closeSidebar() { sidebar.classList.remove('open'); overlayBg.classList.remove('show'); document.body.style.overflow = ''; }

menuToggle.addEventListener('click', openSidebar);
sidebarClose.addEventListener('click', closeSidebar);
overlayBg.addEventListener('click', closeSidebar);

/* Close sidebar on nav link click */
sidebar.querySelectorAll('a').forEach(a => a.addEventListener('click', closeSidebar));

/* --- Scroll reveal --- */
const reveals = document.querySelectorAll('.reveal');
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
reveals.forEach(el => revealObserver.observe(el));

/* --- Stats counter animation --- */
const counts = document.querySelectorAll('.count');
let counted = false;
const statsSection = document.querySelector('.stats-section');

const statsObserver = new IntersectionObserver((entries) => {
  if (entries[0].isIntersecting && !counted) {
    counted = true;
    counts.forEach(counter => {
      const target = +counter.dataset.target;
      const duration = 1800;
      const step = target / (duration / 16);
      let current = 0;
      const timer = setInterval(() => {
        current += step;
        if (current >= target) { counter.textContent = target; clearInterval(timer); }
        else counter.textContent = Math.floor(current);
      }, 16);
    });
  }
}, { threshold: 0.3 });
statsObserver.observe(statsSection);

/* --- Dots / Testimonial Slider --- */
const slides = document.querySelectorAll('.testimonial-slide');
const dotBtns = document.querySelectorAll('.dot[data-slide]');

function goToSlide(index) {
  slides.forEach(s => s.classList.remove('active'));
  dotBtns.forEach(d => d.classList.remove('active'));
  slides[index].classList.add('active');
  dotBtns[index].classList.add('active');
}

dotBtns.forEach(dot => {
  dot.addEventListener('click', () => goToSlide(+dot.dataset.slide));
});