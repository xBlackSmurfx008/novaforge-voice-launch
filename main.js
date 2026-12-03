const config = window.NOVA_LAUNCH || {};

document.querySelectorAll('[data-year]').forEach((node) => {
  node.textContent = String(new Date().getFullYear());
});

const navButton = document.querySelector('[data-nav-toggle]');
const nav = document.querySelector('[data-nav]');
navButton?.addEventListener('click', () => {
  const expanded = navButton.getAttribute('aria-expanded') === 'true';
  navButton.setAttribute('aria-expanded', String(!expanded));
  nav?.classList.toggle('is-open', !expanded);
});

const demos = {
  chat: {
    eyebrow: 'CHAT · A spoken agent session',
    title: 'A task, an update, and the next answer.',
    rows: [
      ['You', 'Review this project and tell me what needs fixing first.'],
      ['Agent', 'I found a test failure in the voice flow. May I update the configuration?'],
      ['You', 'Yes. Make the fix and then read me the result.'],
      ['Agent', 'The change is in place. The tests pass, and the written report is here to review.']
    ],
    note: 'Illustrative conversation. Agent actions and approval requests depend on the agent you connect.'
  },
  flow: {
    eyebrow: 'FLOW · Voice across your desktop',
    title: 'Ask from the app you are already using.',
    rows: [
      ['You', 'Read the selected paragraph and summarize it.'],
      ['NovaForge', 'Here is the short version. Would you like me to put it in the current text box?'],
      ['You', 'Yes, type it here.']
    ],
    note: 'Illustrative conversation. Screen reading and computer actions require permissions and your approval.'
  },
  dictate: {
    eyebrow: 'DICTATE · Words at your cursor',
    title: 'Speak once. Keep typing.',
    rows: [
      ['You', 'Write a quick update: the migration is complete and I will send the test results today.'],
      ['NovaForge', 'Your words appear in the focused text field.']
    ],
    note: 'Illustrative interaction. Optional AI polishing is off by default.'
  }
};

function renderDemo(name) {
  const demo = demos[name];
  const panel = document.querySelector('[data-demo-panel]');
  if (!demo || !panel) return;
  panel.querySelector('[data-demo-eyebrow]').textContent = demo.eyebrow;
  panel.querySelector('[data-demo-title]').textContent = demo.title;
  panel.querySelector('[data-demo-note]').textContent = demo.note;
  const transcript = panel.querySelector('[data-demo-transcript]');
  transcript.replaceChildren(...demo.rows.map(([who, content]) => {
    const row = document.createElement('div');
    row.className = `transcript-row ${who === 'You' ? 'is-user' : 'is-agent'}`;
    const label = document.createElement('span');
    label.className = 'transcript-label';
    label.textContent = who;
    const text = document.createElement('p');
    text.textContent = content;
    row.append(label, text);
    return row;
  }));
  document.querySelectorAll('[data-demo]').forEach((button) => {
    const selected = button.dataset.demo === name;
    button.setAttribute('aria-selected', String(selected));
    button.tabIndex = selected ? 0 : -1;
  });
}

document.querySelectorAll('[data-demo]').forEach((button) => {
  button.addEventListener('click', () => renderDemo(button.dataset.demo));
  button.addEventListener('keydown', (event) => {
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
    event.preventDefault();
    const keys = Object.keys(demos);
    const next = (keys.indexOf(button.dataset.demo) + (event.key === 'ArrowRight' ? 1 : -1) + keys.length) % keys.length;
    const target = document.querySelector(`[data-demo="${keys[next]}"]`);
    target?.focus();
    renderDemo(keys[next]);
  });
});
renderDemo('chat');

const links = {
  setup: config.setupCheckoutUrl,
  workshop: config.workshopCheckoutUrl,
  pilot: config.pilotBookingUrl,
  download: config.signedMacDownloadUrl
};
function safeHttpsUrl(value) {
  try { return new URL(value).protocol === 'https:'; } catch { return false; }
}
document.querySelectorAll('[data-launch-link]').forEach((node) => {
  const type = node.dataset.launchLink;
  const target = links[type];
  const active = type === 'pilot' ? safeHttpsUrl(target) : Boolean(config.publicRelease && safeHttpsUrl(target));
  if (active) {
    node.href = target;
    node.removeAttribute('aria-disabled');
    node.removeAttribute('role');
    node.classList.remove('is-disabled');
    if (node.dataset.activeLabel) node.textContent = node.dataset.activeLabel;
  } else {
    node.removeAttribute('href');
    node.setAttribute('aria-disabled', 'true');
    node.setAttribute('role', 'status');
    node.classList.add('is-disabled');
    node.title = 'Available after launch setup is complete';
  }
});

document.querySelectorAll('[data-support-email]').forEach((node) => {
  if (config.supportEmail) {
    node.href = `mailto:${config.supportEmail}`;
    node.textContent = config.supportEmail;
  } else {
    node.textContent = 'Support contact to be announced';
    node.removeAttribute('href');
  }
});
