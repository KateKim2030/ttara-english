const S_INK = 'stroke="#141414" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"';
const svg = (bg, body) => `<svg viewBox="0 0 400 190" preserveAspectRatio="xMidYMax slice" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="190" fill="${bg}"/>${body}</svg>`;
const hats = {
  bucket: (c) => `<path d="M-33 66c2-36 64-36 66 0z" fill="${c}" ${S_INK}/><path d="M-50 70c0-9 100-9 100 0 2 7-102 7-100 0z" fill="${c}" ${S_INK}/>`,
  beanie: (c) => `<path d="M-37 74c-4-54 78-54 74 0z" fill="${c}" ${S_INK}/><rect x="-41" y="62" width="82" height="17" rx="8" fill="#fffdf7" ${S_INK}/>`,
  hair: (c) => `<path d="M-38 84c-7-58 83-58 76 0-12-22-62-22-76 0z" fill="${c}" ${S_INK}/>`,
  bun: (c) => `<circle cy="36" r="13" fill="${c}" ${S_INK}/><path d="M-38 84c-7-58 83-58 76 0-12-22-62-22-76 0z" fill="${c}" ${S_INK}/>`,
};
const camper = (x, shirt, skin, hat, hatColor, s = 1) => `<g transform="translate(${x} ${190 - 190 * s}) scale(${s})"><g class="bob"><path d="M-60 194c0-46 27-66 60-66s60 20 60 66z" fill="${shirt}" ${S_INK}/><rect x="-13" y="106" width="26" height="29" fill="${skin}" ${S_INK}/><circle cy="84" r="37" fill="${skin}" ${S_INK}/>${hats[hat](hatColor)}</g></g>`;
const waves = (x, y, flip = 1) => `<g class="waves" transform="translate(${x} ${y}) scale(${flip} 1)"><path d="M0-14c9 8 9 20 0 28"/><path d="M15-25c16 14 16 36 0 50"/><path d="M30-36c23 20 23 52 0 72"/></g>`;
const bubble = (x, y, text, fill = "#fffdf7") => `<g transform="translate(${x} ${y})"><path d="M-46-24h92a10 10 0 0 1 10 10v26a10 10 0 0 1-10 10h-66l-16 16 2-16h-12a10 10 0 0 1-10-10v-26a10 10 0 0 1 10-10z" fill="${fill}" ${S_INK}/><text y="7" text-anchor="middle" font-family="Bricolage Grotesque, Segoe UI, sans-serif" font-weight="800" font-size="24" fill="#17130f">${text}</text></g>`;
const burst = (cx, cy, R, r, n, fill) => {
  let d = "";
  for (let i = 0; i < n * 2; i++) {
    const a = Math.PI * i / n - Math.PI / 2, k = i % 2 ? r : R;
    d += (i ? "L" : "M") + (cx + k * Math.cos(a)).toFixed(1) + " " + (cy + k * Math.sin(a)).toFixed(1);
  }
  return `<path d="${d}z" fill="${fill}" ${S_INK}/>`;
};
const BIG_TEXT = 'text-anchor="middle" font-family="Bricolage Grotesque, Segoe UI, sans-serif" font-weight="800" fill="#17130f"';

const SCENES = {
  family: { paper: "#fbeedd", art: () => svg("#ffa94d", `
    <rect x="150" y="14" width="100" height="60" rx="5" fill="#fffdf7" ${S_INK}/><path d="M162 64l24-26 16 16 12-10 24 20z" fill="#12a58c" ${S_INK}/><circle cx="230" cy="32" r="7" fill="#ffce3a" ${S_INK}/>
    ${camper(80, "#2b62f6", "#f1c6a2", "hair", "#4a2c17", .8)}${camper(320, "#12a58c", "#d9a06f", "beanie", "#ff5c8a", .8)}${camper(200, "#ff5c8a", "#e7b48c", "bun", "#2b1a10", .58)}
    <rect x="-6" y="150" width="412" height="46" fill="#7a4221" ${S_INK}/>
    <path d="M106 136h40a20 14 0 0 1-40 0z" fill="#fffdf7" ${S_INK}/><path d="M254 136h40a20 14 0 0 1-40 0z" fill="#fffdf7" ${S_INK}/>
    ${waves(134, 88)}`) },
  react: { paper: "#fbe3e0", art: () => svg("#ff6b5c", `
    <rect x="0" y="164" width="400" height="28" fill="#ffce3a" ${S_INK}/>
    ${burst(300, 78, 66, 48, 12, "#fffdf7")}<text x="300" y="88" ${BIG_TEXT} font-size="25">WOW!</text>
    <path d="M30 28l10 46h10l10-46z" fill="#fffdf7" ${S_INK}/><circle cx="45" cy="90" r="7" fill="#fffdf7" ${S_INK}/>
    ${camper(120, "#2b62f6", "#f1c6a2", "bucket", "#ffce3a", .92)}${waves(178, 100)}`) },
  story: { paper: "#e4e0f4", art: () => svg("#3b2a6e", `
    <path d="M352 22a24 24 0 1 0 14 40 20 20 0 1 1-14-40z" fill="#fff3c4" ${S_INK}/>
    <g fill="#fff3c4"><circle class="twinkle" cx="60" cy="34" r="4"/><circle cx="250" cy="24" r="3"/><circle class="twinkle" cx="300" cy="66" r="4"/><circle cx="28" cy="96" r="3"/></g>
    <rect x="0" y="164" width="400" height="28" fill="#2f7d52" ${S_INK}/>
    <circle cx="310" cy="126" r="36" fill="#ffce3a" opacity=".3"/><path d="M298 104a12 12 0 0 1 24 0" fill="none" ${S_INK}/><rect x="298" y="106" width="24" height="34" rx="5" fill="#ffce3a" ${S_INK}/><rect x="292" y="140" width="36" height="12" rx="3" fill="#7a4221" ${S_INK}/>
    ${camper(150, "#ff5c8a", "#e7b48c", "bun", "#2b1a10", .82)}
    <path d="M96 140 150 150v36l-54-10z" fill="#fffdf7" ${S_INK}/><path d="M204 140 150 150v36l54-10z" fill="#fffdf7" ${S_INK}/>
    <g fill="#ffce3a"><circle class="twinkle" cx="86" cy="124" r="4"/><circle class="twinkle" cx="220" cy="136" r="3.5"/></g>
    ${waves(214, 90)}`) },
  gear: { paper: "#f1e6d8", art: () => svg("#c98b4f", `
    <rect x="0" y="176" width="400" height="16" fill="#2f7d52" ${S_INK}/>
    <path d="M182 140v50M374 140v50" fill="none" ${S_INK}/><rect x="164" y="128" width="230" height="14" fill="#7a4221" ${S_INK}/>
    <circle cx="222" cy="100" r="30" fill="#fff3c4" opacity=".45"/><path d="M210 72a12 12 0 0 1 24 0" fill="none" ${S_INK}/><rect x="206" y="72" width="32" height="10" rx="3" fill="#17130f"/>
    <rect x="210" y="82" width="24" height="34" rx="4" fill="#ffce3a" ${S_INK}/><rect x="204" y="116" width="36" height="12" rx="3" fill="#2f7d52" ${S_INK}/>
    <rect x="258" y="106" width="22" height="22" rx="3" fill="#fffdf7" ${S_INK}/>
    <path d="M310 66v-10a13 13 0 0 1 26 0v10" fill="none" ${S_INK}/><rect x="292" y="66" width="62" height="62" rx="16" fill="#ff7a2b" ${S_INK}/><rect x="304" y="96" width="38" height="24" rx="6" fill="#ffce3a" ${S_INK}/>
    ${camper(92, "#ffce3a", "#d9a06f", "beanie", "#2b62f6", .9)}${waves(150, 84)}`) },
  daily: { paper: "#ece6dc", art: () => svg("#ff7a2b", `
    <rect x="232" y="24" width="126" height="98" rx="6" fill="#bfe4ff" ${S_INK}/><circle cx="330" cy="58" r="17" fill="#ffce3a" ${S_INK}/><path d="M295 26v94M234 73h122" fill="none" ${S_INK}/>
    <path d="M118 0v22" fill="none" ${S_INK}/><path d="M92 46c0-32 52-32 52 0z" fill="#ffce3a" ${S_INK}/>
    <rect x="0" y="162" width="400" height="30" fill="#7a4221" ${S_INK}/>
    <path d="M286 138h40v22a10 10 0 0 1-10 10h-20a10 10 0 0 1-10-10z" fill="#fffdf7" ${S_INK}/><path d="M326 144c18-3 18 18 0 16" fill="none" ${S_INK}/>
    ${camper(112, "#2b62f6", "#f1c6a2", "hair", "#4a2c17", .94)}${waves(178, 92)}`) },
  camp: { paper: "#e2e8f6", art: () => svg("#2854d8", `
    <circle cx="330" cy="44" r="24" fill="#fff3c4" ${S_INK}/>
    <g fill="#fff3c4"><circle class="twinkle" cx="52" cy="30" r="4"/><circle cx="130" cy="20" r="3"/><circle class="twinkle" cx="238" cy="36" r="4"/><circle cx="282" cy="16" r="3"/></g>
    <path d="M-10 134 76 54l58 56 42-36 92 76z" fill="#17388f" ${S_INK}/>
    <rect x="0" y="146" width="400" height="46" fill="#2f7d52" ${S_INK}/>
    <path d="M198 158 262 66l64 92z" fill="#ffce3a" ${S_INK}/><path d="M262 66v92M246 158l16-40 16 40z" fill="#ff7a2b" ${S_INK}/>
    <g transform="translate(160 164)"><path class="flame" d="M0-42c16 16 20 26 12 38H-12C-20-16-14-26 0-42z" fill="#ff7a2b" ${S_INK}/><path d="M-22 2 22-6M-22-6 22 2" fill="none" stroke="#7a4221" stroke-width="9" stroke-linecap="round"/></g>
    ${camper(70, "#ff5c8a", "#e7b48c", "bucket", "#e8dcae", .78)}${waves(120, 118)}`) },
  edit: { paper: "#f7e4ec", art: () => svg("#ffce3a", `
    <rect x="142" y="18" width="232" height="132" rx="10" fill="#fffdf7" ${S_INK}/>
    <rect x="160" y="34" width="196" height="62" rx="5" fill="#2b62f6" ${S_INK}/><path d="M246 50v30l26-15z" fill="#ffce3a" ${S_INK}/>
    <rect x="160" y="108" width="62" height="13" rx="4" fill="#ff5c8a"/><rect x="226" y="108" width="84" height="13" rx="4" fill="#12a58c"/><rect x="314" y="108" width="42" height="13" rx="4" fill="#ff7a2b"/>
    <rect x="160" y="126" width="118" height="10" rx="4" fill="#b7aa95"/><rect x="284" y="126" width="72" height="10" rx="4" fill="#b7aa95"/>
    <rect class="head" x="178" y="102" width="4" height="40" fill="#17130f"/>
    <rect x="236" y="150" width="44" height="26" fill="#d9cdb9" ${S_INK}/><rect x="0" y="174" width="400" height="18" fill="#17130f"/>
    ${camper(72, "#12a58c", "#d9a06f", "beanie", "#ff5c8a", .9)}${waves(136, 86)}`) },
  yt: { paper: "#f7e6d8", art: () => svg("#ff6fa3", `
    <rect x="0" y="160" width="400" height="32" fill="#fff3c4" ${S_INK}/>
    <path d="M300 112 266 176M300 112v64M300 112l34 64" fill="none" ${S_INK}/>
    <rect x="256" y="58" width="88" height="58" rx="9" fill="#17130f"/><circle cx="300" cy="87" r="20" fill="#2b62f6" stroke="#fffdf7" stroke-width="5"/><circle cx="330" cy="70" r="5" fill="#ff3b30"/>
    <path transform="translate(42 44)" d="M0 26C-30 6-18-14 0-2 18-14 30 6 0 26z" fill="#fffdf7" ${S_INK}/><path transform="translate(190 34) scale(.68)" d="M0 26C-30 6-18-14 0-2 18-14 30 6 0 26z" fill="#ffce3a" ${S_INK}/>
    ${camper(120, "#ffce3a", "#f1c6a2", "bucket", "#2f7d52", .9)}<path d="M190 164c20-14 26-34 28-52" fill="none" stroke="#17130f" stroke-width="20" stroke-linecap="round"/><path d="M190 164c20-14 26-34 28-52" fill="none" stroke="#ffce3a" stroke-width="10" stroke-linecap="round"/><circle cx="219" cy="102" r="13" fill="#f1c6a2" ${S_INK}/>${waves(226, 66)}`) },
  travel: { paper: "#dcf0f7", art: () => svg("#5cc8f2", `
    <circle cx="44" cy="40" r="20" fill="#ffce3a" ${S_INK}/>
    <path d="M196 62c-4-20 26-26 32-10 12-12 34-2 28 12 14 4 10 20-4 20h-52c-16 0-18-20-4-22z" fill="#fffdf7" ${S_INK}/>
    <g transform="translate(332 36) rotate(-9) scale(.8)"><path d="M-42-8-58-32h17l18 24z" fill="#ff5c8a" ${S_INK}/><rect x="-54" y="-13" width="110" height="26" rx="13" fill="#fffdf7" ${S_INK}/><path d="M-8 5-34 38h20L24 5z" fill="#ffce3a" ${S_INK}/><g fill="#2b62f6"><circle cx="-24" cy="-3" r="3.5"/><circle cx="-8" cy="-3" r="3.5"/><circle cx="8" cy="-3" r="3.5"/><circle cx="24" cy="-3" r="3.5"/></g></g>
    <rect x="0" y="166" width="400" height="26" fill="#f4dfae" ${S_INK}/>
    <path d="M286 106V88a8 8 0 0 1 8-8h24a8 8 0 0 1 8 8v18" fill="none" ${S_INK}/>
    <rect x="262" y="104" width="88" height="62" rx="10" fill="#ff7a2b" ${S_INK}/><path d="M284 106v58M328 106v58" fill="none" ${S_INK}/>
    <circle cx="306" cy="134" r="11" fill="#ffce3a" ${S_INK}/>
    ${camper(112, "#12a58c", "#f1c6a2", "bucket", "#ff5c8a", .9)}${waves(178, 96)}`) },
  news: { paper: "#dff1ec", art: () => svg("#12a58c", `
    <rect x="228" y="20" width="146" height="82" rx="8" fill="#17130f"/><text x="301" y="72" text-anchor="middle" font-family="Bricolage Grotesque, Segoe UI, sans-serif" font-weight="800" font-size="38" fill="#ffce3a">NEWS</text><circle cx="248" cy="38" r="7" fill="#ff3b30"/>
    ${camper(112, "#17388f", "#e7b48c", "hair", "#2b1a10", .96)}<path d="M112 128l-10 16 10 38 10-38z" fill="#ff5c8a" ${S_INK}/>
    <rect x="-6" y="154" width="412" height="42" fill="#fffdf7" ${S_INK}/><rect x="0" y="168" width="400" height="10" fill="#ff5c8a"/>
    <rect x="220" y="124" width="92" height="30" rx="3" fill="#fff3c4" ${S_INK}/>${waves(178, 92)}`) },
  speech: { paper: "#e9e2fa", art: () => svg("#7450f0", `
    <path d="M150-10h100l50 210H100z" fill="#ffe99a" opacity=".55"/>
    <path d="M-5-5h96c-4 74-30 144-96 200z" fill="#e23d5b" ${S_INK}/><path d="M405-5H309c4 74 30 144 96 200z" fill="#e23d5b" ${S_INK}/>
    ${camper(200, "#fffdf7", "#d9a06f", "bun", "#17130f", .84)}
    <path d="M154 134h92l-12 62h-68z" fill="#ffce3a" ${S_INK}/><path d="M150 124h100l4 14H146z" fill="#7a4221" ${S_INK}/><circle cx="200" cy="164" r="11" fill="#fffdf7" ${S_INK}/>
    ${waves(258, 88)}`) },
  talk: { paper: "#eef3d4", art: () => svg("#a8d63f", `
    <rect x="0" y="162" width="400" height="30" fill="#2f7d52" ${S_INK}/>
    ${bubble(132, 40, "Hi!")}${bubble(278, 42, "Hey!", "#ffce3a")}
    ${camper(104, "#2b62f6", "#f1c6a2", "bucket", "#ff7a2b", .82)}${camper(296, "#ff5c8a", "#a86f46", "hair", "#17130f", .82)}${waves(176, 122)}`) },

  biz: { paper: "#e3e9f3", art: () => svg("#3f7fd6", `
    <rect x="124" y="14" width="152" height="84" rx="6" fill="#fffdf7" ${S_INK}/><path d="M140 82V62h18v20M168 82V50h18v32M196 82V40h18v42" fill="#ffce3a" ${S_INK}/><path d="M136 82h128" ${S_INK}/><path d="M226 66l14-14 10 8 14-20" fill="none" stroke="#ff5c5c" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
    ${camper(74, "#17233f", "#f1c6a2", "hair", "#4a2c17", .9)}<path d="M74 138l-14-14 14 34 14-34z" fill="#fffdf7" ${S_INK}/>
    ${camper(326, "#5f5a52", "#d9a06f", "hair", "#17130f", .9)}<path d="M326 138l-14-14 14 34 14-34z" fill="#fffdf7" ${S_INK}/><path d="M326 142l-5 9 5 18 5-18z" fill="#ff5c5c" ${S_INK}/>
    <rect x="-6" y="168" width="412" height="28" fill="#a8673a" ${S_INK}/>
    <rect x="170" y="138" width="60" height="34" rx="3" fill="#fffdf7" ${S_INK}/><path d="M180 149h26M180 159h38" ${S_INK}/>${waves(136, 98)}`) },
  z_visa: { paper: "#fde6df", art: () => svg("#ff8a5c", `
    <circle cx="52" cy="42" r="20" fill="#ffce3a" ${S_INK}/>
    <path d="M250 60c-4-18 24-24 30-10 12-10 32-2 26 12 14 4 10 18-4 18h-50c-14 0-16-18-2-20z" fill="#fffdf7" ${S_INK}/>
    <g transform="rotate(-6 200 110)"><rect x="136" y="34" width="104" height="138" rx="9" fill="#1f3f7a" ${S_INK}/><circle cx="188" cy="88" r="25" fill="none" stroke="#ffce3a" stroke-width="4"/><path d="M163 88h50M188 63c-15 15-15 35 0 50M188 63c15 15 15 35 0 50" fill="none" stroke="#ffce3a" stroke-width="3"/><path d="M164 134h48M172 146h32" stroke="#ffce3a" stroke-width="5" stroke-linecap="round"/></g>
    <g transform="rotate(9 300 126)"><rect x="252" y="100" width="104" height="54" rx="8" fill="#fffdf7" ${S_INK}/><text x="304" y="136" ${BIG_TEXT} font-size="25">2028</text></g>
    <rect x="-6" y="176" width="412" height="20" fill="#7a4221" ${S_INK}/>
    <g class="twinkle">${burst(82, 128, 17, 7, 5, "#fffdf7")}</g>`) },
  z_ice: { paper: "#e0eefa", art: () => svg("#24306e", `
    <g fill="#fffdf7"><circle class="twinkle" cx="40" cy="28" r="3"/><circle cx="110" cy="46" r="2.5"/><circle class="twinkle" cx="290" cy="24" r="3"/><circle cx="366" cy="50" r="2.5"/><circle cx="330" cy="92" r="2.5"/></g>
    <path d="M96 170V84h34V56l26-30 26 30v28h36V56l26-30 26 30v114z" fill="#9fdcf7" ${S_INK}/>
    <path d="M96 112h174M96 140h174M130 84v86M182 84v28M218 84v28" fill="none" stroke="#fffdf7" stroke-width="3"/>
    <path d="M160 170v-28a23 23 0 0 1 46 0v28z" fill="#ff8fc0" ${S_INK}/><circle cx="156" cy="66" r="7" fill="#ffce3a" ${S_INK}/><circle cx="244" cy="66" r="7" fill="#ffce3a" ${S_INK}/>
    <path d="M270 92c40 10 50 60 136 70v16H270z" fill="#d9f3ff" ${S_INK}/>
    <rect x="-6" y="168" width="412" height="28" fill="#fffdf7" ${S_INK}/>
    ${camper(48, "#ff5c5c", "#f1c6a2", "beanie", "#ffce3a", .56)}`) },
  z_camp: { paper: "#e3e8f4", art: () => svg("#33457f", `
    <g fill="#fffdf7"><circle cx="30" cy="30" r="4"/><circle cx="92" cy="58" r="4"/><circle cx="160" cy="26" r="4"/><circle cx="232" cy="52" r="4"/><circle cx="300" cy="22" r="4"/><circle cx="282" cy="96" r="4"/><circle cx="128" cy="96" r="4"/></g>
    <path d="M44 150l28-62 28 62z" fill="#2f6f62" ${S_INK}/><path d="M58 112l14-30 14 30z" fill="#fffdf7" ${S_INK}/>
    <path d="M-10 156q100-20 210-4t210-6v50H-10z" fill="#fffdf7" ${S_INK}/>
    <path d="M124 168l66-84 66 84z" fill="#ff8a3d" ${S_INK}/><path d="M190 84l-18 84h36z" fill="#7a4221" ${S_INK}/><path d="M170 109l20-25 20 25q-10 8-20 0-10 8-20 0z" fill="#fffdf7" ${S_INK}/>
    <rect x="334" y="30" width="22" height="98" rx="11" fill="#fffdf7" ${S_INK}/><circle cx="345" cy="136" r="19" fill="#5cc8f2" ${S_INK}/><rect x="340" y="98" width="10" height="34" fill="#5cc8f2"/><path d="M356 52h9M356 70h9M356 88h9" ${S_INK}/>
    <text x="282" y="140" ${BIG_TEXT} font-size="26" fill="#ff5c5c">-36°</text>`) },
  z_train: { paper: "#def1ea", art: () => svg("#7fd1c0", `
    <circle cx="352" cy="38" r="18" fill="#ffce3a" ${S_INK}/>
    <path d="M30 136V74h26v62M66 136V48l15-22 15 22v88M106 136V84h30v52" fill="#fffdf7" ${S_INK}/><circle cx="81" cy="70" r="9" fill="#ff8fb0" ${S_INK}/>
    <path d="M268 136V106h52v30zM258 106l36-24 36 24zM276 82l18-16 18 16z" fill="#ff8a5c" ${S_INK}/>
    <path d="M-6 136h412v60H-6z" fill="#4c9f78" ${S_INK}/>
    <path d="M-10 116h280c52 0 92 24 106 48q2 8-8 8H-10z" fill="#fffdf7" ${S_INK}/><path d="M282 124c26 4 48 14 62 26h-54q-8 0-8-8z" fill="#17233f" ${S_INK}/>
    <g fill="#5cc8f2" ${S_INK}><rect x="14" y="128" width="36" height="16" rx="4"/><rect x="64" y="128" width="36" height="16" rx="4"/><rect x="114" y="128" width="36" height="16" rx="4"/><rect x="164" y="128" width="36" height="16" rx="4"/><rect x="214" y="128" width="36" height="16" rx="4"/></g>
    <path d="M-10 156h380" stroke="#ff5c5c" stroke-width="6"/><path d="M-6 180h412" stroke="#17130f" stroke-width="5"/>`) },
  j_kanji: { paper: "#fbe9dc", art: () => svg("#e2574c", `
    <circle cx="200" cy="84" r="118" fill="#ff8a5c" opacity=".6"/>
    <rect x="142" y="10" width="116" height="136" rx="3" fill="#fffdf7" ${S_INK}/><text x="200" y="112" text-anchor="middle" font-family="Yu Mincho, Hiragino Mincho ProN, Noto Serif JP, serif" font-weight="900" font-size="92" fill="#17130f">嵐</text>
    <path d="M-6 100l50-30 50 30zM10 100h68v64H10z" fill="#7a4221" ${S_INK}/><path d="M28 164v-40h32v40" fill="#ffce3a" ${S_INK}/>
    <rect x="-6" y="160" width="412" height="36" fill="#5a2f1a" ${S_INK}/>
    ${camper(318, "#17130f", "#f1c6a2", "hair", "#d6d0c8", .82)}<path d="M282 146l-24-40" stroke="#c9a06a" stroke-width="9" stroke-linecap="round"/><path d="M262 112l-13-20 18 9z" fill="#17130f" ${S_INK}/>`) },
  j_visit: { paper: "#fdeaf0", art: () => svg("#8fd0f0", `
    <circle cx="340" cy="44" r="22" fill="#ff5c5c" ${S_INK}/>
    <g transform="translate(110 48) rotate(-8) scale(1.1)"><path d="M-42-8-58-32h17l18 24z" fill="#ff5c8a" ${S_INK}/><rect x="-54" y="-13" width="110" height="26" rx="13" fill="#fffdf7" ${S_INK}/><path d="M-8 5-34 38h20L24 5z" fill="#ffce3a" ${S_INK}/></g>
    <path d="M206 168V88M294 168V88" stroke="#141414" stroke-width="18"/><path d="M206 168V88M294 168V88" stroke="#ff5c5c" stroke-width="12"/><path d="M182 76q68 14 136 0l4 16q-72 14-144 0z" fill="#ff5c5c" ${S_INK}/><rect x="196" y="106" width="108" height="11" fill="#ff5c5c" ${S_INK}/>
    <rect x="-6" y="164" width="412" height="32" fill="#7cc76f" ${S_INK}/>
    ${camper(76, "#7b5cff", "#f1c6a2", "bucket", "#ffce3a", .56)}${camper(146, "#ff8a5c", "#e7b48c", "bun", "#17130f", .56)}
    <text x="250" y="146" ${BIG_TEXT} font-size="18">1000万</text>`) },
  j_fuji: { paper: "#e4eaf6", art: () => svg("#ffb98a", `
    <circle cx="60" cy="44" r="20" fill="#fff3c4" ${S_INK}/>
    <path d="M40 160L170 34q30-14 60 0l130 126z" fill="#5470b8" ${S_INK}/><path d="M122 80l48-46q30-14 60 0l48 46-22-4-18 18-22-16-18 18-20-18-20 14z" fill="#fffdf7" ${S_INK}/>
    <path d="M-10 146q210-22 420 0v50H-10z" fill="#c9b26a" ${S_INK}/>
    <path d="M96 170l40-50 40 50z" fill="#ff5c5c" ${S_INK}/><path d="M136 128l-12 42h24z" fill="#7a2430" ${S_INK}/><path d="M200 172l34-42 34 42z" fill="#2f8f7a" ${S_INK}/><path d="M234 138l-10 34h20z" fill="#17463c" ${S_INK}/>
    ${camper(46, "#2b62f6", "#f1c6a2", "beanie", "#ff5c8a", .54)}
    <g transform="translate(304 170)"><path class="flame" d="M0-42c16 16 20 26 12 38H-12C-20-16-14-26 0-42z" fill="#ff7a2b" ${S_INK}/></g>`) },
  j_word: { paper: "#e6f0fb", art: () => svg("#5b8def", `
    <rect x="-6" y="150" width="412" height="46" fill="#e3f4ff" ${S_INK}/><path d="M20 176q60-14 120 0M250 182q60-12 130 0" fill="none" stroke="#9fc7e8" stroke-width="4" stroke-linecap="round"/>
    ${camper(150, "#ff5c8a", "#f1c6a2", "bun", "#4a2c17", .76)}${camper(250, "#17233f", "#f1c6a2", "hair", "#17130f", .76)}
    <path d="M194 156l6 14 6-14" fill="none" stroke="#ff5c5c" stroke-width="6" stroke-linejoin="round"/><circle cx="200" cy="176" r="13" fill="#ffce3a" ${S_INK}/>
    ${bubble(66, 48, "No.1", "#ffce3a")}<g class="twinkle">${burst(336, 50, 20, 8, 5, "#ffce3a")}${burst(376, 104, 11, 5, 5, "#fffdf7")}${burst(20, 118, 11, 5, 5, "#fffdf7")}</g>`) },

  // One picture per news item, so the eight news stories don't all share the anchor desk.
  d_sunshine: { paper: "#fbe8d6", art: () => svg("#e8875a", `
    <circle cx="330" cy="44" r="22" fill="#fff3c4" ${S_INK}/>
    <path d="M-10 92q60-20 120-4t120-6 180 2v116H-10z" fill="#5a3a5e" ${S_INK}/>
    <path d="M30 96q120-40 240 0l-12 14H42z" fill="#3a2a2a" ${S_INK}/><rect x="56" y="108" width="196" height="58" fill="#c9b79c" ${S_INK}/><rect x="136" y="118" width="36" height="48" fill="#7a4221" ${S_INK}/>
    <rect x="-6" y="164" width="412" height="32" fill="#7a5a3a" ${S_INK}/>
    ${camper(92, "#17130f", "#f1c6a2", "bucket", "#17130f", .62)}${camper(300, "#fffdf7", "#f1c6a2", "bun", "#17130f", .62)}
    <path d="M336 196l30-74" stroke="#17130f" stroke-width="6" stroke-linecap="round"/>`) },
  d_glory: { paper: "#e9e6e2", art: () => svg("#2a2a33", `
    <g class="twinkle" fill="#fff3c4"><circle cx="30" cy="26" r="2"/><circle cx="380" cy="40" r="2"/></g>
    <rect x="170" y="60" width="200" height="110" rx="6" fill="#d9a35a" ${S_INK}/>
    <g stroke="#7a4221" stroke-width="2"><path d="M190 76h160M190 96h160M190 116h160M190 136h160M190 156h160M190 76v80M230 76v80M270 76v80M310 76v80M350 76v80"/></g>
    <g ${S_INK}><circle cx="230" cy="96" r="9" fill="#17130f"/><circle cx="270" cy="116" r="9" fill="#fffdf7"/><circle cx="310" cy="96" r="9" fill="#17130f"/><circle cx="270" cy="136" r="9" fill="#17130f"/><circle cx="310" cy="136" r="9" fill="#fffdf7"/></g>
    ${camper(86, "#17130f", "#efd4c0", "hair", "#17130f", .86)}`) },
  d_signal: { paper: "#dfe4f2", art: () => svg("#1d2b55", `
    <rect x="236" y="30" width="130" height="54" rx="8" fill="#17130f" ${S_INK}/><text x="301" y="70" text-anchor="middle" font-family="Space Mono, Consolas, monospace" font-weight="700" font-size="34" fill="#ff4f5e">11:23</text>
    <path d="M150 20v44" ${S_INK}/><rect x="120" y="60" width="60" height="118" rx="10" fill="#3a3f55" ${S_INK}/>
    <rect x="132" y="74" width="36" height="22" rx="3" fill="#9fe08a" ${S_INK}/><g fill="#17130f"><circle cx="140" cy="116" r="3"/><circle cx="150" cy="116" r="3"/><circle cx="160" cy="116" r="3"/><circle cx="140" cy="128" r="3"/><circle cx="150" cy="128" r="3"/><circle cx="160" cy="128" r="3"/></g>
    <rect x="138" y="146" width="24" height="12" rx="3" fill="#ffce3a" ${S_INK}/>
    ${waves(190, 96)}<g transform="translate(110 96) scale(-1 1)">${waves(0, 0)}</g>`) },
  d_forest: { paper: "#dde9dd", art: () => svg("#24493a", `
    <g ${S_INK}><path d="M40 60l-30 80h60z" fill="#1e6a4c"/><path d="M110 40l-36 100h72z" fill="#2f8f5a"/><path d="M300 50l-34 90h68z" fill="#2f8f5a"/><path d="M370 66l-28 74h56z" fill="#1e6a4c"/></g>
    <rect x="-6" y="140" width="412" height="56" fill="#1a3329" ${S_INK}/>
    ${camper(200, "#17130f", "#f1c6a2", "hair", "#17130f", .86)}<path d="M200 130l-8 14 8 30 8-30z" fill="#8a8f9a" ${S_INK}/>
    <circle cx="300" cy="150" r="18" fill="#9ad8f0" opacity=".8" ${S_INK}/><path d="M313 163l20 20" stroke="#17130f" stroke-width="7" stroke-linecap="round"/>`) },
  d_goblin: { paper: "#e2e8f2", art: () => svg("#7f9cc7", `
    <g class="twinkle" fill="#fffdf7"><circle cx="30" cy="30" r="3"/><circle cx="90" cy="60" r="2.5"/><circle cx="160" cy="24" r="3"/><circle cx="240" cy="50" r="2.5"/><circle cx="320" cy="20" r="3"/><circle cx="380" cy="70" r="2.5"/></g>
    <rect x="-6" y="160" width="412" height="36" fill="#fffdf7" ${S_INK}/>
    ${camper(110, "#17130f", "#f1c6a2", "hair", "#17130f", .9)}
    <rect x="250" y="130" width="80" height="34" rx="6" fill="#ff8fb0" ${S_INK}/><rect x="250" y="130" width="80" height="10" rx="5" fill="#fffdf7" ${S_INK}/>
    <rect x="286" y="104" width="8" height="26" fill="#ffce3a" ${S_INK}/><path class="flame" d="M290 102c-8-8-2-18 0-22 4 6 8 14 0 22z" fill="#ff7a2b" ${S_INK}/>`) },
  d_emily: { paper: "#fde4ec", art: () => svg("#ff8fb0", `
    <path d="M300 18l-8 50h16zM292 68l-20 60h56l-20-60zM272 128l-30 50h28l30-24 30 24h28l-30-50z" fill="#7a5a3a" ${S_INK}/><rect x="282" y="64" width="36" height="8" fill="#7a5a3a" ${S_INK}/><rect x="264" y="124" width="72" height="8" fill="#7a5a3a" ${S_INK}/>
    <rect x="-6" y="170" width="412" height="26" fill="#fff3c4" ${S_INK}/>
    ${camper(120, "#ff4f5e", "#f1c6a2", "hair", "#c98b4f", .9)}<ellipse cx="128" cy="62" rx="30" ry="9" transform="rotate(-10 128 62)" fill="#ff4f5e" ${S_INK}/><path d="M130 53v-6" ${S_INK}/>
    <rect x="186" y="96" width="40" height="64" rx="7" fill="#17130f" ${S_INK}/><path class="twinkle" d="M206 116c-7-6-10-12-5-15 3-2 5 0 5 2 0-2 3-4 5-2 5 3 2 9-5 15z" fill="#ff4f8b"/>`) },
  t_dream: { paper: "#f3e3f2", art: () => svg("#3a1f4f", `
    <path d="M120-10h40l50 170H70zM240-10h40l50 170H190z" fill="#ffe99a" opacity=".35"/>
    <rect x="-6" y="120" width="412" height="20" fill="#e23d5b" ${S_INK}/><path d="M-5-5h70c-4 50-20 96-70 126zM405-5h-70c4 50 20 96 70 126z" fill="#e23d5b" ${S_INK}/>
    <g transform="translate(0 -70)">${camper(200, "#fffdf7", "#e7b48c", "bun", "#17130f", .5)}</g><path d="M222 96v-26" ${S_INK}/><circle cx="222" cy="66" r="5" fill="#d6d0c8" ${S_INK}/>
    <rect x="-6" y="140" width="412" height="56" fill="#17130f"/>
    ${camper(300, "#ffce3a", "#f1c6a2", "hair", "#17130f", .62)}
    <g class="twinkle">${burst(120, 40, 12, 5, 5, "#ffce3a")}${burst(290, 30, 9, 4, 5, "#fffdf7")}</g>`) },
  t_fire: { paper: "#fbe4d8", art: () => svg("#2a2440", `
    <g class="twinkle" fill="#fff3c4"><circle cx="40" cy="28" r="2"/><circle cx="110" cy="44" r="2.5"/><circle cx="360" cy="30" r="2"/></g>
    <rect x="-6" y="164" width="412" height="32" fill="#3a3f55" ${S_INK}/>
    <rect x="150" y="92" width="120" height="72" fill="#c9b79c" ${S_INK}/><path d="M136 96l74-46 74 46z" fill="#7a4221" ${S_INK}/>
    <rect x="196" y="122" width="28" height="42" fill="#7a4221" ${S_INK}/><rect x="164" y="108" width="22" height="20" fill="#ffce3a" ${S_INK}/><rect x="234" y="108" width="22" height="20" fill="#ffce3a" ${S_INK}/>
    <g class="flame"><path d="M240 80c-10-20 8-30 6-48 18 14 26 30 18 50 10-6 12-16 10-24 14 16 10 40-12 46-20 6-34-8-22-24z" fill="#ff7a2b" ${S_INK}/><path d="M252 84c-4-10 4-16 4-24 10 10 12 20 2 28z" fill="#ffce3a"/></g>
    ${camper(70, "#ff5c8a", "#f1c6a2", "bun", "#17130f", .62)}`) },
  t_club: { paper: "#fde6d6", art: () => svg("#7a1f3d", `
    <g fill="#ffce3a" opacity=".9"><circle cx="40" cy="20" r="5"/><circle cx="100" cy="14" r="5"/><circle cx="160" cy="20" r="5"/><circle cx="240" cy="20" r="5"/><circle cx="300" cy="14" r="5"/><circle cx="360" cy="20" r="5"/></g>
    <path d="M150 20h100l40 120H110z" fill="#ffe99a" opacity=".3"/>
    <rect x="110" y="132" width="180" height="16" fill="#c98b4f" ${S_INK}/>
    <g transform="translate(0 -58)">${camper(200, "#ff4f8b", "#f1c6a2", "hair", "#17130f", .5)}</g><path d="M224 132v-36" ${S_INK}/><circle cx="224" cy="92" r="5" fill="#d6d0c8" ${S_INK}/>
    <rect x="-6" y="148" width="412" height="48" fill="#17130f"/>
    ${camper(70, "#fffdf7", "#f1c6a2", "bun", "#17130f", .6)}${camper(334, "#2b62f6", "#e7b48c", "hair", "#2b1a10", .6)}
    <g class="twinkle">${burst(150, 70, 8, 3, 4, "#fffdf7")}${burst(258, 60, 8, 3, 4, "#fffdf7")}</g>`) },
  n_altman: { paper: "#e6e4f7", art: () => svg("#2b2a5c", `
    <rect x="170" y="18" width="212" height="120" rx="8" fill="#17130f" ${S_INK}/>
    <rect x="180" y="28" width="192" height="100" fill="#ff9a5c"/><path d="M234 112a42 42 0 0 1 84 0z" fill="#ffce3a"/><rect x="180" y="110" width="192" height="18" fill="#7b5cff"/>
    <text x="276" y="80" text-anchor="middle" font-family="Bricolage Grotesque, Segoe UI, sans-serif" font-weight="800" font-size="34" fill="#17130f">AI</text>
    <g class="twinkle" fill="#fff3c4"><circle cx="40" cy="30" r="2.5"/><circle cx="120" cy="20" r="2"/><circle cx="150" cy="60" r="2"/></g>
    <rect x="-6" y="162" width="412" height="34" fill="#4a3f8f" ${S_INK}/>
    ${camper(92, "#17130f", "#f1c6a2", "hair", "#7a4221", .86)}
    <path d="M150 196V112" ${S_INK}/><rect x="143" y="98" width="14" height="20" rx="7" fill="#d6d0c8" ${S_INK}/>${waves(164, 100)}`) },
  n_yt: { paper: "#fde3e5", art: () => svg("#ff4f5e", `
    <text x="62" y="104" ${BIG_TEXT} font-size="46" fill="#fffdf7">#1</text>
    <rect x="104" y="126" width="64" height="70" fill="#fffdf7" ${S_INK}/><text x="136" y="160" ${BIG_TEXT} font-size="24">2</text>
    <rect x="168" y="100" width="64" height="96" fill="#ffce3a" ${S_INK}/><text x="200" y="134" ${BIG_TEXT} font-size="26">1</text>
    <rect x="232" y="140" width="64" height="56" fill="#fffdf7" ${S_INK}/><text x="264" y="172" ${BIG_TEXT} font-size="24">3</text>
    <g transform="translate(0 -90)">${camper(200, "#2b62f6", "#f1c6a2", "beanie", "#17130f", .5)}</g>
    <rect x="312" y="54" width="62" height="44" rx="14" fill="#fffdf7" ${S_INK}/><path d="M336 66l16 10-16 10z" fill="#ff4f5e"/>
    <g class="twinkle">${burst(356, 150, 15, 6, 5, "#ffce3a")}${burst(28, 40, 11, 5, 5, "#fffdf7")}</g>`) },
  n_flow: { paper: "#e9e3ff", art: () => svg("#7b5cff", `
    <rect x="110" y="26" width="180" height="114" rx="10" fill="#17130f" ${S_INK}/><rect x="122" y="38" width="156" height="90" fill="#fffdf7"/>
    <rect x="132" y="52" width="40" height="30" rx="3" fill="#ffce3a" ${S_INK}/><rect x="180" y="52" width="40" height="30" rx="3" fill="#ff5c8a" ${S_INK}/><rect x="228" y="52" width="40" height="30" rx="3" fill="#5cc8f2" ${S_INK}/>
    <rect x="132" y="98" width="136" height="8" rx="4" fill="#e6e0d6"/><rect x="132" y="98" width="86" height="8" rx="4" fill="#7b5cff"/><path d="M218 92v20" stroke="#ff4f5e" stroke-width="3"/>
    <path d="M90 140h220l18 22H72z" fill="#d9d3c8" ${S_INK}/>
    <circle cx="334" cy="116" r="26" fill="#ffce3a" ${S_INK}/><text x="334" y="123" ${BIG_TEXT} font-size="19">60s</text>
    ${bubble(62, 112, "AI")}
    <g class="twinkle">${burst(330, 46, 18, 7, 4, "#ffd37a")}${burst(70, 44, 12, 5, 4, "#fffdf7")}</g>`) },
  n_park: { paper: "#e1f1e4", art: () => svg("#8fd3f4", `
    <circle cx="44" cy="40" r="18" fill="#ffce3a" ${S_INK}/>
    <path d="M-10 150L80 62l80 78 80-90 100 90 70-50v110H-10z" fill="#3f8f5a" ${S_INK}/>
    <path d="M-10 160q110-34 210-6t210-4v50H-10z" fill="#7cc76f" ${S_INK}/>
    <path d="M70 102l-22 50h44z" fill="#1e6a4c" ${S_INK}/><rect x="66" y="152" width="8" height="14" fill="#7a4221" ${S_INK}/>
    <path d="M150 170l50-62 50 62z" fill="#ff7a2b" ${S_INK}/><path d="M200 120l-14 50h28z" fill="#7a4221" ${S_INK}/>
    <rect x="348" y="120" width="8" height="50" fill="#7a4221" ${S_INK}/><rect x="318" y="98" width="68" height="30" rx="4" fill="#7a4221" ${S_INK}/>
    <text x="352" y="120" ${BIG_TEXT} font-size="18" fill="#fffdf7">2027</text>`) },
  n_bridge: { paper: "#ddf1f8", art: () => svg("#9ad8f0", `
    <path d="M-10 124q70-56 150-14v90H-10z" fill="#7cc76f" ${S_INK}/><path d="M260 112q80-50 150 4v84H260z" fill="#7cc76f" ${S_INK}/>
    <rect x="-6" y="148" width="412" height="48" fill="#5f5a52" ${S_INK}/>
    <g fill="#fffdf7"><rect x="10" y="170" width="28" height="4"/><rect x="80" y="170" width="28" height="4"/><rect x="150" y="170" width="28" height="4"/><rect x="220" y="170" width="28" height="4"/><rect x="290" y="170" width="28" height="4"/><rect x="360" y="170" width="28" height="4"/></g>
    <rect x="122" y="126" width="14" height="24" fill="#c9b79c" ${S_INK}/><rect x="264" y="126" width="14" height="24" fill="#c9b79c" ${S_INK}/>
    <rect x="96" y="106" width="208" height="22" fill="#c9b79c" ${S_INK}/>
    <path d="M96 108q44-26 104-10t104 6v6H96z" fill="#4fae5c" ${S_INK}/>
    <circle cx="120" cy="100" r="9" fill="#2f8f4a" ${S_INK}/><circle cx="286" cy="100" r="9" fill="#2f8f4a" ${S_INK}/>
    <g class="bob"><path d="M180 96v10M190 98v9M208 98v9M218 96v10M172 92q-18-2-16-20" fill="none" ${S_INK}/><ellipse cx="198" cy="90" rx="26" ry="10" fill="#d9a06f" ${S_INK}/>
    <path d="M222 70l4-8 5 8M232 70l5-7 3 9" fill="#d9a06f" ${S_INK}/><circle cx="230" cy="80" r="12" fill="#d9a06f" ${S_INK}/><circle cx="234" cy="78" r="2" fill="#17130f"/></g>
    <rect x="34" y="156" width="46" height="20" rx="6" fill="#ffce3a" ${S_INK}/><rect x="316" y="156" width="46" height="20" rx="6" fill="#ff5c8a" ${S_INK}/>`) },
  n_rain: { paper: "#e2e6ef", art: () => svg("#6f7fa0", `
    <path d="M120 64c-8-30 40-40 50-16 18-18 52-4 44 18 22 6 16 32-6 32h-82c-24 0-28-30-6-34z" fill="#e6e9f0" ${S_INK}/>
    <g class="twinkle" stroke="#dfe8ff" stroke-width="4" stroke-linecap="round"><path d="M130 112l-8 16M160 112l-8 16M190 112l-8 16M220 112l-8 16M145 136l-8 16M175 136l-8 16M205 136l-8 16"/></g>
    <rect x="-6" y="166" width="412" height="30" fill="#4e6b4a" ${S_INK}/><ellipse cx="200" cy="176" rx="40" ry="6" fill="#9fb3d6"/>
    <path d="M40 168l46-54 46 54z" fill="#ffce3a" ${S_INK}/><path d="M86 124l-10 44h20z" fill="#7a4221" ${S_INK}/>
    <rect x="306" y="136" width="8" height="32" fill="#7a4221" ${S_INK}/><rect x="262" y="104" width="96" height="34" rx="4" fill="#ff4f5e" ${S_INK}/>
    <text x="310" y="128" ${BIG_TEXT} font-size="19" fill="#fffdf7">CLOSED</text>`) },
  n_library: { paper: "#fff2cc", art: () => svg("#ffce3a", `
    <rect x="-6" y="174" width="412" height="22" fill="#e8d4a8" ${S_INK}/>
    <rect x="40" y="24" width="180" height="152" fill="#a8673a" ${S_INK}/><path d="M40 76h180M40 126h180" ${S_INK}/>
    <g ${S_INK}><rect x="52" y="38" width="14" height="38" fill="#ff5c8a"/><rect x="66" y="42" width="14" height="34" fill="#5cc8f2"/><rect x="80" y="36" width="14" height="40" fill="#fffdf7"/><rect x="94" y="44" width="14" height="32" fill="#12a58c"/><rect x="160" y="40" width="14" height="36" fill="#7b5cff"/><rect x="174" y="36" width="14" height="40" fill="#ff7a2b"/><rect x="188" y="42" width="14" height="34" fill="#fffdf7"/>
    <rect x="52" y="90" width="14" height="36" fill="#ffce3a"/><rect x="66" y="94" width="14" height="32" fill="#ff5c8a"/><rect x="190" y="88" width="14" height="38" fill="#5cc8f2"/>
    <rect x="52" y="140" width="14" height="36" fill="#12a58c"/><rect x="66" y="136" width="14" height="40" fill="#fffdf7"/><rect x="80" y="142" width="14" height="34" fill="#ff7a2b"/><rect x="168" y="140" width="14" height="36" fill="#ff5c8a"/><rect x="182" y="144" width="14" height="32" fill="#7b5cff"/></g>
    <path d="M100 126l34-40 34 40z" fill="#12a58c" ${S_INK}/><path d="M134 98l-8 28h16z" fill="#17130f"/>
    <rect x="112" y="150" width="34" height="24" rx="4" fill="#d6d0c8" ${S_INK}/><circle cx="129" cy="146" r="6" fill="#ff7a2b" class="flame"/>
    ${camper(304, "#5cc8f2", "#f1c6a2", "hair", "#7a4221", .82)}${bubble(330, 30, "Free!")}`) },
  n_grandma: { paper: "#ffe6d6", art: () => svg("#ff9a5c", `
    ${camper(120, "#7b5cff", "#f1c6a2", "bun", "#d6d0c8", .95)}
    <rect x="-6" y="150" width="412" height="46" fill="#fffdf7" ${S_INK}/>
    <ellipse cx="226" cy="150" rx="42" ry="9" fill="#fffdf7" ${S_INK}/>
    <path d="M196 148q10-18 20 0zM216 148q10-18 20 0zM236 148q10-18 20 0z" fill="#fff3c4" ${S_INK}/>
    <path d="M328 136l-16 14M328 136l16 14M328 128v8" ${S_INK}/>
    <rect x="300" y="36" width="56" height="94" rx="10" fill="#17130f" ${S_INK}/><rect x="306" y="46" width="44" height="72" rx="3" fill="#ff4f5e"/><path d="M320 70l16 12-16 12z" fill="#fffdf7"/>
    <path class="twinkle" d="M378 52c-12-9-16-18-9-22 4-3 9 0 9 3 0-3 5-6 9-3 7 4 3 13-9 22z" fill="#ff4f8b" ${S_INK}/>`) },
  n_bus: { paper: "#e3e6f3", art: () => svg("#1f2a5c", `
    <circle cx="44" cy="38" r="16" fill="#fff3c4"/><circle cx="52" cy="32" r="14" fill="#1f2a5c"/>
    <g class="twinkle" fill="#fff3c4"><circle cx="120" cy="30" r="2.5"/><circle cx="200" cy="18" r="2"/><circle cx="270" cy="40" r="2.5"/><circle cx="380" cy="26" r="2"/></g>
    <rect x="-6" y="168" width="412" height="28" fill="#3a3f55" ${S_INK}/>
    <rect x="60" y="86" width="230" height="74" rx="14" fill="#ffce3a" ${S_INK}/>
    <g ${S_INK} fill="#fff3c4"><rect x="74" y="98" width="36" height="26" rx="3"/><rect x="118" y="98" width="36" height="26" rx="3"/><rect x="162" y="98" width="36" height="26" rx="3"/><rect x="206" y="98" width="36" height="26" rx="3"/></g>
    <rect x="252" y="98" width="28" height="36" rx="3" fill="#9ad8f0" ${S_INK}/><rect x="60" y="134" width="230" height="8" fill="#ff4f5e"/>
    <circle cx="284" cy="148" r="5" fill="#fffdf7"/>
    <circle cx="104" cy="162" r="14" fill="#17130f" ${S_INK}/><circle cx="104" cy="162" r="5" fill="#d6d0c8"/><circle cx="246" cy="162" r="14" fill="#17130f" ${S_INK}/><circle cx="246" cy="162" r="5" fill="#d6d0c8"/>
    <circle cx="352" cy="110" r="28" fill="#fffdf7" ${S_INK}/><path d="M352 110l11-6M352 110V90" ${S_INK}/><circle cx="352" cy="110" r="3" fill="#17130f"/>`) },
};
const REPEAT_SCENE = { 비즈니스: "biz", 가족: "family", 리액션: "react", 일상: "daily", 여행: "travel", 캠핑: "camp", 편집: "edit", 유튜브: "yt", 인사: "react", 식당: "family", 쇼핑: "travel" };
const LISTEN_SCENE = { 여행: "travel", 이야기: "story", 장비: "gear", 뉴스: "news", 연설: "speech", 대화: "talk" };
// News items get their own picture; the key is the title before " ·".
const ITEM_SCENE = {
  "今年の漢字は「嵐」": "j_kanji", "韓国から1000万人": "j_visit", "富士山の冬キャンプ": "j_fuji", "今年の流行語": "j_word",
  "ホテルで": "travel", "道を聞く": "travel", "キャンプ場で": "camp", "展示会で": "biz",
  "First Meeting with a Brand": "biz", "Talking About the Deal": "biz", "At a Trade Show Booth": "biz", "A Video Call with the Team": "biz",
  "参观工厂": "biz", "谈价格": "biz", "在展会上": "biz",
  "免签延长了": "z_visa", "哈尔滨冰雪大世界": "z_ice", "零下三十六度的露营": "z_camp", "上海到杭州的新高铁": "z_train",
  "Mr. Sunshine": "d_sunshine", "The Glory": "d_glory", "Signal": "d_signal", "Stranger": "d_forest", "Goblin": "d_goblin", "Emily in Paris": "d_emily",
  "Tantara 1: A Girl's Dream": "t_dream", "Tantara 2: The Fire": "t_fire", "Tantara 3: Let's Work Together": "t_club",
  "Sam Altman: On the Eve": "n_altman", "YouTube's Top Creators": "n_yt", "Google's New Video Agent": "n_flow", "Shenandoah Campgrounds Change Hands": "n_park",
  "A Bridge for Wildlife": "n_bridge", "Rain Closes Campsites": "n_rain", "A Library That Lends Tents": "n_library",
  "Grandmother's Kitchen Goes Viral": "n_grandma", "Night Buses Are Coming": "n_bus",
};
const STICKER = { listen: "잘 들어 봐요", turn: "이제 따라 해요!" };

function putScene(el, key) {
  if (el.dataset.key === key) return;
  el.dataset.key = key;
  el.innerHTML = SCENES[key].art();
}
function paintRepeat() {
  const key = REPEAT_SCENE[current().cat];
  putScene($("scene"), key);
  $("tag").textContent = current().cat + " 표현";
  if (state.mode === "repeat") document.documentElement.style.setProperty("--paper", SCENES[key].paper);
}
function paintListen() {
  const item = currentListen();
  const key = ITEM_SCENE[item.title.split(" \u00b7")[0]] || ITEM_SCENE[item.title.split(/ \d/)[0]] || LISTEN_SCENE[item.cat];
  putScene($("lscene"), key);
  if (state.mode === "listen") document.documentElement.style.setProperty("--paper", SCENES[key].paper);
}
function setStage(phase) {
  for (const [stage, sticker] of [["stage", "sticker"], ["lstage", "lsticker"]]) {
    $(stage).dataset.phase = phase;
    $(sticker).hidden = phase === "idle";
    $(sticker).textContent = STICKER[phase] || "";
  }
}

let wordSpans = [];
function paintWords(text) {
  let pos = 0;
  const box = $("en");
  box.replaceChildren();
  // Chinese has no spaces, so each character is its own highlight step.
  const gap = NO_SPACES ? "" : " ";
  wordSpans = (NO_SPACES ? Array.from(text) : text.split(" ")).map((w) => {
    const s = document.createElement("span");
    s.className = "w";
    s.textContent = w + gap;
    s.dataset.start = pos;
    pos += w.length + gap.length;
    box.appendChild(s);
    return s;
  });
}
function markChar(ci) {
  let cur = 0;
  wordSpans.forEach((s, i) => { if (+s.dataset.start <= ci) cur = i; });
  wordSpans.forEach((s, i) => { s.className = "w " + (i < cur ? "past" : i === cur ? "cur" : "todo"); });
}
function clearWords() { wordSpans.forEach((s) => { s.className = "w"; }); }
// Many Android voices never report word positions, so a timed sweep drives the highlight until one arrives.
async function sweep(len, ms, id, over) {
  const t0 = performance.now();
  while (live(id) && !over()) {
    const p = (performance.now() - t0) / ms;
    if (p < 1) markChar(p * len);
    await sleep(50, id);
  }
}
