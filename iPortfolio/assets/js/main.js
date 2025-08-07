// Rewritten fully in Vanilla JavaScript (no jQuery)
(function () {
  "use strict";

  /** Header toggle */
  const headerToggleBtn = document.querySelector('.header-toggle');
  function headerToggle() {
    document.querySelector('#header').classList.toggle('header-show');
    headerToggleBtn.classList.toggle('bi-list');
    headerToggleBtn.classList.toggle('bi-x');
  }
  headerToggleBtn.addEventListener('click', headerToggle);

  /** Hide mobile nav on same-page/hash links */
  document.querySelectorAll('#navmenu a').forEach(navmenu => {
    navmenu.addEventListener('click', () => {
      if (document.querySelector('.header-show')) {
        headerToggle();
      }
    });
  });

  /** Toggle mobile nav dropdowns */
  document.querySelectorAll('.navmenu .toggle-dropdown').forEach(navmenu => {
    navmenu.addEventListener('click', function (e) {
      e.preventDefault();
      this.parentNode.classList.toggle('active');
      this.parentNode.nextElementSibling.classList.toggle('dropdown-active');
      e.stopImmediatePropagation();
    });
  });

  /** Preloader */
  const preloader = document.querySelector('#preloader');
  if (preloader) {
    window.addEventListener('load', () => preloader.remove());
  }

  /** Scroll top button */
  const scrollTop = document.querySelector('.scroll-top');
  function toggleScrollTop() {
    if (scrollTop) {
      window.scrollY > 100 ? scrollTop.classList.add('active') : scrollTop.classList.remove('active');
    }
  }
  if (scrollTop) {
    scrollTop.addEventListener('click', e => {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }
  window.addEventListener('load', toggleScrollTop);
  document.addEventListener('scroll', toggleScrollTop);

  /** Animation on scroll */
  function aosInit() {
    AOS.init({ duration: 600, easing: 'ease-in-out', once: true, mirror: false });
  }
  window.addEventListener('load', aosInit);

  /** Typed.js */
  const selectTyped = document.querySelector('.typed');
  if (selectTyped) {
    let typedStrings = selectTyped.getAttribute('data-typed-items').split(',');
    new Typed('.typed', {
      strings: typedStrings,
      loop: true,
      typeSpeed: 100,
      backSpeed: 50,
      backDelay: 2000
    });
  }

  /** Pure Counter */
  new PureCounter();

  /** Skills progress */
  document.querySelectorAll('.skills-animation').forEach(item => {
    new Waypoint({
      element: item,
      offset: '80%',
      handler: function () {
        item.querySelectorAll('.progress .progress-bar').forEach(el => {
          el.style.width = el.getAttribute('aria-valuenow') + '%';
        });
      }
    });
  });

  /** GLightbox */
  GLightbox({ selector: '.glightbox' });

  /** Isotope */
  document.querySelectorAll('.isotope-layout').forEach(isotopeItem => {
    let layout = isotopeItem.dataset.layout || 'masonry';
    let filter = isotopeItem.dataset.defaultFilter || '*';
    let sort = isotopeItem.dataset.sort || 'original-order';

    imagesLoaded(isotopeItem.querySelector('.isotope-container'), function () {
      const initIsotope = new Isotope(isotopeItem.querySelector('.isotope-container'), {
        itemSelector: '.isotope-item',
        layoutMode: layout,
        filter: filter,
        sortBy: sort
      });

      isotopeItem.querySelectorAll('.isotope-filters li').forEach(filterBtn => {
        filterBtn.addEventListener('click', function () {
          isotopeItem.querySelector('.filter-active').classList.remove('filter-active');
          this.classList.add('filter-active');
          initIsotope.arrange({ filter: this.getAttribute('data-filter') });
          aosInit();
        });
      });
    });
  });

  /** Swiper */
  function initSwiper() {
    document.querySelectorAll('.init-swiper').forEach(swiperElement => {
      let config = JSON.parse(swiperElement.querySelector('.swiper-config').innerText.trim());
      if (swiperElement.classList.contains('swiper-tab')) {
        initSwiperWithCustomPagination(swiperElement, config);
      } else {
        new Swiper(swiperElement, config);
      }
    });
  }
  window.addEventListener('load', initSwiper);

  /** Scroll to anchor on load */
  window.addEventListener('load', () => {
    if (window.location.hash) {
      const section = document.querySelector(window.location.hash);
      if (section) {
        setTimeout(() => {
          const offset = parseInt(getComputedStyle(section).scrollMarginTop);
          window.scrollTo({ top: section.offsetTop - offset, behavior: 'smooth' });
        }, 100);
      }
    }
  });

  /** Scrollspy */
  function navmenuScrollspy() {
    const links = document.querySelectorAll('.navmenu a');
    links.forEach(link => {
      if (!link.hash) return;
      const section = document.querySelector(link.hash);
      if (!section) return;
      const position = window.scrollY + 200;
      if (position >= section.offsetTop && position <= (section.offsetTop + section.offsetHeight)) {
        document.querySelectorAll('.navmenu a.active').forEach(el => el.classList.remove('active'));
        link.classList.add('active');
      } else {
        link.classList.remove('active');
      }
    });
  }
  window.addEventListener('load', navmenuScrollspy);
  document.addEventListener('scroll', navmenuScrollspy);

  /** Contact form submission */
  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', async function (e) {
  e.preventDefault();

  const loading = contactForm.querySelector('.loading');
const errorMessage = contactForm.querySelector('.error-message');
const sentMessage = contactForm.querySelector('.sent-message');

loading.classList.remove('d-none');
errorMessage.classList.add('d-none');
sentMessage.classList.add('d-none');

const formData = new FormData(contactForm);

try {
  const response = await fetch(contactForm.action, {
    method: 'POST',
    body: formData
  });

  const result = await response.json();

  if (response.ok && result.success) {
    contactForm.reset();
    sentMessage.classList.remove('d-none');
    errorMessage.classList.add('d-none');
  } else {
    errorMessage.textContent = result.message || 'Submission failed.';
    errorMessage.classList.remove('d-none');
    sentMessage.classList.add('d-none');
  }

} catch (error) {
  console.error('Error:', error);
  errorMessage.textContent = 'Error sending message.';
  errorMessage.classList.remove('d-none');
} finally {
  loading.classList.add('d-none');
}

});

  }
})();