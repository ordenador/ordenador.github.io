// Move existing sections only while printing. The approved screen DOM and
// disclosure state are restored when the print dialog closes (including cancel).
export function installPrintLayout() {
  const stylesheet = document.querySelector('link[href="/print.css"]');
  // Vite adds the main bundle's stylesheet after template links. Keep the paper
  // overrides last without fetching a duplicate or affecting screen styles.
  if (stylesheet) document.head.appendChild(stylesheet);
  let active;
  const media = window.matchMedia('print');

  function prepare() {
    if (active) return;
    const resume = document.getElementById('resumeContent');
    if (!resume || !stylesheet?.sheet) return;
    // Chromium fires native beforeprint before matchMedia('print') becomes true.
    // Temporarily activate the same media-gated stylesheet for synchronous paper
    // measurements. afterprint returns it to print-only, including cancellation.
    stylesheet.media = 'all';
    const columns = document.createElement('div');
    columns.className = 'print-columns';
    const left = document.createElement('div');
    left.className = 'print-left-column';
    const right = document.createElement('div');
    right.className = 'print-right-column';
    columns.append(left, right);
    const positions = [];
    const roles = [...resume.querySelectorAll('.experience-item')];
    function moveNode(node, parent) {
      if (!node) return;
      const marker = document.createComment('print section position');
      node.before(marker);
      positions.push([node, marker]);
      parent.appendChild(node);
    }
    function move(selector, parent) {
      moveNode(resume.querySelector(selector), parent);
    }
    const history = resume.querySelector('.career-history');
    active = { columns, positions, history, historyWasOpen: history?.open };
    // Keep the two GenOps positions together, in order, after the profile.
    move('.profile-section', left);
    move('.experience-section', left);
    move('.findme-section', left);
    for (const selector of ['.highlights-section', '.skills-section', '.education-section'])
      move(selector, right);
    resume.appendChild(columns);
    const remaining = roles.slice(2);
    const continuation = document.createElement('div');
    continuation.className = 'print-continuation';
    const continuedColumns = document.createElement('div');
    continuedColumns.className = 'print-columns';
    const continuedLeft = document.createElement('div');
    const continuedRight = document.createElement('div');
    continuedLeft.className = continuedRight.className = 'print-left-column';
    const titleText = resume.querySelector('#experience-title').textContent;
    for (const column of [continuedLeft, continuedRight]) {
      const title = document.createElement('h2');
      title.className = 'section-title';
      title.textContent = titleText;
      column.appendChild(title);
    }
    continuedColumns.append(continuedLeft, continuedRight);
    continuation.appendChild(continuedColumns);
    resume.appendChild(continuation);
    active.continuation = continuation;
    remaining.forEach((node) => moveNode(node, continuedLeft));
    for (const selector of ['.certification-section', '.languages-section', '.interests-section'])
      move(selector, continuedRight);
    let bestSplit = 0;
    let bestHeight = Infinity;
    // Preserve career reading order, balancing measured block heights rather
    // than a fixed job count. Certification space participates in that balance.
    for (let split = 0; split <= remaining.length; split++) {
      remaining.forEach((node, index) => {
        const column = index < split ? continuedLeft : continuedRight;
        column.insertBefore(node, column.querySelector('section'));
      });
      const height = Math.max(
        continuedLeft.getBoundingClientRect().height,
        continuedRight.getBoundingClientRect().height
      );
      if (height < bestHeight) {
        bestHeight = height;
        bestSplit = split;
      }
    }
    remaining.forEach((node, index) => {
      const column = index < bestSplit ? continuedLeft : continuedRight;
      column.insertBefore(node, column.querySelector('section'));
    });
    if (history) history.open = true;
  }

  function restore() {
    if (!active) return;
    for (const [node, marker] of active.positions) marker.replaceWith(node);
    if (active.history) active.history.open = active.historyWasOpen;
    active.columns.remove();
    active.continuation?.remove();
    active = undefined;
    stylesheet.media = 'print';
  }
  window.addEventListener('beforeprint', prepare);
  window.addEventListener('afterprint', restore);
  media.addEventListener('change', (event) => (event.matches ? prepare() : restore()));
}
