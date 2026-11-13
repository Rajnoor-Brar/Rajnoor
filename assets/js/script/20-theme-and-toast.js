// __________________________________________________________________________________________________________________
// ============================================== Theme Toggle Functions ==============================================
// Two controls share this code, and a page has at most one of them:
//   #theme-toggle / #theme-icon — the icon button in the signature pill (Home).
//     Cycles light → dark → auto.
//   #theme-switch — the text switch at the foot of the margin (every other page).
//     Two states; see themeSwitchEventMaker().
// Both write the same localStorage key, `theme` (light | dark | auto).
const themeToggleBtn = document.getElementById("theme-toggle");
const themeIcon = document.getElementById("theme-icon");
const themeSwitchBtn = document.getElementById("theme-switch");

// Guard: skip icon-swap animation on the initial load call from setAutoTheme()
let themeAnimReady = false;

// Start-up, on every page. The inline script in <head> has already set
// data-bs-theme before first paint; this syncs the icon, the browser-chrome
// colour and the auto-mode listener, then wires whichever control exists.
document.addEventListener("DOMContentLoaded", function () {
    let savedTheme = localStorage.getItem("theme");
    if (!savedTheme) {  localStorage.setItem("theme", "auto");  savedTheme = "auto";  }

    // Set icon immediately so there's no wrong-icon flash on initial load.
    // setAutoTheme() → updateAutoTheme() handles its own icon; set explicit ones here.
    if      (savedTheme === "dark" ) { if (themeIcon) themeIcon.innerText = "dark_mode";  setTheme("dark");  }
    else if (savedTheme === "light") { if (themeIcon) themeIcon.innerText = "light_mode"; setTheme("light"); }
    else                             { setAutoTheme(); }

    themeAnimReady = true; // allow icon swap animation after initial paint

    themeToggleEventMaker();
    themeSwitchEventMaker();

    // Alt+T (Opt+T on macOS) — change theme, same as clicking the control.
    // e.code is the physical key (always 'KeyT') — unaffected by Alt/Option
    // modifier characters (e.g. macOS Opt+T produces '†', not 't').
    document.addEventListener('keydown', (e) => {
      if (e.altKey && !e.ctrlKey && !e.metaKey && e.code === 'KeyT' &&
          !['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement?.tagName)) {
        const control = themeToggleBtn || themeSwitchBtn;
        if (!control) return;
        e.preventDefault();
        control.click();
      }
    });
});

// Margin text switch. It offers the other mode by name ("Dark" on a light page,
// "Light" on a dark one; the label is swapped in CSS from data-bs-theme, so it
// is right at first paint). Choosing the mode the system already prefers stores
// "auto", so the page goes back to following the system; choosing the other
// stores it explicitly. No toast: the label itself changes.
function themeSwitchEventMaker() {
  if (!themeSwitchBtn) return;
  themeSwitchBtn.addEventListener("click", function () {
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
    const current = document.documentElement.getAttribute("data-bs-theme") === "dark" ? "dark" : "light";
    const next = current === "dark" ? "light" : "dark";
    mediaQuery.removeEventListener('change', updateAutoTheme);
    if (next === (mediaQuery.matches ? "dark" : "light")) {
      localStorage.setItem("theme", "auto");
      setAutoTheme();
    } else {
      localStorage.setItem("theme", next);
      applyTheme(next);
    }
  });
}

function themeToggleEventMaker(){
  if (!themeToggleBtn) return;
  themeToggleBtn.addEventListener("click", function () {
        tapHaptic();
        // Cancel any in-progress animation, then restart cleanly.
        // getAnimations().cancel() is more reliable than the void-offsetWidth
        // reflow trick, which browsers can silently skip.
        themeIcon.getAnimations().forEach(a => a.cancel());
        themeIcon.classList.remove("rotate");
        themeIcon.classList.add("rotate");
        // document.getElementById("command-console").blur();
        setTimeout(() => {
            let currentTheme = localStorage.getItem("theme") || "auto";

            // Fire background/colour transition for manual toggles. Force a
            // reflow so the before-state (old theme, transition now active)
            // commits before setTheme() changes the tokens — otherwise the
            // transition property is "added" in the same recalc as the value
            // change and the crossfade is skipped (snaps).
            document.documentElement.classList.add('theme-transitioning');
            void document.documentElement.offsetWidth;
            setTimeout(() => document.documentElement.classList.remove('theme-transitioning'), 350);

            let nextThemeLabel;
            let toastTheme;
            if (currentTheme === "light") {
                themeIcon.innerText = "dark_mode";
                localStorage.setItem("theme", "dark");
                setTheme("dark");
                nextThemeLabel = "Dark";
                toastTheme = 'theme-night';
            }
            else if (currentTheme === "dark") {
                localStorage.setItem("theme", "auto");
                setAutoTheme();
                nextThemeLabel = "Auto";
                toastTheme = 'neutral';
            }
            else {
                const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
                mediaQuery.removeEventListener('change', updateAutoTheme);
                themeIcon.innerText = "light_mode";
                localStorage.setItem("theme", "light");
                setTheme("light");
                nextThemeLabel = "Light";
                toastTheme = 'theme-day';
            }

            showToast("Theme: " + nextThemeLabel, { duration: 'short', variant: toastTheme });

            setTimeout(() => {
                themeIcon.classList.remove("rotate");
            }, 500);

        }, 500);
    });
}


// ── Haptic helper — 10ms pulse on touch devices; no-op on desktop ────────────
function tapHaptic() {
  if (navigator.vibrate) navigator.vibrate(30);
}

// ── Notification toast pill ───────────────────────────────────────────────────
// showToast(message)                      — normal stay time
// showToast(message, 'short'|'normal'|'long')
// showToast(message, { duration, variant }) — duration name/ms + data/toast.yaml variant
// Safe to call repeatedly: cancels any in-flight dismiss and restarts.
{{- $toastVariants := slice -}}
{{- range site.Data.toast.variants -}}
  {{- $toastVariants = $toastVariants | append .name -}}
{{- end }}
const TOAST_DURATIONS = {{ site.Data.toast.durations | jsonify }};
const TOAST_VARIANTS = {{ $toastVariants | jsonify }};
const TOAST_DEFAULT_DURATION = {{ site.Data.toast.defaultDuration | jsonify }};
const TOAST_DEFAULT_VARIANT = {{ site.Data.toast.defaultVariant | jsonify }};

function showToast(message, options) {
  var settings = {};
  if (typeof options === 'number' || typeof options === 'string') {
    settings.duration = options;
  } else if (options && typeof options === 'object') {
    settings = options;
  }

  var requestedDuration = settings.duration || settings.stay || TOAST_DEFAULT_DURATION;
  // 'hold' (or persist:true) keeps the pill up until hideToast() is called —
  // used for the skill-meter hover pill, which dismisses on mouseleave.
  var hold = requestedDuration === 'hold' || settings.persist === true;
  var ms = (typeof requestedDuration === 'number')
    ? requestedDuration
    : (TOAST_DURATIONS[requestedDuration] || TOAST_DURATIONS[TOAST_DEFAULT_DURATION] || 1800);
  var variant = settings.variant || settings.tone || TOAST_DEFAULT_VARIANT;
  if (!TOAST_VARIANTS.includes(variant)) variant = TOAST_DEFAULT_VARIANT;

  var pill = document.getElementById('toast');
  if (!pill) return;

  pill.textContent = message;
  pill.classList.remove.apply(
    pill.classList,
    TOAST_VARIANTS.map(function (name) { return 'toast--' + name; })
  );
  pill.classList.add('toast--' + variant);

  // Cancel any pending auto-dismiss
  clearTimeout(pill._toastTimer);

  // Reset to base state, force reflow so the transition fires cleanly
  pill.classList.remove('toast--visible', 'toast--hiding');
  void pill.offsetWidth;

  pill.classList.add('toast--visible');

  if (hold) return;  // caller dismisses via hideToast()

  pill._toastTimer = setTimeout(function () {
    pill.classList.remove('toast--visible');
    pill.classList.add('toast--hiding');
  }, ms);
}

// Dismiss a toast early — pairs with showToast(msg, { duration: 'hold' }).
function hideToast() {
  var pill = document.getElementById('toast');
  if (!pill) return;
  clearTimeout(pill._toastTimer);
  if (!pill.classList.contains('toast--visible')) return;
  pill.classList.remove('toast--visible');
  pill.classList.add('toast--hiding');
}

function copyTextToClipboard(text) {
  if (navigator.clipboard && window.isSecureContext) {
    return navigator.clipboard.writeText(text);
  }

  return new Promise(function (resolve, reject) {
    var textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'fixed';
    textarea.style.top = '-1000px';
    textarea.style.left = '-1000px';
    document.body.appendChild(textarea);
    textarea.select();
    try {
      if (document.execCommand('copy')) resolve();
      else reject(new Error('copy failed'));
    } catch (err) {
      reject(err);
    } finally {
      textarea.remove();
    }
  });
}

document.addEventListener('click', function (e) {
  var copyControl = e.target.closest('[data-rj-copy]');
  if (!copyControl) return;
  e.preventDefault();
  var value = copyControl.getAttribute('data-rj-copy');
  if (!value) return;

  copyTextToClipboard(value).then(function () {
    showToast('Copied ID', { duration: 'short', variant: 'success' });
  }).catch(function () {
    showToast('Could not copy ID', { duration: 'long', variant: 'error' });
  });
});

function setTheme(mode) {
    const metaThemeColor = document.querySelector("meta[name=theme-color]");

    document.documentElement.setAttribute("data-bs-theme", mode);

    // Read --my-background *after* switching the theme — otherwise the chrome
    // colour lags one toggle behind the page.
    if (metaThemeColor) {
        const bg = getComputedStyle(document.documentElement).getPropertyValue('--my-background').trim();
        metaThemeColor.setAttribute("content", bg);
    }
}

function setAutoTheme() {
    updateAutoTheme();

    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
    mediaQuery.addEventListener('change', updateAutoTheme);
}

function updateAutoTheme() {
    const systemDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    if (themeIcon) themeIcon.innerText = systemDark ? "brightness_4" : "brightness_5";
    applyTheme(systemDark ? "dark" : "light");
}

function applyTheme(theme) {
    // Fire background/colour transition for system-triggered auto changes.
    // Reflow commits the before-state so the crossfade fires (see manual path).
    document.documentElement.classList.add('theme-transitioning');
    void document.documentElement.offsetWidth;
    setTimeout(() => document.documentElement.classList.remove('theme-transitioning'), 350);
    // Skip icon-swap when .rotate is already running (manual toggle) —
    // both set `animation` on the same element and the last cascade wins,
    // which would kill the spin mid-way through the dark→auto transition.
    if (themeIcon && themeAnimReady && !themeIcon.classList.contains('rotate')) {
        themeIcon.classList.remove('icon-swap');
        void themeIcon.offsetWidth; // restart animation
        themeIcon.classList.add('icon-swap');
    }
    setTheme(theme === "dark" ? "dark" : "light");
}
