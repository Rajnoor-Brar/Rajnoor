// ── Project list: filter toggle + tag chips ──────────────────────────────────
(function () {
  const toggleBtn   = document.getElementById('filter-toggle');
  const filtersWrap = document.getElementById('project-filters-wrap');
  const chips       = document.querySelectorAll('.filter-chip');
  const cards       = document.querySelectorAll('.project-card-wrap');
  const groups      = document.querySelectorAll('.project-group');
  const empty       = document.getElementById('project-empty-state');
  const countEl     = toggleBtn?.querySelector('.filter-toggle__count');
  const activeTags  = new Set();

  function projectLabel(count) {
    return count === 1 ? 'project' : 'projects';
  }

  function updateToggleState(totalVisible, hasActiveFilters) {
    if (!toggleBtn) return;
    toggleBtn.classList.toggle('has-filter', hasActiveFilters);
    if (countEl) countEl.textContent = hasActiveFilters ? totalVisible : '';
    toggleBtn.setAttribute(
      'aria-label',
      hasActiveFilters
        ? `${totalVisible} ${projectLabel(totalVisible)} shown. Toggle tag filters`
        : 'Toggle tag filters'
    );
  }

  // ── Filter panel toggle ────────────────────────────────────────────────────
  if (toggleBtn && filtersWrap) {
    toggleBtn.addEventListener('click', () => {
      const isOpen = filtersWrap.classList.toggle('open');
      toggleBtn.classList.toggle('active', isOpen);
      toggleBtn.setAttribute('aria-expanded', isOpen);
      filtersWrap.inert = !isOpen; // keep collapsed chips out of the tab order

      // When closing, clear all active chips and reset the filter
      if (!isOpen) {
        activeTags.clear();
        chips.forEach(c => {
          c.classList.remove('active');
          c.setAttribute('aria-pressed', 'false');
        });
        applyFilter();
      }
    });
  }

  if (!chips.length) return;

  function applyFilter() {
    let totalVisible = 0;

    cards.forEach(card => {
      const cardTags = (card.dataset.tags || '').split(' ').filter(Boolean);
      const matches  = activeTags.size === 0 ||
        [...activeTags].every(t => cardTags.includes(t));
      card.classList.toggle('hidden', !matches);
      if (matches) totalVisible++;
    });

    // Collapse group sections whose every card is hidden
    groups.forEach(section => {
      const sectionCards = section.querySelectorAll('.project-card-wrap');
      const anyVisible   = [...sectionCards].some(c => !c.classList.contains('hidden'));
      section.classList.toggle('hidden', !anyVisible);
    });

    if (empty) empty.style.display = totalVisible === 0 ? '' : 'none';
    updateToggleState(totalVisible, activeTags.size > 0);
    return totalVisible;
  }

  chips.forEach(chip => {
    chip.addEventListener('click', () => {
      if (typeof tapHaptic === 'function') tapHaptic();
      const tag = chip.dataset.tag;
      if (activeTags.has(tag)) {
        activeTags.delete(tag);
        chip.classList.remove('active');
      } else {
        activeTags.add(tag);
        chip.classList.add('active');
      }
      chip.setAttribute('aria-pressed', activeTags.has(tag));
      const totalVisible = applyFilter();
      if (typeof showToast === 'function') {
        if (activeTags.size === 0) {
          showToast('Filters cleared', { duration: 'short', variant: 'info' });
        } else if (totalVisible === 0) {
          showToast('No matching projects', { duration: 'normal', variant: 'warning' });
        } else {
          showToast(`${totalVisible} ${projectLabel(totalVisible)} shown`, { duration: 'short', variant: 'info' });
        }
      }
    });
  });
})();

// ── Project detail: code-block toolkit (copy button + language chip) ─────
// Buttons live inside each <pre>; they're discarded with the content on SPA
// navigation, so no cleanup registration is needed.
(function () {
  const article = document.querySelector('.article');
  if (!article) return;

  const COPY_ICON  = '<i class="bi bi-clipboard" aria-hidden="true"></i>';
  const DONE_ICON  = '<i class="bi bi-clipboard-check" aria-hidden="true"></i>';

  // Clipboard copy (async API + legacy textarea fallback) is provided globally by
  // the script.js bundle as copyTextToClipboard() — reuse it instead of a duplicate.

  article.querySelectorAll('pre').forEach((pre) => {
    if (pre.querySelector('.pg-code-copy')) return; // idempotent on re-runs
    const code = pre.querySelector('code') || pre;

    const langMatch = (code.className + ' ' + pre.className).match(/language-([a-z0-9+#-]+)/i);
    if (langMatch) {
      const chip = document.createElement('span');
      chip.className = 'pg-code-lang';
      chip.textContent = langMatch[1];
      chip.setAttribute('aria-hidden', 'true');
      pre.appendChild(chip);
    }

    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'pg-code-copy';
    btn.setAttribute('aria-label', 'Copy code');
    btn.innerHTML = COPY_ICON;
    btn.addEventListener('click', async () => {
      try {
        await copyTextToClipboard(code.innerText);
        btn.classList.add('copied');
        btn.innerHTML = DONE_ICON;
        if (typeof showToast === 'function') showToast('Code copied', { duration: 'short', variant: 'success' });
        setTimeout(() => {
          btn.classList.remove('copied');
          btn.innerHTML = COPY_ICON;
        }, 1600);
      } catch (e) {
        if (typeof showToast === 'function') showToast('Copy failed', { duration: 'short', variant: 'warning' });
      }
    });
    pre.appendChild(btn);
  });
})();

// ── Portfolio page, credentials: skill-meter proficiency pill ───────────────────────────────
// Replaces the meter's native tooltip with the site notification pill.
//  • fine pointer (desktop): hover shows the pill, holds while hovering,
//    dismisses on mouseleave/blur.
//  • coarse pointer (touch): tap shows the pill with a normal auto-dismiss.
// Level→word mapping comes from data/labels.yaml › skill_levels.
(function () {
  const LABELS = {{ site.Data.labels.skill_levels | jsonify }};
  const meters = document.querySelectorAll('.skill-badge__meter[data-level]');
  if (!meters.length) return;

  const labelFor = (meter) => {
    const n = parseInt(meter.dataset.level, 10);
    if (!Number.isFinite(n) || n < 1 || !LABELS.length) return null;
    return LABELS[Math.min(n, LABELS.length) - 1];
  };

  const coarse = window.matchMedia('(hover: none) and (pointer: coarse)').matches;
  const show = (word) => { if (typeof showToast === 'function') showToast(word, { duration: 'hold', variant: 'info' }); };
  const showTimed = (word) => { if (typeof showToast === 'function') showToast(word, { duration: 'normal', variant: 'info' }); };
  const hide = () => { if (typeof hideToast === 'function') hideToast(); };

  const cleanups = [];
  meters.forEach((meter) => {
    const word = labelFor(meter);
    if (!word) return;

    if (coarse) {
      // Tap → timed pill. Inside a link badge, let the link win (don't intercept).
      if (meter.closest('a')) return;
      const onTap = (e) => {
        e.stopPropagation();
        if (typeof tapHaptic === 'function') tapHaptic();
        showTimed(word);
      };
      meter.addEventListener('click', onTap);
      cleanups.push(() => meter.removeEventListener('click', onTap));
    } else {
      const onEnter = () => show(word);
      const onLeave = () => hide();
      meter.addEventListener('mouseenter', onEnter);
      meter.addEventListener('mouseleave', onLeave);
      // Keyboard focus reaches the meter only if focusable; harmless otherwise.
      meter.addEventListener('focus', onEnter);
      meter.addEventListener('blur', onLeave);
      cleanups.push(() => {
        meter.removeEventListener('mouseenter', onEnter);
        meter.removeEventListener('mouseleave', onLeave);
        meter.removeEventListener('focus', onEnter);
        meter.removeEventListener('blur', onLeave);
      });
    }
  });

  // SPA cleanup: drop listeners and dismiss any held pill before leaving.
  window.__registerCleanup(function () {
    cleanups.forEach((fn) => fn());
    hide();
  });
})();

// ── Article contents: mark the section being read ────────────────────────────
// The "On this page" list (layouts/projects/default.html) stays in view from lg
// (15-margin.css). The link of the last section whose heading has passed the
// top third of the window gets aria-current="location" (black, italic).
(function () {
  const list = document.querySelector('.article-margin__list[aria-label="On this page"]');
  if (!list) return;
  const links = new Map();
  list.querySelectorAll('a[href^="#"]').forEach((a) => {
    const h = document.getElementById(decodeURIComponent(a.getAttribute('href').slice(1)));
    if (h) links.set(h, a);
  });
  if (!links.size) return;
  const heads = [...links.keys()];

  let current = null;
  function update() {
    const line = window.innerHeight / 3;
    let next = null;
    for (const h of heads) {
      if (h.getBoundingClientRect().top <= line) next = h; else break;
    }
    // At the very bottom the last section is current even if its heading
    // never reaches the line.
    if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2) next = heads[heads.length - 1];
    if (next === current) return;
    if (current) links.get(current).removeAttribute('aria-current');
    if (next) links.get(next).setAttribute('aria-current', 'location');
    current = next;
  }
  // Scroll events already come at most once a frame; update is a handful of
  // rect reads, so it runs directly.
  window.addEventListener('scroll', update, { passive: true });
  window.addEventListener('resize', update, { passive: true });
  update();

  window.__registerCleanup(function () {
    window.removeEventListener('scroll', update);
    window.removeEventListener('resize', update);
  });
})();
