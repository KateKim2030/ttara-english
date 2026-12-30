// The 中文 side: run the real script with the saved choice set to Chinese. Usage: node test_zh.js <page.html>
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
const zhOn = new Set();
const document = {
  getElementById: (id) => (els[id] = els[id] || new El()), createElement: () => new El(), addEventListener() {}, hidden: false,
  documentElement: { style: { setProperty() {} }, classList: { toggle(c, on) { if (on) zhOn.add(c); } } },
};
const spoken = [];
const zhVoice = { lang: 'zh-CN', name: 'Google 普通话' };
const speechSynthesis = {
  getVoices: () => [{ lang: 'en-US', name: 'Google US English' }, { lang: 'zh-TW', name: 'Taiwan' }, zhVoice],
  addEventListener() {}, resume() {}, cancel() {},
  speak(u) { spoken.push(u); setTimeout(() => u.onstart(), 1); setTimeout(() => u.onend(), 25); },
};
let stored = { lang: 'zh', mode: 'repeat' };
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
  check('page marked Chinese', zhOn.has('zh') && $('langZh').attrs['aria-pressed'] === 'true' && $('langEn').attrs['aria-pressed'] === 'false');
  check('Chinese sentence list', $('count').textContent === '1 / 68', $('count').textContent);
  check('one highlight per character', $('en').children.length === 7 && $('en').children[0].textContent === '这', $('en').children.map((c) => c.textContent).join('|'));
  check('pinyin shown', $('py').hidden === false && $('py').textContent === 'zhè shì wǒ de míngpiàn.');
  check('Korean meaning', $('ko').textContent === '제 명함입니다.');
  check('Chinese categories', $('cats').children.map((b) => b.textContent).join(',') === '전체,비즈니스,인사,일상,식당,쇼핑,여행,캠핑');
  const missing = vm.runInContext('[...CATS.slice(1).filter((c) => !SCENES[REPEAT_SCENE[c]]), ...LCATS.slice(1).filter((c) => !SCENES[LISTEN_SCENE[c]])]', sandbox);
  check('every topic has a picture', missing.length === 0, missing.join(','));
  $('play').click();
  await wait(400);
  check('spoken in Mainland Chinese voice', spoken[0] && spoken[0].lang === 'zh-CN' && spoken[0].voice === zhVoice && spoken[0].text === '这是我的名片。');
  $('play').click();
  $('modeListen').click();
  check('listening categories', $('lcats').children.map((b) => b.textContent).join(',') === '전체,뉴스,대화,이야기');
  check('first item', $('ltitle').textContent === '免签延长了 · 중국 무비자 연장' && $('lcount').textContent === '1 / 16', $('ltitle').textContent + ' ' + $('lcount').textContent);
  const line = $('lscript').children[0];
  check('line shows hanzi, pinyin, Korean', line.children.length === 3 && line.children[1].className === 'line-py' && line.children[1].textContent.startsWith("shí'èr yuè"), line.children.map((c) => c.textContent).join(' / '));
  $('lcats').children[3].click();
  check('stories have no quiz', $('lq').hidden === true && $('lans').hidden === true);
  stored.lIndex = 0;
  $('langEn').click();
  check('switching saves and reloads', reloaded && stored.lang === 'en' && stored.pos_zh && stored.pos_zh.lCat === '이야기' && stored.cat === '전체');
  process.exit(process.exitCode || 0);
})().catch((e) => { console.error(e); process.exit(1); });
