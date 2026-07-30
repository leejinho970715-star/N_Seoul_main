(() => {
  const initGoodsMotion = () => {
    const heading = document.querySelector('.gg-heading');
    const section = heading?.closest('section');
    const cards = section ? [...section.querySelectorAll('.gg-item')] : [];
    if (!heading || !cards.length || section.dataset.goodsMotionBound) return;
    section.dataset.goodsMotionBound = 'true';

    const setProperty = (element, name, value) => element.style.setProperty(name, value);
    const applyScrollRotation = () => {
      const rect = section.getBoundingClientRect();
      const progress = Math.max(0, Math.min(1, (window.innerHeight - rect.top) / (window.innerHeight + rect.height)));
      cards.forEach((card, index) => {
        const direction = index % 2 ? 1 : -1;
        setProperty(card, '--gg-rotate', `${direction * (progress - .5) * 12}deg`);
      });
      setProperty(heading, '--gg-heading-y', `${(progress - .5) * -14}px`);
    };
    const reveal = () => {
      if (window.gsap) {
        window.gsap.to(heading, { duration: .7, '--gg-opacity': 1, '--gg-heading-y': '0px', ease: 'power3.out' });
        window.gsap.to(cards, { duration: .8, '--gg-opacity': 1, '--gg-x': '0px', '--gg-y': '0px', stagger: .07, ease: 'power3.out' });
      } else {
        setProperty(heading, '--gg-opacity', '1');
        setProperty(heading, '--gg-heading-y', '0px');
        cards.forEach(card => { setProperty(card, '--gg-opacity', '1'); setProperty(card, '--gg-x', '0px'); setProperty(card, '--gg-y', '0px'); });
      }
      applyScrollRotation();
    };
    cards.forEach((card, index) => {
      setProperty(card, '--gg-opacity', '0');
      setProperty(card, '--gg-x', `${index % 2 ? 80 : -80}px`);
      setProperty(card, '--gg-y', '28px');
      card.addEventListener('mouseenter', () => {
        if (window.gsap) window.gsap.to(card, { duration: .45, '--gg-hover-rotate': '45deg', ease: 'power3.out', overwrite: true });
        else setProperty(card, '--gg-hover-rotate', '45deg');
      });
      card.addEventListener('mouseleave', () => {
        if (window.gsap) window.gsap.to(card, { duration: .45, '--gg-hover-rotate': '0deg', ease: 'power3.out', overwrite: true });
        else setProperty(card, '--gg-hover-rotate', '0deg');
      });
    });
    setProperty(heading, '--gg-opacity', '0');
    setProperty(heading, '--gg-heading-y', '32px');
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) { reveal(); observer.disconnect(); }
    }), { threshold: .16 });
    observer.observe(section);
    window.addEventListener('scroll', applyScrollRotation, { passive: true });
  };
  const loadGsap = () => {
    if (window.gsap) return initGoodsMotion();
    const script = document.createElement('script');
    script.src = 'https://cdn.jsdelivr.net/npm/gsap@3.12.5/dist/gsap.min.js';
    script.onload = initGoodsMotion;
    script.onerror = initGoodsMotion;
    document.head.appendChild(script);
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', loadGsap, { once: true });
  else loadGsap();
})();
