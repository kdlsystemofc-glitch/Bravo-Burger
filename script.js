/**
 * BRAVO BURGER — MOTION & INTERACTION FIDELITY CONTROLLER (KDL V2)
 * Client: Bravo Burger — Hamburgueria & Chopperia
 */

document.addEventListener('DOMContentLoaded', () => {

  // --------------------------------------------------------------------------
  // 01. STICKY HEADER TRANSFORMATION & SCROLLSPY
  // --------------------------------------------------------------------------
  const mainHeader = document.getElementById('mainHeader');
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('section[id]');

  function handleScroll() {
    const scrollY = window.scrollY;
    
    // Header shadow elevation
    if (mainHeader) {
      if (scrollY > 30) {
        mainHeader.classList.add('scrolled');
      } else {
        mainHeader.classList.remove('scrolled');
      }
    }

    // Scrollspy active anchor detection
    let currentSectionId = '';
    sections.forEach(section => {
      const sectionTop = section.offsetTop - 140;
      const sectionHeight = section.offsetHeight;
      if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
        currentSectionId = section.getAttribute('id');
      }
    });

    if (currentSectionId) {
      navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${currentSectionId}`) {
          link.classList.add('active');
        }
      });
    }
  }

  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();

  // --------------------------------------------------------------------------
  // 02. INTERSECTION OBSERVER FOR SCROLL REVEALS
  // --------------------------------------------------------------------------
  const revealElements = document.querySelectorAll(
    '.narrative-card, .flavor-item-column, .review-card, .community-photo-wrapper'
  );

  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view');
          observer.unobserve(entry.target);
        }
      });
    }, {
      rootMargin: '0px 0px 50px 0px',
      threshold: 0.01
    });

    revealElements.forEach(el => revealObserver.observe(el));
  } else {
    revealElements.forEach(el => el.classList.add('in-view'));
  }

  // --------------------------------------------------------------------------
  // 03. HERO CAROUSEL NAVIGATION (ELASTIC OVERSHOOT)
  // --------------------------------------------------------------------------
  const BURGER_SLIDES = [
    {
      img: 'imagens/burger-hero-01.png',
      alt: 'Double Bravo Burger artesanal com queijo cheddar, bacon crocante e brioche',
      badge: 'VER CARDÁPIO'
    },
    {
      img: 'imagens/burger-hero-02.png',
      alt: 'Duplo Smash Burger artesanal com queijo cheddar em pão brioche tostado',
      badge: 'PROVAR DUPLO SMASH'
    },
    {
      img: 'imagens/burger-hero-03.png',
      alt: 'Bravo Salada com blend 160g suculento, tomate fresco e cebola roxa',
      badge: 'CONHECER BRAVO SALADA'
    }
  ];

  let currentSlide = 0;
  let isTransitioning = false;
  const burgerImg = document.getElementById('mainBurgerImg');
  const prevBtn = document.getElementById('heroPrevBtn');
  const nextBtn = document.getElementById('heroNextBtn');
  const badgeText = document.getElementById('burgerBadgeText');

  function updateSlide(newIndex, direction = 'next') {
    if (isTransitioning || !burgerImg) return;
    isTransitioning = true;

    if (newIndex < 0) newIndex = BURGER_SLIDES.length - 1;
    if (newIndex >= BURGER_SLIDES.length) newIndex = 0;
    currentSlide = newIndex;

    const data = BURGER_SLIDES[currentSlide];

    // Exit transition
    burgerImg.style.transition = 'opacity 160ms ease-out, transform 160ms ease-out';
    burgerImg.style.opacity = '0';
    burgerImg.style.transform = direction === 'next' 
      ? 'scale(0.85) translateX(-40px) rotate(-4deg)' 
      : 'scale(0.85) translateX(40px) rotate(4deg)';

    setTimeout(() => {
      burgerImg.src = data.img;
      burgerImg.alt = data.alt;
      if (badgeText) badgeText.textContent = data.badge;

      // Position opposite for entry
      burgerImg.style.transform = direction === 'next' 
        ? 'scale(0.85) translateX(40px) rotate(4deg)' 
        : 'scale(0.85) translateX(-40px) rotate(-4deg)';

      requestAnimationFrame(() => {
        burgerImg.style.transition = 'opacity 340ms cubic-bezier(0.34, 1.56, 0.64, 1), transform 340ms cubic-bezier(0.34, 1.56, 0.64, 1)';
        burgerImg.style.opacity = '1';
        burgerImg.style.transform = 'scale(1) translateX(0) rotate(0deg)';
        
        setTimeout(() => {
          isTransitioning = false;
        }, 340);
      });
    }, 160);
  }

  if (prevBtn && nextBtn) {
    prevBtn.addEventListener('click', () => updateSlide(currentSlide - 1, 'prev'));
    nextBtn.addEventListener('click', () => updateSlide(currentSlide + 1, 'next'));
  }

  // --------------------------------------------------------------------------
  // 04. SCENE 03: FLAVOR MATRIX CATEGORY TABS
  // --------------------------------------------------------------------------
  const tabBtns = document.querySelectorAll('.flavor-tab-btn');
  const flavorsGrid = document.querySelector('.flavors-grid-container');

  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      tabBtns.forEach(b => {
        b.classList.remove('active');
        b.setAttribute('aria-selected', 'false');
      });
      btn.classList.add('active');
      btn.setAttribute('aria-selected', 'true');

      // Subtle feedback animation on grid refresh
      if (flavorsGrid) {
        flavorsGrid.style.opacity = '0.4';
        flavorsGrid.style.transform = 'scale(0.98)';
        setTimeout(() => {
          flavorsGrid.style.opacity = '1';
          flavorsGrid.style.transform = 'scale(1)';
        }, 160);
      }
    });
  });

  // --------------------------------------------------------------------------
  // 05. SCENE 06: FAQ ACCORDION SMOOTH EXPANSION
  // --------------------------------------------------------------------------
  const faqItems = document.querySelectorAll('.faq-item');
  faqItems.forEach(item => {
    const trigger = item.querySelector('.faq-trigger');
    if (trigger) {
      trigger.addEventListener('click', () => {
        const isActive = item.classList.contains('active');

        // Close other items
        faqItems.forEach(otherItem => {
          otherItem.classList.remove('active');
          const otherTrigger = otherItem.querySelector('.faq-trigger');
          if (otherTrigger) otherTrigger.setAttribute('aria-expanded', 'false');
        });

        // Toggle current
        if (!isActive) {
          item.classList.add('active');
          trigger.setAttribute('aria-expanded', 'true');
        }
      });
    }
  });

  // --------------------------------------------------------------------------
  // 06. MOBILE NAVIGATION TOGGLE
  // --------------------------------------------------------------------------
  const mobileToggle = document.getElementById('mobileToggle');
  const navMenu = document.getElementById('navMenu');
  if (mobileToggle && navMenu) {
    mobileToggle.addEventListener('click', () => {
      const isOpen = navMenu.classList.toggle('open');
      mobileToggle.setAttribute('aria-expanded', isOpen);
    });

    // Close mobile nav when clicking a link
    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        navMenu.classList.remove('open');
        mobileToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

});
