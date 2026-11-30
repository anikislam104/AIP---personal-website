/**
 * Academic Portfolio Main Script — Anik Islam Pantha
 */
!(function($) {
  "use strict";

  // Normalize legacy hashes (#header, #about -> #home)
  function normalizeHash(hash) {
    if (!hash || hash === '#' || hash === '#header' || hash === '#about') {
      return '#home';
    }
    return hash;
  }

  // Activate a specific section page and update navbar active state
  function activatePage(rawHash, pushHistory) {
    var hash = normalizeHash(rawHash);
    var $target = $(hash);

    if (!$target.length) {
      hash = '#home';
      $target = $('#home');
    }

    // Update active state in desktop and mobile navbars
    $('.nav-menu .active, .mobile-nav .active').removeClass('active');
    $('.nav-menu a[href="' + hash + '"], .mobile-nav a[href="' + hash + '"]')
      .closest('li')
      .addClass('active');

    // Switch visible page section
    $('section.page-section').removeClass('section-show');
    $target.addClass('section-show');

    // Scroll to top smoothly
    window.scrollTo({ top: 0, behavior: 'smooth' });

    // Update URL hash if requested
    if (pushHistory && window.history && window.history.pushState) {
      var newUrl = hash === '#home' ? window.location.pathname : hash;
      window.history.pushState({ page: hash }, '', newUrl);
    }

    // Close mobile nav if open
    if ($('body').hasClass('mobile-nav-active')) {
      $('body').removeClass('mobile-nav-active');
      $('.mobile-nav-toggle i').attr('class', 'icofont-navigation-menu');
      $('.mobile-nav-overly').fadeOut(200);
    }
  }

  // Handle clicks on navbar links and internal page triggers
  $(document).on('click', '.nav-menu a, .mobile-nav a, a.nav-trigger', function(e) {
    var href = $(this).attr('href');
    if (href && href.indexOf('#') === 0) {
      e.preventDefault();
      activatePage(href, true);
      return false;
    }
  });

  // Handle browser back/forward buttons
  $(window).on('popstate hashchange', function() {
    activatePage(window.location.hash || '#home', false);
  });

  // Activate initial section on page load
  $(document).ready(function() {
    if (window.location.hash) {
      activatePage(window.location.hash, false);
    } else {
      activatePage('#home', false);
    }
  });

  // Mobile Navigation setup
  if ($('.nav-menu').length) {
    var $mobile_nav = $('.nav-menu').clone().prop({
      class: 'mobile-nav d-lg-none'
    });
    $('body').append($mobile_nav);
    $('body').prepend('<button type="button" class="mobile-nav-toggle d-lg-none" aria-label="Toggle Navigation"><i class="icofont-navigation-menu"></i></button>');
    $('body').append('<div class="mobile-nav-overly"></div>');

    $(document).on('click', '.mobile-nav-toggle', function() {
      $('body').toggleClass('mobile-nav-active');
      $('.mobile-nav-toggle i').toggleClass('icofont-navigation-menu icofont-close');
      $('.mobile-nav-overly').fadeToggle(200);
    });

    $(document).click(function(e) {
      var container = $(".mobile-nav, .mobile-nav-toggle");
      if (!container.is(e.target) && container.has(e.target).length === 0) {
        if ($('body').hasClass('mobile-nav-active')) {
          $('body').removeClass('mobile-nav-active');
          $('.mobile-nav-toggle i').attr('class', 'icofont-navigation-menu');
          $('.mobile-nav-overly').fadeOut(200);
        }
      }
    });
  }

  // Research Category Filter on the Research Page
  $(document).on('click', '.research-filter-btn', function() {
    var filter = $(this).data('research-filter');
    $('.research-filter-btn').removeClass('active');
    $(this).addClass('active');

    if (filter === 'all') {
      $('.research-group').fadeIn(200);
    } else {
      $('.research-group').each(function() {
        var cat = $(this).data('research-category');
        if (cat === filter) {
          $(this).fadeIn(200);
        } else {
          $(this).hide();
        }
      });
    }
  });

  // Light / Dark Theme Toggle (Defaults to Light Mode)
  function applyTheme(theme) {
    if (theme === 'dark') {
      document.documentElement.setAttribute('data-theme', 'dark');
    } else {
      document.documentElement.removeAttribute('data-theme');
    }
  }

  var savedTheme = null;
  try {
    savedTheme = localStorage.getItem('academic_theme');
  } catch (e) {}
  applyTheme(savedTheme === 'dark' ? 'dark' : 'light');

  $(document).on('click', '#theme-toggle', function() {
    var isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    var nextTheme = isDark ? 'light' : 'dark';
    applyTheme(nextTheme);
    try {
      localStorage.setItem('academic_theme', nextTheme);
    } catch (e) {}
  });

})(jQuery);
