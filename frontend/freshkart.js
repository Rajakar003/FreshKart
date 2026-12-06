(function () {
  'use strict';

  const PLACEHOLDER_SVG =
    "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Crect fill='%23e9f7ec' width='100' height='100'/%3E%3Ctext x='50%25' y='50%25' dominant-baseline='middle' text-anchor='middle' font-size='12' fill='%23157d2f'%3EImage%3C/text%3E%3C/svg%3E";

  function loadStorage(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }

  function saveStorage(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // Ignore storage errors in restricted environments
    }
  }

  function escapeHtml(str) {
    return String(str).replace(/[&<>"']/g, (ch) => ({
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;'
    }[ch]));
  }

  function debounce(fn, delay) {
    let timer = null;
    return function (...args) {
      clearTimeout(timer);
      timer = setTimeout(() => fn.apply(this, args), delay);
    };
  }

  let toastTimer = null;
  function showToast(msg) {
    let toast = document.getElementById('fk-toast');
    if (!toast) {
      toast = document.createElement('div');
      toast.id = 'fk-toast';
      toast.className = 'fk-toast';
      toast.setAttribute('role', 'status');
      toast.setAttribute('aria-live', 'polite');
      document.body.appendChild(toast);
    }
    toast.textContent = msg;
    toast.classList.add('fk-toast--visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('fk-toast--visible'), 2200);
  }

  function updateCartBadge(cart) {
    const data = cart || loadStorage('fk_cart', {});
    const total = Object.values(data).reduce((sum, qty) => sum + qty, 0);
    const badge = document.querySelector('.fk-cart-badge');
    const cartLink = document.querySelector('a[aria-label^="View cart"]');

    if (badge) badge.textContent = total;
    if (cartLink) cartLink.setAttribute('aria-label', `View cart (${total} items)`);
  }

  // Global capturing error fallback for all <img> elements (including dynamic ones)
  document.addEventListener('error', (e) => {
    const img = e.target;
    if (img && img.tagName === 'IMG' && !img.dataset.fallbackApplied) {
      img.dataset.fallbackApplied = '1';
      img.src = PLACEHOLDER_SVG;
    }
  }, true);

  // Mobile menu toggle
  const menuBtn = document.querySelector('.fk-menu-btn');
  const mobileMenu = document.querySelector('#mobile-menu');
  const overlay = document.querySelector('.fk-mobile-menu-overlay');
  const closeBtn = document.querySelector('.fk-mobile-menu-close');

  if (menuBtn && mobileMenu && overlay && closeBtn) {
    const setMenuOpen = (open) => {
      mobileMenu.classList.toggle('fk-mobile-menu--open', open);
      overlay.classList.toggle('fk-mobile-menu-overlay--visible', open);
      menuBtn.setAttribute('aria-expanded', String(open));
      mobileMenu.setAttribute('aria-hidden', String(!open));
      document.body.style.overflow = open ? 'hidden' : '';
    };

    menuBtn.addEventListener('click', () => setMenuOpen(true));
    closeBtn.addEventListener('click', () => setMenuOpen(false));
    overlay.addEventListener('click', () => setMenuOpen(false));
    mobileMenu.addEventListener('click', (e) => {
      if (e.target.closest('.fk-mobile-nav a')) setMenuOpen(false);
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && mobileMenu.classList.contains('fk-mobile-menu--open')) {
        setMenuOpen(false);
      }
    });
  }

  // Sync cart badge on initial load
  updateCartBadge();

  window.FreshKart = {
    loadStorage,
    saveStorage,
    escapeHtml,
    debounce,
    showToast,
    updateCartBadge
  };
})();
