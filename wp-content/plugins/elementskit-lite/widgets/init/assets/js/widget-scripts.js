/* ElementsKit Accordion Interactive Script */
(function () {
  function initAccordions() {
    var togglers = document.querySelectorAll('.ekit-accordion--toggler[data-ekit-toggle="collapse"]');
    togglers.forEach(function (toggler) {
      // Sync initial aria-expanded with card .active state
      var card = toggler.closest('.elementskit-card');
      var targetSelector = toggler.getAttribute('data-target') || toggler.getAttribute('href');
      var target = targetSelector ? document.querySelector(targetSelector) : null;

      if (card && target) {
        var isInitiallyOpen = card.classList.contains('active') || target.classList.contains('show');
        card.classList.toggle('active', isInitiallyOpen);
        target.classList.toggle('show', isInitiallyOpen);
        toggler.setAttribute('aria-expanded', isInitiallyOpen ? 'true' : 'false');
        toggler.classList.toggle('collapsed', !isInitiallyOpen);
      }

      toggler.addEventListener('click', function (e) {
        e.preventDefault();
        if (!card || !target) return;

        var isOpen = target.classList.contains('show');
        var parentSelector = target.getAttribute('data-parent');
        var parent = parentSelector ? document.querySelector(parentSelector) : card.closest('.elementskit-accordion');

        // Close other items in the same accordion group
        if (parent) {
          parent.querySelectorAll('.elementskit-card').forEach(function (otherCard) {
            if (otherCard === card) return;
            otherCard.classList.remove('active');
            var otherToggler = otherCard.querySelector('.ekit-accordion--toggler');
            if (otherToggler) {
              otherToggler.setAttribute('aria-expanded', 'false');
              otherToggler.classList.add('collapsed');
            }
            var otherPanel = otherCard.querySelector('.collapse');
            if (otherPanel) {
              otherPanel.classList.remove('show');
            }
          });
        }

        // Toggle current item
        var nextState = !isOpen;
        card.classList.toggle('active', nextState);
        target.classList.toggle('show', nextState);
        toggler.setAttribute('aria-expanded', nextState ? 'true' : 'false');
        toggler.classList.toggle('collapsed', !nextState);
      });
    });
  }

  function initTestimonialSliders() {
    var sliders = document.querySelectorAll('.elementskit-testimonial-slider');
    sliders.forEach(function (slider) {
      var wrapper = slider.querySelector('.swiper-wrapper');
      var slides = slider.querySelectorAll('.swiper-slide');
      if (!wrapper || slides.length <= 1) return;

      var config = {};
      try {
        config = JSON.parse(slider.getAttribute('data-config') || '{}');
      } catch (e) {}

      var index = 0;
      var total = slides.length;
      var timer = null;

      // Build navigation controls
      var controls = document.createElement('div');
      controls.className = 'ekit-slider-controls';

      var prevBtn = document.createElement('button');
      prevBtn.type = 'button';
      prevBtn.className = 'ekit-slider-btn';
      prevBtn.setAttribute('aria-label', 'Previous testimonial');
      prevBtn.innerHTML = '&#8249;';

      var dotsWrap = document.createElement('div');
      dotsWrap.className = 'ekit-slider-dots';
      var dots = [];
      for (var i = 0; i < total; i++) {
        (function (slideIdx) {
          var dot = document.createElement('button');
          dot.type = 'button';
          dot.className = 'ekit-slider-dot' + (slideIdx === 0 ? ' active' : '');
          dot.setAttribute('aria-label', 'Go to testimonial ' + (slideIdx + 1));
          dot.addEventListener('click', function () {
            goTo(slideIdx);
          });
          dotsWrap.appendChild(dot);
          dots.push(dot);
        })(i);
      }

      var nextBtn = document.createElement('button');
      nextBtn.type = 'button';
      nextBtn.className = 'ekit-slider-btn';
      nextBtn.setAttribute('aria-label', 'Next testimonial');
      nextBtn.innerHTML = '&#8250;';

      controls.appendChild(prevBtn);
      controls.appendChild(dotsWrap);
      controls.appendChild(nextBtn);
      slider.appendChild(controls);

      function goTo(nextIdx) {
        index = (nextIdx + total) % total;
        wrapper.style.transform = 'translateX(-' + (index * 100) + '%)';
        dots.forEach(function (d, di) {
          d.classList.toggle('active', di === index);
        });
      }

      prevBtn.addEventListener('click', function () { goTo(index - 1); });
      nextBtn.addEventListener('click', function () { goTo(index + 1); });

      function startAutoplay() {
        if (config.autoplay === false) return;
        stopAutoplay();
        timer = setInterval(function () {
          goTo(index + 1);
        }, 4500);
      }

      function stopAutoplay() {
        if (timer) {
          clearInterval(timer);
          timer = null;
        }
      }

      if (config.pauseOnHover !== false) {
        slider.addEventListener('mouseenter', stopAutoplay);
        slider.addEventListener('mouseleave', startAutoplay);
      }

      goTo(0);
      startAutoplay();
    });
  }

  function initDpdpBanner() {
    var banner = document.getElementById('dpdp-cookie-banner');
    if (!banner) return;
    try {
      if (localStorage.getItem('dpdp_notice_ack') === '1') {
        banner.hidden = true;
        return;
      }
    } catch (e) {}
    banner.hidden = false;
    var acceptBtn = document.getElementById('dpdp-cookie-accept');
    if (acceptBtn) {
      acceptBtn.addEventListener('click', function () {
        banner.hidden = true;
        try {
          localStorage.setItem('dpdp_notice_ack', '1');
        } catch (e) {}
      });
    }
  }

  function initAll() {
    initAccordions();
    initTestimonialSliders();
    initDpdpBanner();
    var st = document.getElementById('ast-scroll-top');
    if (st && st.parentNode) st.parentNode.removeChild(st);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initAll);
  } else {
    initAll();
  }
})();
