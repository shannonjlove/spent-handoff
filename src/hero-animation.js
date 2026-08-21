// Initialize Trend Coaster in hero section
document.addEventListener('DOMContentLoaded', () => {
  const container = document.getElementById('hero-container');
  if (!container) return;

  // Create trend-coaster element
  const coaster = document.createElement('trend-coaster');
  coaster.setAttribute('duration', '24');
  coaster.setAttribute('upcolor', '#63c295');
  coaster.setAttribute('downcolor', '#d96b6b');
  coaster.setAttribute('steady', '0.9');
  coaster.setAttribute('readout', 'false');
  coaster.style.position = 'absolute';
  coaster.style.inset = '0';
  coaster.style.width = '100%';
  coaster.style.height = '100%';

  container.appendChild(coaster);

  // Auto-play on visibility
  setTimeout(() => {
    if (coaster.playing !== undefined) {
      coaster.playing = true;
    }
  }, 500);

  // Pause on scroll away from hero
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (coaster) {
        coaster.playing = entry.isIntersecting;
      }
    });
  }, { threshold: 0 });

  observer.observe(container);

  // Loop the animation
  const loopInterval = setInterval(() => {
    if (coaster && coaster.t >= coaster.dur - 0.1) {
      coaster.seek(0);
    }
  }, 100);

  // Cleanup on page leave
  window.addEventListener('beforeunload', () => {
    clearInterval(loopInterval);
    observer.disconnect();
  });
});

// Smooth scroll behavior
document.addEventListener('DOMContentLoaded', () => {
  document.documentElement.style.scrollBehavior = 'smooth';
});
