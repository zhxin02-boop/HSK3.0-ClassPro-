(() => {
  'use strict';
  const stage = document.querySelector('.stage');
  const [main, secondary] = stage.querySelectorAll('video');
  const backup = stage.querySelector('.motion-backup');
  const control = stage.querySelector('.playback');
  const foreground = stage.querySelector('.foreground');
  const fade = 0.85;
  let front = main, back = secondary;
  let paused = false, armed = false, blending = false, backupNeeded = false;
  let frame, timer;

  function label() {
    const names = {
      'zh-CN': ['暂停动画', '播放动画'],
      en: ['Pause animation', 'Play animation'],
      ru: ['Приостановить анимацию', 'Воспроизвести анимацию']
    };
    const name = names[document.documentElement.lang][Number(paused)];
    control.title = name;
    control.setAttribute('aria-label', name);
    stage.classList.toggle('paused', paused);
  }

  // A late or blocked video can still recover. Never clear its source.
  function showBackup() {
    if (paused) return;
    backupNeeded = true;
    if (!backup.hasAttribute('src')) backup.src = backup.dataset.src;
    if (backup.complete && backup.naturalWidth) stage.classList.add('backup');
  }
  backup.addEventListener('load', () => {
    if (backupNeeded) stage.classList.add('backup');
  });
  function watch() {
    clearTimeout(timer);
    const observed = front;
    const position = observed.currentTime;
    timer = setTimeout(() => {
      if (front !== observed || paused) return;
      if (front.paused || front.error || front.currentTime === position || front.readyState < 2) showBackup();
    }, 2200);
  }
  function resetBlend() {
    blending = false;
    front.style.opacity = '1';
    back.style.opacity = '0';
    back.pause();
    if (back.readyState && !back.error) back.currentTime = 0;
  }
  function play(video) {
    video.muted = true;
    video.play().catch(error => {
      if (paused || error.name === 'AbortError') return;
      if (video === front) showBackup();
      else resetBlend();
    });
  }

  // Keep the native loop as a safety net if the second decoder is unavailable.
  function tick() {
    if (paused) return;
    const left = front.duration - front.currentTime;
    if (!blending && left <= fade && left > .1 && back.readyState >= 3 && !back.seeking) {
      blending = true;
      play(back);
    }
    if (blending) {
      const wrapped = front.currentTime < fade || front.ended;
      if (back.error || (wrapped && (back.paused || !back.currentTime || back.readyState < 2))) {
        resetBlend();
      } else if (!back.paused && back.currentTime > 0 && back.readyState >= 2) {
        const t = wrapped ? 1 : Math.min(1, Math.max(0, 1 - left / fade));
        const mix = t * t * (3 - 2 * t);
        front.style.opacity = 1 - mix;
        back.style.opacity = mix;
        if (t === 1) {
          clearTimeout(timer);
          [front, back] = [back, front];
          resetBlend();
        }
      }
    }
    frame = requestAnimationFrame(tick);
  }
  function playing(video) {
    if (video !== front || paused || video.paused) return;
    clearTimeout(timer);
    backupNeeded = false;
    stage.classList.remove('backup');
    if (!armed && video.readyState >= 3 && Number.isFinite(video.duration) && video.duration > 2) {
      armed = true;
      secondary.muted = true;
      secondary.loop = true;
      secondary.preload = 'auto';
      secondary.src = main.currentSrc || main.src;
    }
    cancelAnimationFrame(frame);
    if (armed) frame = requestAnimationFrame(tick);
  }
  for (const video of [main, secondary]) {
    video.addEventListener('playing', () => playing(video));
    video.addEventListener('waiting', () => { if (video === front && !paused) watch(); });
    video.addEventListener('error', () => {
      if (video === front) showBackup();
      else resetBlend();
    });
  }

  function start() {
    if (paused) return;
    watch();
    // A cached local file may already have dispatched playing before defer ran.
    front.muted = true;
    const current = front;
    current.play().then(() => {
      if (current === front && !paused) playing(current);
    }).catch(() => {
      if (current === front && !paused && current.paused) showBackup();
    });
    if (blending) play(back);
  }
  if (document.readyState === 'complete') start();
  else document.addEventListener('DOMContentLoaded', start, {once: true});

  control.addEventListener('click', () => {
    paused = !paused;
    label();
    if (paused) {
      clearTimeout(timer);
      cancelAnimationFrame(frame);
      main.pause();
      secondary.pause();
    } else {
      if (front.error) front.load();
      start();
    }
  });
  document.addEventListener('classpro:lang', label);
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden && !paused && front.paused) start();
  });
  stage.addEventListener('pointermove', event => {
    if (paused || event.pointerType !== 'mouse') return;
    const box = stage.getBoundingClientRect();
    const x = (event.clientX - box.left) / box.width - .5;
    const y = (event.clientY - box.top) / box.height - .5;
    foreground.style.transform = 'translate3d(' + x * 10 + 'px,' + y * 10 + 'px,0)';
  });
  stage.addEventListener('pointerleave', () => { foreground.style.transform = ''; });
  control.hidden = false;
  label();
})();
