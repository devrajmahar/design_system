// Theme Studio's small browser runtime. The page and its styles are static files.
const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];

const themeButton = $('header button[aria-label]');
const systemDark = matchMedia('(prefers-color-scheme: dark)');
let chosenTheme = localStorage.getItem('theme-studio-theme');
function applyTheme() {
  const dark = chosenTheme ? chosenTheme === 'dark' : systemDark.matches;
  document.documentElement.classList.toggle('dark', dark);
  themeButton.setAttribute('aria-label', `Switch to ${dark ? 'light' : 'dark'} theme`);
  themeButton.innerHTML = dark
    ? '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32 1.41 1.41M2 12h2m16 0h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"/></svg>'
    : '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20.7 13.3A9 9 0 0 1 10.7 3.3 9 9 0 1 0 20.7 13.3Z"/></svg>';
  refreshTokenValues();
}
themeButton.addEventListener('click', () => {
  chosenTheme = document.documentElement.classList.contains('dark') ? 'light' : 'dark';
  localStorage.setItem('theme-studio-theme', chosenTheme);
  applyTheme();
});
systemDark.addEventListener('change', () => { if (!chosenTheme) applyTheme(); });

const tabs = $$('[data-tab]');
function selectTab(name) {
  tabs.forEach(tab => {
    const active = tab.dataset.tab === name;
    tab.setAttribute('aria-selected', String(active));
    tab.tabIndex = active ? 0 : -1;
  });
  $$('[data-panel]').forEach(panel => { panel.hidden = panel.dataset.panel !== name; });
  if (name === 'Brand' && !checksStarted) runChecks();
  refreshTokenValues();
}
tabs.forEach((tab, index) => {
  tab.addEventListener('click', () => selectTab(tab.dataset.tab));
  tab.addEventListener('keydown', event => {
    let next = index;
    if (event.key === 'ArrowRight') next = (index + 1) % tabs.length;
    else if (event.key === 'ArrowLeft') next = (index - 1 + tabs.length) % tabs.length;
    else if (event.key === 'Home') next = 0;
    else if (event.key === 'End') next = tabs.length - 1;
    else return;
    event.preventDefault();
    selectTab(tabs[next].dataset.tab);
    tabs[next].focus();
  });
});
selectTab('Components');
$$('#static-previews [role="tablist"]').forEach(tablist => {
  const demoTabs = $$('[role="tab"]', tablist);
  function chooseDemoTab(selected) {
    demoTabs.forEach(tab => {
      const active = tab === selected;
      tab.setAttribute('aria-selected', String(active));
      tab.tabIndex = active ? 0 : -1;
    });
  }
  demoTabs.forEach((tab, index) => {
    tab.addEventListener('click', () => chooseDemoTab(tab));
    tab.addEventListener('keydown', event => {
      let next = index;
      if (event.key === 'ArrowRight') next = (index + 1) % demoTabs.length;
      else if (event.key === 'ArrowLeft') next = (index - 1 + demoTabs.length) % demoTabs.length;
      else if (event.key === 'Home') next = 0;
      else if (event.key === 'End') next = demoTabs.length - 1;
      else return;
      event.preventDefault();
      chooseDemoTab(demoTabs[next]);
      demoTabs[next].focus();
    });
  });
});
$$('main > section button').filter(button => /^(Inspect tokens|Customize)$/.test(button.textContent.trim()))
  .forEach(button => button.addEventListener('click', () => $('#editor').scrollIntoView({ behavior: 'smooth' })));

const textarea = $('#theme-css');
const themeStyle = $('#live-theme');
const defaultCss = textarea.value;
const gutter = $('#editor-gutter');
const editorButtons = $$('#editor button');
const declarationCount = $$('#editor span').find(el => el.textContent.includes('declarations'));
function updateEditor() {
  themeStyle.textContent = textarea.value;
  const lines = Math.max(1, textarea.value.split('\n').length);
  gutter.firstElementChild.innerHTML = Array.from({ length: lines }, (_, i) => `<span class="block h-6 leading-6">${i + 1}</span>`).join('');
  if (declarationCount) declarationCount.textContent = `${(textarea.value.match(/--[\w-]+\s*:/g) || []).length} declarations`;
  refreshTokenValues();
}
textarea.addEventListener('input', updateEditor);
textarea.addEventListener('scroll', () => { gutter.scrollTop = textarea.scrollTop; });
editorButtons.find(el => el.textContent.includes('Reset'))?.addEventListener('click', () => {
  textarea.value = defaultCss;
  updateEditor();
});
const copyButton = editorButtons.find(el => el.textContent.includes('Copy CSS'));
copyButton?.addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(textarea.value);
    const label = copyButton.lastChild;
    label.textContent = ' Copied';
    setTimeout(() => { label.textContent = ' Copy CSS'; }, 1400);
  } catch {
    textarea.focus();
    textarea.select();
  }
});

function refreshTokenValues() {
  const style = getComputedStyle(document.documentElement);
  $$('[data-panel="Tokens"] [title^="--"], [data-panel="Accent"] [title^="--"]').forEach(label => {
    const token = label.title.slice(2);
    const value = style.getPropertyValue(`--${token}`).trim();
    const row = label.parentElement;
    const valueElement = row?.querySelector('p:nth-child(2)');
    if (valueElement) {
      valueElement.textContent = value || '\u00a0';
      valueElement.title = value;
    }
  });
}

const signUpForm = $('[data-panel="Components"] form');
if (signUpForm) {
  const validators = {
    email(value) { return !value.trim() ? 'Please enter your email address.' : !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim()) ? 'Please enter a valid email address.' : ''; },
    password(value) { return !value ? 'Please choose a password.' : value.length < 8 ? 'Password must be at least 8 characters.' : ''; }
  };
  function validate(input) {
    const message = validators[input.name](input.value);
    input.setAttribute('aria-invalid', String(Boolean(message)));
    let error = input.parentElement.querySelector('[role="alert"]');
    if (message && !error) {
      error = document.createElement('p');
      error.className = 'text-xs font-normal leading-[14px] text-text-danger';
      error.setAttribute('role', 'alert');
      input.after(error);
    }
    if (error) { error.textContent = message; if (!message) error.remove(); }
    return !message;
  }
  signUpForm.addEventListener('submit', event => {
    event.preventDefault();
    const valid = [...signUpForm.querySelectorAll('input')].map(validate).every(Boolean);
    if (valid) signUpForm.querySelector('input')?.focus();
  });
  signUpForm.addEventListener('input', event => {
    if (event.target.matches('input[aria-invalid="true"]')) validate(event.target);
  });
  signUpForm.addEventListener('reset', () => {
    signUpForm.querySelectorAll('[role="alert"]').forEach(el => el.remove());
    signUpForm.querySelectorAll('[aria-invalid]').forEach(el => el.removeAttribute('aria-invalid'));
  });
}

const iconPanel = $('[data-panel="States & Icons"]');
if (iconPanel) {
  const iconButtons = $$('button[aria-pressed]', iconPanel);
  const selectedLabel = $$('span', iconPanel).find(el => el.textContent.trim() === 'Hugeicons · Home');
  iconButtons.forEach(button => button.addEventListener('click', () => {
    iconButtons.forEach(other => {
      const active = other === button;
      other.setAttribute('aria-pressed', String(active));
      other.classList.toggle('bg-active-bg', active);
      other.classList.toggle('bg-surface-primary', !active);
    });
    if (selectedLabel) selectedLabel.textContent = `${button.getAttribute('aria-label').replace('Hugeicons ', 'Hugeicons · ').replace('Solar Bold ', 'Solar Bold · ')}`;
  }));
}

const dashboard = $('[data-panel="Dashboard"]');
if (dashboard) {
  const navButtons = $$('nav button', dashboard);
  navButtons.forEach(button => button.addEventListener('click', () => {
    navButtons.forEach(other => {
      const active = other === button;
      other.classList.toggle('bg-hover-bg', active);
      other.classList.toggle('font-medium', active);
      other.classList.toggle('text-text-default', active);
      other.classList.toggle('text-text-secondary', !active);
    });
  }));
}

$$('.order-book').forEach(frame => {
  const book = frame.closest('.rounded-xl');
  const liveButton = $('button[aria-pressed]', book);
  let live = true;
  liveButton.addEventListener('click', () => {
    live = !live;
    liveButton.setAttribute('aria-pressed', String(live));
    liveButton.lastChild.textContent = live ? 'Live' : 'Paused';
    liveButton.firstElementChild.classList.toggle('bg-positive', live);
    liveButton.firstElementChild.classList.toggle('bg-text-tertiary', !live);
  });
  const askRows = $$('[data-book-side="ask"] > div', frame).reverse();
  const bidRows = $$('[data-book-side="bid"] > div', frame);
  setInterval(() => {
    if (!live || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const totals = [];
    for (const side of [askRows, bidRows]) {
      let total = 0;
      side.forEach(row => {
        const size = $('.book-size', row);
        const next = Math.max(.01, Number(size.textContent) * (.75 + Math.random() * .5));
        total += next;
        size.textContent = next.toFixed(4);
        $('.book-total', row).textContent = total.toFixed(4);
      });
      totals.push(total);
    }
    const max = Math.max(...totals);
    for (const side of [askRows, bidRows]) side.forEach(row => {
      $('.book-bar', row).style.width = `${Number($('.book-total', row).textContent) / max * 100}%`;
    });
    const share = Math.round(totals[1] / (totals[0] + totals[1]) * 100);
    const bid = $('.book-ratio-bid', book);
    const ask = $('.book-ratio-ask', book);
    if (bid && ask) {
      bid.style.width = `${share}%`;
      bid.textContent = `B ${share}%`;
      ask.textContent = `${100 - share}% S`;
    }
  }, 1400);
});

const ticket = $('[data-trading-panel]');
if (ticket) {
  const TICK_VALUE = 12.5;
  const qtyInput = $('[data-ticket-qty]', ticket);
  const positionRow = $('[data-ticket-position]', ticket);
  const openQty = $('[data-ticket-open-qty]', ticket);
  const pnlValue = $('[data-ticket-pnl]', ticket);
  const dailyValue = $('[data-ticket-daily]', ticket);
  const status = $('[data-ticket-status]', ticket);
  const ocoSwitch = $('[data-ticket-oco]', ticket);
  const ocoFields = $('[data-ticket-oco-fields]', ticket);
  const ticksInput = $('[data-ticket-ticks]', ticket);
  let position = -1;
  let pnl = 12.5;
  let daily = 0;
  let working = 0;
  const quantity = () => Math.max(1, Math.floor(Number(qtyInput.value)) || 1);
  const money = value => `${value.toFixed(2)} $`;
  const sign = value => (value > 0 ? 'positive' : value < 0 ? 'negative' : 'zero');
  function render(message) {
    openQty.textContent = String(position);
    positionRow.dataset.position = position > 0 ? 'long' : position < 0 ? 'short' : 'flat';
    pnlValue.textContent = money(pnl);
    pnlValue.dataset.sign = sign(pnl);
    dailyValue.textContent = money(daily);
    dailyValue.dataset.sign = sign(daily);
    const side = position > 0 ? `Long ${position}` : position < 0 ? `Short ${-position}` : 'Flat';
    const orders = working ? `${working} working order${working === 1 ? '' : 's'}` : 'no working orders';
    status.textContent = message ? `${message} · ${orders}` : `${side} · ${orders}`;
  }
  function close() {
    daily += pnl;
    pnl = 0;
    position = 0;
  }
  $$('[data-step]', ticket).forEach(button => button.addEventListener('click', () => {
    qtyInput.value = String(Math.max(1, quantity() + Number(button.dataset.step)));
  }));
  qtyInput.addEventListener('change', () => { qtyInput.value = String(quantity()); });
  $('[data-ticket-ticks-toggle]', ticket).addEventListener('change', event => { ticksInput.disabled = !event.target.checked; });
  ocoSwitch.addEventListener('click', () => {
    const on = ocoSwitch.getAttribute('aria-checked') !== 'true';
    ocoSwitch.setAttribute('aria-checked', String(on));
    ocoFields.disabled = !on;
  });
  // Order type picker: Market, Limit, Stop or Stop limit. The price fields appear only when the type
  // needs them, and the Buy / Sell buttons always spell out what they will send.
  const MARKETS = {
    'ES-202612': { bid: 6215.0, tick: 0.25, digits: 2 },
    'NQ-202612': { bid: 21480.5, tick: 0.25, digits: 2 },
    'CL-202612': { bid: 68.42, tick: 0.01, digits: 2 },
  };
  const symbolSelect = $('[data-ticket-symbol]', ticket);
  const stopRow = $('[data-ticket-price="stop"]', ticket);
  const limitRow = $('[data-ticket-price="limit"]', ticket);
  const stopInput = $('[data-ticket-stop]', ticket);
  const limitInput = $('[data-ticket-limit]', ticket);
  const typeButtons = $$('[data-ticket-type]', ticket);
  let type = 'MKT';
  const market = () => MARKETS[symbolSelect.value] || MARKETS['ES-202612'];
  const ask = () => market().bid + market().tick;
  const price = value => Number(value).toLocaleString('en-US', { minimumFractionDigits: market().digits, maximumFractionDigits: market().digits });
  function resetPrices() {
    const m = market();
    for (const input of [stopInput, limitInput]) input.step = String(m.tick);
    limitInput.value = m.bid.toFixed(m.digits);
    stopInput.value = (ask() + m.tick * 4).toFixed(m.digits);
  }
  function summary() {
    if (type === 'MKT') return 'at market';
    if (type === 'LMT') return `limit ${price(limitInput.value)}`;
    if (type === 'STP') return `stop ${price(stopInput.value)}`;
    return `stop lmt ${price(stopInput.value)}`;
  }
  function describe() {
    stopRow.hidden = !type.startsWith('STP');
    limitRow.hidden = !type.endsWith('LMT');
    for (const button of $$('[data-ticket-submit]', ticket)) {
      $('[data-ticket-label]', button).textContent = `${button.dataset.ticketSubmit === 'buy' ? 'Buy' : 'Sell'} ${quantity()}`;
      $('[data-ticket-summary]', button).textContent = summary();
    }
  }
  typeButtons.forEach(button => button.addEventListener('click', () => {
    type = button.dataset.ticketType;
    typeButtons.forEach(other => other.setAttribute('aria-checked', String(other === button)));
    describe();
  }));
  $$('[data-ticket-fill]', ticket).forEach(button => button.addEventListener('click', () => {
    limitInput.value = (button.dataset.ticketFill === 'bid' ? market().bid : ask()).toFixed(market().digits);
    describe();
  }));
  symbolSelect.addEventListener('change', () => { resetPrices(); describe(); });
  for (const input of [qtyInput, stopInput, limitInput]) input.addEventListener('input', describe);
  $$('[data-step]', ticket).forEach(button => button.addEventListener('click', describe));
  $$('[data-ticket-submit]', ticket).forEach(button => button.addEventListener('click', () => {
    const qty = quantity();
    const side = button.dataset.ticketSubmit === 'buy' ? 'Buy' : 'Sell';
    if (type !== 'MKT') {
      working += 1;
      render(`Working ${side} ${qty} ${summary()}`);
      return;
    }
    const next = position + (side === 'Buy' ? qty : -qty);
    if (Math.sign(next) !== Math.sign(position)) close();
    position = next;
    render(`Filled ${side} ${qty} at market`);
  }));
  resetPrices();
  describe();
  $('[data-ticket-action="cancel"]', ticket).addEventListener('click', () => {
    const cancelled = working;
    working = 0;
    render(cancelled ? `Cancelled ${cancelled}` : 'Nothing to cancel');
  });
  $('[data-ticket-action="flat"]', ticket).addEventListener('click', () => {
    working = 0;
    close();
    render('Flattened');
  });
  setInterval(() => {
    if (!position || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    pnl += position * Math.round(Math.random() * 2 - 1) * TICK_VALUE;
    pnlValue.textContent = money(pnl);
    pnlValue.dataset.sign = sign(pnl);
  }, 1600);
}

let checksStarted = false;
async function runChecks() {
  checksStarted = true;
  const status = $('#check-status');
  if (!status || !window.runBrandChecks) return;
  status.textContent = 'Checking…';
  const container = status.parentElement;
  $$('.check-results', container).forEach(el => el.remove());
  try {
    const checks = await window.runBrandChecks();
    const failed = checks.filter(check => !check.ok).length;
    status.className = `mb-4 text-sm font-medium ${failed ? 'text-text-danger' : 'text-text-positive'}`;
    status.textContent = failed ? `${failed} of ${checks.length} checks failed` : `All ${checks.length} checks passed`;
    const grid = document.createElement('div');
    grid.className = 'check-results grid gap-4 lg:grid-cols-2';
    for (const group of [...new Set(checks.map(check => check.group))]) {
      const section = document.createElement('div');
      const title = document.createElement('p');
      title.className = 'mb-2 text-xs font-medium uppercase tracking-wider text-text-secondary';
      title.textContent = group;
      const list = document.createElement('ul');
      list.className = 'divide-y rounded-xl border';
      for (const check of checks.filter(check => check.group === group)) {
        const item = document.createElement('li');
        item.className = 'flex gap-2.5 px-3 py-2';
        const mark = document.createElement('span');
        mark.className = `inline-grid size-4 shrink-0 place-items-center rounded-circle text-[10px] font-medium ${check.ok ? 'bg-positive text-surface-primary' : 'bg-danger text-danger-foreground'}`;
        mark.textContent = check.ok ? '✓' : '✕';
        mark.setAttribute('aria-label', check.ok ? 'pass' : 'fail');
        const details = document.createElement('div');
        details.className = 'min-w-0';
        const name = document.createElement('p');
        name.className = 'break-all font-mono text-xs';
        name.textContent = check.name;
        const text = document.createElement('p');
        text.className = `text-xs ${check.ok ? 'text-text-secondary' : 'text-text-danger'}`;
        text.textContent = check.detail;
        details.append(name, text);
        item.append(mark, details);
        list.append(item);
      }
      section.append(title, list);
      grid.append(section);
    }
    container.append(grid);
  } catch (error) {
    status.className = 'text-sm text-text-danger';
    status.textContent = `Checks could not complete: ${error.message}`;
  }
}
$('#rerun-checks')?.addEventListener('click', runChecks);

$$('.ui-dropdown').forEach(dropdown => {
  const trigger = $('[aria-haspopup="menu"]', dropdown);
  const menu = $('[role="menu"]', dropdown);
  const items = $$('[role^="menuitem"]', menu);
  const label = $('[data-popup-label]', trigger);
  const isOpen = () => !menu.hidden;
  menu.tabIndex = -1;
  function open(focusIndex) {
    menu.hidden = false;
    trigger.setAttribute('aria-expanded', 'true');
    if (focusIndex === undefined) menu.focus({ preventScroll: true });
    else items.at(focusIndex)?.focus();
  }
  // Returns whether choosing the item should close the menu; checkbox items stay open for more toggles.
  function choose(item) {
    const role = item.getAttribute('role');
    if (role === 'menuitemcheckbox') {
      item.setAttribute('aria-checked', String(item.getAttribute('aria-checked') !== 'true'));
      return false;
    }
    if (role === 'menuitemradio') {
      $$('[role="menuitemradio"]', item.closest('[role="group"]')).forEach(other => other.setAttribute('aria-checked', String(other === item)));
      if (label) label.textContent = $$('[role="menuitemradio"][aria-checked="true"]', menu).map(other => other.dataset.value).join(' · ');
    }
    return true;
  }
  function close(returnFocus) {
    if (!isOpen()) return;
    menu.hidden = true;
    trigger.setAttribute('aria-expanded', 'false');
    if (returnFocus) trigger.focus();
  }
  trigger.addEventListener('click', () => (isOpen() ? close() : open()));
  trigger.addEventListener('keydown', event => {
    if (event.key === 'ArrowDown') { event.preventDefault(); open(0); }
    if (event.key === 'ArrowUp') { event.preventDefault(); open(-1); }
  });
  menu.addEventListener('keydown', event => {
    const index = items.indexOf(document.activeElement);
    if (event.key === 'ArrowDown') { event.preventDefault(); items[(index + 1) % items.length].focus(); }
    else if (event.key === 'ArrowUp') { event.preventDefault(); items.at(index < 0 ? -1 : index - 1).focus(); }
    else if (event.key === 'Home') { event.preventDefault(); items[0].focus(); }
    else if (event.key === 'End') { event.preventDefault(); items.at(-1).focus(); }
    else if (event.key === 'Escape') { event.preventDefault(); close(true); }
    else if (event.key === 'Tab') close();
    else if ((event.key === 'Enter' || event.key === ' ') && index >= 0) { event.preventDefault(); if (choose(items[index])) close(true); }
  });
  items.forEach(item => {
    item.addEventListener('click', () => { if (choose(item)) close(true); });
    item.addEventListener('pointermove', () => item.focus({ preventScroll: true }));
    item.addEventListener('pointerleave', () => menu.focus({ preventScroll: true }));
  });
  document.addEventListener('pointerdown', event => { if (!dropdown.contains(event.target)) close(); });
});

updateEditor();
applyTheme();
// Token target: Platform (trading terminal) or Website (landing pages).
const targetSelect = $('#token-target');
const TARGET_KEY = 'theme-studio-target';
function applyTarget(target) {
  if (target === 'web') document.documentElement.dataset.tokenTarget = 'web';
  else delete document.documentElement.dataset.tokenTarget;
  if (targetSelect) targetSelect.value = target === 'web' ? 'web' : 'platform';
  refreshTokenValues();
}
targetSelect?.addEventListener('change', () => {
  localStorage.setItem(TARGET_KEY, targetSelect.value);
  applyTarget(targetSelect.value);
});
applyTarget(localStorage.getItem(TARGET_KEY));
