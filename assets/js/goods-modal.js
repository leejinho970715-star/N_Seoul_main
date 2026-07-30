(() => {
  const initGoodsModal = () => {
    const images = [...document.querySelectorAll('.gg-item img')];
    if (!images.length || document.querySelector('.image-modal')) return;

    const modal = document.createElement('div');
    modal.className = 'image-modal';
    modal.setAttribute('role', 'dialog');
    modal.setAttribute('aria-modal', 'true');
    modal.setAttribute('aria-label', 'Enlarged goods image');
    modal.innerHTML = '<button class="image-modal__close" type="button" aria-label="Close image">×</button><img class="image-modal__image" alt="Enlarged goods image">';
    document.body.appendChild(modal);
    const modalImage = modal.querySelector('.image-modal__image');
    const close = () => modal.classList.remove('is-open');
    const open = image => {
      modalImage.src = image.currentSrc || image.src;
      modalImage.alt = image.alt || 'Enlarged goods image';
      modal.classList.add('is-open');
    };

    images.forEach(image => {
      const card = image.closest('.gg-item');
      if (!card || card.dataset.goodsModalBound) return;
      card.dataset.goodsModalBound = 'true';
      card.classList.add('goods-image-card');
      card.tabIndex = 0;
      card.setAttribute('role', 'button');
      card.setAttribute('aria-label', 'View large image');
      const overlay = document.createElement('span');
      overlay.className = 'goods-image-overlay';
      overlay.innerHTML = '<span>view large</span>';
      card.appendChild(overlay);
      card.addEventListener('click', event => { event.preventDefault(); open(image); });
      card.addEventListener('keydown', event => { if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); open(image); } });
    });

    modal.querySelector('.image-modal__close').addEventListener('click', close);
    modal.addEventListener('click', event => { if (event.target === modal) close(); });
    document.addEventListener('keydown', event => { if (event.key === 'Escape') close(); });
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', initGoodsModal, { once: true });
  else initGoodsModal();
})();
