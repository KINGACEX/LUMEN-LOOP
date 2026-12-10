import { LEVELS } from './levels.js';
import { traceBeam } from './engine.js';
const $ = id => document.getElementById(id);
const key = 'lumen-loop-save-v1';
let save = { unlocked: 1, stars: {}, sound: true };
try { save = { ...save, ...(JSON.parse(localStorage.getItem(key) || '{}')) }; } catch {}
let index = Math.min(Math.max(0, Number(save.unlocked || 1) - 1), LEVELS.length - 1);
let turns = {}, moves = 0, solved = false, audio;
let sound = save.sound !== false;
const level = () => LEVELS[index];
const trace = () => traceBeam(level(), turns);
const put = (id, value) => { $(id).textContent = value; };
function persist() { try { localStorage.setItem(key, JSON.stringify(save)); } catch {} }
function tone(freq = 520, duration = .07) {
  if (!sound) return;
  try {
    audio ||= new (window.AudioContext || window.webkitAudioContext)();
    if (audio.state === 'suspended') audio.resume();
    const osc = audio.createOscillator(), gain = audio.createGain();
    osc.type = 'sine'; osc.frequency.value = freq;
    gain.gain.setValueAtTime(.035, audio.currentTime);
    gain.gain.exponentialRampToValueAtTime(.001, audio.currentTime + duration);
    osc.connect(gain).connect(audio.destination); osc.start(); osc.stop(audio.currentTime + duration);
  } catch {}
}
function renderLevels() {
  const host = $('levelButtons'); host.replaceChildren();
  LEVELS.forEach((item, i) => {
    const unlocked = i + 1 <= Number(save.unlocked || 1);
    const b = document.createElement('button');
    b.type = 'button'; b.disabled = !unlocked;
    b.className = 'level-button' + (i === index ? ' active' : '') + (unlocked ? ' unlocked' : ' locked');
    b.textContent = unlocked ? String(i + 1).padStart(2, '0') : '⌑';
    b.setAttribute('aria-label', unlocked ? 'Play level ' + (i + 1) : 'Locked level');
    const stars = document.createElement('span'); stars.className = 'mini-star';
    stars.textContent = '★'.repeat(Number(save.stars?.[item.id] || 0)); b.append(stars);
    b.addEventListener('click', () => load(i)); host.append(b);
  });
  put('progressText', (save.unlocked || 1) + ' / ' + LEVELS.length);
  const total = Object.values(save.stars || {}).reduce((a, b) => a + Number(b || 0), 0);
  put('starTotal', total + ' / ' + LEVELS.length * 3 + ' STARS');
}
function render() {
  const l = level(), result = trace(), path = new Set(result.path.map(p => p.x + ',' + p.y));
  const mirrors = new Map(l.mirrors.map((m, i) => [m.x + ',' + m.y, { ...m, i }]));
  const board = $('board'); board.replaceChildren();
  board.style.gridTemplateColumns = 'repeat(' + l.size + ',minmax(0,1fr))';
  for (let y = 0; y < l.size; y++) for (let x = 0; x < l.size; x++) {
    const k = x + ',' + y, m = mirrors.get(k), src = x === l.source.x && y === l.source.y, dst = x === l.target.x && y === l.target.y;
    const cell = document.createElement('div');
    cell.className = 'cell' + (path.has(k) ? ' beam' : '') + (src ? ' source' : '') + (dst ? ' target' : '') + (m ? ' mirror-hit' : '');
    if (m) {
      const b = document.createElement('button'); b.type = 'button'; b.className = 'mirror-cell';
      b.textContent = turns[m.i] || m.initial; b.setAttribute('aria-label', 'Rotate mirror ' + (m.i + 1));
      b.addEventListener('click', () => rotate(m.i)); cell.append(b);
    }
    board.append(cell);
  }
  const status = $('beamStatus'); status.textContent = result.hitTarget ? 'CRYSTAL ILLUMINATED' : result.loop ? 'BEAM LOOP DETECTED' : 'BEAM UNALIGNED';
  status.classList.toggle('aligned', result.hitTarget); put('moveCount', String(moves).padStart(2, '0'));
}
function heading() {
  const l = level(); put('levelNumber', String(l.id).padStart(2, '0'));
  put('levelName', l.name); put('levelSubtitle', l.subtitle);
  $('hintText').textContent = l.hint; $('hintText').hidden = true;
}
function load(i) {
  if (i < 0 || i >= LEVELS.length || i + 1 > Number(save.unlocked || 1)) return;
  index = i; turns = {}; moves = 0; solved = false;
  $('winDialog').close(); heading(); renderLevels(); render();
}
function rotate(i) {
  if (solved) return;
  const m = level().mirrors[i], before = turns[i] || m.initial;
  turns[i] = before === '/' ? '\\' : '/'; moves++;
  tone(turns[i] === '/' ? 610 : 490, .055); render();
  if (trace().hitTarget) win();
}
function win() {
  if (solved) return; solved = true;
  const l = level(), stars = moves <= l.mirrors.length ? 3 : moves <= l.mirrors.length * 2 ? 2 : 1;
  save.stars[l.id] = Math.max(Number(save.stars[l.id] || 0), stars);
  save.unlocked = Math.max(Number(save.unlocked || 1), Math.min(l.id + 1, LEVELS.length));
  persist(); renderLevels(); tone(740, .13);
  put('winTitle', l.id === LEVELS.length ? 'You are a Lumen Master.' : 'Beautifully done.');
  put('winMessage', l.id === LEVELS.length ? 'Every crystal is shining. You completed the journey.' : 'You guided the light home in ' + moves + ' moves.');
  put('earnedStars', '★'.repeat(stars) + '☆'.repeat(3 - stars));
  put('nextButton', l.id === LEVELS.length ? 'PLAY AGAIN' : 'NEXT LEVEL  →');
  $('winDialog').showModal();
}
$('resetButton').addEventListener('click', () => { turns = {}; moves = 0; solved = false; tone(330); render(); });
$('hintButton').addEventListener('click', () => { $('hintText').hidden = !$('hintText').hidden; if (!$('hintText').hidden) tone(430); });
$('soundButton').addEventListener('click', () => {
  sound = !sound; save.sound = sound; persist();
  $('soundButton').setAttribute('aria-pressed', String(sound)); $('soundButton').textContent = sound ? '♫' : '♪';
  if (sound) tone(580);
});
$('nextButton').addEventListener('click', () => load(index === LEVELS.length - 1 ? 0 : index + 1));
$('replayButton').addEventListener('click', () => load(index));
$('soundButton').setAttribute('aria-pressed', String(sound)); $('soundButton').textContent = sound ? '♫' : '♪';
heading(); renderLevels(); render();
if ('serviceWorker' in navigator && location.protocol.startsWith('http')) addEventListener('load', () => navigator.serviceWorker.register('./sw.js').catch(() => {}));
