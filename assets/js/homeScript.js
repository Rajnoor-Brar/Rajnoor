// Home: extras for the handwriting intro. The intro itself is CSS and runs
// only while <html> has .hero-play (set by the inline script in
// layouts/index.html, styled in assets/css/homeStyle.css). This script adds:
//   - skip: any key, click, wheel or touch ends the intro at once
//   - the name typed out as the content fades in; the caret stops when done
//   - rj_hero_seen_at, so the intro is not replayed for 12 hours
//   - a timer that ends the intro if the CSS animation stalls
(function () {
  const T = {{ site.Data.script.home.timing | jsonify }};
  const root = document.documentElement;
  if (!root.classList.contains('hero-play')) return;

  const home = document.querySelector('.home');
  const name = document.getElementById('home-name');
  if (!home) { root.classList.remove('hero-play'); return; }

  let typeTimer = null;
  let done = false;
  const skipEvents = ['keydown', 'pointerdown', 'wheel', 'touchstart'];

  function untype() {
    clearInterval(typeTimer);
    if (name && name.dataset.text) {
      name.textContent = name.dataset.text;
      name.classList.remove('home__name--typing');
    }
  }

  // End the intro: content fully shown, nothing animating.
  function finish() {
    if (done) return;
    done = true;
    untype();
    root.classList.remove('hero-play');
    skipEvents.forEach(function (type) { window.removeEventListener(type, finish, true); });
    try { localStorage.setItem('rj_hero_seen_at', String(Date.now())); } catch (e) { /* non-fatal */ }
  }

  function typeName() {
    if (!name || done) return;
    const text = name.textContent;
    name.dataset.text = text;
    const typed = document.createElement('span');
    const rest = document.createElement('span');
    typed.className = 'home__typed';
    rest.className = 'home__untyped';
    rest.textContent = text;
    name.textContent = '';
    name.append(typed, rest);
    name.classList.add('home__name--typing');

    let i = 0;
    typeTimer = setInterval(function () {
      i += 1;
      typed.textContent = text.slice(0, i);
      rest.textContent = text.slice(i);
      if (i >= text.length) {
        clearInterval(typeTimer);
        // Let the caret blink a moment at the end of the name, then stop it.
        typeTimer = setTimeout(finish, T.caret_rest);
      }
    }, T.header_type_speed);
  }

  skipEvents.forEach(function (type) {
    window.addEventListener(type, finish, { capture: true, passive: true });
  });

  // Safety net. The content is revealed by a CSS animation, and animations
  // only advance while the browser paints frames; a page opened in a
  // background tab, or a renderer that stalls, would otherwise sit blank.
  // A timer runs regardless, so the content is never held back for longer
  // than the intro's length plus a margin.
  const cssTime = function (name) {
    const v = getComputedStyle(root).getPropertyValue(name).trim();
    const n = parseFloat(v);
    if (!Number.isFinite(n)) return 0;
    return v.endsWith('ms') ? n : n * 1000;
  };
  const introLength = cssTime('--motion-hero-hold') + cssTime('--motion-hero-out') + cssTime('--motion-hero-in');
  setTimeout(finish, introLength + T.fallback_margin);

  // The content's fade-in starts after the words have gone.
  home.addEventListener('animationstart', function (e) {
    if (e.target === home && e.animationName === 'heroIn') typeName();
  });
  home.addEventListener('animationend', function (e) {
    // No name to type (or typing already over): the fade-in ending is the end.
    if (e.target === home && e.animationName === 'heroIn' && !typeTimer) finish();
  });
})();
