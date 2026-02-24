(function () {
  'use strict';

  // Current year in footer
  var yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // Theme toggle (dark / light)
  var themeToggle = document.querySelector('.theme-toggle');
  var html = document.documentElement;

  function getStoredTheme() {
    try {
      return localStorage.getItem('theme');
    } catch (e) {
      return null;
    }
  }

  function setTheme(theme) {
    if (theme === 'dark' || theme === 'light') {
      html.setAttribute('data-theme', theme);
      try {
        localStorage.setItem('theme', theme);
      } catch (e) {}
      if (themeToggle) {
        themeToggle.textContent = theme === 'dark' ? '☀️' : '🌓';
        themeToggle.setAttribute('aria-label', theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode');
      }
    } else {
      html.removeAttribute('data-theme');
      if (themeToggle) {
        themeToggle.textContent = '🌓';
        themeToggle.setAttribute('aria-label', 'Toggle dark mode');
      }
    }
  }

  if (themeToggle) {
    var stored = getStoredTheme();
    if (stored) setTheme(stored);
    themeToggle.addEventListener('click', function () {
      var current = html.getAttribute('data-theme');
      var prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
      if (current === 'dark') setTheme('light');
      else if (current === 'light') setTheme('dark');
      else setTheme(prefersDark ? 'light' : 'dark');
    });
  }

  // Contact form: no backend on GitHub Pages — show success + mailto hint
  var form = document.getElementById('contact-form');
  var feedback = document.getElementById('form-feedback');

  if (form && feedback) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var name = (document.getElementById('name') && document.getElementById('name').value) || '';
      var email = (document.getElementById('email') && document.getElementById('email').value) || '';
      var subject = (document.getElementById('subject') && document.getElementById('subject').value) || 'Portfolio contact';
      var message = (document.getElementById('message') && document.getElementById('message').value) || '';

      // Optional: open mailto so user can send from their client
      var mailto = 'mailto:shiv@example.com?subject=' + encodeURIComponent(subject) +
        '&body=' + encodeURIComponent('Name: ' + name + '\nEmail: ' + email + '\n\n' + message);

      feedback.classList.remove('form-error', 'form-success', 'visually-hidden');
      feedback.classList.add('form-success');
      feedback.setAttribute('aria-live', 'polite');
      feedback.innerHTML = 'Thanks. Your message is ready to send. <a href="' + mailto + '" class="btn btn-secondary" style="margin-top:0.5rem;display:inline-block;">Open in email client</a>';
    });
  }
})();
