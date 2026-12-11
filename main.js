(function () {
  'use strict';

  var doc = document;
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  var FOCUSABLE = 'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

  /* ========================================================================
     Current year
     ======================================================================== */

  var currentYear = new Date().getFullYear();

  Array.prototype.forEach.call(doc.querySelectorAll('[data-year]'), function (node) {
    node.textContent = String(currentYear);
  });

  /* ========================================================================
     Active section highlight
     ======================================================================== */

  var navLinks = doc.querySelectorAll('[data-nav-link]');
  var sections = [];

  Array.prototype.forEach.call(navLinks, function (link) {
    var id = link.getAttribute('href');
    var section = id ? doc.querySelector(id) : null;

    if (section) {
      sections.push({ link: link, section: section });
    }
  });

  function updateActiveSection() {
    if (!sections.length) {
      return;
    }

    var marker = window.innerHeight * 0.4;
    var activeLink = null;

    sections.forEach(function (pair) {
      if (pair.section.getBoundingClientRect().top <= marker) {
        activeLink = pair.link;
      }
    });

    sections.forEach(function (pair) {
      if (pair.link === activeLink) {
        pair.link.setAttribute('aria-current', 'true');
      } else {
        pair.link.removeAttribute('aria-current');
      }
    });
  }

  /* ========================================================================
     Header — transparent until scroll
     ======================================================================== */

  var header = doc.querySelector('[data-header]');
  var progressBar = doc.querySelector('[data-progress]');
  var scrollQueued = false;

  function onScrollFrame() {
    scrollQueued = false;

    if (header) {
      header.classList.toggle('is-scrolled', window.scrollY > 8);
    }

    if (progressBar) {
      var scrollable = doc.documentElement.scrollHeight - window.innerHeight;
      var ratio = scrollable > 0 ? Math.min(1, Math.max(0, window.scrollY / scrollable)) : 0;
      progressBar.style.transform = 'scaleX(' + ratio + ')';
    }

    updateActiveSection();
  }

  function queueScrollFrame() {
    if (!scrollQueued) {
      scrollQueued = true;
      window.requestAnimationFrame(onScrollFrame);
    }
  }

  window.addEventListener('scroll', queueScrollFrame, { passive: true });
  window.addEventListener('resize', queueScrollFrame);
  queueScrollFrame();

  /* ========================================================================
     Mobile navigation — slide-in drawer with focus trap
     ======================================================================== */

  var mobileNav = doc.querySelector('[data-mobile-nav]');
  var menuToggle = doc.querySelector('[data-menu-toggle]');
  var menuPanel = doc.querySelector('[data-menu-panel]');
  var menuCloseButtons = doc.querySelectorAll('[data-menu-close]');
  var menuOpen = false;
  var lastFocused = null;

  function getPanelFocusables() {
    if (!menuPanel) {
      return [];
    }

    return Array.prototype.filter.call(menuPanel.querySelectorAll(FOCUSABLE), function (node) {
      return node.getClientRects().length > 0;
    });
  }

  function trapFocus(event) {
    if (event.key !== 'Tab' || !menuOpen) {
      return;
    }

    var focusables = getPanelFocusables();

    if (!focusables.length) {
      event.preventDefault();
      return;
    }

    var first = focusables[0];
    var last = focusables[focusables.length - 1];
    var active = doc.activeElement;

    if (event.shiftKey) {
      if (active === first || !menuPanel.contains(active)) {
        event.preventDefault();
        last.focus();
      }
    } else if (active === last || !menuPanel.contains(active)) {
      event.preventDefault();
      first.focus();
    }
  }

  function onMenuKeydown(event) {
    if (event.key === 'Escape') {
      event.preventDefault();
      closeMenu(true);
    } else {
      trapFocus(event);
    }
  }

  function openMenu() {
    if (!mobileNav || !menuToggle || menuOpen) {
      return;
    }

    menuOpen = true;
    lastFocused = doc.activeElement;

    mobileNav.classList.add('is-open');
    mobileNav.setAttribute('aria-hidden', 'false');
    menuToggle.setAttribute('aria-expanded', 'true');
    menuToggle.setAttribute('aria-label', 'Close menu');
    doc.body.classList.add('nav-open');

    doc.addEventListener('keydown', onMenuKeydown);

    var focusables = getPanelFocusables();

    if (focusables.length) {
      window.setTimeout(function () {
        focusables[0].focus({ preventScroll: true });
      }, 60);
    }
  }

  function closeMenu(returnFocus) {
    if (!mobileNav || !menuToggle || !menuOpen) {
      return;
    }

    menuOpen = false;

    mobileNav.classList.remove('is-open');
    mobileNav.setAttribute('aria-hidden', 'true');
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.setAttribute('aria-label', 'Open menu');
    doc.body.classList.remove('nav-open');

    doc.removeEventListener('keydown', onMenuKeydown);

    if (returnFocus !== false) {
      var target = lastFocused && lastFocused !== doc.body && doc.contains(lastFocused)
        ? lastFocused
        : menuToggle;
      target.focus({ preventScroll: true });
    }
  }

  if (mobileNav && menuToggle) {
    menuToggle.addEventListener('click', function () {
      if (menuOpen) {
        closeMenu(true);
      } else {
        openMenu();
      }
    });

    Array.prototype.forEach.call(menuCloseButtons, function (button) {
      button.addEventListener('click', function () {
        closeMenu(true);
      });
    });

    Array.prototype.forEach.call(mobileNav.querySelectorAll('a[href]'), function (link) {
      link.addEventListener('click', function () {
        closeMenu(false);
      });
    });

    window.addEventListener('resize', function () {
      if (menuOpen && window.innerWidth > 960) {
        closeMenu(false);
      }
    });
  }

  /* ========================================================================
     Copy email address
     ======================================================================== */

  var copyButton = doc.querySelector('[data-copy-email]');
  var copyLabel = copyButton ? copyButton.querySelector('.copy-label') : null;
  var copyStatus = doc.querySelector('[data-copy-status]');
  var copyTimer = null;

  function setCopyState(state) {
    if (!copyButton) {
      return;
    }

    copyButton.classList.toggle('is-copied', state === 'copied');

    if (copyLabel) {
      copyLabel.textContent = state === 'copied' ? 'Copied' : state === 'failed' ? 'Copy failed' : 'Copy email';
    }

    if (copyStatus) {
      copyStatus.textContent = state === 'copied' ? 'Email address copied to clipboard.'
        : state === 'failed' ? 'Copy failed. The email address is ronnie.villagracia@gmail.com.'
          : '';
    }

    window.clearTimeout(copyTimer);

    if (state !== 'idle') {
      copyTimer = window.setTimeout(function () {
        setCopyState('idle');
      }, 2200);
    }
  }

  function copyWithFallback(text) {
    var area = doc.createElement('textarea');
    area.value = text;
    area.setAttribute('readonly', '');
    area.style.position = 'fixed';
    area.style.top = '-1000px';
    area.style.opacity = '0';
    doc.body.appendChild(area);
    area.select();

    var succeeded = false;

    try {
      succeeded = doc.execCommand('copy');
    } catch (error) {
      succeeded = false;
    }

    doc.body.removeChild(area);
    return succeeded;
  }

  if (copyButton) {
    copyButton.addEventListener('click', function () {
      var email = copyButton.getAttribute('data-copy-email');

      if (!email) {
        return;
      }

      function finish(succeeded) {
        setCopyState(succeeded ? 'copied' : 'failed');
      }

      if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(email).then(function () {
          finish(true);
        }, function () {
          finish(copyWithFallback(email));
        });
      } else {
        finish(copyWithFallback(email));
      }
    });
  }

  /* ========================================================================
     Print / download CV
     ======================================================================== */

  Array.prototype.forEach.call(doc.querySelectorAll('[data-print]'), function (button) {
    button.addEventListener('click', function () {
      window.print();
    });
  });

  /* ========================================================================
     Scroll reveal
     ======================================================================== */

  if (!reduceMotion.matches && 'IntersectionObserver' in window) {
    var staggerGroups = doc.querySelectorAll('[data-stagger]');

    Array.prototype.forEach.call(staggerGroups, function (group) {
      Array.prototype.forEach.call(group.children, function (child, index) {
        child.style.setProperty('--d', String(Math.min(index, 4)));
      });
    });

    var revealItems = doc.querySelectorAll('[data-reveal], [data-stagger]');

    if (revealItems.length) {
      var revealObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            revealObserver.unobserve(entry.target);
          }
        });
      }, { rootMargin: '0px 0px -6% 0px', threshold: 0.1 });

      Array.prototype.forEach.call(revealItems, function (item) {
        revealObserver.observe(item);
      });
    }
  } else {
    Array.prototype.forEach.call(doc.querySelectorAll('[data-reveal], [data-stagger]'), function (item) {
      item.classList.add('is-visible');
    });
  }
})();
