/* ==========================================================================
   CADRIX GESTIÓN COMERCIAL - INTERACTIVIDAD PRINCIPAL (ES6+)
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  const header = document.getElementById('header');
  const menuToggle = document.getElementById('menuToggle');
  const mobileDrawer = document.getElementById('mobileDrawer');
  const drawerClose = document.getElementById('drawerClose');
  const drawerBackdrop = document.getElementById('drawerBackdrop');
  const mobileLinks = document.querySelectorAll('.mobile-link, .mobile-cta');
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('main section[id]');
  const revealItems = document.querySelectorAll('.reveal');
  const contactForm = document.getElementById('contactForm');
  const formFeedback = document.getElementById('formFeedback');
  const privacyBtn = document.getElementById('privacyBtn');
  const privacyModal = document.getElementById('privacyModal');
  const modalClose = document.getElementById('modalClose');
  const modalBackdrop = document.getElementById('modalBackdrop');
  const yearEl = document.getElementById('currentYear');

  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  // 1. Sombra y transición transparente -> blanco en encabezado al hacer scroll
  const handleScroll = () => {
    if (window.scrollY > 40) {
      header?.classList.add('scrolled');
    } else {
      header?.classList.remove('scrolled');
    }
  };
  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();

  // 2. Menú móvil (Drawer)
  const setDrawerState = (isOpen) => {
    mobileDrawer?.classList.toggle('open', isOpen);
    drawerBackdrop?.classList.toggle('open', isOpen);
    mobileDrawer?.setAttribute('aria-hidden', String(!isOpen));
    menuToggle?.setAttribute('aria-expanded', String(isOpen));
    document.body.style.overflow = isOpen ? 'hidden' : '';
  };

  menuToggle?.addEventListener('click', () => setDrawerState(true));
  drawerClose?.addEventListener('click', () => setDrawerState(false));
  drawerBackdrop?.addEventListener('click', () => setDrawerState(false));
  mobileLinks.forEach((link) => {
    link.addEventListener('click', () => setDrawerState(false));
  });

  // 3. Scroll-Reveal escalonado (IntersectionObserver)
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReducedMotion) {
    revealItems.forEach((el) => el.classList.add('visible'));
  } else {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const delay = Number(entry.target.dataset.delay || 0);
            setTimeout(() => {
              entry.target.classList.add('visible');
            }, delay);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );

    revealItems.forEach((el) => revealObserver.observe(el));
  }

  // 4. Resaltado activo de sección en navegación
  const navObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.getAttribute('id');
          navLinks.forEach((link) => {
            const href = link.getAttribute('href');
            link.classList.toggle('active', href === `#${id}`);
          });
        }
      });
    },
    { rootMargin: '-40% 0px -50% 0px' }
  );

  sections.forEach((sec) => navObserver.observe(sec));

  // 5. Formulario de contacto (validación limpia en cliente)
  contactForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const nombre = contactForm.nombre.value.trim();
    const correo = contactForm.correo.value.trim();
    const mensaje = contactForm.mensaje.value.trim();

    if (!nombre || !correo || !mensaje) {
      formFeedback.textContent = 'Por favor completa tu nombre, correo electrónico y mensaje.';
      formFeedback.className = 'form-feedback error';
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(correo)) {
      formFeedback.textContent = 'Por favor ingresa un correo electrónico válido.';
      formFeedback.className = 'form-feedback error';
      return;
    }

    formFeedback.textContent =
      'Gracias por tu mensaje. Hemos registrado tu solicitud de contacto.';
    formFeedback.className = 'form-feedback success';
    contactForm.reset();
  });

  // 6. Modal Aviso de Privacidad
  const setModalState = (isOpen) => {
    privacyModal?.classList.toggle('open', isOpen);
    privacyModal?.setAttribute('aria-hidden', String(!isOpen));
    document.body.style.overflow = isOpen ? 'hidden' : '';
  };

  privacyBtn?.addEventListener('click', () => setModalState(true));
  modalClose?.addEventListener('click', () => setModalState(false));
  modalBackdrop?.addEventListener('click', () => setModalState(false));

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      setDrawerState(false);
      setModalState(false);
    }
  });
});
