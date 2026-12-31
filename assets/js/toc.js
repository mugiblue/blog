// Highlights the section being read in a post's side contents.
(() => {
  const sections = [...document.querySelectorAll('.toc-side a[href^="#"]')]
    .map((link) => ({ link, heading: document.getElementById(decodeURIComponent(link.hash.slice(1))) }))
    .filter((s) => s.heading);
  if (sections.length === 0) return;

  const update = () => {
    // The last heading above 30% of the viewport height is the current one,
    // or the last of all at the end of the page, where a short section cannot get that high.
    const atEnd = scrollY > 0 && innerHeight + scrollY >= document.documentElement.scrollHeight - 2;
    const current = atEnd
      ? sections.at(-1)
      : sections.findLast((s) => s.heading.getBoundingClientRect().top < innerHeight * 0.3);
    for (const s of sections) {
      if (s === current) s.link.setAttribute('aria-current', 'location');
      else s.link.removeAttribute('aria-current');
    }
  };

  addEventListener('scroll', update, { passive: true });
  addEventListener('resize', update);
  update();
})();
