(() => {
  const film = document.querySelector('[data-guide-film]');
  if (!film) return;
  const video = film.querySelector('video');
  const sound = film.querySelector('[data-film-sound]');
  if (!video || !sound) return;

  const syncSound = () => {
    sound.textContent = video.muted || video.volume === 0
      ? sound.dataset.soundOn : sound.dataset.soundOff;
  };

  sound.hidden = false;
  syncSound();
  video.addEventListener('volumechange', syncSound);
  sound.addEventListener('click', () => {
    const turnOn = video.muted || video.volume === 0;
    video.muted = !turnOn;
    if (turnOn && video.volume === 0) video.volume = 1;
    if (turnOn && video.paused && !video.ended) {
      // A direct tap also allows manual playback when autoplay is blocked.
      const playback = video.play();
      if (playback) playback.catch(() => {});
    }
    syncSound();
  });

  // Do not play two films at the same time if the user opens the marking tutorial.
  document.querySelectorAll('[data-demo-trigger]').forEach(trigger =>
    trigger.addEventListener('click', () => video.pause()));
})();
