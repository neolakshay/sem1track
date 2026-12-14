const $ = selector => document.querySelector(selector);
const key = 'studytrack.sem1';
const topics = subjects.flatMap(s => s.topics);
const ids = new Set(topics.map(t => t.id));
const codes = ['PPS', 'BEE', 'EP', 'EM', 'SMT'];
const titles = [
  ['C fundamentals', 'Functions and arrays', 'Structures and pointers', 'Data structures'],
  ['Circuit fundamentals', 'Network analysis', 'AC circuits', 'Magnetism and machines'],
  ['Physical quantities and motion', 'Work and energy', 'Oscillations', 'Systems of particles'],
  ['Forces and equilibrium', 'Trusses and friction', 'Particle mechanics', 'Rigid body mechanics'],
  ['Multivariable calculus', 'Differential equations', 'Linear algebra', 'Vector calculus']
];
const accents = {Violet: 258, Blue: 216, Teal: 175, Green: 138, Amber: 29, Rose: 335};
const defaults = {active: 0, mode: 0, accent: 'Violet', done: [], notes: {}, open: {}};
function valid(data) {
  return data?.format === key && Number.isInteger(data.active) && !!subjects[data.active] &&
    [0, 1, 2].includes(data.mode) && Object.hasOwn(accents, data.accent) &&
    Array.isArray(data.done) && data.done.every(id => ids.has(id)) &&
    data.notes?.constructor === Object && Object.entries(data.notes).every(([id, value]) =>
      ids.has(id) && typeof value === 'string') &&
    data.open?.constructor === Object && Object.values(data.open).every(v => typeof v === 'boolean');
}
let state = {...defaults, format: key};
try {
  const saved = JSON.parse(localStorage.getItem(key));
  if (valid(saved)) state = saved;
} catch {
  $('#warning').hidden = false;
}
function save() {
  try {
    localStorage.setItem(key, JSON.stringify(state));
  } catch {
    $('#warning').hidden = false;
  }
}
const completed = t => state.done.includes(t.id);
const count = list => list.filter(completed).length;
function percent(list) {
  const value = count(list) * 100 / list.length;
  return `${value > 0 && (value < 1 || value > 99) ? +value.toFixed(1) : Math.round(value)}%`;
}
const search = $('input[type=search]');
let filter = 0;
function choose(index) {
  state.active = index;
  search.value = '';
  filter = 0;
  save();
  render();
}
subjects.forEach((s, i) => {
  const button = document.createElement('button');
  button.innerHTML = `<b>${codes[i]}</b><span>${s.name}<small></small></span>`;
  button.setAttribute('aria-label', `${codes[i]}: ${s.name}`);
  button.onclick = () => {
    choose(i);
    if (picker.getAttribute('aria-expanded') === 'true') {
      clearTimeout(closeTimer);
      const glide = nav.getAnimations({subtree: true}).some(a => a.transitionProperty === 'transform');
      closeTimer = setTimeout(() => setMenu(false), glide ? 330 : 0);
    }
  };
  $('nav').append(button);
});

const nav = $('nav');
const picker = $('#subjects');
let closeTimer;
function setMenu(open) {
  clearTimeout(closeTimer);
  if (!open && nav.contains(document.activeElement)) picker.focus();
  picker.setAttribute('aria-expanded', open);
  if (open) positionHighlight();
}
picker.onclick = () => setMenu(picker.getAttribute('aria-expanded') !== 'true');
function dismissMenu(e) {
  if (picker.getAttribute('aria-expanded') === 'true' &&
      !picker.contains(e.target) && !nav.contains(e.target)) setMenu(false);
}
document.addEventListener('pointerdown', dismissMenu);
document.addEventListener('focusin', dismissMenu);
$('aside').onkeydown = e => {
  if (e.key === 'Escape' && picker.getAttribute('aria-expanded') === 'true') setMenu(false);
};
matchMedia('(max-width: 840px)').onchange = () => setMenu(false);
function positionHighlight() {
  const tile = nav.querySelector('[aria-pressed=true]');
  if (!tile || !tile.offsetHeight) return;
  nav.style.setProperty('--tile-top', `${tile.offsetTop}px`);
  nav.style.setProperty('--tile-height', `${tile.offsetHeight}px`);
}
const tileObserver = new ResizeObserver(positionHighlight);
for (const tile of nav.children) tileObserver.observe(tile);

function update() {
  $('#ring').textContent = percent(topics);
  $('#ring').style.setProperty('--progress', percent(topics));
  $('#total').textContent = `${count(topics)} of ${topics.length} topics`;
  subjects.forEach((s, i) => {
    const button = nav.children[i];
    button.setAttribute('aria-pressed', i === state.active && !search.value.trim());
    button.querySelector('small').textContent = `${count(s.topics)} / ${s.topics.length} topics`;
  });
  positionHighlight();
  const list = search.value.trim() ? topics : subjects[state.active].topics;
  $('#count').textContent = `${count(list)} of ${list.length} topics completed`;
  $('#percent').textContent = $('#bar').style.width = percent(list);
  for (const card of $('#units').children) {
    const unit = subjects[card.dataset.subject].units[card.dataset.unit];
    card.querySelector('small').textContent = `${count(unit)} / ${unit.length}`;
    card.querySelector('i').style.width = percent(unit);
  }
}

function topicRow(topic) {
  const row = $('#topic').content.firstElementChild.cloneNode(true);
  const box = row.querySelector('input');
  const note = row.querySelector('textarea');
  const edit = row.querySelector('button');
  row.querySelector('span').textContent = topic.label;
  box.checked = completed(topic);
  box.onchange = () => {
    if (box.checked) state.done.push(topic.id);
    else state.done = state.done.filter(id => id !== topic.id);
    save();
    if (!filter) return update();
    const boxes = [...document.querySelectorAll('.topic input')];
    const index = boxes.indexOf(box);
    render();
    const remaining = document.querySelectorAll('.topic input');
    (remaining[index] || remaining[index - 1] || $('#filters').children[filter]).focus();
  };
  note.value = state.notes[topic.id] || '';
  note.setAttribute('aria-label', `Note for ${topic.label}`);
  function markNote() {
    edit.classList.toggle('written', !!note.value);
    edit.title = note.value ? 'Edit note' : 'Add note';
    edit.setAttribute('aria-label', `${edit.title}: ${topic.label}`);
  }
  markNote();
  edit.onclick = () => {
    note.hidden = !note.hidden;
    edit.setAttribute('aria-expanded', !note.hidden);
    if (!note.hidden) note.focus();
  };
  note.oninput = () => {
    if (note.value) state.notes[topic.id] = note.value;
    else delete state.notes[topic.id];
    markNote();
    save();
  };
  note.onkeydown = e => {
    if (e.key === 'Escape') {
      edit.click();
      edit.focus();
    }
  };
  return row;
}

const units = $('#units');
const fold = $('#fold');
function foldLabel() {
  fold.hidden = !units.childElementCount;
  fold.textContent = units.querySelector('details:not([open])') ? 'Expand all' : 'Collapse all';
}
fold.onclick = () => {
  const expand = !!units.querySelector('details:not([open])');
  for (const card of units.children) card.open = expand;
};
function render() {
  const query = search.value.trim().toLowerCase();
  const current = subjects[state.active];
  $('#subjects span').textContent = query ? 'All' : codes[state.active];
  picker.setAttribute('aria-label', `Subject: ${query ? 'All subjects' : current.name}`);
  $('#code').textContent = query ? 'All subjects' : `${codes[state.active]}  ·  ${current.units.length} units`;
  $('h1').textContent = query ? 'Search results' : current.name;
  [...$('#filters').children].forEach((b, i) => b.setAttribute('aria-pressed', i === filter));
  units.replaceChildren();
  subjects.forEach((s, i) => {
    if (!query && i !== state.active) return;
    const nextUnit = s.units.findIndex(unit => !unit.every(completed));
    const hasPreference = s.units.some((_, u) => Object.hasOwn(state.open, `${i}-${u}`));
    s.units.forEach((unit, u) => {
      const title = titles[i][u];
      const heading = `Unit ${u + 1}`;
      const visible = unit.filter(t => {
        if (filter && completed(t) !== (filter === 2)) return false;
        return `${s.name} ${codes[i]} ${heading} ${title} ${t.label}`.toLowerCase().includes(query);
      });
      if (!visible.length) return;
      const card = document.createElement('details');
      card.dataset.subject = i;
      card.dataset.unit = u;
      const id = `${i}-${u}`;
      const initiallyOpen = query || filter ? true :
        hasPreference ? state.open[id] === true : u === nextUnit;
      card.open = initiallyOpen;
      card.innerHTML = `<summary><b>${heading}</b><span>${query ? codes[i] + ' · ' : ''}${title}</span>
        <small></small><div class="track"><i></i></div>
        <svg viewBox="0 0 24 24"><path d="m6 9 6 6 6-6"/></svg></summary>`;
      card.ontoggle = () => {
        if (!card.isConnected) return;
        if (!query && !filter && (state.open[id] ?? initiallyOpen) !== card.open) {
          for (const item of units.children) {
            state.open[`${i}-${item.dataset.unit}`] = item.open;
          }
          save();
        }
        foldLabel();
      };
      card.append(...visible.map(topicRow));
      units.append(card);
    });
  });
  $('#empty').hidden = !!units.childElementCount;
  $('#empty').textContent = query ? 'No matching topics. Try another search or filter.' :
    filter === 2 ? 'No completed topics yet.' : 'All topics completed!';
  foldLabel();
  update();
}
let resultGlide;
search.oninput = () => {
  resultGlide?.cancel();
  render();
  if (!search.value.trim() || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const results = units.childElementCount ? units : $('#empty');
  resultGlide = results.animate([
    {transform: 'translateY(8px)', opacity: 0.8},
    {transform: 'translateY(0)', opacity: 1}
  ], {duration: 240, easing: 'cubic-bezier(.2, 0, 0, 1)'});
};
[...$('#filters').children].forEach((b, i) => b.onclick = () => {
  filter = i;
  render();
});

const dialog = $('dialog');
$('#settings').onclick = () => dialog.showModal();
$('#close').onclick = () => dialog.close();
dialog.onclick = e => {
  if (e.target === dialog && !dialog.matches(':hover')) dialog.close();
};
function theme() {
  const root = document.documentElement;
  root.style.colorScheme = ['light dark', 'light', 'dark'][state.mode];
  root.style.setProperty('--h', accents[state.accent]);
  [...$('#modes').children].forEach((b, i) => b.setAttribute('aria-pressed', state.mode === i));
  for (const b of $('#colors').children) b.setAttribute('aria-pressed', state.accent === b.title);
}
[...$('#modes').children].forEach((b, i) => b.onclick = () => {
  state.mode = i;
  theme();
  save();
});
for (const [name, hue] of Object.entries(accents)) {
  const b = document.createElement('button');
  b.title = name;
  b.setAttribute('aria-label', name);
  b.style.background = `hsl(${hue} 52% 49%)`;
  b.onclick = () => {
    state.accent = name;
    theme();
    save();
  };
  $('#colors').append(b);
}
function download(name, type, text) {
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([text], {type}));
  a.download = name;
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 30000);
}
$('#backup').onclick = () => download('studytrack.json', 'application/json', JSON.stringify(state, null, 2));
$('#csv').onclick = () => {
  const rows = [['Subject', 'Unit', 'Topic', 'Status', 'Notes']];
  subjects.forEach(s => s.units.forEach((unit, i) => unit.forEach(t => {
    rows.push([s.name, String(i + 1), t.label, completed(t) ? 'Done' : 'To do', state.notes[t.id] || '']);
  })));
  const cell = text => `"${/^\s*[=+@-]/.test(text) ? "'" : ''}${text.replaceAll('"', '""')}"`;
  download('studytrack.csv', 'text/csv;charset=utf-8', '\uFEFF' + rows.map(row => row.map(cell).join(',')).join('\r\n'));
};
const file = $('input[type=file]');
$('#restore').onclick = () => file.click();
file.onchange = async () => {
  const backup = file.files[0];
  if (!backup) return;
  file.value = '';
  let data;
  try {
    data = JSON.parse(await backup.text());
    if (!valid(data)) throw Error();
  } catch {
    return alert('Choose a valid StudyTrack JSON backup.');
  }
  if (!confirm('Replace your progress, notes and settings with this backup?')) return;
  state = data;
  theme();
  choose(state.active);
  dialog.close();
};
$('#reset').onclick = () => {
  if (!confirm('Clear all completed topics and notes for every subject?')) return;
  state.done = [];
  state.notes = {};
  choose(state.active);
  dialog.close();
};
theme();
render();
