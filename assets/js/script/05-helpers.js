// ─── Shared helpers — available on every page ────────────────────────────────

function clearAllTimeouts(arr) {
  arr.forEach(clearTimeout);
  arr.length = 0;
}

// Registers a cleanup callback, chaining safely into any prior registration.
// The chain is run by navigateTo() in 60-spa-navigation.js before a content
// swap. While params.features.spaRouter is off, pages load normally and nothing
// runs the chain; page scripts still register, harmlessly (.plans/Issues.md I-03).
window.__registerCleanup = function (fn) {
  const prev = window.__pageCleanup;
  window.__pageCleanup = function () {
    try { fn(); } catch (e) { console.error('pageCleanup error:', e); }
    if (typeof prev === 'function') {
      try { prev(); } catch (e) { console.error('pageCleanup chain error:', e); }
    }
    window.__pageCleanup = null;
  };
};
