/*
 * Guide behaviour. No libraries.
 * The contents links are plain links and work without this file, and the list is open
 * in the HTML. This file keeps the list open beside the article on a wide screen, folds
 * it away on a smaller one, and marks the section you are reading.
 */
(() => {
  const toc = document.querySelector('[data-toc]');
  if (!toc) return;

  const links = [...toc.querySelectorAll('a[href^="#"]')];
  const wide = window.matchMedia('(min-width: 1100px)');

  /* 1. Wide screens: always open. Smaller screens: closed until tapped, and closed again after a link is followed. */
  const sync = () => { toc.open = wide.matches; };
  sync();
  wide.addEventListener('change', sync);
  toc.querySelector('summary').addEventListener('click', (event) => { if (wide.matches) event.preventDefault(); });
  toc.addEventListener('click', (event) => { if (!wide.matches && event.target.closest('a')) toc.open = false; });

  /* 2. Mark the link for the section that is on screen. */
  if (!('IntersectionObserver' in window)) return;
  const sections = links.map((link) => document.getElementById(link.hash.slice(1))?.closest('section')).filter(Boolean);
  const spy = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      const link = links.find((a) => a.hash === '#' + entry.target.querySelector('h2').id);
      if (!link) return;
      if (entry.isIntersecting) {
        links.forEach((a) => a.removeAttribute('aria-current'));
        link.setAttribute('aria-current', 'location');
      } else {
        link.removeAttribute('aria-current');
      }
    });
  }, { rootMargin: '-25% 0px -70% 0px' });
  sections.forEach((section) => spy.observe(section));
})();
