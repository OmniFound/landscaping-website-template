/*
 * Shared behaviour for every page. No libraries.
 * Every page reads and works without this file. It adds two small things:
 * the menu on small screens, and the phone bar stepping aside at the visit form.
 */
(() => {
  document.documentElement.classList.add('js');

  /* Menu on small screens. Without this script the Menu link jumps to the same links in the footer. */
  const menuButton = document.querySelector('.menu-button');
  const nav = document.getElementById('site-nav');
  if (menuButton && nav) {
    const setOpen = (open) => {
      nav.classList.toggle('is-open', open);
      menuButton.setAttribute('aria-expanded', String(open));
      menuButton.textContent = open ? 'Close' : 'Menu';
    };
    menuButton.setAttribute('role', 'button');
    menuButton.setAttribute('aria-expanded', 'false');
    menuButton.addEventListener('click', (event) => {
      event.preventDefault();
      setOpen(!nav.classList.contains('is-open'));
    });
    menuButton.addEventListener('keydown', (event) => {
      if (event.key === ' ') { event.preventDefault(); menuButton.click(); }
    });
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && nav.classList.contains('is-open')) { setOpen(false); menuButton.focus(); }
    });
    /* A tap anywhere outside the menu closes it. */
    document.addEventListener('click', (event) => {
      if (nav.classList.contains('is-open') && !nav.contains(event.target) && event.target !== menuButton) setOpen(false);
    });
  }

  /* The phone bar slides away while the visit form is on screen, so it never sits on top of the fields. */
  const bar = document.querySelector('.callbar');
  const form = document.querySelector('#visit form');
  if (bar && form && 'IntersectionObserver' in window) {
    new IntersectionObserver(([entry]) => {
      bar.classList.toggle('is-away', entry.isIntersecting);
    }, { threshold: 0.1 }).observe(form);
  }
})();
