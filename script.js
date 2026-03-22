(function () {
  'use strict';
  const stickyHeader = document.getElementById('stickyHeader');
  const mainNav      = document.getElementById('mainNav');
  const heroSection  = document.getElementById('hero');

  let lastScrollY = window.scrollY;
  let heroBottom  = 0;

  function updateHeroBottom() {
    heroBottom = (heroSection ? heroSection.getBoundingClientRect().bottom + window.scrollY : 600);
  }

  function handleScroll() {
    const currentY  = window.scrollY;
    const scrollDown = currentY > lastScrollY;
    if (currentY > heroBottom) {
      if (scrollDown) {
        stickyHeader.classList.remove('visible');
        stickyHeader.setAttribute('aria-hidden', 'true');
      } else {
        stickyHeader.classList.add('visible');
        stickyHeader.setAttribute('aria-hidden', 'false');
      }
    } else {
      stickyHeader.classList.remove('visible');
      stickyHeader.setAttribute('aria-hidden', 'true');
    }

    lastScrollY = currentY;
    checkReveal();
  }

  updateHeroBottom();
  window.addEventListener('scroll', handleScroll, { passive: true });
  window.addEventListener('resize', updateHeroBottom);

  const slides   = Array.from(document.querySelectorAll('.carousel-slide'));
  const thumbs   = Array.from(document.querySelectorAll('.thumb'));
  const prevBtn  = document.getElementById('prevBtn');
  const nextBtn  = document.getElementById('nextBtn');
  let currentSlide = 0;
  let autoPlayTimer = null;

  function goToSlide(index) {
    slides[currentSlide].classList.remove('active');
    thumbs[currentSlide].classList.remove('active');

    currentSlide = (index + slides.length) % slides.length;

    slides[currentSlide].classList.add('active');
    thumbs[currentSlide].classList.add('active');
  }

  if (prevBtn) prevBtn.addEventListener('click', () => { goToSlide(currentSlide - 1); resetAutoPlay(); });
  if (nextBtn) nextBtn.addEventListener('click', () => { goToSlide(currentSlide + 1); resetAutoPlay(); });

  thumbs.forEach((thumb, i) => {
    thumb.addEventListener('click', () => { goToSlide(i); resetAutoPlay(); });
  });
  function startAutoPlay() {
    autoPlayTimer = setInterval(() => goToSlide(currentSlide + 1), 4000);
  }
  function resetAutoPlay() {
    clearInterval(autoPlayTimer);
    startAutoPlay();
  }
  startAutoPlay();
  const carouselMain = document.querySelector('.carousel-main');
  if (carouselMain) {
    carouselMain.addEventListener('mouseenter', () => clearInterval(autoPlayTimer));
    carouselMain.addEventListener('mouseleave', startAutoPlay);
  }
  document.querySelectorAll('.carousel-img-wrap').forEach(wrap => {
    const zoomImg = wrap.querySelector('.zoom-img');
    if (!zoomImg) return;

    wrap.addEventListener('mousemove', (e) => {
      const rect = wrap.getBoundingClientRect();
      const xPct = (e.clientX - rect.left) / rect.width;
      const yPct = (e.clientY - rect.top)  / rect.height;
      const shiftX = -(xPct * 50);  
      const shiftY = -(yPct * 50);
      zoomImg.style.transform = `translate(${shiftX}%, ${shiftY}%)`;
    });
  });
  const processTabs   = Array.from(document.querySelectorAll('.process-tab'));
  const processPanels = Array.from(document.querySelectorAll('.process-panel'));

  processTabs.forEach((tab, i) => {
    tab.addEventListener('click', () => {
      processTabs.forEach(t => { t.classList.remove('active'); t.setAttribute('aria-selected', 'false'); });
      processPanels.forEach(p => p.classList.remove('active'));

      tab.classList.add('active');
      tab.setAttribute('aria-selected', 'true');
      processPanels[i].classList.add('active');
    });
  });

  window.changeProcessImg = function (dir) {
    const currentTabIdx = processTabs.findIndex(t => t.classList.contains('active'));
    const nextIdx = (currentTabIdx + dir + processTabs.length) % processTabs.length;
    processTabs[nextIdx].click();
  };

  const appCarousel = document.getElementById('appCarousel');
  const appPrev     = document.getElementById('appPrev');
  const appNext     = document.getElementById('appNext');

  let appOffset = 0;

  function getCardWidth() {
    const card = appCarousel ? appCarousel.querySelector('.app-card') : null;
    if (!card) return 280;
    return card.offsetWidth + 14;
  }

  function getMaxOffset() {
    if (!appCarousel) return 0;
    const totalCards  = appCarousel.querySelectorAll('.app-card').length;
    const visibleArea = appCarousel.parentElement.offsetWidth;
    const totalWidth  = totalCards * getCardWidth();
    return Math.max(0, totalWidth - visibleArea);
  }

  function slideApp(dir) {
    if (!appCarousel) return;
    const step = getCardWidth();
    appOffset = Math.min(Math.max(0, appOffset + dir * step), getMaxOffset());
    appCarousel.style.transform = `translateX(-${appOffset}px)`;
  }

  if (appPrev) appPrev.addEventListener('click', () => slideApp(-1));
  if (appNext) appNext.addEventListener('click', () => slideApp(1));

  if (appCarousel) {
    let touchStartX = 0;
    appCarousel.addEventListener('touchstart', e => { touchStartX = e.touches[0].clientX; }, { passive: true });
    appCarousel.addEventListener('touchend', e => {
      const diff = touchStartX - e.changedTouches[0].clientX;
      if (Math.abs(diff) > 50) slideApp(diff > 0 ? 1 : -1);
    }, { passive: true });
  }

  document.querySelectorAll('.faq-item').forEach(item => {
    const btn  = item.querySelector('.faq-q');
    const icon = item.querySelector('.faq-icon');
    if (!btn) return;

    btn.addEventListener('click', () => {
      const isOpen = item.classList.contains('open');

      /* Close all */
      document.querySelectorAll('.faq-item').forEach(el => {
        el.classList.remove('open');
        const ic = el.querySelector('.faq-icon');
        const bt = el.querySelector('.faq-q');
        if (ic) ic.innerHTML = '&#8744;';
        if (bt) bt.setAttribute('aria-expanded', 'false');
      });
      if (!isOpen) {
        item.classList.add('open');
        if (icon) icon.innerHTML = '&#8743;';
        btn.setAttribute('aria-expanded', 'true');
      }
    });
  });

  const hamburger  = document.getElementById('hamburger');
  const mobileMenu = document.getElementById('mobileMenu');

  if (hamburger && mobileMenu) {
    hamburger.addEventListener('click', () => {
      const open = mobileMenu.classList.toggle('open');
      hamburger.setAttribute('aria-expanded', open);
    });

    mobileMenu.querySelectorAll('a').forEach(a => {
      a.addEventListener('click', () => mobileMenu.classList.remove('open'));
    });
  }

  const revealTargets = [
    '.feature-card',
    '.portfolio-card',
    '.testimonial-card',
    '.specs-section',
    '.process-section',
    '.applications-section',
    '.faq-section',
    '.resources-section',
    '.contact-section',
    '.section-header',
    '.resource-item',
  ];

  const allRevealEls = document.querySelectorAll(revealTargets.join(','));
  allRevealEls.forEach(el => el.classList.add('reveal'));

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  allRevealEls.forEach(el => revealObserver.observe(el));

  function checkReveal() {
    if (typeof IntersectionObserver !== 'undefined') return;
    document.querySelectorAll('.reveal:not(.revealed)').forEach(el => {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight - 60) el.classList.add('revealed');
    });
  }

  const sections   = document.querySelectorAll('section[id]');
  const navLinks   = document.querySelectorAll('.sticky-nav a, .main-nav .nav-links a[href^="#"]');

  const navObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        navLinks.forEach(link => {
          link.classList.toggle('active-link', link.getAttribute('href') === `#${id}`);
        });
      }
    });
  }, { threshold: 0.35 });

  sections.forEach(s => navObserver.observe(s));

})();