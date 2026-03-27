// ============================================
//  FINEFIT — main.js
//  Handles ALL pages:
//  index.html / about.html / services.html / contact.html
// ============================================


// ══════════════════════════════════════════
//  1. MOBILE MENU TOGGLE
//  Used by: ALL pages
// ══════════════════════════════════════════
function toggleMenu() {
  const menu = document.getElementById('mobileMenu');
  if (menu) menu.classList.toggle('open');
}

// Close mobile menu when clicking outside
document.addEventListener('click', function (e) {
  const menu = document.querySelector('.mobile-menu');
  const hamburger = document.querySelector('.hamburger');
  if (menu && hamburger) {
    if (!menu.contains(e.target) && !hamburger.contains(e.target)) {
      menu.classList.remove('open');
    }
  }
});


// ══════════════════════════════════════════
//  2. SCROLL REVEAL ANIMATION
//  Used by: ALL pages
//  Elements with class "reveal" fade up
//  when they enter the viewport
// ══════════════════════════════════════════
const revealEls = document.querySelectorAll('.reveal');

if (revealEls.length > 0) {
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        setTimeout(() => {
          entry.target.classList.add('visible');
        }, i * 100);
      }
    });
  }, { threshold: 0.1 });

  revealEls.forEach(el => revealObserver.observe(el));
}


// ══════════════════════════════════════════
//  3. ACTIVE NAV LINK
//  Used by: ALL pages
//  Highlights correct nav link based on
//  which page is currently open
// ══════════════════════════════════════════
const currentPage = window.location.pathname.split('/').pop() || 'index.html';
const navLinks = document.querySelectorAll('.nav-links a');
navLinks.forEach(link => {
  if (link.getAttribute('href') === currentPage) {
    link.classList.add('active');
  }
});


// ══════════════════════════════════════════
//  4. NAVBAR SCROLL SHADOW
//  Used by: ALL pages
//  Adds shadow to navbar when page is scrolled
// ══════════════════════════════════════════
const navbar = document.querySelector('nav');
if (navbar) {
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      navbar.style.boxShadow = '0 4px 30px rgba(0,0,0,0.4)';
    } else {
      navbar.style.boxShadow = 'none';
    }
  });
}


// ══════════════════════════════════════════
//  5. SMOOTH SCROLL FOR ANCHOR LINKS
//  Used by: ALL pages
//  Smooth scrolls when clicking #section links
// ══════════════════════════════════════════
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth' });
    }
  });
});


// ══════════════════════════════════════════
//  6. HERO CAROUSEL
//  Used by: index.html (Home page)
//  Auto-slides every 4 seconds
//  Supports: dots, prev/next, hover pause,
//            touch swipe on mobile
// ══════════════════════════════════════════
const slides = document.querySelectorAll('.carousel-slide');
const dots   = document.querySelectorAll('.dot');
const bar    = document.getElementById('progressBar');

if (slides.length > 0) {
  let current  = 0;
  let progress = 0;
  let timer, progressTimer;
  const interval = 4000; // 4 seconds per slide

  // Go to a specific slide
  function goToSlide(n) {
    slides[current].classList.remove('active');
    if (dots[current]) dots[current].classList.remove('active');
    current = (n + slides.length) % slides.length;
    slides[current].classList.add('active');
    if (dots[current]) dots[current].classList.add('active');
    resetProgress();
  }

  // Next and previous
  function nextSlide() { goToSlide(current + 1); }
  function prevSlide()  { goToSlide(current - 1); }

  // Progress bar animation
  function resetProgress() {
    clearInterval(progressTimer);
    clearInterval(timer);
    progress = 0;
    if (bar) {
      bar.style.width = '0%';
      bar.style.transition = 'none';
    }
    progressTimer = setInterval(() => {
      progress += 100 / (interval / 100);
      if (progress >= 100) progress = 100;
      if (bar) {
        bar.style.transition = 'width 0.1s linear';
        bar.style.width = progress + '%';
      }
    }, 100);
    timer = setInterval(() => { nextSlide(); }, interval);
  }

  // Start auto-play
  resetProgress();

  // Pause on hover
  const carouselWrap = document.querySelector('.carousel-wrap');
  if (carouselWrap) {
    carouselWrap.addEventListener('mouseenter', () => {
      clearInterval(timer);
      clearInterval(progressTimer);
    });
    carouselWrap.addEventListener('mouseleave', () => {
      resetProgress();
    });
  }

  // Touch swipe support for mobile
  const carouselTrack = document.querySelector('.carousel-track');
  if (carouselTrack) {
    let touchStartX = 0;
    carouselTrack.addEventListener('touchstart', e => {
      touchStartX = e.changedTouches[0].screenX;
    });
    carouselTrack.addEventListener('touchend', e => {
      const diff = touchStartX - e.changedTouches[0].screenX;
      if (Math.abs(diff) > 40) {
        diff > 0 ? nextSlide() : prevSlide();
      }
    });
  }

  // Make functions global so HTML onclick works
  window.goToSlide = goToSlide;
  window.nextSlide = nextSlide;
  window.prevSlide = prevSlide;
}


// ══════════════════════════════════════════
//  7. GALLERY FILTER
//  Used by: services.html
//  Filters gallery items by category:
//  All / Chairs / Spare Parts / Service Work
// ══════════════════════════════════════════
function filterGallery(cat, btn) {
  // Update active button
  document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');

  // Show/hide gallery items
  document.querySelectorAll('.gallery-item').forEach(item => {
    if (cat === 'all' || item.dataset.cat === cat) {
      item.style.display = 'flex';
    } else {
      item.style.display = 'none';
    }
  });
}

// Make global for HTML onclick
window.filterGallery = filterGallery;


// ══════════════════════════════════════════
//  8. FAQ ACCORDION
//  Used by: services.html
//  Click a question to open/close the answer
//  Only one question open at a time
// ══════════════════════════════════════════
function toggleFaq(btn) {
  const item   = btn.parentElement;
  const answer = item.querySelector('.faq-a');
  const icon   = btn.querySelector('.faq-icon');
  const isOpen = item.classList.contains('open');

  // Close all open FAQs first
  document.querySelectorAll('.faq-item').forEach(i => {
    i.classList.remove('open');
    const a = i.querySelector('.faq-a');
    const ic = i.querySelector('.faq-icon');
    if (a)  a.style.maxHeight = '0';
    if (ic) ic.textContent = '+';
  });

  // Open clicked one if it was closed
  if (!isOpen) {
    item.classList.add('open');
    answer.style.maxHeight = answer.scrollHeight + 'px';
    icon.textContent = '−';
  }
}

// Make global for HTML onclick
window.toggleFaq = toggleFaq;


// ══════════════════════════════════════════
//  9. CONTACT FORM
//  Used by: contact.html
//  FormSubmit.co handles the actual sending
//  via the HTML <form> POST — no JS needed!
//  Browser's built-in required validation
//  handles empty fields automatically.
// ══════════════════════════════════════════
// Nothing needed here — FormSubmit does it all!
// The <form action="formsubmit.co" method="POST">
// sends directly to finefitchairsservices@gmail.com