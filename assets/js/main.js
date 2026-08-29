/* =====================================================
   THE FUTURE ACADEMY SINJHORO — MAIN JS
   Navigation, forms, sliders, filters, lightbox, counters
   ===================================================== */

document.addEventListener('DOMContentLoaded', function () {

  /* Loader removed per request — site renders instantly, no preloader */

  /* ===== Scroll progress + nav solid state ===== */
  const nav = document.getElementById('siteNav');
  const progressBar = document.getElementById('scrollProgress');
  function onScroll() {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    if (progressBar) progressBar.style.width = (docHeight > 0 ? (scrollTop / docHeight * 100) : 0) + '%';
    if (nav && !nav.classList.contains('inner')) {
      if (scrollTop > 60) { nav.classList.add('solid'); } else { nav.classList.remove('solid'); }
    }
  }
  window.addEventListener('scroll', onScroll);
  onScroll();

  /* ===== Mobile nav ===== */
  const navToggle = document.getElementById('navToggle');
  const navLinks = document.getElementById('navLinks');
  if (navToggle && navLinks) {
    navToggle.addEventListener('click', () => navLinks.classList.toggle('open'));
    navLinks.querySelectorAll('a').forEach(a => a.addEventListener('click', () => navLinks.classList.remove('open')));
  }

  /* ===== Tier bar fill on view ===== */
  const bars = document.querySelectorAll('.bar-fill');
  if (bars.length) {
    const barIO = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) { entry.target.style.width = entry.target.dataset.fill + '%'; barIO.unobserve(entry.target); }
      });
    }, { threshold: 0.4 });
    bars.forEach(b => barIO.observe(b));
  }

  /* ===== Animated counters ===== */
  const counterTargets = document.querySelectorAll('[data-target]');
  if (counterTargets.length) {
    const counterIO = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const el = entry.target;
          const target = +el.dataset.target;
          let cur = 0;
          const step = Math.max(1, Math.ceil(target / 60));
          const tick = () => {
            cur += step;
            if (cur >= target) { el.textContent = target; } else { el.textContent = cur; requestAnimationFrame(tick); }
          };
          tick();
          counterIO.unobserve(el);
        }
      });
    }, { threshold: 0.5 });
    counterTargets.forEach(el => counterIO.observe(el));
  }

  /* ===== Gallery filter ===== */
  const filters = document.querySelectorAll('.g-filter');
  const gItems = document.querySelectorAll('.g-item');
  if (filters.length) {
    filters.forEach(f => f.addEventListener('click', () => {
      filters.forEach(x => x.classList.remove('active'));
      f.classList.add('active');
      const cat = f.dataset.filter;
      gItems.forEach(item => {
        item.style.display = (cat === 'all' || item.dataset.cat === cat) ? 'block' : 'none';
      });
    }));
  }

  /* ===== Lightbox ===== */
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightboxImg');
  if (lightbox && lightboxImg) {
    gItems.forEach(item => item.addEventListener('click', () => {
      lightboxImg.src = item.querySelector('img').src;
      lightbox.classList.add('open');
    }));
    const closeBtn = document.getElementById('lightboxClose');
    if (closeBtn) closeBtn.addEventListener('click', () => lightbox.classList.remove('open'));
    lightbox.addEventListener('click', (e) => { if (e.target === lightbox) lightbox.classList.remove('open'); });
  }

  /* ===== Testimonial slider ===== */
  const tSlides = document.getElementById('tSlides');
  if (tSlides) {
    const slideCount = document.querySelectorAll('.t-slide').length;
    const tDotsWrap = document.getElementById('tDots');
    let tIndex = 0;
    for (let i = 0; i < slideCount; i++) {
      const dot = document.createElement('div');
      dot.className = 't-dot' + (i === 0 ? ' active' : '');
      dot.addEventListener('click', () => goTo(i));
      tDotsWrap.appendChild(dot);
    }
    function goTo(i) {
      tIndex = (i + slideCount) % slideCount;
      tSlides.style.transform = `translateX(-${tIndex * 100}%)`;
      document.querySelectorAll('.t-dot').forEach((d, idx) => d.classList.toggle('active', idx === tIndex));
    }
    const prevBtn = document.getElementById('tPrev');
    const nextBtn = document.getElementById('tNext');
    if (prevBtn) prevBtn.addEventListener('click', () => goTo(tIndex - 1));
    if (nextBtn) nextBtn.addEventListener('click', () => goTo(tIndex + 1));
    setInterval(() => goTo(tIndex + 1), 5500);
  }

  /* ===== Back to top button ===== */
  const backToTop = document.getElementById('backToTop');
  if (backToTop) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 500) backToTop.classList.add('show');
      else backToTop.classList.remove('show');
    });
    backToTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
  }

  /* ===== Flip cards — tap support for touch devices ===== */
  document.querySelectorAll('.flip-card').forEach(card => {
    card.addEventListener('click', () => card.classList.toggle('is-flipped'));
  });

  /* ===== Video intro (YouTube facade) — loads iframe only on click ===== */
  const videoWrap = document.getElementById('videoWrap');
  const videoPlayBtn = document.getElementById('videoPlayBtn');
  const videoTint = document.getElementById('videoTint');
  if (videoWrap && videoPlayBtn) {
    videoPlayBtn.addEventListener('click', () => {
      const videoId = videoWrap.dataset.videoId || 'YOUR_VIDEO_ID';
      const iframe = document.createElement('iframe');
      iframe.width = '100%';
      iframe.height = '100%';
      iframe.src = `https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0`;
      iframe.title = 'The Future Academy Sinjhoro — Introduction Video';
      iframe.frameBorder = '0';
      iframe.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture';
      iframe.allowFullscreen = true;
      videoWrap.innerHTML = '';
      videoWrap.appendChild(iframe);
    });
  }

  /* ===== Form handling (no backend — front-end confirmation only) ===== */
  document.querySelectorAll('form[data-form]').forEach(form => {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      const btn = this.querySelector('.form-submit');
      if (btn) {
        const original = btn.innerHTML;
        btn.innerHTML = '<i class="fa-solid fa-circle-check"></i> Thank you! We will contact you soon.';
        btn.style.pointerEvents = 'none';
        setTimeout(() => { btn.innerHTML = original; btn.style.pointerEvents = 'auto'; this.reset(); }, 3500);
      }
    });
  });

});
/* ===== images opening code (no backend — front-end confirmation only) ===== */
document.querySelectorAll('.orbit-item-inner img').forEach(img => {
  img.onclick = () => window.open(img.src, '_blank');
});
/* ===== video frame use(no backend — front-end confirmation only) ===== */
const videoPopup = document.getElementById("videoPopup");
const introVideo = document.getElementById("introVideo");
const videoPlayBtn = document.getElementById("videoPlayBtn");
const videoCloseBtn = document.getElementById("videoCloseBtn");

// Open Video
videoPlayBtn.addEventListener("click", function () {
  videoPopup.classList.add("active");

  introVideo.currentTime = 0;
  introVideo.play();
});

// Close Video
videoCloseBtn.addEventListener("click", function () {
  closeIntroVideo();
});

// Click outside video to close
videoPopup.addEventListener("click", function (e) {
  if (e.target === videoPopup) {
    closeIntroVideo();
  }
});

// Close function
function closeIntroVideo() {
  introVideo.pause();
  introVideo.currentTime = 0;
  videoPopup.classList.remove("active");
}

// ESC key se bhi close
document.addEventListener("keydown", function (e) {
  if (e.key === "Escape" && videoPopup.classList.contains("active")) {
    closeIntroVideo();
  }
});


/* ==================== GALLERY FILTER ==================== */
document.querySelectorAll('.g-filter').forEach(button => {

  button.addEventListener('click', () => {

    // Remove active class from all buttons
    document.querySelectorAll('.g-filter')
      .forEach(btn => btn.classList.remove('active'));

    // Make clicked button active
    button.classList.add('active');

    // Get selected category
    const filter = button.dataset.filter;

    // Show / hide gallery images
    document.querySelectorAll('.g-item').forEach(item => {

      const category = item.dataset.cat;

      if(filter === 'all' || filter === category){

        item.style.display = 'block';

        // Restart entrance animation
        item.style.animation = 'none';
        item.offsetHeight;
        item.style.animation = 'galleryIn .6s ease both';

      }else{
        item.style.display = 'none';
      }

    });

  });

});