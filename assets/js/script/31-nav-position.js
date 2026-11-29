// __________________________________________________________________________________________________________________
// ============================================== Nav Position System ==============================================

const SHIFT_DURATION_MS = 350; // matches --motion-slow
const DRAG_THRESHOLD_PX = 8;
const THROW_VELOCITY_PX_PER_MS = 0.5;
const commandConsoleEl = document.getElementById("command-console");
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

function cornerCode(vert, horz) {
  return `${vert[0].toUpperCase()}${horz[0].toUpperCase()}`;
}

function cornerFromCode(code) {
  return {
    vert: code[0] === 'T' ? 'top' : 'bottom',
    horz: code[1] === 'L' ? 'left' : 'right'
  };
}

function currentCornerCode() {
  return cornerCode(
    localStorage.getItem('navVert') || 'top',
    localStorage.getItem('navHorz') || 'left'
  );
}

function updateTopSpacer(vert) {
  const spacer = document.querySelector('.top-spacer');
  if (!spacer) return;
  if (vert === 'bottom') spacer.classList.add('contract');
  else spacer.classList.remove('contract');
}

function updateCornerPicker(code) {
  document.querySelectorAll('.corner-picker__dot').forEach(d => {
    d.classList.toggle('active', d.dataset.corner === code);
  });
}

// FLIP-style transform-only shift between corners (layout-free)
function shiftSignature(fromCode, toCode) {
  if (fromCode === toCode) return;
  const from = cornerFromCode(fromCode);
  const to = cornerFromCode(toCode);

  const beforeRect = commandConsoleEl.getBoundingClientRect();

  commandConsoleEl.classList.remove(from.vert, from.horz);
  commandConsoleEl.classList.add(to.vert, to.horz);

  const afterRect = commandConsoleEl.getBoundingClientRect();

  const dx = beforeRect.left - afterRect.left;
  const dy = beforeRect.top - afterRect.top;

  commandConsoleEl.style.transition = 'none';
  commandConsoleEl.style.transform = `translate3d(${dx}px, ${dy}px, 0)`;
  // Force reflow so the browser commits the pre-state before we animate
  void commandConsoleEl.offsetWidth;

  if (reduceMotion.matches) {
    commandConsoleEl.style.transition = '';
    commandConsoleEl.style.transform = '';
  } else {
    commandConsoleEl.style.transition = '';
    commandConsoleEl.style.transform = '';
    // The base transition rule on #command-console (`transition: transform 500ms cubic-bezier(...)`) takes over.
  }

  localStorage.setItem('navVert', to.vert);
  localStorage.setItem('navHorz', to.horz);
  updateTopSpacer(to.vert);
  updateCornerPicker(toCode);
  document.dispatchEvent(new CustomEvent('rj:signature-moved', { detail: to }));
}

function requestShift(toCode) {
  const fromCode = currentCornerCode();
  if (fromCode === toCode) return;

  const panelOpen = !consoleTray.classList.contains('hide');
  if (panelOpen) {
    closeNavPanel();
    setTimeout(() => shiftSignature(fromCode, toCode), 350);
  } else {
    shiftSignature(fromCode, toCode);
  }
}

function shiftCommand(button) {
  if (button === 'initialise') {
    let nowVert = localStorage.getItem('navVert');
    let nowHorz = localStorage.getItem('navHorz');
    if (!nowVert || (nowVert !== 'top' && nowVert !== 'bottom')) {
      localStorage.setItem('navVert', 'top');
      nowVert = 'top';
    }
    if (!nowHorz || (nowHorz !== 'left' && nowHorz !== 'right')) {
      localStorage.setItem('navHorz', 'left');
      nowHorz = 'left';
    }
    commandConsoleEl.classList.add(nowVert, nowHorz);
    updateTopSpacer(nowVert);
    updateCornerPicker(cornerCode(nowVert, nowHorz));
  }
}
