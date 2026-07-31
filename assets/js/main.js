(() => {
  const $$ = (selector, scope = document) => [...scope.querySelectorAll(selector)];
  const byText = text => $$('p').find(node => node.textContent.trim() === text);

  // Asset assignment: keeps the original card copy/illustrations but uses the supplied full-card backgrounds.
  const weatherTitle = byText('Weather');
  const congestionTitle = $$('p').find(node => /Degree\s+of\s+Congestion/.test(node.textContent.replace(/\s+/g, ' ')));
  const decorateInfoCard = (title, cardClass, imagePath) => {
    const card = title?.closest('.ci-card');
    if (!card) return;
    card.classList.add(cardClass);
    card.style.setProperty('background-image', `url("assets/figma/${imagePath}")`, 'important');
    card.style.setProperty('background-size', 'cover', 'important');
    card.style.setProperty('background-position', 'center', 'important');
    card.style.setProperty('background-repeat', 'no-repeat', 'important');
    card.querySelectorAll(':scope > div').forEach(layer => layer.style.zIndex = '1');
    const icon = card.querySelector(':scope > img');
    if (icon) {
      icon.style.setProperty('left', 'auto', 'important');
      icon.style.setProperty('top', 'auto', 'important');
      icon.style.setProperty('right', '32px', 'important');
      icon.style.setProperty('bottom', '32px', 'important');
      icon.style.setProperty('z-index', '2', 'important');
    }
  };
  decorateInfoCard(weatherTitle, 'weather-card', 'weather.png');
  decorateInfoCard(congestionTitle, 'congestion-card', 'congestion.png');
  document.querySelector('.np-text')?.closest('section')?.classList.add('np-section');

  // Original section-reveal rhythm.
  const revealTargets = $$('.ci-card,.np-text,.np-img,.ev-title,.ev-list,.ev-stack,.rst-top,.rst-carousel,.rst-bot,.gg-heading,.gg-item,.cust-text,.cust-card,.rc-heading,.rc-swiper');
  const revealObserver = new IntersectionObserver(entries => entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    const { target } = entry;
    target.style.transition = 'opacity .8s cubic-bezier(.22,1,.36,1), transform .8s cubic-bezier(.22,1,.36,1)';
    target.style.opacity = '1';
    target.style.transform = 'translate3d(0,0,0)';
    revealObserver.unobserve(target);
  }), { threshold: .13 });
  revealTargets.forEach((target, index) => { target.style.transitionDelay = `${(index % 4) * 80}ms`; revealObserver.observe(target); });

  // Mobile menu.
  const mobileToggle = document.querySelector('header button.lg\\:hidden');
  const mobilePanel = document.querySelector('header div.lg\\:hidden.overflow-hidden');
  mobileToggle?.addEventListener('click', () => {
    const open = mobilePanel.dataset.open !== 'true';
    mobilePanel.dataset.open = String(open);
    mobilePanel.style.maxHeight = open ? `${mobilePanel.scrollHeight}px` : '0px';
  });

  // Header changes from transparent to 70% #09172B after the page starts scrolling.
  const siteHeader = document.querySelector('header');
  const updateHeader = () => siteHeader?.classList.toggle('is-scrolled', window.scrollY > 32);
  window.addEventListener('scroll', updateHeader, { passive: true });
  updateHeader();

  // Event: Simple Card Stack — list navigation, arrows, top-card click and drag all share one state.
  const eventStack = document.querySelector('.ev-stack');
  const eventList = document.querySelector('.ev-list');
  if (eventStack && eventList) {
    const cards = [...eventStack.children];
    const listButtons = [...eventList.querySelectorAll(':scope > button')].slice(0, cards.length);
    let active = cards.length - 1;
    const renderStack = () => {
      const compactStack = window.matchMedia('(max-width: 1023px)').matches;
      cards.forEach((card, index) => {
        const depth = (active - index + cards.length) % cards.length;
        card.style.zIndex = String(30 - depth);
        card.style.opacity = depth > 3 ? '0' : String(1 - depth * .08);
        card.style.pointerEvents = depth === 0 ? 'auto' : 'none';
        card.style.transform = `translateX(${depth * (compactStack ? 8 : 17)}px) translateY(${depth * (compactStack ? 2 : 3)}px) rotate(${depth * (compactStack ? 0 : 5)}deg)`;
        card.classList.toggle('is-top', depth === 0);
      });
      listButtons.forEach((button, index) => {
        const selected = index === active;
        button.style.background = selected ? 'rgb(38,44,98)' : 'rgb(9,23,43)';
        button.style.transform = selected ? 'scale(1.012)' : 'scale(1)';
        button.style.boxShadow = selected ? '0 6px 28px rgba(0,0,0,.3)' : 'none';
      });
    };
    const select = index => { active = (index + cards.length) % cards.length; renderStack(); };
    listButtons.forEach((button, index) => button.addEventListener('click', () => select(index)));
    const arrows = $$('.lucide-chevron-left,.lucide-chevron-right', eventList).map(icon => icon.closest('button'));
    arrows.forEach(button => button?.addEventListener('click', () => select(button.querySelector('.lucide-chevron-left') ? active - 1 : active + 1)));
    let dragStart = null;
    eventStack.addEventListener('pointerdown', event => { dragStart = event.clientX; eventStack.setPointerCapture(event.pointerId); });
    eventStack.addEventListener('pointerup', event => { if (dragStart === null) return; const delta = event.clientX - dragStart; select(Math.abs(delta) < 18 ? active - 1 : active + (delta < 0 ? 1 : -1)); dragStart = null; });
    window.addEventListener('resize', renderStack);
    renderStack();
  }

  // Legacy restaurant swiper (disabled in favour of the hands-free carousel below).
  const restaurantRail = document.querySelector('.rst-carousel');
  if (false && restaurantRail) {
    const track = restaurantRail.firstElementChild;
    const slides = track ? [...track.children] : [];
    if (track) track.style.paddingRight = '32px';
    const section = restaurantRail.closest('section');
    section?.classList.add('rst-section');
    const controlGroup = section && $$('.lucide-chevron-left,.lucide-chevron-right', section)[0]?.closest('button')?.parentElement;
    controlGroup?.style.setProperty('display', 'none');
    const progress = document.createElement('div');
    progress.className = 'restaurant-progress';
    progress.innerHTML = '<span class="restaurant-progress__fill"></span>';
    restaurantRail.insertAdjacentElement('afterend', progress);
    const progressFill = progress.firstElementChild;
    const slideControls = document.createElement('div');
    slideControls.className = 'restaurant-controls';
    slideControls.innerHTML = '<button type="button" class="restaurant-control restaurant-control--prev" aria-label="Previous restaurant">‹</button><button type="button" class="restaurant-control restaurant-control--next" aria-label="Next restaurant">›</button>';
    progress.insertAdjacentElement('afterend', slideControls);
    let currentOffset = 0, targetOffset = 0, dragX = null, dragStartOffset = 0, isDragging = false;
    const maxOffset = () => Math.max(0, track.scrollWidth - restaurantRail.clientWidth);
    const updateScrollDistance = () => {
      // Retain enough vertical travel to reveal every banner before the next section.
      section.style.setProperty('--rst-scroll-distance', `${Math.ceil(Math.max(360, maxOffset() * .45))}px`);
    };
    const renderRail = () => {
      currentOffset += (targetOffset - currentOffset) * .055;
      if (Math.abs(targetOffset - currentOffset) < .04) currentOffset = targetOffset;
      track.style.transform = `translate3d(${-currentOffset}px,0,0)`;
      const ratio = maxOffset() ? currentOffset / maxOffset() : 0;
      progressFill.style.width = `${Math.max(8, ratio * 100)}%`;
      const railCenter = currentOffset + restaurantRail.clientWidth / 2;
      const active = slides.reduce((closestIndex, slide, index) => {
        const closest = slides[closestIndex];
        const currentDistance = Math.abs(slide.offsetLeft + slide.offsetWidth / 2 - railCenter);
        const closestDistance = Math.abs(closest.offsetLeft + closest.offsetWidth / 2 - railCenter);
        return currentDistance < closestDistance ? index : closestIndex;
      }, 0);
      slides.forEach((slide, index) => { slide.classList.toggle('is-featured', index === active); slide.classList.toggle('is-muted', Math.abs(index - active) > 1); });
      requestAnimationFrame(renderRail);
    };
    const clampOffset = value => Math.max(0, Math.min(maxOffset(), value));
    const moveBySlide = direction => {
      const step = (slides[0]?.getBoundingClientRect().width || 320) + 20;
      targetOffset = clampOffset(targetOffset + step * direction);
    };
    slideControls.querySelector('.restaurant-control--prev').addEventListener('click', () => moveBySlide(-1));
    slideControls.querySelector('.restaurant-control--next').addEventListener('click', () => moveBySlide(1));
    const syncRailToPageScroll = () => {
      if (isDragging) return;
      const rect = section.getBoundingClientRect();
      const start = window.innerHeight * .78;
      const end = -Math.max(rect.height - window.innerHeight * .42, 1);
      const progress = Math.max(0, Math.min(1, (start - rect.top) / (start - end)));
      targetOffset = clampOffset(progress * maxOffset());
    };
    const finishDrag = () => { dragX = null; isDragging = false; restaurantRail.classList.remove('is-dragging'); };
    restaurantRail.addEventListener('pointerdown', event => { event.preventDefault(); dragX = event.clientX; dragStartOffset = targetOffset; isDragging = true; restaurantRail.classList.add('is-dragging'); restaurantRail.setPointerCapture(event.pointerId); });
    restaurantRail.addEventListener('pointermove', event => { if (dragX !== null) targetOffset = clampOffset(dragStartOffset - (event.clientX - dragX)); });
    restaurantRail.addEventListener('pointerup', finishDrag);
    restaurantRail.addEventListener('pointercancel', finishDrag);
    restaurantRail.addEventListener('lostpointercapture', finishDrag);
    window.addEventListener('scroll', syncRailToPageScroll, { passive: true });
    window.addEventListener('resize', () => { updateScrollDistance(); targetOffset = clampOffset(targetOffset); syncRailToPageScroll(); });
    updateScrollDistance();
    syncRailToPageScroll();
    requestAnimationFrame(renderRail);
  }

  // Restaurant: slow automatic rolling with no horizontal drag or scroll interaction.
  if (restaurantRail) {
    const track = restaurantRail.firstElementChild;
    if (track && !track.querySelector('[data-restaurant="n-terrace"]')) {
      const nTerraceSlide = document.createElement('div');
      nTerraceSlide.dataset.restaurant = 'n-terrace';
      nTerraceSlide.className = 'n-terrace-card relative rounded-[10px] overflow-hidden flex-shrink-0 group cursor-pointer';
      nTerraceSlide.style.cssText = 'width:clamp(260px,26.25vw,504px);height:clamp(320px,29.5vw,566px);';
      nTerraceSlide.innerHTML = `
        <img src="assets/figma/N_Terrace.png" alt="N Terrace" class="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105">
        <div class="absolute inset-0" style="background-image:linear-gradient(rgba(0,0,0,0) 0%,rgba(0,0,0,0) 48%,rgba(0,0,0,.52) 62%,rgba(0,0,0,.62) 100%);"></div>
        <div class="absolute inset-0 rounded-[10px]" style="background-image:linear-gradient(rgba(0,0,0,0) 0%,rgba(121,178,46,.56) 100%);"></div>
        <div class="absolute left-8 bottom-8 right-8">
          <p style="font-family:Pretendard,sans-serif;font-weight:500;font-size:28px;color:#fff;line-height:1.3;">N Terrace</p>
          <div class="flex items-center gap-5 mt-1"><span style="font-family:Pretendard,sans-serif;font-size:18px;color:#fff;">11:00 ~ 20:00</span><span style="display:inline-block;width:1px;height:23px;background:#d4d4d4;"></span><span style="font-family:Pretendard,sans-serif;font-size:18px;color:#fff;">T1 Floor</span></div>
          <p class="mt-4" style="font-family:Pretendard,sans-serif;font-size:18px;color:#fff;line-height:1.3;">The highest terrace cafe &amp; bar in Seoul</p>
          <div class="mt-3"><button class="flex flex-col items-start cursor-pointer hover:opacity-75 transition-opacity group"><span style="font-family:Pretendard,sans-serif;font-weight:400;font-size:18px;color:#fafafa;line-height:1.3;margin-bottom:-5px;">Detail View</span><svg width="110" height="15" fill="none" viewBox="0 0 110 15"><path d="M1.5 7.5 Q55 1.5 106 7.5" stroke="#79B22E" stroke-width="3" stroke-linecap="round"></path><path d="M99 3.5 L108 7.5 L99 11.5" fill="#79B22E"></path></svg></button></div>
        </div>`;
      track.append(nTerraceSlide);
    }
    const slides = track ? [...track.children] : [];
    const section = restaurantRail.closest('section');
    const rstTop = section?.querySelector('.rst-top');
    const rstBottom = section?.querySelector('.rst-bot');
    section?.classList.add('rst-section');

    // The two display words cross into the section from opposite sides.
    if (rstTop) rstTop.style.transform = 'translate3d(-140px, 0, 0)';
    if (rstBottom) rstBottom.style.transform = 'translate3d(140px, 0, 0)';

    const staticControls = section && $$('.lucide-chevron-left,.lucide-chevron-right', section)[0]?.closest('button')?.parentElement;
    staticControls?.remove();

    const progress = document.createElement('div');
    progress.className = 'restaurant-progress';
    progress.innerHTML = '<span class="restaurant-progress__fill"></span>';
    restaurantRail.insertAdjacentElement('afterend', progress);
    const progressFill = progress.firstElementChild;
    const slideControls = document.createElement('div');
    slideControls.className = 'restaurant-controls';
    slideControls.innerHTML = '<button type="button" class="restaurant-control restaurant-control--prev" aria-label="Previous restaurant">‹</button><button type="button" class="restaurant-control restaurant-control--next" aria-label="Next restaurant">›</button>';
    progress.insertAdjacentElement('afterend', slideControls);
    let active = 0;
    let dragStartX = null;
    let dragStartOffset = 0;
    let dragOffset = 0;
    let isDragging = false;
    const maxOffset = () => Math.max(0, track.scrollWidth - restaurantRail.clientWidth);
    const applyOffset = (offset, instant) => {
      track.style.transition = instant ? 'none' : 'transform 1.5s cubic-bezier(.22,1,.36,1)';
      track.style.transform = `translate3d(${-offset}px, 0, 0)`;
      const ratio = maxOffset() ? offset / maxOffset() : 0;
      progressFill.style.width = `${Math.max(8, ratio * 100)}%`;
      const railCenter = offset + restaurantRail.clientWidth / 2;
      const featured = slides.reduce((closestIndex, slide, index) => {
        const closest = slides[closestIndex];
        return Math.abs(slide.offsetLeft + slide.offsetWidth / 2 - railCenter) < Math.abs(closest.offsetLeft + closest.offsetWidth / 2 - railCenter) ? index : closestIndex;
      }, 0);
      slides.forEach((slide, index) => {
        slide.classList.toggle('is-featured', index === featured);
        slide.classList.toggle('is-muted', Math.abs(index - featured) > 1);
      });
    };
    const renderRail = instant => applyOffset(Math.min(slides[active]?.offsetLeft || 0, maxOffset()), instant);
    const moveBy = direction => {
      active = (active + direction + slides.length) % slides.length;
      renderRail(false);
    };
    const nearestSlide = offset => slides.reduce((closestIndex, slide, index) => {
      const closestOffset = Math.min(slides[closestIndex].offsetLeft, maxOffset());
      const slideOffset = Math.min(slide.offsetLeft, maxOffset());
      return Math.abs(slideOffset - offset) < Math.abs(closestOffset - offset) ? index : closestIndex;
    }, 0);
    const finishDrag = () => {
      if (!isDragging) return;
      isDragging = false;
      dragStartX = null;
      restaurantRail.classList.remove('is-dragging');
      active = nearestSlide(dragOffset);
      renderRail(false);
    };
    restaurantRail.addEventListener('pointerdown', event => {
      if (event.pointerType === 'mouse' && event.button !== 0) return;
      dragStartX = event.clientX;
      dragStartOffset = Math.min(slides[active]?.offsetLeft || 0, maxOffset());
      dragOffset = dragStartOffset;
      isDragging = true;
      restaurantRail.classList.add('is-dragging');
      restaurantRail.setPointerCapture(event.pointerId);
    });
    restaurantRail.addEventListener('pointermove', event => {
      if (!isDragging || dragStartX === null) return;
      dragOffset = Math.max(0, Math.min(maxOffset(), dragStartOffset - (event.clientX - dragStartX)));
      applyOffset(dragOffset, true);
    });
    restaurantRail.addEventListener('pointerup', finishDrag);
    restaurantRail.addEventListener('pointercancel', finishDrag);
    restaurantRail.addEventListener('lostpointercapture', finishDrag);
    slideControls.querySelector('.restaurant-control--prev').addEventListener('click', () => moveBy(-1));
    slideControls.querySelector('.restaurant-control--next').addEventListener('click', () => moveBy(1));
    window.addEventListener('resize', () => renderRail(true));
    renderRail(true);
    window.setInterval(() => {
      if (!isDragging) moveBy(1);
    }, 2000);
  }

  // Gift Goods: scroll-progress parallax with counter-moving product tiles, inspired by the referenced split-motion section.
  const goodsHeading = document.querySelector('.gg-heading');
  if (false && goodsHeading) {
    const goodsSection = goodsHeading.closest('section');
    const goodsItems = $$('.gg-item', goodsSection);
    goodsSection.classList.add('goods-parallax');
    const updateGoods = () => {
      const rect = goodsSection.getBoundingClientRect();
      const progress = Math.max(0, Math.min(1, (window.innerHeight - rect.top) / (window.innerHeight + rect.height)));
      const swing = (progress - .5) * 2;
      goodsHeading.style.transform = `translate(-50%, ${swing * -36}px) scale(${1 + progress * .055})`;
      goodsItems.forEach((item, index) => {
        const side = index % 2 ? 1 : -1;
        item.style.transform = `translate3d(${side * swing * (42 + index * 9)}px, ${Math.abs(swing) * -22}px, 0) rotate(${side * swing * 5}deg)`;
      });
    };
    window.addEventListener('scroll', updateGoods, { passive: true }); updateGoods();
  }

  // Keyword banner: each row travels in the opposite direction, creating a crossing text motion.
  const keywordRows = $$('.kw-row');
  if (keywordRows.length) {
    const keywordSection = keywordRows[0].closest('section');
    let targetOffset = 0, displayedOffset = 0, animationFrame = null;
    const calculateKeywordOffset = () => {
      const rect = keywordSection.getBoundingClientRect();
      targetOffset = (window.innerHeight * .78 - rect.top) * .34;
      if (animationFrame === null) animateKeywords();
    };
    const animateKeywords = () => {
      displayedOffset += (targetOffset - displayedOffset) * .1;
      keywordRows.forEach((row, index) => {
        const direction = index % 2 === 0 ? -1 : 1;
        row.style.transform = `translate3d(${displayedOffset * direction}px,0,0)`;
      });
      animationFrame = Math.abs(targetOffset - displayedOffset) > .08 ? requestAnimationFrame(animateKeywords) : null;
    };
    window.addEventListener('scroll', calculateKeywordOffset, { passive: true });
    window.addEventListener('resize', calculateKeywordOffset);
    calculateKeywordOffset();
  }

  // Recommended Course: button-free, seamless left-flowing card ribbon.
  const courseRail = document.querySelector('.rc-swiper');
  if (courseRail) {
    const courseViewport = courseRail.querySelector('.overflow-hidden');
    const courseTrack = courseViewport?.firstElementChild;
    const courseSection = courseRail.closest('section');
    if (courseTrack && courseViewport) {
      const originals = [...courseTrack.children];
      originals.forEach(card => {
        const copy = card.cloneNode(true);
        copy.setAttribute('aria-hidden', 'true');
        copy.querySelectorAll('button,a').forEach(control => control.setAttribute('tabindex', '-1'));
        courseTrack.appendChild(copy);
      });
      courseTrack.classList.add('course-flow');
      courseSection && $$('button', courseSection).forEach(button => {
        if (button.querySelector('.lucide-chevron-left,.lucide-chevron-right')) button.style.display = 'none';
      });
      let offset = 0, previous = performance.now(), paused = false;
      const getLoopWidth = () => originals.reduce((width, card) => width + card.getBoundingClientRect().width + 20, 0);
      const tick = now => {
        const elapsed = Math.min(now - previous, 64); previous = now;
        const loopWidth = getLoopWidth();
        if (!paused && loopWidth) {
          offset = (offset + elapsed * .025) % loopWidth;
          courseTrack.style.transform = `translate3d(${-offset}px,0,0)`;
        }
        requestAnimationFrame(tick);
      };
      courseViewport.addEventListener('pointerenter', () => { paused = true; courseTrack.classList.add('is-paused'); });
      courseViewport.addEventListener('pointerleave', () => { paused = false; courseTrack.classList.remove('is-paused'); });
      requestAnimationFrame(tick);
    }
  }

  // Goods image enlargement modal.
  const viewLargeButton = $$('button').find(button => button.textContent.trim().toLowerCase().includes('view large'));
  if (false && viewLargeButton) {
    const overlay = viewLargeButton.parentElement;
    const image = viewLargeButton.closest('.relative')?.querySelector('img');
    overlay?.classList.add('view-large-overlay');
    const modal = document.createElement('div');
    modal.className = 'image-modal';
    modal.setAttribute('role', 'dialog');
    modal.setAttribute('aria-modal', 'true');
    modal.setAttribute('aria-label', 'Enlarged goods image');
    modal.innerHTML = '<button class="image-modal__close" type="button" aria-label="Close image">×</button><img class="image-modal__image" alt="Enlarged goods image">';
    document.body.appendChild(modal);
    const modalImage = modal.querySelector('img');
    const closeModal = () => modal.classList.remove('is-open');
    viewLargeButton.addEventListener('click', event => {
      event.preventDefault();
      if (image) modalImage.src = image.currentSrc || image.src;
      modal.classList.add('is-open');
    });
    modal.querySelector('.image-modal__close').addEventListener('click', closeModal);
    modal.addEventListener('click', event => { if (event.target === modal) closeModal(); });
    document.addEventListener('keydown', event => { if (event.key === 'Escape') closeModal(); });
  }

  $$('a[href="#"]').forEach(link => link.addEventListener('click', event => event.preventDefault()));
})();
