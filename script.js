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
     THANK YOU MODAL MOBILE MENU
     ============================================================ */
  (function () {
    const menuToggle = document.getElementById('thankyouMobileMenuToggle');
    const mobileMenu = document.getElementById('thankyouMobileMenu');
    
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
     CONVERSION TRACKING - WhatsApp Click (All WhatsApp buttons grouped)
     ============================================================ */
  (function () {
    // Track all WhatsApp button clicks as one conversion event
    document.querySelectorAll('a[href*="wa.me"], .btn-whatsapp').forEach(function (btn) {
      btn.addEventListener('click', function (e) {
        // Track button location for reporting
        const buttonLocation = btn.closest('header') ? 'header' : 
                               (btn.classList.contains('fab') ? 'floating' : 'other');
        
        if (window.dataLayer) {
          // Unified WhatsApp conversion event
          window.dataLayer.push({
            'event': 'whatsapp_conversion',
            'event_category': 'Conversion',
            'event_label': 'WhatsApp Click',
            'conversion_type': 'whatsapp',
            'button_location': buttonLocation,
            'conversion_value': 1
          });
          
          // Google Ads conversion event
          window.dataLayer.push({
            'event': 'conversion',
            'send_to': 'AW-CONVERSION_ID/WHATSAPP_CONVERSION_LABEL', // Replace with your WhatsApp conversion ID
            'value': 1.0,
            'currency': 'INR'
          });
        }
      });
    });
  })();

  /* ============================================================
     CONVERSION TRACKING - Call Click (All call buttons grouped)
     ============================================================ */
  (function () {
    // Track all call button clicks as one conversion event
    document.querySelectorAll('a[href^="tel:"]').forEach(function (btn) {
      btn.addEventListener('click', function (e) {
        // Track button location for reporting
        const buttonLocation = btn.classList.contains('fab') ? 'floating' : 'other';
        
        if (window.dataLayer) {
          // Unified call conversion event
          window.dataLayer.push({
            'event': 'call_conversion',
            'event_category': 'Conversion',
            'event_label': 'Phone Call Click',
            'conversion_type': 'call',
            'button_location': buttonLocation,
            'conversion_value': 1
          });
          
          // Google Ads conversion event
          window.dataLayer.push({
            'event': 'conversion',
            'send_to': 'AW-CONVERSION_ID/CALL_CONVERSION_LABEL', // Replace with your call conversion ID
            'value': 1.0,
            'currency': 'INR'
          });
        }
      });
    });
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

    function showThankYou(formData) {
      if (modal) {
        modal.classList.add('show');
        document.body.style.overflow = 'hidden';
        
        // Track conversion ONLY when thank you page is actually shown
        if (window.dataLayer) {
          // Form submission conversion event
          window.dataLayer.push({
            'event': 'form_conversion',
            'event_category': 'Conversion',
            'event_label': 'Form Submission',
            'conversion_type': 'form_submission',
            'form_name': formData ? formData.form_name : 'unknown',
            'form_location': formData ? formData.form_location : 'unknown',
            'course_selected': formData ? formData.course_selected : 'none',
            'conversion_value': 1
          });
          
          // Google Ads conversion event
          window.dataLayer.push({
            'event': 'conversion',
            'send_to': 'AW-CONVERSION_ID/FORM_CONVERSION_LABEL', // Replace with your form conversion ID
            'value': 1.0,
            'currency': 'INR'
          });
        }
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
          // Prepare form data for tracking (will be sent when thank you page is shown)
          const formData = {
            form_name: section ? (section.id || 'form') : 'unknown',
            form_location: section ? (section.closest('section')?.id || 'hero') : 'unknown',
            course_selected: select ? select.value : 'none'
          };

          // Clear form inputs
          inputs.forEach(function (inp) {
            inp.value = '';
            inp.style.borderColor = '#C0272D';
          });
          if (select) {
            select.value = '';
            select.style.borderColor = '#C0272D';
          }

          // Show thank you modal - conversion tracking happens inside showThankYou()
          showThankYou(formData);
        }
      });
    });
  })();


});
