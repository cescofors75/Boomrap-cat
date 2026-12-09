(() => {
  'use strict';
  const page = document.documentElement;
  document.addEventListener('DOMContentLoaded', () => {
    const nav = document.querySelector('.station-nav');
    const sections = Array.from(nav.querySelectorAll('a[href^="#"]'), link => [link, document.getElementById(link.hash.slice(1))]).filter(([, section]) => section);
    function showSection() {
      if (!sections.length) return;
      const edge = document.getElementById('dial').offsetHeight + 115;
      let current = sections[0][0];
      for (const [link, section] of sections) {
        if (section.getBoundingClientRect().top <= edge) current = link;
      }
      if (window.innerHeight + window.scrollY >= page.scrollHeight - 1) current = sections.at(-1)[0];
      for (const [link] of sections) {
        if (link === current) link.setAttribute('aria-current', 'location');
        else link.removeAttribute('aria-current');
      }
    }
    window.addEventListener('scroll', showSection, {passive:true});
    window.addEventListener('resize', showSection);
    showSection();
  });
})();
