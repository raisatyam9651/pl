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

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initAccordions);
  } else {
    initAccordions();
  }
})();
