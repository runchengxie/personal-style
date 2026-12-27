const one = <T extends HTMLElement = HTMLElement>(selector: string) =>
  document.querySelector<T>(selector)!;
const many = (selector: string) => Array.from(document.querySelectorAll<HTMLElement>(selector));
const key = 'personal-style.reader.v1';
type State = Record<string, number>;
const load = (): State => {
  try {
    return JSON.parse(localStorage.getItem(key) ?? '{}') ?? {};
  } catch {
    return {};
  }
};
let state = load();
function update(name: string, value: number) {
  state[name] = value;
  try {
    localStorage.setItem(key, JSON.stringify(state));
  } catch {
    one('#temporary').hidden = false;
  }
}
function refresh() {
  for (const btn of many('[data-save]'))
    btn.setAttribute('aria-pressed', String(!!state[btn.dataset.save!]));
  for (const item of many('[data-entry]')) {
    const id = item.dataset.entry!;
    item.hidden = !state['note:' + id] && !state['read:' + id] && !state['percent:' + id];
    item.querySelector('small')!.textContent = state['read:' + id]
      ? item.dataset.done!
      : state['percent:' + id]
        ? state['percent:' + id] + '%'
        : '★';
  }
  const empty = one('#nothing');
  if (empty) empty.hidden = many('[data-entry]:not([hidden])').length > 0;
}
refresh();
for (const btn of many('[data-save]'))
  btn.onclick = () => {
    const id = btn.dataset.save!;
    update(id, state[id] ? 0 : 1);
    refresh();
    filter();
  };
const reader = one('[data-reader]');
function position() {
  if (!reader) return;
  const id = 'percent:' + reader.dataset.reader;
  const btn = one<HTMLButtonElement>('#resume');
  const percent = state[id] || 0;
  const limit = () => document.documentElement.scrollHeight - innerHeight;
  btn.hidden = percent < 3 || percent >= 99;
  btn.textContent = btn.dataset.label + ' · ' + percent + '%';
  btn.onclick = () => scrollTo(0, (limit() * percent) / 100);
  let moved = false;
  addEventListener(
    'scroll',
    () => {
      moved = true;
    },
    { passive: true },
  );
  function record() {
    if (!moved || limit() <= 0) return;
    update(id, Math.min(100, Math.round((100 * scrollY) / limit())));
    moved = false;
  }
  addEventListener('pagehide', record);
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) record();
  });
}
position();
let group = 'looks';
const pair = new Set<HTMLElement>();
const choices = many('[data-choice]') as HTMLSelectElement[];
const plates = many('.plate');
function filter() {
  if (!plates.length) return;
  one('#chooser').hidden = group !== 'cuts';
  for (const btn of many('[data-kind]'))
    btn.setAttribute('aria-pressed', String(btn.dataset.kind === group));
  for (const field of many('.filters [data-group]')) field.hidden = field.dataset.group !== group;
  const selected = many('.filters [data-group]:not([hidden]) select')
    .map((s) => (s as HTMLSelectElement).value)
    .filter(Boolean);
  const saved = one<HTMLInputElement>('#only').checked;
  for (const card of plates) {
    const button = card.querySelector('button.pair')!;
    button.setAttribute('aria-pressed', String(pair.has(card)));
    const match =
      card.dataset.group === group &&
      selected.every((v) => card.dataset.tags!.split(' ').includes(v)) &&
      (!saved || card.querySelector('[data-save][aria-pressed=true]'));
    card.hidden = !pair.has(card) && (pair.size === 2 || !match);
  }
  const chosen = [...pair];
  if (group === 'cuts') {
    if (!chosen.length) choices.forEach((field) => (field.value = ''));
    for (const c of plates) {
      c.style.order = pair.has(c) ? String(chosen.indexOf(c) - 2) : '';
    }
  } else {
    for (const c of plates) c.style.order = '';
  }
  one('.plates').classList.toggle('paired', pair.size === 2);
  one('.plates').classList.toggle('haircuts', group === 'cuts');
  one('#clear').hidden = !pair.size;
  one('#no-match').hidden = plates.some((c) => !c.hidden);
}
if (plates.length) {
  const form = one<HTMLFormElement>('form.filters');
  const angle = one<HTMLSelectElement>('#angle');
  angle.onchange = () => {
    const view = angle.selectedIndex;
    for (const svg of document.querySelectorAll<SVGSVGElement>('.plate[data-group=cuts] svg')) {
      svg.setAttribute('viewBox', view ? (view - 1) * 125 + ' 0 125 156' : '0 0 376 156');
      Array.from(svg.children).forEach((g, i) =>
        g.setAttribute('display', !view || i === view - 1 ? 'inline' : 'none'),
      );
      svg.nextElementSibling!.textContent = angle.selectedOptions[0].text;
    }
  };
  for (const select of choices)
    select.onchange = () => {
      pair.clear();
      for (const field of choices) {
        if (field !== select && field.value === select.value) field.value = '';
        if (field.value) pair.add(one('#plate-' + field.value));
      }
      filter();
    };
  form.onchange = () => {
    pair.clear();
    filter();
  };
  form.onreset = () => {
    pair.clear();
    angle.selectedIndex = 0;
    angle.dispatchEvent(new Event('change'));
    setTimeout(filter, 0);
  };
  one('#clear').onclick = () => {
    pair.clear();
    filter();
  };
  for (const btn of many('[data-kind]'))
    btn.onclick = () => {
      group = btn.dataset.kind!;
      pair.clear();
      filter();
    };
  for (const card of plates)
    card.querySelector<HTMLButtonElement>('.pair')!.onclick = () => {
      if (!pair.delete(card)) pair.add(card);
      if (group === 'cuts')
        choices.forEach((field, i) => (field.value = [...pair][i]?.id.slice(6) ?? ''));
      filter();
      if (pair.size === 2) one('.compare').scrollIntoView({ block: 'start' });
    };
  const target = plates.find((c) => '#' + c.id === location.hash);
  if (target) group = target.dataset.group!;
  filter();
}
addEventListener('pageshow', () => {
  state = load();
  refresh();
  filter();
});
addEventListener('storage', (event) => {
  if (event.key === key) {
    state = load();
    refresh();
    filter();
  }
});
if (import.meta.env.PROD && 'serviceWorker' in navigator) {
  const base = document.body.dataset.base!;
  navigator.serviceWorker
    .register(base + 'sw.js', { scope: base })
    .then(() => navigator.serviceWorker.ready)
    .then(() => {
      one('#offline').hidden = false;
    })
    .catch(() => {
      one('#no-offline').hidden = false;
    });
}
function openShelf() {
  if (location.hash === '#shelf') {
    const panel = one<HTMLDetailsElement>('#shelf');
    panel.open = true;
    panel.scrollIntoView();
  }
}
if (one('#shelf')) {
  openShelf();
  addEventListener('hashchange', openShelf);
}
