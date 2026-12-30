// The 日本語 side: run the real script with the saved choice set to Japanese. Usage: node test_ja.js <page.html>
const fs = require('fs');
const vm = require('vm');
const html = fs.readFileSync(process.argv[2], 'utf8');
const code = html.slice(html.lastIndexOf('<script>') + 8, html.lastIndexOf('</script>'));
class El {
  constructor() { this.children = []; this.dataset = {}; this.style = {}; this.attrs = {}; this.handlers = {}; this.textContent = ''; this.hidden = false; this.className = ''; this.classList = { toggle() {} }; }
  appendChild(c) { this.children.push(c); return c; }
  append(...c) { this.children.push(...c); }
  replaceChildren() { this.children = []; }
  setAttribute(k, v) { this.attrs[k] = v; }
  addEventListener(k, f) { this.handlers[k] = f; }
  click() { this.handlers.click(); }
}
const els = {};
const classOn = new Set();
const document = {
  getElementById: (id) => (els[id] = els[id] || new El()), createElement: () => new El(), addEventListener() {}, hidden: false,
  documentElement: { style: { setProperty() {} }, classList: { toggle(c, on) { if (on) classOn.add(c); } } },
};
const spoken = [];
const jaVoice = { lang: 'ja-JP', name: 'Google 日本語' };
const speechSynthesis = {
  getVoices: () => [{ lang: 'en-US', name: 'Google US English' }, { lang: 'zh-TW', name: 'Taiwan' }, jaVoice],
  addEventListener() {}, resume() {}, cancel() {},
  speak(u) { spoken.push(u); setTimeout(() => u.onstart(), 1); setTimeout(() => u.onend(), 25); },
};
let stored = { lang: 'ja', mode: 'repeat' };
let reloaded = false;
const sandbox = {
  document, speechSynthesis, performance, setTimeout, clearTimeout, console, navigator: {},
  localStorage: { getItem: () => JSON.stringify(stored), setItem(k, v) { stored = JSON.parse(v); } },
  location: { reload() { reloaded = true; } },
  SpeechSynthesisUtterance: function (t) { this.text = t; },
};
sandbox.window = sandbox;
vm.createContext(sandbox);
vm.runInContext(code, sandbox);
const $ = (id) => els[id];
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
const check = (name, ok, extra = '') => { console.log((ok ? 'PASS ' : 'FAIL ') + name, extra); if (!ok) process.exitCode = 1; };
(async () => {
  check('page marked Japanese', classOn.has('ja') && $('langJa').attrs['aria-pressed'] === 'true' && $('langEn').attrs['aria-pressed'] === 'false');
  check('Japanese sentence list', $('count').textContent === '1 / 64', $('count').textContent);
  check('one highlight per character', $('en').children.length === 7 && $('en').children[0].textContent === 'は', $('en').children.map((c) => c.textContent).join('|'));
  check('kana and Korean reading shown', $('py').hidden === false && $('py').textContent === '하지메마시테.');
  check('Korean meaning', $('ko').textContent === '처음 뵙겠습니다.');
  check('Japanese categories', $('cats').children.map((b) => b.textContent).join(',') === '전체,인사,일상,식당,쇼핑,여행,캠핑,비즈니스');
  const missing = vm.runInContext('[...CATS.slice(1).filter((c) => !SCENES[REPEAT_SCENE[c]]), ...LCATS.slice(1).filter((c) => !SCENES[LISTEN_SCENE[c]])]', sandbox);
  check('every topic has a picture', missing.length === 0, missing.join(','));
  $('play').click();
  await wait(400);
  check('spoken in Japanese voice', spoken[0] && spoken[0].lang === 'ja-JP' && spoken[0].voice === jaVoice && spoken[0].text === 'はじめまして。');
  $('play').click();
  $('modeListen').click();
  check('listening categories', $('lcats').children.map((b) => b.textContent).join(',') === '전체,뉴스,대화');
  check('first item', $('ltitle').textContent === '今年の漢字は「嵐」 · 올해의 한자' && $('lcount').textContent === '1 / 10', $('ltitle').textContent + ' ' + $('lcount').textContent);
  const line = $('lscript').children[0];
  check('line shows Japanese, reading, Korean', line.children.length === 3 && line.children[1].className === 'line-py' && line.children[1].textContent.startsWith('にせん') && line.children[1].textContent.includes('\n니센'), line.children.map((c) => c.textContent).join(' / '));
  $('lcats').children[2].click();
  check('dialogues listed', $('lcount').textContent === '1 / 6', $('lcount').textContent);
  stored.lIndex = 0;
  $('langEn').click();
  check('switching saves and reloads', reloaded && stored.lang === 'en' && stored.pos_ja && stored.pos_ja.lCat === '대화' && stored.cat === '전체');
  process.exit(process.exitCode || 0);
})().catch((e) => { console.error(e); process.exit(1); });
