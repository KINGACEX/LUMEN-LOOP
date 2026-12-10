import test from 'node:test';
import assert from 'node:assert/strict';

class FakeElement {
  constructor(tag = 'div') {
    this.tagName = tag; this.children = []; this.handlers = {}; this.attributes = {};
    this.className = ''; this.textContent = ''; this.hidden = false; this.disabled = false;
    this.style = {}; this.open = false;
    this.classList = { toggle: (name, enabled) => { this[name] = enabled; } };
  }
  replaceChildren() { this.children = []; }
  append(child) { this.children.push(child); }
  addEventListener(name, callback) { this.handlers[name] = callback; }
  setAttribute(name, value) { this.attributes[name] = value; }
  close() { this.open = false; }
  showModal() { this.open = true; }
  click() { this.handlers.click?.(); }
}

const ids = ['levelButtons','progressText','starTotal','board','beamStatus','moveCount','levelNumber','levelName','levelSubtitle','hintText','winDialog','winTitle','winMessage','earnedStars','nextButton','replayButton','resetButton','hintButton','soundButton'];
const elements = Object.fromEntries(ids.map(id => [id, new FakeElement()]));
globalThis.document = { getElementById: id => elements[id], createElement: tag => new FakeElement(tag) };
const memory = new Map([['lumen-loop-save-v1', JSON.stringify({unlocked:1,stars:{},sound:false})]]);
globalThis.localStorage = { getItem: key => memory.get(key) ?? null, setItem: (key,value) => memory.set(key,value) };
Object.defineProperty(globalThis, 'navigator', { value: {}, configurable: true });

await import('../src/main.js');

test('game boots with a 6x6 board and only the first level unlocked', () => {
  assert.equal(elements.board.children.length, 36);
  assert.equal(elements.levelButtons.children.length, 16);
  assert.equal(elements.levelButtons.children[0].disabled, false);
  assert.equal(elements.levelButtons.children[1].disabled, true);
  assert.equal(elements.levelName.textContent, 'First Light');
});

test('hint toggles and first puzzle can be solved with one mirror tap', () => {
  elements.hintButton.click();
  assert.equal(elements.hintText.hidden, false);
  const mirrorCell = elements.board.children[2 * 6 + 2];
  assert.equal(mirrorCell.children.length, 1);
  mirrorCell.children[0].click();
  assert.equal(elements.beamStatus.textContent, 'CRYSTAL ILLUMINATED');
  assert.equal(elements.winDialog.open, true);
  const saved = JSON.parse(memory.get('lumen-loop-save-v1'));
  assert.equal(saved.unlocked, 2);
  assert.equal(saved.stars[1], 3);
});

test('next-level control loads the unlocked second puzzle', () => {
  elements.nextButton.click();
  assert.equal(elements.levelName.textContent, 'Double Bend');
  assert.equal(elements.moveCount.textContent, '00');
  assert.equal(elements.winDialog.open, false);
});
