/* =============================================
   MAIN.JS — KAYA Driving School
   Handles: GSAP Animations, Parallax, Slider,
   Mobile Menu, Header Scroll, Lucide Icons
   ============================================= */

document.addEventListener('DOMContentLoaded', () => {

  // ── Init Lucide Icons ──────────────────────────
  if (window.lucide) {
    lucide.createIcons();
  }

  // ── Footer Year ────────────────────────────────
  const yearEl = document.getElementById('footerYear');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // ── Header Scroll Effect ───────────────────────
  const header = document.getElementById('header');
  function updateHeader() {
    if (window.scrollY > 60) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  }
  window.addEventListener('scroll', updateHeader, { passive: true });
  updateHeader();

  // ── Mobile Menu ────────────────────────────────
  const hamburger = document.getElementById('hamburger');
  const mobileNav = document.getElementById('mobile-nav');

  if (hamburger && mobileNav) {
    hamburger.addEventListener('click', () => {
      const open = mobileNav.classList.toggle('open');
      hamburger.classList.toggle('open', open);
      hamburger.setAttribute('aria-expanded', open);
    });

    // Close mobile nav on link click
    mobileNav.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        mobileNav.classList.remove('open');
        hamburger.classList.remove('open');
        hamburger.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // ── WhatsApp Popup Toggle ──────────────────────
  const whatsappToggle = document.getElementById('whatsappToggle');
  const whatsappPopup = document.getElementById('whatsappPopup');
  const wpClose = document.getElementById('wpClose');

  if (whatsappToggle && whatsappPopup) {
    whatsappToggle.addEventListener('click', (e) => {
      e.preventDefault();
      whatsappPopup.classList.toggle('active');
    });

    if (wpClose) {
      wpClose.addEventListener('click', () => {
        whatsappPopup.classList.remove('active');
      });
    }

    // Close on click outside
    document.addEventListener('click', (e) => {
      if (!whatsappPopup.contains(e.target) && !whatsappToggle.contains(e.target)) {
        whatsappPopup.classList.remove('active');
      }
    });
  }

  // ── Parallax Scrolling ─────────────────────────
  const parallaxElements = [
    { el: document.getElementById('hero-parallax-bg'), speed: 0.4 },
    { el: document.getElementById('whyParallax'), speed: 0.35 },
    { el: document.getElementById('ctaParallax'), speed: 0.35 },
  ].filter(item => item.el);

  function handleParallax() {
    const scrollY = window.scrollY;
    parallaxElements.forEach(({ el, speed }) => {
      const rect = el.parentElement.getBoundingClientRect();
      const offsetY = (scrollY + rect.top) * speed;
      el.style.transform = `translateY(${offsetY * 0.35}px)`;
    });
  }

  window.addEventListener('scroll', handleParallax, { passive: true });
  handleParallax();

  // ── Mouse Parallax on Hero ─────────────────────
  const heroBgImg = document.getElementById('heroBgImg');
  const floatingIcons = document.querySelectorAll('.floating-icon');

  if (heroBgImg) {
    document.addEventListener('mousemove', (e) => {
      const cx = window.innerWidth / 2;
      const cy = window.innerHeight / 2;
      const dx = (e.clientX - cx) / cx;
      const dy = (e.clientY - cy) / cy;

      heroBgImg.style.transform = `translate(${dx * -15}px, ${dy * -10}px)`;

      floatingIcons.forEach((icon, i) => {
        const factor = (i + 1) * 5;
        icon.style.transform = `translate(${dx * factor}px, ${dy * factor}px)`;
      });
    });
  }

  // ── GSAP Scroll Animations ─────────────────────
  if (window.gsap && window.ScrollTrigger) {
    gsap.registerPlugin(ScrollTrigger);

    // Generic reveal-up animations
    gsap.utils.toArray('.gsap-reveal-up').forEach(el => {
      gsap.fromTo(el, 
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          duration: 0.9,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 88%',
            once: true,
          }
        }
      );
    });

    // Reveal from left
    gsap.utils.toArray('.gsap-reveal-left').forEach(el => {
      gsap.fromTo(el,
        { opacity: 0, x: -60 },
        {
          opacity: 1,
          x: 0,
          duration: 1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 85%',
            once: true,
          }
        }
      );
    });

    // Reveal from right
    gsap.utils.toArray('.gsap-reveal-right').forEach(el => {
      gsap.fromTo(el,
        { opacity: 0, x: 60 },
        {
          opacity: 1,
          x: 0,
          duration: 1,
          delay: 0.15,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 85%',
            once: true,
          }
        }
      );
    });

    // Card reveals (staggered)
    const cardGroups = {};
    gsap.utils.toArray('.gsap-reveal-card').forEach(el => {
      const parentId = el.parentElement.id || el.parentElement.className;
      if (!cardGroups[parentId]) cardGroups[parentId] = [];
      cardGroups[parentId].push(el);
    });

    Object.values(cardGroups).forEach(group => {
      gsap.fromTo(group,
        { opacity: 0, y: 40, scale: 0.97 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.7,
          ease: 'power3.out',
          stagger: 0.12,
          scrollTrigger: {
            trigger: group[0],
            start: 'top 90%',
            once: true,
          }
        }
      );
    });

    // Floating badges animation
    gsap.utils.toArray('.gsap-float').forEach(el => {
      gsap.to(el, {
        y: -12,
        duration: 3,
        ease: 'sine.inOut',
        yoyo: true,
        repeat: -1,
      });
    });

    gsap.utils.toArray('.gsap-float-delay').forEach(el => {
      gsap.to(el, {
        y: -10,
        duration: 3.5,
        ease: 'sine.inOut',
        yoyo: true,
        repeat: -1,
        delay: 1.5,
      });
    });
  }

  // ── Hero Text Reveal (CSS-based) ───────────────
  const revealEls = document.querySelectorAll('.reveal-up');
  function checkHeroReveal() {
    revealEls.forEach((el, i) => {
      setTimeout(() => {
        el.classList.add('animated');
      }, i * 150 + 200);
    });
  }
  checkHeroReveal();

  // ── Testimonial Google Reviews Marquee ──────────
  const slider = document.getElementById('testimonialSlider');

  if (slider) {
    const cards = Array.from(slider.querySelectorAll('.testimonial-card'));
    if (cards.length > 0) {
      // Duplicate cards once so CSS translate3d(-50%, 0, 0) loops seamlessly
      cards.forEach(card => {
        const clone = card.cloneNode(true);
        clone.setAttribute('aria-hidden', 'true');
        slider.appendChild(clone);
      });
      slider.classList.add('is-marquee');
    }
  }

  // ── Active Nav Link Highlight ──────────────────
  const navLinks = document.querySelectorAll('.nav-link');
  const currentPage = location.pathname.split('/').pop() || 'index.html';
  navLinks.forEach(link => {
    const href = link.getAttribute('href');
    if (href && (href === currentPage || (currentPage === '' && href === 'index.html'))) {
      link.classList.add('active');
    } else {
      link.classList.remove('active');
    }
  });

  // ── Number Counter Animation ───────────────────
  function animateCounter(el) {
    const target = parseFloat(el.textContent.replace(/[^0-9.]/g, ''));
    const suffix = el.textContent.replace(/[0-9.]/g, '');
    const duration = 2000;
    const start = performance.now();

    function update(now) {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.round(eased * target * 10) / 10;
      el.textContent = (current % 1 === 0 ? current : current.toFixed(0)) + suffix;
      if (progress < 1) requestAnimationFrame(update);
    }
    requestAnimationFrame(update);
  }

  const statNumbers = document.querySelectorAll('.stat-number, .fb-number, .yellow-stat-number');
  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        counterObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  statNumbers.forEach(el => counterObserver.observe(el));

  // ── Progress Bar Animation ─────────────────────
  const progressBars = document.querySelectorAll('.progress-bar-fill');
  const progressObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const width = entry.target.getAttribute('data-width');
        if (width) {
          entry.target.style.width = width;
        }
        progressObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });
  progressBars.forEach(el => progressObserver.observe(el));

  // ── FAQ Accordion ──────────────────────────────
  const faqItems = document.querySelectorAll('.faq-item');
  faqItems.forEach(item => {
    const question = item.querySelector('.faq-question');
    if (question) {
      question.addEventListener('click', () => {
        const isActive = item.classList.contains('active');
        // Close all
        faqItems.forEach(faq => faq.classList.remove('active'));
        // Open clicked if it wasn't already active
        if (!isActive) {
          item.classList.add('active');
        }
      });
    }
  });

});


