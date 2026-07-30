(() => {
  const applyFixes = () => {
    const findCard = matcher => [...document.querySelectorAll('.ci-card')].find(card => matcher.test(card.innerText.replace(/\s+/g, ' ')));
    const setInfoCard = (card, asset) => {
      if (!card) return;
      card.style.setProperty('background', `url("assets/figma/${asset}") center / cover no-repeat`, 'important');
      card.style.setProperty('position', 'relative', 'important');
      const icon = [...card.querySelectorAll('img')].at(-1);
      if (icon) {
        icon.style.setProperty('position', 'absolute', 'important');
        icon.style.setProperty('left', 'auto', 'important');
        icon.style.setProperty('top', 'auto', 'important');
        // The two artwork files have different transparent margins; these values align their visible edges.
        icon.style.setProperty('right', asset === 'weather.png' ? '8px' : '20px', 'important');
        icon.style.setProperty('bottom', asset === 'weather.png' ? '-28px' : '6px', 'important');
        icon.style.setProperty('z-index', '5', 'important');
        icon.style.removeProperty('transform');
        if (asset === 'weather.png') {
          icon.style.setProperty('width', '210px', 'important');
          icon.style.setProperty('height', 'auto', 'important');
          icon.style.setProperty('object-fit', 'contain', 'important');
        }
      }
    };
    setInfoCard(findCard(/\bWeather\b/), 'weather.png');
    setInfoCard(findCard(/Degree of Congestion/), 'congestion.png');

    const passText = document.querySelector('.np-text');
    const passContent = passText?.parentElement;
    const passSection = passText?.closest('section');
    if (passText) {
      passText.style.setProperty('opacity', '1', 'important');
      passText.style.setProperty('transform', 'none', 'important');
      passText.style.setProperty('visibility', 'visible', 'important');
    }
    if (passSection) {
      passSection.style.setProperty('display', 'block', 'important');
      passSection.style.setProperty('visibility', 'visible', 'important');
      passSection.style.setProperty('opacity', '1', 'important');
    }
    if (passContent) {
      passContent.style.setProperty('padding-top', '130px', 'important');
      passContent.style.setProperty('padding-bottom', '130px', 'important');
      passContent.style.setProperty('opacity', '1', 'important');
      passContent.style.setProperty('transform', 'none', 'important');
      passContent.style.setProperty('visibility', 'visible', 'important');
      passContent.querySelectorAll('.np-img').forEach(item => {
        item.style.setProperty('opacity', '1', 'important');
        item.style.setProperty('transform', 'none', 'important');
        item.style.setProperty('visibility', 'visible', 'important');
      });
      const passImage = passContent.querySelector('.np-img img');
      if (passImage) {
        passImage.style.setProperty('max-height', 'none', 'important');
        passImage.style.setProperty('height', '180px', 'important');
        passImage.style.setProperty('width', '360px', 'important');
        passImage.style.setProperty('object-fit', 'fill', 'important');
        passImage.style.setProperty('animation', 'np-pass-spin 18s linear infinite', 'important');
      }
    }

    // Restore the original fixed collage layout for the Gift Goods hero.
    const goodsHeading = document.querySelector('.gg-heading');
    if (goodsHeading) {
      const goodsSection = goodsHeading.closest('section');
      const goodsCanvas = goodsHeading.parentElement;
      const goodsLayout = [
        ['14.27%', '10.65%', '15.21%'], ['4.06%', '39.25%', '10.31%'],
        ['40.05%', '16.77%', '10.31%'], ['56.72%', '10.65%', '10.31%'],
        ['73.44%', '19.18%', '15.21%'], ['85.47%', '46.48%', '10.31%'],
        ['14.27%', '64.34%', '15.21%'], ['34.38%', '72.33%', '10.31%'],
        ['53.13%', '76.25%', '10.31%'], ['70.89%', '64.34%', '15.21%']
      ];
      goodsSection?.style.setProperty('padding-top', '100px', 'important');
      goodsCanvas?.style.setProperty('padding-bottom', 'clamp(620px, 62vw, 1120px)', 'important');
      goodsHeading.style.removeProperty('opacity');
      goodsHeading.style.removeProperty('transform');
      document.querySelectorAll('.gg-item').forEach((item, index) => {
        const [left, top, width] = goodsLayout[index] || goodsLayout[0];
        item.style.setProperty('position', 'absolute', 'important');
        item.style.setProperty('left', left, 'important');
        item.style.setProperty('top', top, 'important');
        item.style.setProperty('width', width, 'important');
        item.style.removeProperty('opacity');
        item.style.removeProperty('transform');
        item.style.removeProperty('transition');
        item.querySelectorAll('div').forEach(layer => {
          if (layer.classList.contains('bg-black/50')) layer.remove();
        });
        item.querySelectorAll('button').forEach(button => {
          if (button.textContent.trim().toLowerCase().includes('view large')) button.parentElement?.remove();
        });
      });
    }
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', applyFixes, { once: true });
  else applyFixes();
  window.addEventListener('load', applyFixes, { once: true });
  setTimeout(applyFixes, 180);
})();
