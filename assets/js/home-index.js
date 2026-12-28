// Highlights the post currently in view in the home page's side index.
(() => {
  const links = new Map(
    [...document.querySelectorAll('.home-index a[href^="#post-"]')].map((a) => [a.hash.slice(1), a]),
  );
  const posts = [...document.querySelectorAll('.home-post')].filter((p) => links.has(p.id));
  if (posts.length === 0 || !('IntersectionObserver' in window)) return;

  const visible = new Set();
  const update = () => {
    // The topmost post that is at least partly inside the reading band wins.
    const current = posts.find((p) => visible.has(p.id)) ?? null;
    for (const [id, a] of links) {
      if (current && id === current.id) a.setAttribute('aria-current', 'location');
      else a.removeAttribute('aria-current');
    }
  };

  const observer = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (e.isIntersecting) visible.add(e.target.id);
        else visible.delete(e.target.id);
      }
      update();
    },
    // A band from 20% to 40% of the viewport height counts as "being read".
    { rootMargin: '-20% 0px -60% 0px' },
  );
  posts.forEach((p) => observer.observe(p));
})();
