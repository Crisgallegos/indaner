/**
 * Indaner SpA — Script Principal
 */
document.addEventListener('DOMContentLoaded', () => {

  /* ---- Mobile menu ---- */
  const menuBtn = document.getElementById('menu-btn');
  const mobileNav = document.getElementById('mobile-nav');
  const iconOpen = document.getElementById('icon-open');
  const iconClose = document.getElementById('icon-close');

  if (menuBtn && mobileNav) {
    function toggleMenu(open) {
      mobileNav.classList.toggle('open', open);
      iconOpen.style.display = open ? 'none' : 'block';
      iconClose.style.display = open ? 'block' : 'none';
      menuBtn.setAttribute('aria-expanded', String(open));
      document.body.style.overflow = open ? 'hidden' : '';
    }

    menuBtn.addEventListener('click', () => {
      toggleMenu(!mobileNav.classList.contains('open'));
    });

    mobileNav.querySelectorAll('.mobile-link').forEach(link => {
      link.addEventListener('click', () => toggleMenu(false));
    });
  }

  /* ---- Nav scroll effect ---- */
  const nav = document.getElementById('site-nav');
  if (nav) {
    window.addEventListener('scroll', () => {
      nav.classList.toggle('scrolled', window.scrollY > 40);
    }, { passive: true });
  }

  /* ---- Scroll reveal ---- */
  const revealEls = document.querySelectorAll('.reveal');
  if (revealEls.length) {
    const io = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.classList.add('in');
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.1 });
    revealEls.forEach(el => io.observe(el));
  }

  /* ---- Active nav link ---- */
  const navLinks = document.querySelectorAll('#desktop-nav a');
  const sections = document.querySelectorAll('section[id]');
  if (navLinks.length && sections.length) {
    const sectionObs = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          const id = e.target.id;
          navLinks.forEach(a => {
            a.classList.toggle('active', a.getAttribute('href') === '#' + id);
          });
        }
      });
    }, { rootMargin: '-40% 0px -55% 0px' });
    sections.forEach(s => sectionObs.observe(s));
  }

  /* ---- Services Situation Selector ---- */
  const serviceBtns = document.querySelectorAll('.service-select-btn');
  const serviceCells = document.querySelectorAll('.service-cell[data-service-type]');

  serviceBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const targetType = btn.dataset.service;
      serviceBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      serviceCells.forEach(cell => {
        const cellType = cell.dataset.serviceType;
        if (targetType === 'all' || cellType === targetType) {
          cell.classList.add('highlighted');
          if (targetType !== 'all') {
            cell.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
          }
        } else {
          cell.classList.remove('highlighted');
        }
      });

      if (targetType === 'all') {
        setTimeout(() => serviceCells.forEach(c => c.classList.remove('highlighted')), 1200);
      }
    });
  });

  /* ---- Services Scope Drawer Toggle ---- */
  document.querySelectorAll('.service-expand-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const drawerId = btn.dataset.toggle;
      const drawer = document.getElementById(drawerId);
      if (!drawer) return;

      const isExpanded = btn.getAttribute('aria-expanded') === 'true';
      btn.setAttribute('aria-expanded', String(!isExpanded));
      drawer.classList.toggle('open', !isExpanded);
    });
  });

  /* ---- Product card thumbnail switcher ---- */
  document.querySelectorAll('.product-thumb').forEach(btn => {
    btn.addEventListener('click', e => {
      e.stopPropagation();
      const targetId = btn.dataset.target;
      const src = btn.dataset.src;
      const targetImg = document.getElementById(targetId);
      if (!targetImg) return;

      const strip = btn.closest('.product-thumb-strip');
      strip?.querySelectorAll('.product-thumb').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      targetImg.style.opacity = '0.3';
      setTimeout(() => {
        targetImg.src = src;
        targetImg.style.opacity = '1';
      }, 150);
    });
  });

  /* ---- Project filters ---- */
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.projects-section .project-card');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const filter = btn.dataset.filter;
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      projectCards.forEach(card => {
        const cat = card.dataset.category;
        const show = filter === 'all' || cat === filter;
        card.style.opacity = show ? '1' : '0';
        card.style.transform = show ? 'none' : 'scale(0.97)';
        setTimeout(() => { card.style.display = show ? '' : 'none'; }, show ? 0 : 350);
        if (show) card.style.display = '';
      });
    });
  });

  /* ---- Project modal ---- */
  const modal = document.getElementById('project-modal');
  const modalImg = document.getElementById('modal-img');
  const modalTitle = document.getElementById('modal-title');
  const modalSector = document.getElementById('modal-sector');
  const modalCase = document.getElementById('modal-case');
  const modalDesc = document.getElementById('modal-desc');
  const modalSpec1 = document.getElementById('modal-spec-1');
  const modalSpec2 = document.getElementById('modal-spec-2');
  const modalSpec3 = document.getElementById('modal-spec-3');

  function openModal(card) {
    if (!modal) return;
    modalImg.src = card.dataset.img;
    modalImg.alt = card.dataset.title;
    modalTitle.textContent = card.dataset.title;
    modalSector.textContent = card.dataset.sector;
    modalCase.textContent = card.dataset.case;
    modalDesc.textContent = card.dataset.desc;
    modalSpec1.textContent = card.dataset.spec1 || '';
    modalSpec2.textContent = card.dataset.spec2 || '';
    modalSpec3.textContent = card.dataset.spec3 || '';
    modal.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function closeModal() {
    if (!modal) return;
    modal.classList.remove('open');
    document.body.style.overflow = '';
  }

  projectCards.forEach(card => {
    card.style.transition = 'opacity 0.35s, transform 0.35s';
    card.addEventListener('click', () => openModal(card));
  });

  modal?.querySelector('.modal-close')?.addEventListener('click', e => {
    e.stopPropagation();
    closeModal();
  });

  modal?.addEventListener('click', e => { if (e.target === modal) closeModal(); });

  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && modal?.classList.contains('open')) closeModal();
  });

  /* ---- Contact form ---- */
  const form = document.getElementById('contact-form');
  const status = document.getElementById('form-status');
  if (form && status) {
    form.addEventListener('submit', e => {
      e.preventDefault();
      if (!form.checkValidity()) { form.reportValidity(); return; }
      status.textContent = 'Solicitud registrada. Te contactaremos a la brevedad.';
      status.style.display = 'block';
      form.reset();
    });
  }

  /* ---- Smooth scroll ---- */
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const id = a.getAttribute('href');
      if (id === '#') return;
      const target = document.querySelector(id);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  /* ---- Hero Video Autoplay Safety ---- */
  const heroVideo = document.querySelector('.hero-video-bg video');
  if (heroVideo) {
    heroVideo.play().catch(() => {
      // Manejar política de autoplay silenciosamente si la batería o navegador lo bloquea
    });
  }
});

