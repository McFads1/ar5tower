// Navigation, rooms, directory. All the words and pictures live in data.js.
{
const $ = s => document.querySelector(s);
const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
const wait = ms => new Promise(r => setTimeout(r, calm ? 0 : ms));
const roomOf = id => ROOMS.find(r => r.id === id) || SECRET.find(r => r.id === id);
const pick = a => a[Math.random() * a.length | 0];
const src = id => `img/${id}.webp`;

// Fetch a room's picture before anyone asks for it, so the elevator doors open on a ready room.
const warmed = new Set();
const warm = id => {
  if (!id || warmed.has(id) || !roomOf(id)) return;
  warmed.add(id);
  new Image().src = src(id);
};

const face = (p, alt = '') => p && p.photo
  ? `<img class="face" src="img/${p.photo}" alt="${esc(alt)}">`
  : `<svg class="face" viewBox="0 0 64 72" aria-hidden="true" preserveAspectRatio="xMidYMax slice"><path fill="#9db8ff" d="M32 14c8 0 12 6 12 14s-5 15-12 15-12-7-12-15 4-14 12-14zM6 72c1-15 10-21 19-23 4 4 10 4 14 0 9 2 18 8 19 23z"/></svg>`;

/* ---------- outside ---------- */
$('#tower').insertAdjacentHTML('beforeend', ROOMS.map((r, i) => {
  const [x, y, w, h] = r.win;
  return `<button class="win${r.jail ? ' cell' : ''}${x > 75 ? ' edge' : ''}" data-go="${r.id}" tabindex="-1" style="left:${x}%;top:${y}%;width:${w}%;height:${h}%;--d:-${i * .7}s"><span>${esc(r.name)}</span></button>`;
}).join(''));
$('#panel').innerHTML = ROOMS.map(r =>
  `<button data-go="${r.id}"${r.jail ? ' class="cell"' : ''}><b>${esc(r.floor)}</b>${esc(r.name)}</button>`).join('');

// Pointing at a floor button lights its window, and the other way round.
for (const type of ['pointerover', 'focusin']) $('#outside').addEventListener(type, e => {
  const id = e.target.closest('[data-go]')?.dataset.go;
  document.querySelectorAll('#outside [data-go]').forEach(b => b.classList.toggle('on', b.dataset.go === id));
});

/* ---------- rooms ---------- */
let here = null, poked = {}, trail = false;   // trail: arriving from Nikell's badge, so his eyes always show

function say(text) { $('#say').textContent = text; }

function draw(r) {
  here = r; poked = {};
  const spy = trail; trail = false;
  document.body.classList.toggle('jail', !!r?.jail);
  document.body.classList.remove('lit');
  $('#outside').hidden = !!r;
  $('#room').hidden = !r;
  $('#haze').style.backgroundImage = `url(${src(r ? r.id : 'tower')})`;
  document.title = r ? `${r.name} | The AR5 Tower` : 'The AR5 Tower';
  scrollTo(0, 0);
  if (!r) return;
  $('#floor').textContent = r.secret ? 'Floor not found' : r.jail ? 'Outside the tower' : r.floor === 'L' ? 'Ground floor' : r.floor === 'H' ? 'Roof' : r.floor === 'B' ? 'Basement' : `Floor ${r.floor}`;
  $('#rname').textContent = r.name;
  $('#rtext').textContent = r.text;
  $('#who').innerHTML = Object.values(PEOPLE).filter(p => p.room === r.id && !p.hidden).map(p =>
    `<div class="person">${face(p)}<div><strong>${esc(p.name)}</strong><span>${esc(p.role)}</span></div></div>`).join('');
  $('#things').innerHTML = r.things.map((t, i) => `<button data-poke="${i}">${esc(t.name)}</button>`).join('');
  $('#stage').innerHTML = `<img src="${src(r.id)}" alt="${esc(r.alt)}">`
    + r.things.map((t, i) => { const [x, y, w, h] = t.at; return `<button class="spot" data-poke="${i}" aria-label="${esc(t.name)}" style="left:${x}%;top:${y}%;width:${w}%;height:${h}%;--dot:${t.dot || 50}%"></button>`; }).join('')
    + (r.eyes && (spy || Math.random() < .5) ? `<button class="eyes"${spy ? ' data-trail' : ''} aria-label="Something in the dark" style="left:${r.eyes[0]}%;top:${r.eyes[1]}%"></button>` : '');
  say(spy ? 'Somebody was just here. Look for the eyes in the dark.' : r.hello);
  const i = ROOMS.indexOf(r), up = i < 0 ? null : ROOMS[i - 1], down = i < 0 ? null : ROOMS[i + 1];
  warm(up?.id); warm(down?.id);
  for (const [b, to, word] of [[$('#up'), up, 'Up'], [$('#down'), down, 'Down']]) {
    b.hidden = !to;
    if (to) { b.dataset.go = to.id; b.textContent = to.jail ? 'Tunnel to the prison' : r.jail ? 'Tunnel to the tower' : `${word} to ${to.name}`; }
  }
  $('#rname').focus({ preventScroll: true });
}

let riding = false;
async function show(id, ride = true) {
  const r = roomOf(id) || null;
  if (riding || (r === here && here)) return;
  if (ride && !calm && (r || here)) {
    riding = true;
    const lift = $('#lift'), num = lift.querySelector('b');
    const from = here ? here.floor : 'L', to = r ? r.floor : 'L';
    const list = ROOMS.map(x => x.floor), a = list.indexOf(from), z = list.indexOf(to);
    const pic = new Image(); pic.src = src(r ? r.id : 'tower');
    num.textContent = from;
    lift.classList.add('go'); lift.offsetWidth; lift.classList.add('shut');
    await wait(430);
    draw(r);
    for (let i = a; i !== z;) { i += Math.sign(z - a); num.textContent = list[i] ?? '?'; await wait(85); }
    await Promise.race([pic.decode().catch(() => {}), wait(2500)]);
    await wait(160);
    lift.classList.remove('shut');
    await wait(400);
    lift.classList.remove('go');
    riding = false;
  } else draw(r);
}
const go = id => { if (location.hash.slice(1) === id) show(id); else location.hash = id; };
addEventListener('hashchange', () => { if ($('#card').open) $('#card').close(); show(location.hash.slice(1)); });

function poke(i) {
  const t = here.things[i];
  document.querySelectorAll('[data-poke]').forEach(b => b.classList.toggle('on', b.dataset.poke === String(i)));
  if (t.open) return openCard();
  const lines = [].concat(t.say), n = poked[i] = (poked[i] ?? -1) + 1;
  say(lines[n % lines.length]);
  if (t.shake) shake($('#stage'));
}
function shake(el) { el.classList.remove('shake'); el.offsetWidth; el.classList.add('shake'); }

/* ---------- directory ---------- */
const asked = {};
const rows = o => Object.entries(o).map(([k, v]) => `<dt>${esc(k)}</dt><dd>${esc(v)}</dd>`).join('');
const badge = (p, o = {}) => `<header>${esc(o.head || 'AR5 Tower')}</header>
  <div class="top">${face(p, p.name)}<div><h3>${esc(p.name)}</h3><p>${esc(p.role)}</p></div></div>
  <dl>${rows(p.file)}</dl><p class="note">${esc(p.note)}</p>${p.room ? `<button data-go="${p.room}"${o.trail ? ' data-trail' : ''}>${esc(o.go || 'Take me there')}</button>` : ''}`;

function openCard(name) {
  const d = $('#card');
  if (!d.open) d.showModal();
  if (name) lookup(name);
  else { print('<p class="note">Tower Directory</p><p class="sub">Every employee, every inmate. First names only.</p>', 'none'); $('#name2').focus(); }
}
function print(html, cls = '') {
  const b = $('#badge'), n = b.cloneNode(false);   // a fresh node restarts the printing animation
  n.className = cls; n.innerHTML = html; b.replaceWith(n);
  $('#card').scrollTop = 0;
}

function lookup(raw) {
  const q = raw.trim().toLowerCase().replace(/[^a-z0-9 ]/g, '');
  if (!q) return;
  const key = ALIASES[q] || (PEOPLE[q] ? q : ALIASES[q.split(' ')[0]] || q.split(' ')[0]);
  const p = PEOPLE[key], n = asked[key] = (asked[key] || 0) + 1;
  if (!p) {
    print(`<p class="note">“${esc(raw.trim())}” is not in the system.</p><p class="sub">Big O has been told, and is walking over.</p>`, 'none');
    return shake($('#card'));
  }
  if (key === 'nikell' && n < 3)
    return print(n === 1 ? '<p class="note">No such employee.</p><p class="sub">There has never been a N█k█ll at this company. That name is not redacted. Definitely do not search it again.</p>'
      : '<p class="note">Stop asking.</p><p class="sub">This is your last warning. One more search and you will see something you cannot unsee.</p>', 'none glitch');
  if (key === 'nikell') return print(badge({ ...p, room: pick(ROOMS.filter(r => r.eyes && r !== here)).id }, { head: 'You did not see this', go: 'Follow the trail', trail: true }));
  if (key === 'ron' && n === 1) {
    const you = { name: 'You', role: 'Newest row in Ron’s database', room: 'data', note: 'Ron’s pipeline added you the second you walked in. Look Ron up again if you want the real badge.',
      file: { Added: new Date().toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' }), Screen: `${innerWidth} by ${innerHeight}`, 'Data quality': 'Poor', 'Next move': 'Looking up Ron' } };
    return print(badge(you, { head: 'Wrong row', go: 'Go explain yourself' }), 'glitch');
  }
  if (key === 'anthony') {
    draw(null);
    try { history.replaceState(null, '', '#outside'); } catch {}   // some embedded viewers refuse this
    document.body.classList.add('lit');
  }
  print(badge(p, { head: p.jail ? 'Inmate' : '', go: p.jail ? 'Visit the cell' : '' }), p.jail ? 'red' : '');
}
document.querySelectorAll('.lookup').forEach(f => f.addEventListener('submit', e => {
  e.preventDefault();
  const i = f.elements.n, v = i.value;
  if (!v.trim()) return i.focus();
  i.value = ''; $('#card').open ? lookup(v) : openCard(v);
}));
$('#shut').onclick = () => $('#card').close();
$('#card').addEventListener('click', e => { if (e.target === $('#card')) $('#card').close(); });
$('#out').onclick = () => { location.hash = 'outside'; };

/* ---------- clicks and keys ---------- */
addEventListener('click', e => {
  const b = e.target.closest('[data-go],[data-poke],.eyes');
  if (!b) return;
  if (b.dataset.go) { if ($('#card').open) $('#card').close(); trail = 'trail' in b.dataset; go(b.dataset.go); }
  else if (b.dataset.poke) poke(+b.dataset.poke);
  else if ('trail' in b.dataset) { trail = false; go(SECRET[0].id); }   // the trail's eyes lead to the safehouse
  else { b.remove(); say(pick(NIKELL)); }
});
addEventListener('keydown', e => {
  if ($('#card').open || !here) return;
  if (e.key === 'Escape') $('#out').click();
  if (e.key === 'ArrowUp' && !$('#up').hidden) { e.preventDefault(); $('#up').click(); }
  if (e.key === 'ArrowDown' && !$('#down').hidden) { e.preventDefault(); $('#down').click(); }
});

for (const type of ['pointerover', 'focusin'])
  addEventListener(type, e => warm(e.target.closest?.('[data-go]')?.dataset.go));

// Once the first picture is up, fetch the rest one at a time in the background (not on data saver).
addEventListener('load', () => {
  if (navigator.connection?.saveData) return;
  const queue = ROOMS.map(r => r.id);
  const next = () => {
    const id = queue.find(x => !warmed.has(x));
    if (!id) return;
    warmed.add(id);
    const pic = new Image();
    pic.onload = pic.onerror = () => (window.requestIdleCallback || setTimeout)(next);
    pic.src = src(id);
  };
  next();
});

show(location.hash.slice(1), false);
}
