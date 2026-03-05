/* ============================================================
   IES-GATE ACADEMY — LANDING PAGE SCRIPTS
   Handles: Methodology Slider | Toppers Slider | Reviews Slider | FAQ
   ============================================================ */

document.addEventListener('DOMContentLoaded', function () {

  /* ============================================================
     UTIL: Generic Slider Factory
     ============================================================ */
  function createSlider(options) {
    const { trackId, prevId, nextId, visibleCount, gap } = options;
    const track   = document.getElementById(trackId);
    const prevBtn = document.getElementById(prevId);
    const nextBtn = document.getElementById(nextId);

    if (!track || !prevBtn || !nextBtn) return;

    const slides   = Array.from(track.children);
    let current    = 0;
    const total    = slides.length;
    const maxIndex = Math.max(0, total - visibleCount);

    function getSlideWidth() {
      if (slides[0]) {
        return slides[0].getBoundingClientRect().width + gap;
      }
      return 0;
    }

    function goTo(index) {
      current = Math.max(0, Math.min(index, maxIndex));
      const offset = current * getSlideWidth();
      track.style.transform = `translateX(-${offset}px)`;
    }

    prevBtn.addEventListener('click', function () { goTo(current - 1); });
    nextBtn.addEventListener('click', function () { goTo(current + 1); });

    /* Re-sync on window resize */
    window.addEventListener('resize', function () { goTo(current); });
  }

  /* ============================================================
     METHODOLOGY SLIDER  (shows 2 at a time)
     ============================================================ */
  createSlider({
    trackId:      'methodologySlider',
    prevId:       'methodPrev',
    nextId:       'methodNext',
    visibleCount: 2,
    gap:          40
  });

  /* ============================================================
     TOPPERS SLIDER  (shows 3 at a time, 1 step)
     ============================================================ */
  (function () {
    const track   = document.getElementById('toppersTrack');
    const prevBtn = document.getElementById('topperPrev');
    const nextBtn = document.getElementById('topperNext');

    if (!track || !prevBtn || !nextBtn) return;

    const slides      = Array.from(track.children);
    const total       = slides.length;
    const GAP         = 24;
    let current       = 0;

    function getVisible() {
      return window.innerWidth <= 768 ? 1 : 3;
    }

    function getMaxIndex() {
      return Math.max(0, total - getVisible());
    }

    function getSlideWidth() {
      if (slides[0]) {
        return slides[0].getBoundingClientRect().width + GAP;
      }
      return 0;
    }

    function goTo(index) {
      current = Math.max(0, Math.min(index, getMaxIndex()));
      const offset = current * getSlideWidth();
      track.style.transform = `translateX(-${offset}px)`;
    }

    prevBtn.addEventListener('click', function () { goTo(current - 1); });
    nextBtn.addEventListener('click', function () { goTo(current + 1); });
    window.addEventListener('resize', function () { goTo(current); });
  })();

  /* ============================================================
     REVIEWS SLIDER  (shows 3 at a time, 1 step)
     ============================================================ */
  (function () {
    const track   = document.getElementById('reviewsTrack');
    const trackOuter = document.querySelector('.reviews-track-outer');
    const prevBtn = document.getElementById('reviewPrev');
    const nextBtn = document.getElementById('reviewNext');

    if (!track || !prevBtn || !nextBtn || !trackOuter) return;

    const slides  = Array.from(track.children);
    const total   = slides.length;
    const GAP     = 20;
    let current   = 0;

    function getVisible() {
      if (window.innerWidth <= 768) return 1;
      if (window.innerWidth <= 1024) return 2;
      return 3;
    }

    function getMaxIndex() {
      return Math.max(0, total - getVisible());
    }

    function getSlideWidth() {
      if (trackOuter && slides[0]) {
        const containerWidth = trackOuter.getBoundingClientRect().width;
        const visible = getVisible();
        if (containerWidth > 0) {
          // Calculate card width: (container width - gaps) / number of visible cards
          const gaps = GAP * (visible - 1);
          const cardWidth = (containerWidth - gaps) / visible;
          return cardWidth + GAP;
        }
      }
      return 0;
    }

    function updateCardWidths() {
      if (trackOuter && slides.length > 0) {
        const containerWidth = trackOuter.getBoundingClientRect().width;
        const visible = getVisible();
        
        if (containerWidth > 0) {
          const gaps = GAP * (visible - 1);
          const cardWidth = Math.floor((containerWidth - gaps) / visible);
          
          slides.forEach(function(card) {
            card.style.width = cardWidth + 'px';
            card.style.minWidth = cardWidth + 'px';
            card.style.maxWidth = cardWidth + 'px';
          });
        }
      }
    }

    function goTo(index) {
      current = Math.max(0, Math.min(index, getMaxIndex()));
      const offset = current * getSlideWidth();
      track.style.transform = `translateX(-${offset}px)`;
    }

    // Initialize card widths on load and after DOM is ready
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', function() {
        setTimeout(updateCardWidths, 100);
      });
    } else {
      setTimeout(updateCardWidths, 100);
    }

    prevBtn.addEventListener('click', function () { goTo(current - 1); });
    nextBtn.addEventListener('click', function () { goTo(current + 1); });
    
    let resizeTimeout;
    window.addEventListener('resize', function () { 
      // Debounce resize for better performance
      clearTimeout(resizeTimeout);
      resizeTimeout = setTimeout(function() { 
        updateCardWidths();
        // Reset to valid position if current is out of bounds
        const maxIndex = getMaxIndex();
        if (current > maxIndex) {
          current = maxIndex;
        }
        goTo(current); 
      }, 150);
    });
  })();

  /* ============================================================
     FAQ ACCORDION
     ============================================================ */
  (function () {
    const faqItems = document.querySelectorAll('.faq-item');

    faqItems.forEach(function (item) {
      const question = item.querySelector('.faq-question');
      const answer   = item.querySelector('.faq-answer');

      question.addEventListener('click', function () {
        const isOpen = answer.classList.contains('open');

        /* Close all others */
        faqItems.forEach(function (other) {
          other.querySelector('.faq-question').classList.remove('active');
          other.querySelector('.faq-answer').classList.remove('open');
        });

        /* Toggle current */
        if (!isOpen) {
          question.classList.add('active');
          answer.classList.add('open');
        }
      });
    });
  })();

  /* ============================================================
     MOBILE MENU TOGGLE
     ============================================================ */
  (function () {
    const menuToggle = document.getElementById('mobileMenuToggle');
    const mobileMenu = document.getElementById('mobileMenu');
    
    if (menuToggle && mobileMenu) {
      menuToggle.addEventListener('click', function () {
        mobileMenu.classList.toggle('open');
        menuToggle.classList.toggle('active');
      });
      
      // Close menu when clicking on a link
      const menuLinks = mobileMenu.querySelectorAll('.mobile-menu-link');
      menuLinks.forEach(function (link) {
        link.addEventListener('click', function () {
          mobileMenu.classList.remove('open');
          menuToggle.classList.remove('active');
        });
      });
      
      // Close menu when clicking outside
      document.addEventListener('click', function (e) {
        if (!menuToggle.contains(e.target) && !mobileMenu.contains(e.target)) {
          mobileMenu.classList.remove('open');
          menuToggle.classList.remove('active');
        }
      });
    }
  })();

  /* ============================================================
     NAVBAR SCROLL SHADOW
     ============================================================ */
  (function () {
    const navbar = document.getElementById('navbar');
    if (!navbar) return;
    window.addEventListener('scroll', function () {
      if (window.scrollY > 10) {
        navbar.style.boxShadow = '0 4px 20px rgba(0,0,0,0.12)';
      } else {
        navbar.style.boxShadow = '0 2px 8px rgba(0,0,0,0.06)';
      }
    });
  })();

  /* ============================================================
     SMOOTH ANCHOR SCROLL (accounts for sticky navbar)
     ============================================================ */
  (function () {
    const NAV_H = 80;
    document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
      anchor.addEventListener('click', function (e) {
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
          e.preventDefault();
          const top = target.getBoundingClientRect().top + window.scrollY - NAV_H - 12;
          window.scrollTo({ top: top, behavior: 'smooth' });
        }
      });
    });
  })();

  /* ============================================================
     THANK YOU MODAL
     ============================================================ */
  (function () {
    const modal = document.getElementById('thankyouModal');
    const closeBtn = document.getElementById('thankyouBtn');

    function showThankYou() {
      if (modal) {
        modal.classList.add('show');
        document.body.style.overflow = 'hidden';
      }
    }

    function hideThankYou() {
      if (modal) {
        modal.classList.remove('show');
        document.body.style.overflow = '';
        // Scroll to top of page when closing
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    }

    if (closeBtn) {
      closeBtn.addEventListener('click', function(e) {
        e.preventDefault();
        hideThankYou();
        // Small delay to allow modal to close before scrolling
        setTimeout(function() {
          const formSection = document.getElementById('lead-form-hero');
          if (formSection) {
            formSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }
        }, 300);
      });
    }

    /* ============================================================
       FORM SUBMIT PLACEHOLDER
       ============================================================ */
    document.querySelectorAll('.form-submit, .bottom-form-submit').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const section  = btn.closest('section, .lead-form');
        const inputs   = section ? section.querySelectorAll('.form-input') : [];
        let allFilled  = true;

        inputs.forEach(function (inp) {
          if (inp.hasAttribute('placeholder') && inp.placeholder.includes('*')) {
            if (!inp.value.trim()) {
              allFilled = false;
              inp.style.borderColor = '#E53935';
            } else {
              inp.style.borderColor = '#C0272D';
            }
          }
        });

        // Check select dropdown
        const select = section ? section.querySelector('.form-select') : null;
        if (select && select.value === '') {
          allFilled = false;
          select.style.borderColor = '#E53935';
        } else if (select) {
          select.style.borderColor = '#C0272D';
        }

        if (allFilled) {
          // Clear form inputs
          inputs.forEach(function (inp) {
            inp.value = '';
            inp.style.borderColor = '#C0272D';
          });
          if (select) {
            select.value = '';
            select.style.borderColor = '#C0272D';
          }

          // Show thank you modal
          showThankYou();
        }
      });
    });
  })();

  /* ============================================================
     FEATURES SLIDER (mobile only - shows 1 card per view)
     ============================================================ */
  (function() {
    const track = document.getElementById('featuresSlider');
    const prevBtn = document.getElementById('featurePrev');
    const nextBtn = document.getElementById('featureNext');

    if (!track || !prevBtn || !nextBtn) return;

    const slides = Array.from(track.children);
    let current = 0;
    const GAP = 16;

    function getVisible() {
      // Only show slider on mobile (≤768px)
      if (window.innerWidth <= 768) return 1;
      return 4; // Desktop/tablet shows grid
    }

    function getMaxIndex() {
      const visible = getVisible();
      return Math.max(0, slides.length - visible);
    }

    function getSlideWidth() {
      if (track && slides[0]) {
        const containerWidth = track.parentElement.getBoundingClientRect().width;
        const visible = getVisible();
        if (containerWidth > 0 && visible === 1) {
          // Mobile: card takes full width minus gap
          return containerWidth;
        }
      }
      return 0;
    }

    function updateCardWidths() {
      if (track && slides.length > 0) {
        const containerWidth = track.parentElement.getBoundingClientRect().width;
        const visible = getVisible();
        
        if (containerWidth > 0 && visible === 1) {
          // Mobile: set each card to full width
          slides.forEach(function(card) {
            card.style.width = containerWidth + 'px';
            card.style.minWidth = containerWidth + 'px';
            card.style.maxWidth = containerWidth + 'px';
          });
        } else {
          // Desktop/tablet: reset to auto for grid
          slides.forEach(function(card) {
            card.style.width = '';
            card.style.minWidth = '';
            card.style.maxWidth = '';
          });
        }
      }
    }

    function goTo(index) {
      const visible = getVisible();
      if (visible === 1) {
        // Mobile slider mode
        current = Math.max(0, Math.min(index, getMaxIndex()));
        const offset = current * getSlideWidth();
        track.style.transform = `translateX(-${offset}px)`;
      } else {
        // Desktop/tablet grid mode - no sliding
        track.style.transform = 'translateX(0)';
        current = 0;
      }
    }

    function updateVisibility() {
      const visible = getVisible();
      if (visible === 1) {
        // Show navigation on mobile
        prevBtn.style.display = 'flex';
        nextBtn.style.display = 'flex';
        updateCardWidths();
        goTo(current);
      } else {
        // Hide navigation on desktop/tablet
        prevBtn.style.display = 'none';
        nextBtn.style.display = 'none';
        updateCardWidths();
        goTo(0);
      }
    }

    prevBtn.addEventListener('click', function () { 
      if (getVisible() === 1) goTo(current - 1); 
    });
    nextBtn.addEventListener('click', function () { 
      if (getVisible() === 1) goTo(current + 1); 
    });

    let resizeTimeout;
    window.addEventListener('resize', function () {
      clearTimeout(resizeTimeout);
      resizeTimeout = setTimeout(function() {
        updateVisibility();
      }, 150);
    });

    // Initialize
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', function() {
        setTimeout(function() {
          updateVisibility();
        }, 100);
      });
    } else {
      setTimeout(function() {
        updateVisibility();
      }, 100);
    }
  })();

});
