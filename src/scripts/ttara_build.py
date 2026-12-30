"""Rebuild ttara.html: new look and content around the original data and logic. Usage: ttara_build.py <src_dir>"""
import json
import pathlib
import shutil
import sys

base = sys.argv[1]
page = f"{base}/ttara.html"
source = f"{base}/ttara_v2.html"
try:
    open(source, encoding="utf-8").close()
except FileNotFoundError:
    shutil.copy(page, source)  # Keep the functional version so reruns patch the same input.

old = open(source, encoding="utf-8").read()
script = old[old.rindex("<script>") + 8 : old.rindex("</script>")]
head = open(f"{base}/scripts/ttara_head.html", encoding="utf-8").read()
scenes = open(f"{base}/scripts/ttara_scenes.js", encoding="utf-8").read()

TRAVEL = [
    ("Where is the check-in counter?", "체크인 카운터가 어디에 있나요?"),
    ("Can I have an aisle seat, please?", "통로 쪽 좌석으로 주실 수 있나요?"),
    ("My bag didn't arrive.", "제 가방이 도착하지 않았어요."),
    ("How do I get to the city center?", "시내 중심가까지 어떻게 가나요?"),
    ("Does this bus go to the airport?", "이 버스 공항에 가나요?"),
    ("Could you take me to this address?", "이 주소로 가 주시겠어요?"),
    ("Is it within walking distance?", "걸어갈 수 있는 거리인가요?"),
    ("I have a reservation for two nights.", "2박 예약했어요."),
    ("Can I leave my luggage here?", "여기에 짐을 맡겨도 될까요?"),
    ("What time is checkout?", "체크아웃은 몇 시인가요?"),
    ("The Wi-Fi isn't working in my room.", "제 방 와이파이가 안 돼요."),
    ("What's the most popular dish here?", "여기서 제일 인기 있는 메뉴가 뭐예요?"),
    ("Can I get the check, please?", "계산서 주시겠어요?"),
    ("Do you take credit cards?", "신용카드 받으시나요?"),
    ("Could you take a picture of us?", "저희 사진 좀 찍어 주시겠어요?"),
    ("I lost my passport.", "여권을 잃어버렸어요."),
]
for en, _ in TRAVEL:
    assert f'"{en}"' not in script, en
travel_rows = "".join(f'\n  ["여행", "{en}", "{ko}"],' for en, ko in TRAVEL)

# Travel sits right after the daily sentences, so it follows 일상 in the 전체 list too.
last_daily = [l for l in script.split("\n") if l.startswith('  ["일상"')][-1]

sys.path.insert(0, str(pathlib.Path(__file__).parent))
import ttara_content as C  # noqa: E402
import ttara_ja as J  # noqa: E402
import ttara_zh as Z  # noqa: E402

js = lambda v: json.dumps(v, ensure_ascii=False)  # noqa: E731
known_en = [en for en, _ in TRAVEL]
for cat, en, _ in C.NEW_SENTENCES:
    assert f'"{en}"' not in script and en not in known_en, en
    assert cat in C.CATS, cat
    known_en.append(en)
new_rows = "".join(f"\n  [{js(cat)}, {js(en)}, {js(ko)}]," for cat, en, ko in C.NEW_SENTENCES)


def listen_js(item):
    cat, title, q, a, lines = item
    assert cat in C.LCATS, cat
    rows = "".join(f"\n    n({js(en)}, {js(ko)})," if not who else f"\n    [{js(who)}, {js(en)}, {js(ko)}]," for who, en, ko in lines)
    return f"\n  {{ cat: {js(cat)}, title: {js(title)}, q: {js(q)}, a: {js(a)}, lines: [{rows}\n  ] }},"


new_listens = "".join(listen_js(item) for item in C.NEW_LISTENS)



def language_js(prefix, cats, lcats, sentences, listens, reading):
    """The four lists (sentences, their topics, listening, its topics) of one extra language as JS constants."""
    rows = items = ""
    for cat, text, read, ko in sentences:
        assert cat in cats, cat
        rows += f"\n  {{ cat: {js(cat)}, en: {js(text)}, py: {js(reading(text, read))}, ko: {js(ko)} }},"
    for cat, title, q, a, lines in listens:
        assert cat in lcats, cat
        body = "".join(f"\n    [{js(who)}, {js(text)}, {js(ko)}, {js(reading(text, read))}]," for who, text, read, ko in lines)
        items += f"\n  {{ cat: {js(cat)}, title: {js(title)}, q: {js(q)}, a: {js(a)}, lines: [{body}\n  ] }},"
    return (f"const {prefix}_SENTENCES = [{rows}\n];\nconst {prefix}_CATS = {js(cats)};\n"
            f"const {prefix}_LISTENS = [{items}\n];\nconst {prefix}_LCATS = {js(lcats)};\n")


zh_lists = language_js("ZH", Z.ZH_CATS, Z.ZH_LCATS, Z.ZH_SENTENCES, Z.ZH_LISTENS, lambda text, read: read)
ja_lists = language_js("JA", J.JA_CATS, J.JA_LCATS, J.JA_SENTENCES, J.JA_LISTENS,
                       J.reading)
lang_setup = f"""
{zh_lists}{ja_lists}
// Everything that differs by language. English uses the lists above; the choice is saved and the page reloads with it.
const VOICE_HELP = (name, pack) => name + " 음성을 재생하지 못했어요. 휴대폰 설정의 음성 출력(TTS)에서 Google 엔진에 " + pack + " 음성을 내려받아 주세요.";
const LANG_NOTE = (name) => name + " 글은 이 앱을 위해 새로 썼고, '뉴스'는 실제 소식을 바탕으로 했어요. 휴대폰에 " + name + " 음성(TTS)이 있어야 소리가 나요.";
const LANGS = {{
  en: {{ button: "langEn", tag: "en-US", voice: /^en[-_]US/i, error: "영어 음성을 재생하지 못했어요. 휴대폰 설정의 음성 출력(TTS)에서 Google 엔진과 영어 음성이 켜져 있는지 확인해 주세요." }},
  zh: {{ button: "langZh", tag: "zh-CN", voice: /^(zh[-_](CN|Hans)|cmn)/i, error: VOICE_HELP("중국어", "중국어(중국 본토)"), note: LANG_NOTE("중국어"),
    sentences: ZH_SENTENCES, cats: ZH_CATS, listens: ZH_LISTENS, lcats: ZH_LCATS }},
  ja: {{ button: "langJa", tag: "ja-JP", voice: /^ja/i, error: VOICE_HELP("일본어", "일본어"), note: LANG_NOTE("일본어"),
    sentences: JA_SENTENCES, cats: JA_CATS, listens: JA_LISTENS, lcats: JA_LCATS }},
}};
const LANG = LANGS[state.lang] ? state.lang : "en";
const L = LANGS[LANG];
const NO_SPACES = LANG !== "en"; // Chinese and Japanese are lit up one character at a time.
const LANG_ATTR = LANG === "en" ? "en" : L.tag;
if (L.sentences) {{ SENTENCES = L.sentences; CATS = L.cats; }}
if (LANG !== "en") document.documentElement.classList?.toggle(LANG, true);
$("en").lang = LANG_ATTR; $("ltitle").lang = LANG_ATTR;
if (L.note) $("lnote").textContent = L.note;
for (const [code, l] of Object.entries(LANGS)) {{
  $(l.button).setAttribute("aria-pressed", String(code === LANG));
  $(l.button).addEventListener("click", () => setLang(code));
}}
function setLang(lang) {{
  if (lang === LANG) return;
  stop();
  state["pos_" + LANG] = {{ cat: state.cat, index: state.index, lCat: state.lCat, lIndex: state.lIndex }};
  Object.assign(state, state["pos_" + lang] || {{ cat: "전체", index: 0, lCat: "전체", lIndex: 0 }}, {{ lang }});
  save();
  location.reload();
}}"""
reset = (f"\n// New material sits at the front; send everyone back to item 1 once when it arrives.\nconst CONTENT = {C.CONTENT_VERSION};\n"
         "if (state.content !== CONTENT) { state.index = 0; state.lIndex = 0; for (const code in LANGS) delete state['pos_' + code]; state.content = CONTENT; }")
show_pressed = lambda box: f'\n  $("{box}").querySelector?.(\'[aria-pressed="true"]\')?.scrollIntoView?.({{ block: "nearest", inline: "nearest" }});'  # noqa: E731

# Longer made-up news: extra lines go at the end of each item in the original list.
for title, rows in C.NEWS_EXTRA.items():
    at = script.index(f'title: "{title}"')
    close = script.index("\n  ] },", at) + 1
    script = script[:close] + "".join(
        f"    n({json.dumps(en, ensure_ascii=False)}, {json.dumps(ko, ensure_ascii=False)}),\n" for en, ko in rows
    ) + script[close:]

# Listening: text shown unless the person hid it (remembered), and play loops until 멈춤.
start = script.index("async function playListen() {")
end_mark = '  setListenCue("문장을 누르면 다시 들을 수 있어요");\n}\n'
end = script.index(end_mark, start) + len(end_mark)
script = script[:start] + '''async function playListen() {
  if (!synth) { $("lerr").textContent = "이 브라우저는 음성 읽기를 지원하지 않아요. 휴대폰의 Chrome에서 열어 주세요."; $("lerr").hidden = false; return; }
  $("lerr").hidden = true;
  const id = ++run;
  running = true;
  nowLine = -1;
  renderListen();
  try { wake = await navigator.wakeLock?.request("screen"); } catch (e) { wake = null; }
  await sleep(150, id);
  const item = currentListen();
  for (let round = 1; live(id); round++) {
    setListenCue(round + "번째 듣는 중 · 멈출 때까지 반복");
    setStage("listen");
    await speakAll(item, id, true);
    if (!live(id)) return;
    await sleep(1200, id);
  }
}
''' + script[end:]

PATCHES = [
    # Items without a quiz (stories) hide the question and answer lines.
    ('$("lq").textContent = s.q;', '$("lq").textContent = s.q; $("lq").hidden = !s.q;'),
    ('$("lans").hidden = !revealed;', '$("lans").hidden = !revealed || !s.a;'),
    ("let revealed = false;", "let revealed = !state.lHide;"),
    ('const LISTEN_IDLE = "시작을 누르면 글자 없이 2번 들려 드려요";', 'const LISTEN_IDLE = "시작을 누르면 멈출 때까지 계속 들려 드려요";'),
    ("  state.lIndex += delta;\n  revealed = false;\n  renderListen();", "  state.lIndex += delta;\n  renderListen();"),
    ("state.lIndex = 0; revealed = false; renderListen();", "state.lIndex = 0; renderListen();"),
    ('$("lshow").addEventListener("click", () => { revealed = !revealed; nowLine = -1; renderListen(); });',
     '$("lshow").addEventListener("click", () => { revealed = !revealed; state.lHide = !revealed; renderListen(); });'),
    # Listening is the first tab, so a first visit opens there; saved choices still win.
    ('mode: "repeat", lCat: "전체"', 'mode: "listen", lCat: "전체"'),
    (last_daily, last_daily + travel_rows),
    ("const SENTENCES = [", "let SENTENCES = [" + new_rows),
    ("const LISTENS = [", "let LISTENS = [" + new_listens),
    ('const CATS = ["전체", "일상", "캠핑", "편집", "유튜브"];', f"let CATS = {js(C.CATS)};"),
    ('const LCATS = ["전체", "뉴스", "연설", "대화"];', f"let LCATS = {js(C.LCATS)};"),
    # 中文 and 日本語: same app, their own lists and voice.
    ('try { state = { ...state, ...JSON.parse(localStorage.getItem(KEY) || "{}") }; } catch (e) {}',
     'try { state = { ...state, ...JSON.parse(localStorage.getItem(KEY) || "{}") }; } catch (e) {}' + lang_setup),
    ('if (!LCATS.includes(state.lCat)) state.lCat = "전체";', 'if (L.listens) { LISTENS = L.listens; LCATS = L.lcats; }\nif (!LCATS.includes(state.lCat)) state.lCat = "전체";'),
    ("  const voices = synth.getVoices().filter((v) => /^en[-_]US/i.test(v.lang));", "  const voices = synth.getVoices().filter((v) => L.voice.test(v.lang));"),
    ("synth.getVoices().find((v) => /^en[-_]US/i.test(v.lang) && v !== englishVoice)", "synth.getVoices().find((v) => L.voice.test(v.lang) && v !== englishVoice)"),
    ('    u.lang = "en-US";', '    u.lang = L.tag;'),
    ("function estimate(text) { return (text.split(/\\s+/).length * 380 + 500) / rate(); }",
     "function estimate(text) { return ((NO_SPACES ? text.length * 260 : text.split(/\\s+/).length * 380) + 500) / rate(); }"),
    ('showError("영어 음성을 재생하지 못했어요. 휴대폰 설정의 음성 출력(TTS)에서 Google 엔진과 영어 음성이 켜져 있는지 확인해 주세요.");',
     'showError(L.error);'),
    ('  $("ko").textContent = s.ko;', '  $("ko").textContent = s.ko;\n  $("py").textContent = s.py || ""; $("py").hidden = !s.py;'),
    ("  s.lines.forEach(([who, en, ko], i) => {", "  s.lines.forEach(([who, en, ko, py], i) => {"),
    ('eng.className = "line-en"; eng.lang = "en";', 'eng.className = "line-en"; eng.lang = LANG_ATTR;'),
    ("    b.append(eng, kor);", '    if (py) { const p = document.createElement("span"); p.className = "line-py"; p.textContent = py; b.append(eng, p, kor); } else b.append(eng, kor);'),
    ('if (!CATS.includes(state.cat)) state.cat = "전체";', 'if (!CATS.includes(state.cat)) state.cat = "전체";' + reset),
    ('  [...$("cats").children].forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.cat === state.cat)));',
     '  [...$("cats").children].forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.cat === state.cat)));' + show_pressed("cats")),
    ('  [...$("lcats").children].forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.cat === state.lCat)));',
     '  [...$("lcats").children].forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.cat === state.lCat)));' + show_pressed("lcats")),
    ('[...$("lscript").children].forEach((el, k) => el.classList.toggle("now", k === i));',
     '[...$("lscript").children].forEach((el, k) => {\n    el.classList.toggle("now", k === i);\n    if (k === i) el.scrollIntoView?.({ block: "nearest", behavior: "smooth" });\n  });'),
    ('const KEY = "ttara-v1";', 'const KEY = "ttara-v1";\n\n' + scenes),
    ('  $("en").textContent = s.en;', "  paintWords(s.en);"),
    ('  p.setAttribute("aria-pressed", String(running));\n  save();', '  p.setAttribute("aria-pressed", String(running));\n  paintRepeat();\n  save();'),
    ('  $("modeListen").setAttribute("aria-pressed", String(state.mode === "listen"));\n  save();', '  $("modeListen").setAttribute("aria-pressed", String(state.mode === "listen"));\n  paintListen();\n  save();'),
    ("    u.onstart = () => { started = performance.now(); };", '    u.onstart = () => { started = performance.now(); opts.onStart?.(); };\n    u.onboundary = (ev) => { if (ev.name === undefined || ev.name === "word") opts.onChar?.(ev.charIndex); };'),
    ("    for (let r = 0; r < REPEATS && live(id); r++) {", "    let known = 0;\n    for (let r = 0; r < REPEATS && live(id); r++) {"),
    ('      setCue("잘 들어 보세요", false);\n      const spoken = await speak(s.en, id);',
     '      setCue("잘 들어 보세요", false);\n      setStage("listen");\n      let heard = false, over = false;\n      const span = known || estimate(s.en);\n      const spoken = await speak(s.en, id, {\n        onChar: (c) => { heard = true; markChar(c); },\n        onStart: () => sweep(s.en.length, span, id, () => over || heard),\n      });\n      over = true;\n      known = spoken || known;\n      clearWords();'),
    ('      setCue("이제 따라 말해 보세요", true);', '      setCue("이제 따라 말해 보세요", true);\n      setStage("turn");'),
    ("  setListenCue(LISTEN_IDLE);\n  renderListen();\n  wake = null;", '  setListenCue(LISTEN_IDLE);\n  setStage("idle");\n  clearWords();\n  renderListen();\n  wake = null;'),
]
for before, after in PATCHES:
    assert script.count(before) == 1, (script.count(before), before)
    script = script.replace(before, after)

with open(page, "w", encoding="utf-8", newline="\n") as f:
    f.write(head + "\n<script>" + script + "</script>\n")
print("built", len(head) + len(script), "chars")
