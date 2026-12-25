// The tower's song: a 55 second clip (1:00 to 1:55 of "Talk To 2" by GVO Speero ft. Big VO & GVO CJ).
// It plays once, on a visitor's first visit, and never repeats on its own. Browsers block sound until
// the visitor taps or presses a key, so it starts on the first one. The button replays it on request.
{
const box = document.getElementById('music'), btn = document.getElementById('mute'), vol = document.getElementById('vol');
const song = new Audio();
const store = (k, v) => { try { v === undefined ? v = localStorage.getItem(k) : localStorage.setItem(k, v); } catch (e) {} return v; };
const first = store('ar5song') !== 'played';

song.preload = first ? 'auto' : 'none';
song.src = 'audio/talk-to-2.mp3';
song.volume = +(store('ar5vol') ?? .6);
song.muted = store('ar5mute') === '1';
vol.value = song.volume;

// iPhones ignore volume set from a page; the hardware buttons are the slider there.
song.volume = .5; if (song.volume !== .5) vol.hidden = true; song.volume = +vol.value;

const ICON = {
  on: '<path d="M4 9v6h4l5 4V5L8 9H4z"/><path d="M16 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>',
  off: '<path d="M4 9v6h4l5 4V5L8 9H4z"/><path d="M16.5 9.5l5 5m0-5l-5 5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>',
  play: '<path d="M8 5v14l11-7z"/>'
};
const draw = () => {
  const state = song.paused ? 'play' : song.muted ? 'off' : 'on';
  btn.innerHTML = `<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true">${ICON[state]}</svg>`;
  btn.setAttribute('aria-label', state === 'play' ? 'Play the tower song' : state === 'off' ? 'Unmute music' : 'Mute music');
  btn.title = btn.getAttribute('aria-label');
  box.classList.toggle('live', !song.paused);
};

const start = () => song.play().then(() => store('ar5song', 'played')).catch(() => {});

btn.addEventListener('click', e => {
  e.stopPropagation();
  if (song.paused) { song.currentTime = 0; song.muted = false; store('ar5mute', '0'); start(); }
  else { song.muted = !song.muted; store('ar5mute', song.muted ? '1' : '0'); }
  draw();
});
vol.addEventListener('input', () => {
  song.volume = +vol.value; store('ar5vol', vol.value);
  if (song.muted && song.volume > 0) { song.muted = false; store('ar5mute', '0'); }
  draw();
});
['play', 'pause', 'ended', 'volumechange'].forEach(ev => song.addEventListener(ev, draw));

if (first) {
  const go = e => {
    if (box.contains(e.target)) return;
    ['pointerdown', 'keydown'].forEach(ev => removeEventListener(ev, go, true));
    if (song.paused) start();
  };
  song.play().then(() => store('ar5song', 'played')).catch(() => ['pointerdown', 'keydown'].forEach(ev => addEventListener(ev, go, true)));
}

box.hidden = false;
draw();
}
