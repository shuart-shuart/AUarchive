// Pause motion on anything scrolled out of view: nobody sees it, and each redraw costs.
// Sets data-still on the element; offscreen-pause rules in editorial.css and grain.css do the pausing.
const targets = document.querySelectorAll(
  '.identity, .hero, .paths, .halo, .edge, .echo, .xcover, .field, .front3, .im-cover, .studio, ' +
    '.photo-placeholder, .au-marker, .au-logo',
);
if ('IntersectionObserver' in window && targets.length) {
  const io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) e.target.toggleAttribute('data-still', !e.isIntersecting);
    },
    { rootMargin: '120px' },
  );
  targets.forEach((el) => io.observe(el));
}
