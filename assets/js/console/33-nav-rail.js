// ─── Navigation-panel rails — active page marker + hover marker ──────────────
// Lived inside 60-spa-navigation.js; moved here so the pill keeps its rails
// while the SPA router is switched off.

function updateActiveNav(activeNavKey) {
  document.querySelectorAll('.nav-link.active').forEach(el => el.classList.remove('active'));
  const panel = document.getElementById('navigation-panel');
  if (activeNavKey) {
    const el = [...document.querySelectorAll('[data-nav-key]')]
      .find(nav => nav.dataset.navKey === activeNavKey);
    if (el) el.classList.add('active');
    // refreshActiveRail reads .nav-link.active + applies --y-offset
    refreshActiveRail();
  } else if (panel) {
    panel.style.setProperty('--active-shown', '0');
  }
}

// Hover rail: glides to whichever nav-item the pointer is over
document.addEventListener('mouseover', (e) => {
  const item = e.target.closest('#navigation-panel .nav-item');
  const panel = document.getElementById('navigation-panel');
  if (!item || !panel) return;
  panel.style.setProperty('--hover-y', item.offsetTop + 'px');
  panel.style.setProperty('--hover-shown', '1');
});
document.addEventListener('mouseout', (e) => {
  const panel = document.getElementById('navigation-panel');
  if (!panel) return;
  // Hide when leaving panel entirely
  if (e.target.closest('#navigation-panel') && !e.relatedTarget?.closest('#navigation-panel')) {
    panel.style.setProperty('--hover-shown', '0');
  }
});

// Mark the current page on load
document.addEventListener('DOMContentLoaded', () => {
  updateActiveNav(document.getElementById('page-content')?.dataset.activeNav);
});
