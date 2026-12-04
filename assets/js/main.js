/**
* Template Name: BizLand
* Template URL: https://bootstrapmade.com/bizland-bootstrap-business-template/
* Updated: Dec 05 2024 with Bootstrap v5.3.3
* Author: BootstrapMade.com
* License: https://bootstrapmade.com/license/
*/

(function() {
  "use strict";

  /**
   * Apply .scrolled class to the body as the page is scrolled down
   */
  function toggleScrolled() {
    const selectBody = document.querySelector('body');
    const selectHeader = document.querySelector('#header');
    if (!selectHeader.classList.contains('scroll-up-sticky') && !selectHeader.classList.contains('sticky-top') && !selectHeader.classList.contains('fixed-top')) return;
    window.scrollY > 100 ? selectBody.classList.add('scrolled') : selectBody.classList.remove('scrolled');
  }

  document.addEventListener('scroll', toggleScrolled);
  window.addEventListener('load', toggleScrolled);

  /**
   * Mobile nav toggle
   */
  const mobileNavToggleBtn = document.querySelector('.mobile-nav-toggle');

  function mobileNavToogle() {
    document.querySelector('body').classList.toggle('mobile-nav-active');
    mobileNavToggleBtn.classList.toggle('bi-list');
    mobileNavToggleBtn.classList.toggle('bi-x');
  }
  if (mobileNavToggleBtn) {
    mobileNavToggleBtn.addEventListener('click', mobileNavToogle);
  }

  /**
   * Hide mobile nav on same-page/hash links
   */
  document.querySelectorAll('#navmenu a').forEach(navmenu => {
    navmenu.addEventListener('click', () => {
      if (document.querySelector('.mobile-nav-active')) {
        mobileNavToogle();
      }
    });

  });

  /**
   * Toggle mobile nav dropdowns
   */
  document.querySelectorAll('.navmenu .toggle-dropdown').forEach(navmenu => {
    navmenu.addEventListener('click', function(e) {
      e.preventDefault();
      this.parentNode.classList.toggle('active');
      this.parentNode.nextElementSibling.classList.toggle('dropdown-active');
      e.stopImmediatePropagation();
    });
  });

  /**
   * Preloader
   */
  const preloader = document.querySelector('#preloader');
  if (preloader) {
    window.addEventListener('load', () => {
      preloader.remove();
    });
  }

  /**
   * Scroll top button
   */
  let scrollTop = document.querySelector('.scroll-top');
  let scrollAnimationFrame;
  const smoothScrollParameter = '__fitsSmoothScroll';
  const currentUrl = new URL(window.location.href);
  const pendingFragment = currentUrl.searchParams.get(smoothScrollParameter);
  const shouldAnimateInitialHash = pendingFragment !== null;

  function scrollToPosition(destination) {
    if (scrollAnimationFrame) {
      cancelAnimationFrame(scrollAnimationFrame);
    }

    const start = window.scrollY;
    const distance = destination - start;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (reducedMotion || Math.abs(distance) < 1) {
      window.scrollTo(0, destination);
      return;
    }

    const duration = Math.min(360, Math.max(160, Math.abs(distance) * 0.2));
    let startTime;

    function animateScroll(timestamp) {
      if (startTime === undefined) startTime = timestamp;

      const progress = Math.min((timestamp - startTime) / duration, 1);
      const easedProgress = 1 - Math.pow(1 - progress, 3);
      window.scrollTo(0, start + distance * easedProgress);

      if (progress < 1) {
        scrollAnimationFrame = requestAnimationFrame(animateScroll);
      } else {
        scrollAnimationFrame = null;
      }
    }

    scrollAnimationFrame = requestAnimationFrame(animateScroll);
  }

  function scrollToElement(target) {
    const animatedTarget = target.closest('[data-aos]');
    if (animatedTarget) animatedTarget.removeAttribute('data-aos');

    const scrollMarginTop = parseFloat(getComputedStyle(target).scrollMarginTop) || 0;
    const targetTop = window.scrollY + target.getBoundingClientRect().top - scrollMarginTop;
    scrollToPosition(targetTop);
  }

  document.addEventListener('click', (event) => {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

    const link = event.target.closest('a[href]');
    if (!link || link.hasAttribute('download') || (link.target && link.target !== '_self')) return;

    const destination = new URL(link.href, window.location.href);
    if (destination.origin !== window.location.origin || !destination.hash) return;

    const isCurrentDirectoryIndex =
      document.body.classList.contains('index-page') &&
      destination.pathname === new URL('./', window.location.href).pathname &&
      destination.search === window.location.search;

    if ((destination.pathname !== window.location.pathname || destination.search !== window.location.search) && !isCurrentDirectoryIndex) {
      if (destination.searchParams.has(smoothScrollParameter)) return;

      event.preventDefault();
      const fragment = destination.hash.slice(1);
      destination.hash = '';
      destination.searchParams.set(smoothScrollParameter, fragment);
      window.location.assign(destination.href);
      return;
    }

    let targetId;
    try {
      targetId = decodeURIComponent(destination.hash.slice(1));
    } catch {
      return;
    }

    const target = document.getElementById(targetId);
    if (!target) return;

    event.preventDefault();
    const previousUrl = window.location.href;
    if (destination.href !== previousUrl) {
      window.history.pushState(null, '', destination.href);
      if (destination.hash !== new URL(previousUrl).hash) {
        window.dispatchEvent(new HashChangeEvent('hashchange', {
          oldURL: previousUrl,
          newURL: destination.href
        }));
      }
    }
    scrollToElement(target);
  });

  function toggleScrollTop() {
    if (scrollTop) {
      window.scrollY > 100 ? scrollTop.classList.add('active') : scrollTop.classList.remove('active');
    }
  }
  scrollTop.addEventListener('click', (e) => {
    e.preventDefault();
    scrollToPosition(0);
  });

  window.addEventListener('load', toggleScrollTop);
  document.addEventListener('scroll', toggleScrollTop);

  /**
   * Animation on scroll function and init
   */
  function aosInit() {
    AOS.init({
      duration: 600,
      easing: 'ease-in-out',
      once: true,
      mirror: false
    });
  }
  window.addEventListener('load', aosInit);

  /**
   * Animate the skills items on reveal
   */
  let skillsAnimation = document.querySelectorAll('.skills-animation');
  skillsAnimation.forEach((item) => {
    new Waypoint({
      element: item,
      offset: '80%',
      handler: function(direction) {
        let progress = item.querySelectorAll('.progress .progress-bar');
        progress.forEach(el => {
          el.style.width = el.getAttribute('aria-valuenow') + '%';
        });
      }
    });
  });

  /**
   * Initiate Pure Counter
   */
  if (window.PureCounter) {
    new PureCounter();
  }

  /**
   * Frequently Asked Questions Toggle
   */
  document.querySelectorAll('.faq-item h3, .faq-item .faq-toggle').forEach((faqItem) => {
    faqItem.addEventListener('click', () => {
      faqItem.parentNode.classList.toggle('faq-active');
    });
  });

  const initialFragment = shouldAnimateInitialHash ? pendingFragment : window.location.hash.slice(1);
  let initialTargetId;
  try {
    initialTargetId = decodeURIComponent(initialFragment);
  } catch {
    initialTargetId = '';
  }

  const initialTarget = initialTargetId ? document.getElementById(initialTargetId) : null;
  if (initialTarget) {
    const animatedTarget = initialTarget.closest('[data-aos]');
    // AOS shifts the target after the initial fragment jump.
    if (animatedTarget) animatedTarget.removeAttribute('data-aos');

    if (shouldAnimateInitialHash) {
      window.scrollTo(0, 0);
      window.addEventListener('load', () => {
        const previousUrl = window.location.href;
        const targetUrl = new URL(previousUrl);
        targetUrl.searchParams.delete(smoothScrollParameter);
        targetUrl.hash = pendingFragment;
        window.history.replaceState(null, '', targetUrl.href);
        window.dispatchEvent(new HashChangeEvent('hashchange', {
          oldURL: previousUrl,
          newURL: targetUrl.href
        }));
        scrollToElement(initialTarget);
      }, { once: true });
    } else {
      const scrollMarginTop = parseFloat(getComputedStyle(initialTarget).scrollMarginTop) || 0;
      const targetTop = window.scrollY + initialTarget.getBoundingClientRect().top - scrollMarginTop;
      window.scrollTo(0, targetTop);
    }
  }

  /**
   * Navmenu Scrollspy
   */
  let navmenulinks = document.querySelectorAll('.navmenu a');

  function navmenuScrollspy() {
    navmenulinks.forEach(navmenulink => {
      if (!navmenulink.hash) return;
      let section = document.querySelector(navmenulink.hash);
      if (!section) return;
      let position = window.scrollY + 200;
      if (position >= section.offsetTop && position <= (section.offsetTop + section.offsetHeight)) {
        document.querySelectorAll('.navmenu a.active').forEach(link => link.classList.remove('active'));
        navmenulink.classList.add('active');
      } else {
        navmenulink.classList.remove('active');
      }
    })
  }
  window.addEventListener('load', navmenuScrollspy);
  document.addEventListener('scroll', navmenuScrollspy);

})();