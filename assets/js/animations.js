/* =====================================================
   THE FUTURE ACADEMY SINJHORO — ANIMATIONS JS
   Scroll reveal, floating hero icons, button ripple
   ===================================================== */

document.addEventListener('DOMContentLoaded', function () {

  /* ===== Hero floating icons ===== */
  const particlesWrap = document.getElementById('heroParticles');
  if (particlesWrap) {
    const iconsPool = ['fa-book-open', 'fa-graduation-cap', 'fa-bus-simple', 'fa-flask', 'fa-futbol', 'fa-laptop'];
    iconsPool.forEach((cls, i) => {
      const el = document.createElement('i');
      el.className = 'fa-solid ' + cls + ' float-icon';
      el.style.fontSize = (20 + Math.random() * 22) + 'px';
      el.style.left = (Math.random() * 90 + 3) + '%';
      el.style.top = (Math.random() * 80 + 5) + '%';
      el.style.animationDuration = (6 + Math.random() * 5) + 's';
      el.style.animationDelay = (i * 0.5) + 's';
      particlesWrap.appendChild(el);
    });
  }

  /* ===== Scroll reveal ===== */
  const revealEls = document.querySelectorAll('.reveal');
  if (revealEls.length) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach(entry => { if (entry.isIntersecting) { entry.target.classList.add('in'); io.unobserve(entry.target); } });
    }, { threshold: 0.15 });
    revealEls.forEach(el => io.observe(el));
  }

  /* ===== Button ripple ===== */
  document.querySelectorAll('.btn').forEach(btn => {
    btn.addEventListener('click', function (e) {
      const circle = document.createElement('span');
      const rect = this.getBoundingClientRect();
      const size = Math.max(rect.width, rect.height);
      circle.style.width = circle.style.height = size + 'px';
      circle.style.left = (e.clientX - rect.left - size / 2) + 'px';
      circle.style.top = (e.clientY - rect.top - size / 2) + 'px';
      circle.classList.add('ripple');
      this.style.position = this.style.position || 'relative';
      this.style.overflow = 'hidden';
      this.appendChild(circle);
      setTimeout(() => circle.remove(), 650);
    });
  });

  /* ===== Mouse parallax on hero (subtle) ===== */
  const hero = document.querySelector('.hero-light');
  if (hero) {
    hero.addEventListener('mousemove', (e) => {
      const x = (e.clientX / window.innerWidth - 0.5) * 10;
      const y = (e.clientY / window.innerHeight - 0.5) * 10;
      const photo = hero.querySelector('.hero-photo-wrap');
      if (photo) photo.style.transform = `translate(${x * 0.4}px, ${y * 0.4}px)`;
    });
  }

});
