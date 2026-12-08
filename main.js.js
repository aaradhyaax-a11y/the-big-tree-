document.addEventListener('DOMContentLoaded', () => {
  // 1. Sticky Transparent-to-Solid Header Behavior
  const header = document.getElementById('siteHeader');
  const handleScroll = () => {
    if (window.scrollY > 60) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  };
  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();

  // 2. Mobile Drawer Navigation
  const drawer = document.getElementById('mobileDrawer');
  const openDrawerBtn = document.getElementById('openDrawer');
  const closeDrawerBtn = document.getElementById('closeDrawer');

  const closeDrawer = () => {
    drawer.classList.remove('open');
    drawer.setAttribute('aria-hidden', 'true');
  };

  openDrawerBtn.addEventListener('click', () => {
    drawer.classList.add('open');
    drawer.setAttribute('aria-hidden', 'false');
  });

  closeDrawerBtn.addEventListener('click', closeDrawer);
  document.querySelectorAll('.drawer-link').forEach((link) => {
    link.addEventListener('click', closeDrawer);
  });

  // 3. IntersectionObserver Scroll Reveals
  const revealEls = document.querySelectorAll('.reveal');
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
  );

  revealEls.forEach((el) => observer.observe(el));

  // 4. Interactive Cuisine Category Filter
  const tabs = document.querySelectorAll('.menu-tab');
  const cards = document.querySelectorAll('.dish-card');

  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      tabs.forEach((t) => t.classList.remove('active'));
      tab.classList.add('active');
      const filter = tab.dataset.filter;

      cards.forEach((card) => {
        if (filter === 'all' || card.dataset.category === filter) {
          card.classList.remove('hidden');
        } else {
          card.classList.add('hidden');
        }
      });
    });
  });

  // 5. Reservation Modal Controls
  const modal = document.getElementById('bookingModal');
  const closeModalBtn = document.getElementById('closeModal');
  const bookingForm = document.getElementById('bookingForm');
  const bookingConfirmation = document.getElementById('bookingConfirmation');
  const dateInput = document.getElementById('bookingDate');

  if (dateInput) {
    dateInput.valueAsDate = new Date();
  }

  document.querySelectorAll('[data-open-booking]').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      closeDrawer();
      bookingForm.style.display = 'grid';
      bookingConfirmation.style.display = 'none';
      modal.classList.add('open');
    });
  });

  closeModalBtn.addEventListener('click', () => modal.classList.remove('open'));
  modal.addEventListener('click', (e) => {
    if (e.target === modal) modal.classList.remove('open');
  });

  bookingForm.addEventListener('submit', (e) => {
    e.preventDefault();
    bookingForm.style.display = 'none';
    bookingConfirmation.style.display = 'block';
  });

  // 6. VIP Birthday Club Form Submission
  const vipForm = document.getElementById('vipForm');
  const vipSuccess = document.getElementById('vipSuccess');

  vipForm.addEventListener('submit', (e) => {
    e.preventDefault();
    vipSuccess.style.display = 'block';
    vipForm.reset();
  });
});