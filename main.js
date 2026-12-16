/* Festival Onda — interacciones */
(() => {
  'use strict';

  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));

  /* ---------- Cuenta atrás ---------- */
  const TARGET = new Date('2026-11-20T18:00:00+01:00');
  const cd = {
    root: $('#countdown'),
    days: $('#cd-days'),
    hours: $('#cd-hours'),
    mins: $('#cd-mins'),
    secs: $('#cd-secs'),
  };
  const pad = (n) => String(n).padStart(2, '0');

  function updateCountdown() {
    const diff = TARGET.getTime() - Date.now();
    const totalSecs = Math.floor(Math.max(0, diff) / 1000);
    const days = Math.floor(totalSecs / 86400);
    const hours = Math.floor((totalSecs % 86400) / 3600);
    const mins = Math.floor((totalSecs % 3600) / 60);
    const secs = totalSecs % 60;

    cd.days.textContent = pad(days);
    cd.hours.textContent = pad(hours);
    cd.mins.textContent = pad(mins);
    cd.secs.textContent = pad(secs);

    if (diff <= 0 && cd.root) cd.root.classList.add('is-over');
  }

  if (cd.days) {
    updateCountdown();
    setInterval(updateCountdown, 1000);
  }

  /* ---------- Pestañas de horarios ---------- */
  const tabs = $$('.day-tab');
  const panels = $$('.day-panel');

  function selectTab(tab) {
    tabs.forEach((t) => {
      const active = t === tab;
      t.setAttribute('aria-selected', String(active));
      t.tabIndex = active ? 0 : -1;
    });
    panels.forEach((p) => {
      p.hidden = p.id !== tab.getAttribute('aria-controls');
    });
  }

  tabs.forEach((tab, i) => {
    tab.addEventListener('click', () => selectTab(tab));
    tab.addEventListener('keydown', (e) => {
      let next = null;
      if (e.key === 'ArrowRight') next = tabs[(i + 1) % tabs.length];
      else if (e.key === 'ArrowLeft') next = tabs[(i - 1 + tabs.length) % tabs.length];
      else if (e.key === 'Home') next = tabs[0];
      else if (e.key === 'End') next = tabs[tabs.length - 1];
      if (next) {
        e.preventDefault();
        next.focus();
        selectTab(next);
      }
    });
  });

  /* ---------- Menú móvil ---------- */
  const toggle = $('#nav-toggle');
  const nav = $('#site-nav');

  function closeNav() {
    if (!nav || !toggle) return;
    nav.classList.remove('is-open');
    toggle.setAttribute('aria-expanded', 'false');
    document.body.classList.remove('nav-open');
  }

  if (toggle && nav) {
    toggle.addEventListener('click', () => {
      const open = nav.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded', String(open));
      document.body.classList.toggle('nav-open', open);
    });
    $$('a', nav).forEach((link) => link.addEventListener('click', closeNav));
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && nav.classList.contains('is-open')) {
        closeNav();
        toggle.focus();
      }
    });
  }

  /* ---------- Aparición al hacer scroll ---------- */
  const reveals = $$('[data-reveal]');
  if ('IntersectionObserver' in window && reveals.length) {
    reveals.forEach((el, i) => el.style.setProperty('--d', `${(i % 5) * 70}ms`));
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.12 });
    reveals.forEach((el) => io.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add('in'));
  }

  /* ---------- FAQ: solo una pregunta abierta ---------- */
  const faqItems = $$('.faq details');
  faqItems.forEach((item) => {
    item.addEventListener('toggle', () => {
      if (!item.open) return;
      faqItems.forEach((other) => {
        if (other !== item) other.open = false;
      });
    });
  });

  /* ---------- Newsletter ---------- */
  const form = $('#newsletter-form');
  const note = $('#newsletter-note');
  if (form && note) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const email = $('#email');
      if (!email.value || !email.checkValidity()) {
        note.textContent = 'Revisa tu correo: parece que falta algo.';
        email.focus();
        return;
      }
      note.textContent = '¡Apuntado! Te hemos enviado un correo de confirmación.';
      form.reset();
    });
  }

  /* ---------- Año del footer ---------- */
  const year = $('#year');
  if (year) year.textContent = new Date().getFullYear();
})();
