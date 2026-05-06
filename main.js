// ========== NAVBAR SCROLL ==========
const navbar = document.querySelector('.navbar');
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');

window.addEventListener('scroll', () => {
  if (window.scrollY > 50) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
});

if (hamburger) {
  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('open');
    navLinks.classList.toggle('open');
  });

  // Close on link click
  document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('open');
      navLinks.classList.remove('open');
    });
  });

  // Close on outside click
  document.addEventListener('click', (e) => {
    if (!navbar.contains(e.target)) {
      hamburger.classList.remove('open');
      navLinks.classList.remove('open');
    }
  });
}

// ========== ACTIVE NAV LINK ==========
const currentPage = window.location.pathname.split('/').pop() || 'index.html';
document.querySelectorAll('.nav-links a').forEach(link => {
  const href = link.getAttribute('href');
  if (href === currentPage || (currentPage === '' && href === 'index.html')) {
    link.classList.add('active');
  }
});

// ========== FADE UP ON SCROLL ==========
const fadeEls = document.querySelectorAll('.fade-up');
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      setTimeout(() => {
        entry.target.classList.add('visible');
      }, i * 80);
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });

fadeEls.forEach(el => observer.observe(el));

// ========== DESTINATION FILTER ==========
const filterTabs = document.querySelectorAll('.filter-tab');
const destCards = document.querySelectorAll('.dest-card[data-category]');

filterTabs.forEach(tab => {
  tab.addEventListener('click', () => {
    filterTabs.forEach(t => t.classList.remove('active'));
    tab.classList.add('active');

    const cat = tab.dataset.filter;
    destCards.forEach(card => {
      if (cat === 'all' || card.dataset.category === cat) {
        card.style.display = 'block';
        card.style.animation = 'fadeIn 0.4s ease';
      } else {
        card.style.display = 'none';
      }
    });
  });
});

// ========== COUNTER ANIMATION ==========
function animateCounter(el) {
  const target = parseInt(el.dataset.target);
  const duration = 1800;
  const step = target / (duration / 16);
  let current = 0;

  const update = () => {
    current += step;
    if (current < target) {
      el.textContent = Math.floor(current) + (el.dataset.suffix || '');
      requestAnimationFrame(update);
    } else {
      el.textContent = target + (el.dataset.suffix || '');
    }
  };
  update();
}

const counters = document.querySelectorAll('.counter');
if (counters.length) {
  const counterObs = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        counterObs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });
  counters.forEach(c => counterObs.observe(c));
}

// ========== CONTACT FORM VALIDATION ==========
const contactForm = document.getElementById('contactForm');
if (contactForm) {
  contactForm.addEventListener('submit', function(e) {
    e.preventDefault();
    let valid = true;

    const fields = [
      { id: 'fname', min: 2, msg: 'Please enter your first name (min 2 chars).' },
      { id: 'lname', min: 2, msg: 'Please enter your last name (min 2 chars).' },
      { id: 'email', email: true, msg: 'Please enter a valid email address.' },
      { id: 'phone', phone: true, msg: 'Please enter a valid 10-digit phone number.' },
      { id: 'message', min: 10, msg: 'Message must be at least 10 characters.' },
    ];

    fields.forEach(f => {
      const input = document.getElementById(f.id);
      const errEl = document.getElementById(f.id + 'Err');
      if (!input || !errEl) return;

      let ok = true;
      const val = input.value.trim();

      if (f.email) {
        ok = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val);
      } else if (f.phone) {
        ok = /^\d{10}$/.test(val.replace(/\s|-/g, ''));
      } else if (f.min) {
        ok = val.length >= f.min;
      }

      if (!ok) {
        input.classList.add('error');
        errEl.textContent = f.msg;
        errEl.classList.add('show');
        valid = false;
      } else {
        input.classList.remove('error');
        errEl.classList.remove('show');
      }
    });

    // Destination select
    const dest = document.getElementById('destination');
    const destErr = document.getElementById('destinationErr');
    if (dest && destErr) {
      if (!dest.value) {
        dest.classList.add('error');
        destErr.textContent = 'Please select a destination.';
        destErr.classList.add('show');
        valid = false;
      } else {
        dest.classList.remove('error');
        destErr.classList.remove('show');
      }
    }

    if (valid) {
      contactForm.style.display = 'none';
      const success = document.getElementById('formSuccess');
      if (success) success.classList.add('show');
    }
  });

  // Clear error on input
  contactForm.querySelectorAll('input, select, textarea').forEach(el => {
    el.addEventListener('input', () => {
      el.classList.remove('error');
      const errEl = document.getElementById(el.id + 'Err');
      if (errEl) errEl.classList.remove('show');
    });
  });
}

// ========== SEARCH BAR ==========
const searchBtn = document.querySelector('.search-btn');
if (searchBtn) {
  searchBtn.addEventListener('click', () => {
    const dest = document.getElementById('searchDest')?.value;
    if (dest) {
      window.location.href = `destinations.html?q=${encodeURIComponent(dest)}`;
    } else {
      window.location.href = 'destinations.html';
    }
  });
}

// ========== SMOOTH PAGE LOAD ==========
document.addEventListener('DOMContentLoaded', () => {
  document.body.style.opacity = '0';
  document.body.style.transition = 'opacity 0.4s ease';
  setTimeout(() => { document.body.style.opacity = '1'; }, 50);
});