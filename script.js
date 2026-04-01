// Utility to show a scene by ID and hide others
function goTo(sceneId) {
  document.querySelectorAll('.scene').forEach(s => s.classList.remove('active'));
  const target = document.getElementById(sceneId);
  if (target) target.classList.add('active');
}

// Initial load: start page
goTo('scene-start');

// Delegate click events on all buttons with data-next attribute
document.querySelector('#app').addEventListener('click', e => {
  if (!e.target.matches('[data-next]')) return;
  const next = e.target.dataset.next;

  // Special case: restart button resets to start page
  if (next === 'restart') { goTo('scene-start'); return; }

  goTo(next);
});
