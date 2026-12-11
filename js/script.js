/* =========================================================
   RelaxCare Home Massage — Interactive Functionality
   ========================================================= */

(function () {
  'use strict';

  const WHATSAPP_NUMBER = '918637823089';
  const GOOGLE_REVIEWS_URL = 'https://g.page/r/CWT4fThixD1mEAI/review';

  // ---------------- Review Suggestion Templates ----------------
  const REVIEW_TEMPLATES = {
    relaxing:
      'Had an amazing at-home massage experience with RelaxCare! The therapist was professional, punctual, and the session was deeply relaxing. Highly recommend to anyone in Kalyani or Kolkata looking for a quality home massage.',
    stress:
      'Best decision after a hectic week! The at-home massage from RelaxCare melted away all my stress and fatigue without having to step outside. Truly rejuvenating experience in Kalyani.',
    comfort:
      'I really appreciated RelaxCare’s dedicated same-gender therapist option — it made me feel completely safe and comfortable at home. Very respectful, certified, and skilled therapist!',
    value:
      'Spa-quality massage right at home at very reasonable pricing. No travel hassle, great hygiene, and truly worth every rupee. Will definitely book RelaxCare again!',
    'deep-tissue':
      'Booked a Deep Tissue session for my chronic neck and lower back stiffness and felt immediate relief. The therapist knew exactly where the tension knots were. 5 stars!',
    booking:
      'Booking my home massage via WhatsApp with RelaxCare took less than a minute! The therapist arrived right on time with everything needed. Super smooth and convenient service.'
  };

  // ---------------- Gallery Items ----------------
  const GALLERY_ITEMS = [
    {
      src: 'images/service-full-body.jpg',
      title: 'Full Body Massage',
      desc: 'Head-to-toe relaxation for complete renewal (60 – 90 min)'
    },
    {
      src: 'images/service-lomi-lomi.jpg',
      title: 'Lomi Lomi Massage',
      desc: 'Hawaiian healing with long, flowing strokes (75 – 90 min)'
    },
    {
      src: 'images/service-sports.jpg',
      title: 'Sports Massage',
      desc: 'Performance recovery for active bodies (45 – 60 min)'
    },
    {
      src: 'images/service-swedish.jpg',
      title: 'Swedish Massage',
      desc: 'Classic relaxation with gentle, soothing strokes (60 min)'
    },
    {
      src: 'images/service-thai.jpg',
      title: 'Thai Massage',
      desc: 'Ancient stretching therapy for body and mind (60 – 90 min)'
    },
    {
      src: 'images/service-deep-tissue.jpg',
      title: 'Deep Tissue Massage',
      desc: 'Targeted relief for chronic pain and tension (60 – 90 min)'
    }
  ];

  // ---------------- Toast Helper ----------------
  const toastEl = document.getElementById('toast');
  let toastTimer = null;

  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.classList.remove('show');
    }, 3200);
  }

  // ---------------- Navbar Shadow & Scroll-Spy ----------------
  const navbar = document.getElementById('navbar');
  const navLinks = document.querySelectorAll('.nav-link[data-section]');
  const sections = ['home', 'services', 'about']
    .map((id) => document.getElementById(id))
    .filter(Boolean);

  function onScroll() {
    if (navbar) {
      navbar.classList.toggle('scrolled', window.scrollY > 12);
    }

    const scrollPos = window.scrollY + 140;
    let current = 'home';
    sections.forEach((sec) => {
      if (scrollPos >= sec.offsetTop) {
        current = sec.id;
      }
    });

    navLinks.forEach((link) => {
      link.classList.toggle('active', link.dataset.section === current);
    });
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // ---------------- Fast, accessible entrance transitions ----------------
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if ('IntersectionObserver' in window && !reducedMotion) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -24px 0px' });

    document.body.classList.add('motion-ready');
    document.querySelectorAll(
      '.section-header, .service-card, .privacy-card, .testimonial-card, .review-helper-inner, .cta-inner'
    ).forEach((element) => {
      element.classList.add('reveal-on-scroll');
      revealObserver.observe(element);
    });
  }

  // ---------------- Mobile Menu ----------------
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const mobileDrawer = document.getElementById('mobileDrawer');

  if (mobileMenuBtn && mobileDrawer) {
    mobileMenuBtn.addEventListener('click', () => {
      const isOpen = mobileDrawer.classList.toggle('open');
      mobileMenuBtn.classList.toggle('open', isOpen);
      mobileMenuBtn.setAttribute('aria-expanded', String(isOpen));
    });

    mobileDrawer.querySelectorAll('a, button').forEach((item) => {
      item.addEventListener('click', () => {
        mobileDrawer.classList.remove('open');
        mobileMenuBtn.classList.remove('open');
        mobileMenuBtn.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // ---------------- Review Suggestion Switcher & Clipboard Copy ----------------
  const reviewPills = document.querySelectorAll('.review-pill');
  const reviewPreviewText = document.getElementById('reviewPreviewText');
  const copyReviewBtn = document.getElementById('copyReviewBtn');
  const copyReviewLabel = document.getElementById('copyReviewLabel');
  let activeReviewKey = 'relaxing';

  reviewPills.forEach((pill) => {
    pill.addEventListener('click', () => {
      const key = pill.dataset.reviewKey;
      if (!key || !REVIEW_TEMPLATES[key]) return;
      activeReviewKey = key;

      reviewPills.forEach((p) => {
        const selected = p === pill;
        p.classList.toggle('active', selected);
        p.setAttribute('aria-selected', String(selected));
      });

      if (reviewPreviewText) {
        reviewPreviewText.style.opacity = '0.25';
        setTimeout(() => {
          reviewPreviewText.textContent = `"${REVIEW_TEMPLATES[key]}"`;
          reviewPreviewText.style.opacity = '1';
        }, 120);
      }
    });
  });

  async function copyTextToClipboard(text) {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    }
    const temp = document.createElement('textarea');
    temp.value = text;
    temp.style.position = 'fixed';
    temp.style.left = '-9999px';
    document.body.appendChild(temp);
    temp.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(temp);
    return ok;
  }

  if (copyReviewBtn) {
    copyReviewBtn.addEventListener('click', async () => {
      const textToCopy = REVIEW_TEMPLATES[activeReviewKey] || REVIEW_TEMPLATES.relaxing;
      window.open(GOOGLE_REVIEWS_URL, '_blank', 'noopener,noreferrer');
      try {
        const copied = await copyTextToClipboard(textToCopy);
        if (!copied) {
          showToast('Could not copy the review text. You can still write your review on Google.');
          return;
        }
        if (copyReviewLabel) copyReviewLabel.textContent = 'Copied!';
        showToast('Review text copied to clipboard!');
        setTimeout(() => {
          if (copyReviewLabel) copyReviewLabel.textContent = 'Copy & Open Google Review Form';
        }, 1800);
      } catch (err) {
        showToast('Could not copy the review text. You can still write your review on Google.');
      }
    });
  }

  // ---------------- Modal Utilities ----------------
  const bookingModal = document.getElementById('bookingModal');
  const galleryModal = document.getElementById('galleryModal');

  function openModal(modal) {
    if (!modal) return;
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeAllModals() {
    [bookingModal, galleryModal].forEach((m) => {
      if (m) {
        m.classList.remove('open');
        m.setAttribute('aria-hidden', 'true');
      }
    });
    document.body.style.overflow = '';
  }

  document.querySelectorAll('[data-close-modal]').forEach((btn) => {
    btn.addEventListener('click', closeAllModals);
  });

  [bookingModal, galleryModal].forEach((modal) => {
    if (!modal) return;
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeAllModals();
    });
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeAllModals();
    if (galleryModal && galleryModal.classList.contains('open')) {
      if (e.key === 'ArrowRight') showGallerySlide(currentSlide + 1);
      if (e.key === 'ArrowLeft') showGallerySlide(currentSlide - 1);
    }
  });

  // ---------------- Booking Modal & WhatsApp Submission ----------------
  const bookingForm = document.getElementById('bookingForm');
  const bookingService = document.getElementById('bookingService');
  const bookingPreference = document.getElementById('bookingPreference');
  const bookingDate = document.getElementById('bookingDate');

  // Set default date to today
  if (bookingDate) {
    const today = new Date();
    const yyyy = today.getFullYear();
    const mm = String(today.getMonth() + 1).padStart(2, '0');
    const dd = String(today.getDate()).padStart(2, '0');
    const isoToday = `${yyyy}-${mm}-${dd}`;
    bookingDate.min = isoToday;
    bookingDate.value = isoToday;
  }

  document.querySelectorAll('[data-open-booking]').forEach((trigger) => {
    trigger.addEventListener('click', () => {
      const svc = trigger.dataset.service;
      const pref = trigger.dataset.preference;
      if (svc && bookingService) {
        bookingService.value = svc;
      }
      if (pref && bookingPreference) {
        bookingPreference.value = pref;
      }
      openModal(bookingModal);
    });
  });

  if (bookingForm) {
    bookingForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const service = document.getElementById('bookingService').value;
      const preference = document.getElementById('bookingPreference').value;
      const date = document.getElementById('bookingDate').value;
      const slot = document.getElementById('bookingSlot').value;
      const name = document.getElementById('bookingName').value.trim();
      const phone = document.getElementById('bookingPhone').value.trim();
      const area = document.getElementById('bookingArea').value.trim();
      const notes = document.getElementById('bookingNotes').value.trim();

      const lines = [
        'Hello RelaxCare Home Massage! I would like to book a session:',
        '',
        `*Therapy:* ${service}`,
        `*Preference:* ${preference}`,
        `*Date:* ${date}`,
        `*Time Slot:* ${slot}`,
        `*Name:* ${name}`,
        `*Phone:* ${phone}`,
        `*Location:* ${area}`
      ];

      if (notes) {
        lines.push(`*Notes:* ${notes}`);
      }

      const encodedMsg = encodeURIComponent(lines.join('\n'));
      const waUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodedMsg}`;

      showToast('Booking prepared! Redirecting to WhatsApp...');
      closeAllModals();
      window.open(waUrl, '_blank', 'noopener,noreferrer');
    });
  }

  // ---------------- Gallery Lightbox ----------------
  const galleryMainImg = document.getElementById('galleryMainImg');
  const galleryCaptionTitle = document.getElementById('galleryCaptionTitle');
  const galleryCaptionDesc = document.getElementById('galleryCaptionDesc');
  const galleryThumbs = document.getElementById('galleryThumbs');
  const galleryPrev = document.getElementById('galleryPrev');
  const galleryNext = document.getElementById('galleryNext');
  const galleryBookBtn = document.getElementById('galleryBookBtn');

  let currentSlide = 0;

  function buildGalleryThumbs() {
    if (!galleryThumbs) return;
    galleryThumbs.innerHTML = '';
    GALLERY_ITEMS.forEach((item, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'gallery-thumb' + (idx === 0 ? ' active' : '');
      btn.setAttribute('aria-label', `View ${item.title}`);
      btn.innerHTML = `<img src="${item.src}" alt="${item.title}" />`;
      btn.addEventListener('click', () => showGallerySlide(idx));
      galleryThumbs.appendChild(btn);
    });
  }

  function showGallerySlide(index) {
    currentSlide = (index + GALLERY_ITEMS.length) % GALLERY_ITEMS.length;
    const item = GALLERY_ITEMS[currentSlide];
    if (galleryMainImg) {
      galleryMainImg.src = item.src;
      galleryMainImg.alt = item.title;
    }
    if (galleryCaptionTitle) galleryCaptionTitle.textContent = item.title;
    if (galleryCaptionDesc) galleryCaptionDesc.textContent = item.desc;

    if (galleryThumbs) {
      Array.from(galleryThumbs.children).forEach((thumb, i) => {
        thumb.classList.toggle('active', i === currentSlide);
      });
    }
  }

  buildGalleryThumbs();

  if (galleryPrev) galleryPrev.addEventListener('click', () => showGallerySlide(currentSlide - 1));
  if (galleryNext) galleryNext.addEventListener('click', () => showGallerySlide(currentSlide + 1));

  if (galleryBookBtn) {
    galleryBookBtn.addEventListener('click', () => {
      const currentItem = GALLERY_ITEMS[currentSlide];
      closeAllModals();
      if (bookingService && currentItem) {
        bookingService.value = currentItem.title;
      }
      openModal(bookingModal);
    });
  }

  ['openGalleryNav', 'openGalleryMobile', 'openGalleryFooter'].forEach((id) => {
    const el = document.getElementById(id);
    if (!el) return;
    el.addEventListener('click', (e) => {
      e.preventDefault();
      showGallerySlide(0);
      openModal(galleryModal);
    });
  });
})();
