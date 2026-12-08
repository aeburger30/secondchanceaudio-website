/* ==========================================================================
   Second Chance Audio LLC — Progressive Enhancement Scripts
   ========================================================================== */

(function () {
  'use strict';

  /* ------------------------------------------------------------------------
     1. Mobile Navigation Drawer
     ------------------------------------------------------------------------ */
  const navToggle = document.querySelector('[data-nav-toggle]');
  const siteNav = document.querySelector('[data-site-nav]');

  if (navToggle && siteNav) {
    const closeNav = () => {
      siteNav.classList.remove('is-open');
      navToggle.setAttribute('aria-expanded', 'false');
    };

    navToggle.addEventListener('click', () => {
      const isOpen = siteNav.classList.toggle('is-open');
      navToggle.setAttribute('aria-expanded', String(isOpen));
    });

    siteNav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', closeNav);
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && siteNav.classList.contains('is-open')) {
        closeNav();
        navToggle.focus();
      }
    });

    document.addEventListener('click', (event) => {
      if (
        siteNav.classList.contains('is-open') &&
        !siteNav.contains(event.target) &&
        !navToggle.contains(event.target)
      ) {
        closeNav();
      }
    });
  }

  /* ------------------------------------------------------------------------
     2. Interactive Analog Tuner Faceplate (Home Page)
     ------------------------------------------------------------------------ */
  const tuner = document.querySelector('[data-tuner]');
  if (tuner) {
    const needle = tuner.querySelector('[data-tuner-needle]');
    const metaEl = tuner.querySelector('[data-tuner-meta]');
    const titleEl = tuner.querySelector('[data-tuner-title]');
    const descEl = tuner.querySelector('[data-tuner-desc]');
    const ctaEl = tuner.querySelector('[data-tuner-cta]');
    const presetButtons = Array.from(tuner.querySelectorAll('[data-preset]'));

    const activatePreset = (btn) => {
      const freq = btn.dataset.freq || '87.3';
      const channel = btn.dataset.channel || 'CH-01';
      const title = btn.dataset.title || '';
      const desc = btn.dataset.desc || '';
      const href = btn.dataset.href || '#projects';
      const pos = btn.dataset.pos || '12.5';

      presetButtons.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-pressed', String(active));
      });

      if (needle) {
        needle.style.left = pos + '%';
      }
      if (metaEl) {
        metaEl.textContent = channel + ' • ' + freq + ' FM';
      }
      if (titleEl) {
        titleEl.textContent = title;
      }
      if (descEl) {
        descEl.textContent = desc;
      }
      if (ctaEl) {
        ctaEl.setAttribute('href', href);
      }
    };

    presetButtons.forEach((btn) => {
      btn.addEventListener('click', () => activatePreset(btn));
      btn.addEventListener('mouseenter', () => activatePreset(btn));
    });
  }

  /* ------------------------------------------------------------------------
     3. Copy Business Email Helper
     ------------------------------------------------------------------------ */
  document.querySelectorAll('[data-copy-email]').forEach((button) => {
    button.addEventListener('click', async () => {
      const email = button.dataset.copyEmail || 'admin@secondchanceaudio.com';
      const feedbackId = button.getAttribute('aria-describedby');
      const feedbackEl = feedbackId ? document.getElementById(feedbackId) : null;
      const originalText = button.textContent;

      let copied = false;
      if (navigator.clipboard && window.isSecureContext) {
        try {
          await navigator.clipboard.writeText(email);
          copied = true;
        } catch (_) {
          copied = false;
        }
      }

      if (!copied) {
        const tempInput = document.createElement('input');
        tempInput.value = email;
        tempInput.setAttribute('readonly', '');
        tempInput.style.position = 'absolute';
        tempInput.style.left = '-9999px';
        document.body.appendChild(tempInput);
        tempInput.select();
        try {
          copied = document.execCommand('copy');
        } catch (_) {
          copied = false;
        }
        document.body.removeChild(tempInput);
      }

      button.textContent = copied ? 'Copied!' : email;
      if (feedbackEl) {
        feedbackEl.textContent = copied
          ? 'Copied admin@secondchanceaudio.com to clipboard.'
          : 'Email: ' + email;
      }

      window.setTimeout(() => {
        button.textContent = originalText;
      }, 2200);
    });
  });

  /* ------------------------------------------------------------------------
     4. Dynamic Copyright Year (keeps 2026 minimum)
     ------------------------------------------------------------------------ */
  const yearEl = document.querySelector('[data-year]');
  if (yearEl) {
    const currentYear = new Date().getFullYear();
    if (currentYear >= 2026) {
      yearEl.textContent = String(currentYear);
    }
  }
})();
