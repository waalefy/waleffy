/* ============================================================
   NEBULA MINIMALIST — Interactions
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {

  // ── Elements ──
  const backToTopBtn   = document.getElementById('backToTop');
  const mobileMenuBtn  = document.getElementById('mobileMenuBtn');
  const closeMenuBtn   = document.getElementById('closeMenuBtn');
  const mobileMenu     = document.getElementById('mobileMenu');
  const body           = document.body;

  // ── Scroll Reveal (IntersectionObserver) ──
  const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.1
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        // Don't unobserve to allow re-animation if desired
      }
    });
  }, observerOptions);

  document.querySelectorAll('.scroll-reveal').forEach(el => {
    observer.observe(el);
  });

  // ── Skill bar animation ──
  const skillObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const bar = entry.target;
        const target = bar.getAttribute('data-width');
        bar.style.width = target;
        skillObserver.unobserve(bar);
      }
    });
  }, { threshold: 0.3 });

  document.querySelectorAll('.skill-bar-fill').forEach(bar => {
    bar.style.width = '0%';
    skillObserver.observe(bar);
  });

  // ── Parallax on Scroll ──
  const parallaxLayers = document.querySelectorAll('.parallax-layer');

  const updateParallax = () => {
    const scrolled = window.scrollY;
    parallaxLayers.forEach(layer => {
      const speed = parseFloat(layer.getAttribute('data-speed'));
      const yPos = -(scrolled * speed);
      layer.style.transform = `translateY(${yPos}px)`;
    });
  };

  // ── Back to Top Visibility ──
  const updateBackToTop = () => {
    if (window.scrollY > 500) {
      backToTopBtn.classList.add('visible');
    } else {
      backToTopBtn.classList.remove('visible');
    }
  };

  // ── Scroll Handler (throttled) ──
  let ticking = false;
  window.addEventListener('scroll', () => {
    if (!ticking) {
      window.requestAnimationFrame(() => {
        updateParallax();
        updateBackToTop();
        ticking = false;
      });
      ticking = true;
    }
  });

  // ── Back to Top Click ──
  backToTopBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  // ── Mobile Menu Toggle ──
  const openMenu = () => {
    mobileMenu.classList.add('active');
    body.classList.add('menu-open');
  };

  const closeMenu = () => {
    mobileMenu.classList.remove('active');
    body.classList.remove('menu-open');
  };

  mobileMenuBtn.addEventListener('click', openMenu);
  closeMenuBtn.addEventListener('click', closeMenu);

  // Close menu on link click
  mobileMenu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', closeMenu);
  });

  // ── Smooth scroll for all anchor links ──
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const targetId = anchor.getAttribute('href');
      if (targetId === '#') return;
      const targetEl = document.querySelector(targetId);
      if (targetEl) {
        e.preventDefault();
        targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  // ── Form submission (prevent default for demo) ──
  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const submitBtn = contactForm.querySelector('.terminal-submit');
      const originalText = submitBtn.innerHTML;
      submitBtn.innerHTML = '<span class="arrow">✓</span> Mensagem enviada!';
      submitBtn.style.borderColor = '#22c55e';
      submitBtn.style.color = '#22c55e';
      setTimeout(() => {
        submitBtn.innerHTML = originalText;
        submitBtn.style.borderColor = '';
        submitBtn.style.color = '';
        contactForm.reset();
      }, 3000);
    });
  }

});
