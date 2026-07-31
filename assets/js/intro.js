(() => {
  const videos = [
    { src: 'assets/video/4season_video.mp4', label: 'Experience the seasons of Seoul' },
    { src: 'assets/video/Npass_video.mp4', label: 'Your journey begins with N PASS' }
  ];
  const video = document.querySelector('#introVideo');
  const skip = document.querySelector('#skipIntro');
  const status = document.querySelector('#introStatus');
  let index = 0;
  let moving = false;

  const goToMain = () => { window.location.replace('index.html#main'); };
  const playCurrent = () => {
    video.src = videos[index].src;
    video.load();
    status.textContent = videos[index].label;
    video.play().catch(() => { status.textContent = 'Tap to play'; });
  };
  const next = () => {
    if (moving) return;
    if (index === videos.length - 1) return goToMain();
    moving = true;
    video.classList.add('is-switching');
    setTimeout(() => {
      index += 1;
      playCurrent();
      video.classList.remove('is-switching');
      moving = false;
    }, 650);
  };

  video.addEventListener('ended', next);
  skip.addEventListener('click', goToMain);
  document.addEventListener('keydown', event => { if (event.key === 'Escape') goToMain(); });
  document.addEventListener('click', () => { if (video.paused) video.play(); }, { once: true });
  playCurrent();
})();
