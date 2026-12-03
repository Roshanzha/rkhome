(() => {
  document.getElementById('year').textContent = new Date().getFullYear();
  const toggle = document.querySelector('.motion-toggle');
  const label = toggle.querySelector('.motion-label');
  const icon = toggle.querySelector('.motion-icon');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let userPaused = false;
  function updateMotion() {
    const paused = userPaused || reducedMotion.matches;
    document.body.classList.toggle('motion-paused', paused);
    toggle.hidden = reducedMotion.matches;
    toggle.setAttribute('aria-pressed', String(paused));
    label.textContent = paused ? 'Resume animation' : 'Pause animation';
    icon.textContent = paused ? '▷' : 'Ⅱ';
  }
  toggle.addEventListener('click', () => {
    userPaused = !userPaused;
    updateMotion();
  });
  reducedMotion.addEventListener('change', updateMotion);
  updateMotion();
})();
