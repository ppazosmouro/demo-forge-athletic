/**
 * Lazy loader for elements that cannot use native `loading="lazy"`.
 *
 * Supported attributes:
 *   data-bg-src      → applied as background-image when near the viewport
 *   data-src         → applied as iframe src when near the viewport
 *
 * The script never blocks rendering: load it with `defer`.
 */
(() => {
  const SELECTOR = '[data-bg-src], iframe[data-src]';
  const elements = Array.from(document.querySelectorAll(SELECTOR));

  if (elements.length === 0) return;

  const load = (element) => {
    if (element.dataset.bgSrc) {
      element.style.backgroundImage = `url("${element.dataset.bgSrc}")`;
      element.classList.add('is-loaded');
      element.removeAttribute('data-bg-src');
      return;
    }

    if (element.dataset.src) {
      element.src = element.dataset.src;
      element.removeAttribute('data-src');
    }
  };

  if (!('IntersectionObserver' in window)) {
    elements.forEach(load);
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        load(entry.target);
        observer.unobserve(entry.target);
      });
    },
    { rootMargin: '300px 0px' }
  );

  elements.forEach((element) => observer.observe(element));
})();
