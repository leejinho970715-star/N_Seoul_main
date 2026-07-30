(() => {
  const initGnb = () => {
    const header = document.querySelector('header');
    const nav = header?.querySelector('nav');
    if (!header || !nav || header.querySelector('.gnb-dropdown')) return;
    const menus = [
      { title: 'About', items: ['Brand Story', 'History'] },
      { title: 'Explore', items: ['Restaurant', 'N gift shop', 'Amenities', 'Floor Guide'] },
      { title: 'Visit', items: ['Pricing & Hours', 'Restaurant', 'Gift Shop', 'Amenities'] },
      { title: 'Events', items: [] },
      { title: 'Support', items: ['Notices & News', 'FAQ & Contact Us'] }
    ];
    const panel = document.createElement('div');
    panel.className = 'gnb-dropdown';
    panel.innerHTML = `<div class="gnb-dropdown__inner">${menus.map(menu => `<section class="gnb-column"><p>${menu.title}</p>${menu.items.map(item => `<a href="#">${item}</a>`).join('')}</section>`).join('')}</div>`;
    header.appendChild(panel);

    const alignLnb = () => {
      const navButtons = [...nav.querySelectorAll(':scope > div > button')];
      const columns = [...panel.querySelectorAll('.gnb-column')];
      const headerBox = header.getBoundingClientRect();
      const inner = panel.querySelector('.gnb-dropdown__inner');
      if (window.innerWidth < 1024 || navButtons.length !== columns.length) return;
      inner.style.display = 'block';
      inner.style.width = '100%';
      inner.style.maxWidth = 'none';
      inner.style.padding = '16px 0 24px';
      let tallest = 0;
      columns.forEach((column, index) => {
        const buttonBox = navButtons[index].getBoundingClientRect();
        column.style.position = 'absolute';
        column.style.left = `${buttonBox.left - headerBox.left + buttonBox.width / 2 - column.scrollWidth / 2}px`;
        column.style.top = '16px';
        column.style.width = 'max-content';
        tallest = Math.max(tallest, column.scrollHeight);
      });
      panel.style.height = `${tallest + 40}px`;
    };
    alignLnb();
    window.addEventListener('resize', alignLnb);

    let closeTimer;
    const open = () => { clearTimeout(closeTimer); header.classList.add('is-gnb-open'); };
    const close = () => { closeTimer = setTimeout(() => header.classList.remove('is-gnb-open'), 120); };
    nav.addEventListener('mouseenter', open);
    panel.addEventListener('mouseenter', open);
    header.addEventListener('mouseleave', close);
    nav.querySelectorAll('button').forEach(button => {
      button.addEventListener('focus', open);
      button.addEventListener('click', open);
    });
    panel.querySelectorAll('a').forEach(link => link.addEventListener('click', event => event.preventDefault()));
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', initGnb, { once: true });
  else initGnb();
})();
