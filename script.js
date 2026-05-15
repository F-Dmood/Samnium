// Simple intersection-observer reveal — Apple-style soft fade in
(function () {
  const targets = document.querySelectorAll(
    '.hero-title, .hero-sub, .hero-cta, .hero-meta, .section-title, .section-lede, .problem-card, .pillar, .step, .service-card, .quote, .cta-title, .cta-lede, .cta-actions'
  );

  targets.forEach((el) => el.classList.add('reveal'));

  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          io.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -60px 0px' }
  );

  targets.forEach((el) => io.observe(el));

  // Smooth-scroll for in-page anchors (already enabled via CSS, but ensure offset)
  document.querySelectorAll('a[href^="#"]').forEach((a) => {
    a.addEventListener('click', (e) => {
      const id = a.getAttribute('href').slice(1);
      if (!id) return;
      const target = document.getElementById(id);
      if (!target) return;
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });
})();
