/* ==========================================================================
   Palinofky — Theme toggle + image placeholder handling
   ========================================================================== */

(function () {
  var html = document.documentElement;
  var themeToggle = document.querySelector('.theme-toggle');
  var storedTheme = localStorage.getItem('theme');

  // Default to dark mode
  function setTheme(theme) {
    html.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
    updateToggleIcon(theme);
  }

  function updateToggleIcon(theme) {
    var icon = themeToggle.querySelector('svg');
    if (!icon) {
      return;
    }
    if (theme === 'light') {
      icon.innerHTML = '<path d="M20 35.4H2.6M12.3 2.6V20M7.8 34.7l12.6-12.6M34.7 7.8l-12.6 12.6"/><circle cx="12" cy="12" r="5"/>';
    } else {
      icon.innerHTML = '<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79"/>';
    }
  }

  if (storedTheme) {
    setTheme(storedTheme);
  } else {
    setTheme('dark');
  }

  themeToggle.addEventListener('click', function () {
    var current = html.getAttribute('data-theme');
    var next = current === 'light' ? 'dark' : 'light';
    setTheme(next);
  });

  // Mobile hamburger menu toggle
  var menuToggle = document.querySelector('.nav-menu-toggle');
  var menuGroup = document.querySelector('.nav-links-group');

  if (menuToggle && menuGroup) {
    menuToggle.addEventListener('click', function () {
      var isOpen = menuGroup.classList.contains('open');
      menuGroup.classList.toggle('open');
      menuToggle.setAttribute('aria-expanded', !isOpen);
    });

    // Close menu when a nav link is clicked
    menuGroup.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        menuGroup.classList.remove('open');
        menuToggle.setAttribute('aria-expanded', 'false');
      });
    });

    // Close menu when clicking outside
    document.addEventListener('click', function (event) {
      if (
        menuGroup.classList.contains('open') &&
        !menuToggle.contains(event.target) &&
        !menuGroup.contains(event.target)
      ) {
        menuGroup.classList.remove('open');
        menuToggle.setAttribute('aria-expanded', 'false');
      }
    });
  }

  // Hide broken image placeholders and show fallback text when image files are missing
  document.querySelectorAll('img[data-placeholder]').forEach(function (img) {
    var fallback = img.nextElementSibling;

    function showFallback() {
      img.style.display = 'none';
      if (fallback && fallback.classList.contains('image-fallback')) {
        fallback.style.display = 'block';
      }
    }

    function hideFallback() {
      img.style.display = 'block';
      if (fallback && fallback.classList.contains('image-fallback')) {
        fallback.style.display = 'none';
      }
    }

    img.addEventListener('error', showFallback);
    img.addEventListener('load', hideFallback);

    // Handle already-loaded / cached images that failed silently
    if (img.complete && img.naturalWidth === 0) {
      showFallback();
    }
  });

  // Carousel gallery
  var carouselTrack = document.querySelector('.carousel-track');
  var carouselSlides = document.querySelectorAll('.carousel-slide');
  var carouselDots = document.querySelectorAll('.carousel-dot');
  var carouselPrev = document.querySelector('.carousel-prev');
  var carouselNext = document.querySelector('.carousel-next');

  if (carouselTrack && carouselSlides.length > 0) {
    var currentIndex = 0;

    function goToSlide(index) {
      if (index < 0) {
        index = carouselSlides.length - 1;
      } else if (index >= carouselSlides.length) {
        index = 0;
      }
      currentIndex = index;
      carouselTrack.style.transform = 'translateX(-' + currentIndex * 33.333 + '%)';

      carouselDots.forEach(function (dot, i) {
        if (i === currentIndex) {
          dot.classList.add('active');
        } else {
          dot.classList.remove('active');
        }
      });
    }

    carouselPrev.addEventListener('click', function () {
      goToSlide(currentIndex - 1);
    });

    carouselNext.addEventListener('click', function () {
      goToSlide(currentIndex + 1);
    });

    carouselDots.forEach(function (dot) {
      dot.addEventListener('click', function () {
        var idx = parseInt(dot.getAttribute('data-index'), 10);
        goToSlide(idx);
      });
    });
  }

  // Expandable privacy policy
  var privacyToggles = document.querySelectorAll('.privacy-toggle');
  privacyToggles.forEach(function (toggle) {
    var targetId = toggle.getAttribute('data-target');
    var fullPolicy = document.getElementById(targetId);
    if (!fullPolicy) {
      return;
    }
    toggle.addEventListener('click', function () {
      var isExpanded = fullPolicy.classList.toggle('expanded');
      toggle.classList.toggle('expanded', isExpanded);
      toggle.setAttribute('aria-expanded', isExpanded);
      var btnText = toggle.querySelector('.privacy-toggle-text');
      if (btnText) {
        btnText.textContent = isExpanded ? 'Show less' : 'Show full policy';
      }
    });
  });
})();
