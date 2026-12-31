/* story.js — 이야기, 단서, 의존 관계, 정답 판정. 화면이 없어서 Node에서도 그대로 돌아간다.
 * 글은 모두 [한국어, 영어]. 인물·가게·영화·컴퓨터는 전부 지어낸 것이다. */

/** 퍼즐 그래프: needs가 모두 풀려야 재료가 나온다. gives는 새로 열리는 것(문서용, 실제 공개 조건은 ITEMS.need) */
export const STEPS = [
  { id: "carbon", needs: [], gives: ["drawer", "trash"], how: "겹치기" },
  { id: "torn", needs: ["carbon"], gives: ["search", "note"], how: "이어 붙이기" },
  { id: "ledger", needs: ["torn"], gives: ["box"], how: "옆에 맞대기" },
  { id: "letter", needs: ["torn"], gives: ["wall"], how: "창 폭 바꾸기" },
  { id: "cal", needs: ["ledger", "letter"], gives: ["clock"], how: "세 장 겹치기" },
  { id: "grille", needs: ["ledger"], gives: [], how: "구멍으로 읽기" },
  { id: "stars", needs: ["cal", "grille"], gives: ["scene"], how: "시계 + 바탕에 겹치기" },
  { id: "saver", needs: ["stars"], gives: ["cels"], how: "움직이는 것 위에 겹치기" },
  { id: "cels", needs: ["saver"], gives: ["card"], how: "쌓는 순서" },
  { id: "card", needs: ["cels"], gives: ["film"], how: "단서 모으기" },
  { id: "draw", needs: ["card"], gives: [], how: "직접 그리기" },
];
export const stepOf = (id) => STEPS.find((s) => s.id === id);
export const open = (id, got) => stepOf(id).needs.every((n) => got[n]);
export const todo = (got) => STEPS.filter((s) => !got[s.id] && open(s.id, got)).map((s) => s.id);

/** 파일과 프로그램. at 놓인 곳, need 나타나는 조건, till 이 단계를 풀면 서랍으로 옮긴다 */
export const ITEMS = {
  tv: { at: "desk", till: "carbon", n: ["지직.그림", "STATIC.pic"], ic: "tv" },
  carbon: { at: "desk", till: "carbon", n: ["먹지.창", "CARBON.win"], ic: "sheet" },
  notes: { at: "desk", n: ["단서장", "Clues"], ic: "notes" },
  log: { at: "desk", n: ["일지", "Diary"], ic: "log" },
  play: { at: "desk", n: ["놀이 상자", "Toy box"], ic: "play", dir: 1 },
  drawer: { at: "desk", need: "carbon", n: ["서랍", "Drawer"], ic: "drawer", dir: 1 },
  trash: { at: "desk", need: "carbon", n: ["휴지통", "Waste bin"], ic: "trash", dir: 1 },
  search: { at: "desk", need: "torn", n: ["찾기", "Finder"], ic: "search" },
  box: { at: "desk", need: "ledger", n: ["테이프 상자", "Tape box"], ic: "box", dir: 1 },
  wall: { at: "desk", need: "letter", n: ["흰벽극장", "WALL SHOW"], ic: "wall", dir: 1 },
  clock: { at: "desk", need: "cal", n: ["되돌이 시계", "Turnback clock"], ic: "clock" },
  scene: { at: "desk", need: "stars", n: ["끝장면", "LAST SCENE"], ic: "scene", dir: 1 },
  card: { at: "desk", need: "cels", n: ["약속 카드", "Promise card"], ic: "card" },
  film: { at: "desk", need: "card", n: ["끝장면.필름", "ENDING.film"], ic: "film" },
  epilogue: { at: "desk", need: "draw", n: ["솔이의 편지.글", "FROM_SOL.txt"], ic: "text" },
  paint: { at: "play", n: ["점 그림판", "Dot painter"], ic: "paint" },
  tune: { at: "play", n: ["삐삐 작곡기", "Beep composer"], ic: "tune" },
  decor: { at: "play", n: ["꾸미기", "Decorate"], ic: "decor" },
  owner: { at: "play", n: ["주인 알아맞히기", "Guess the owner"], ic: "owner" },
  ledgerL: { at: "drawer", need: "carbon", n: ["장부 왼쪽", "Ledger, left"], ic: "ledger" },
  ledgerR: { at: "drawer", need: "carbon", n: ["장부 오른쪽", "Ledger, right"], ic: "ledger" },
  letter: { at: "drawer", need: "carbon", n: ["순자 씨께.글", "TO_SUNJA.txt"], ic: "text" },
  readme: { at: "drawer", need: "carbon", n: ["편지 버릇.글", "MY_HABIT.txt"], ic: "text" },
  news: { at: "drawer", need: "carbon", n: ["골목 소식", "Alley news"], ic: "news" },
  calS: { at: "drawer", need: "carbon", n: ["가게 달력", "Shop calendar"], ic: "cal" },
  piece0: { at: "trash", need: "carbon", gone: "torn", n: ["조각 하나", "Scrap one"], ic: "scrap" },
  piece1: { at: "trash", need: "carbon", gone: "torn", n: ["조각 둘", "Scrap two"], ic: "scrap" },
  piece2: { at: "trash", need: "carbon", gone: "torn", n: ["조각 셋", "Scrap three"], ic: "scrap" },
  piece3: { at: "trash", need: "carbon", gone: "torn", n: ["조각 넷", "Scrap four"], ic: "scrap" },
  note: { at: "trash", need: "torn", n: ["이어 붙인 쪽지", "Mended note"], ic: "text" },
  grille: { at: "box", need: "ledger", n: ["구멍 종이", "Paper with holes"], ic: "grille" },
  calR: { at: "box", need: "ledger", n: ["무릎 일기예보", "Knee forecast"], ic: "cal" },
  cello: { at: "box", need: "ledger", n: ["셀로판", "Cellophane"], ic: "cello" },
  boxnote: { at: "box", need: "ledger", n: ["상자 뚜껑.글", "LID.txt"], ic: "text" },
  rewind: { at: "box", need: "ledger", n: ["되감기 내기", "Rewind bet"], ic: "tape" },
  calL: { at: "wall", need: "letter", n: ["세탁소 달력", "Laundry calendar"], ic: "cal" },
  star: { at: "wall", need: "letter", n: ["별 종이", "Star sheet"], ic: "star" },
  reply: { at: "wall", need: "letter", n: ["순자 씨 답장.글", "REPLY.txt"], ic: "text" },
  saver: { at: "scene", need: "stars", n: ["쉬는 화면", "Resting screen"], ic: "saver" },
  scenenote: { at: "scene", need: "stars", n: ["그리는 사람.글", "DRAWN_BY.txt"], ic: "text" },
  cel0: { at: "scene", catch: 0, n: ["필름 — 달", "Cel: moon"], ic: "cel" },
  cel1: { at: "scene", catch: 1, n: ["필름 — 지붕", "Cel: roof"], ic: "cel" },
  cel2: { at: "scene", catch: 2, n: ["필름 — 너구리", "Cel: raccoon"], ic: "cel" },
  cel3: { at: "scene", catch: 3, n: ["필름 — 별", "Cel: star"], ic: "cel" },
};
export const visible = (id, G) => { const i = ITEMS[id]; return i.gone && G.got[i.gone] ? false : i.catch != null ? !!G.caught?.[i.catch] : !i.need || !!G.got[i.need]; };
export const place = (id, G) => (ITEMS[id].till && G.got[ITEMS[id].till] ? "drawer" : ITEMS[id].at);
export const inside = (dir, G) => Object.keys(ITEMS).filter((id) => place(id, G) === dir && visible(id, G));

/** 단서 카드. by 이 단계를 풀면 단서장에 붙는다. slot 약속 카드에서의 정답 자리(없으면 헷갈리는 카드) */
export const CLUES = {
  end: { by: "carbon", n: ["“약속은 끝에 있다”", "“The promise is at the end”"], d: ["먹지와 지직거리는 그림을 겹치자 나온 글", "Appeared when the carbon sheet covered the static"] },
  sol: { by: "torn", slot: "who", n: ["솔이", "Sol"], d: ["이사 가기 전에 끝 장면을 보고 싶어 한다", "Wants to see the last scene before moving away"] },
  tape: { by: "ledger", n: ["빌려 간 테이프", "The rental tape"], d: ["〈별을 나르는 너구리〉. 돌아올 때마다 ‘끝에서 끊김’", "“The Star Raccoon.” Comes back marked “snaps at the end”"] },
  rice: { by: "ledger", n: ["쌀집 영감", "The rice seller"], d: ["〈황야의 붕어빵〉만 빌린다", "Only ever rents “Fishcake of the Plains”"] },
  sunja: { by: "letter", n: ["순자 씨", "Sunja"], d: ["하얀세탁 주인. 벽을 빌려주었다", "Owner of the White Laundry. Lent a wall"] },
  wall: { by: "letter", slot: "where", n: ["하얀세탁 옆벽", "Side wall of the White Laundry"], d: ["하얗게 칠해 두었고, 저녁엔 빨래를 널지 않는다", "Painted white, and no washing hangs there at night"] },
  shop: { by: "letter", n: ["비디오 가게 앞", "In front of the video shop"], d: ["가로등이 너무 밝아서 안 되겠다고 했다", "The street lamp there is too bright, says the reply"] },
  day: { by: "cal", slot: "day", n: ["12월 22일", "December 22"], d: ["가게도 세탁소도 한가하고, 무릎도 안 쑤시는 날", "Shop free, laundry free, and no ache in the knee"] },
  move: { by: "cal", n: ["12월 23일", "December 23"], d: ["솔이네 이삿날", "The day Sol's family moves"] },
  hour: { by: "grille", slot: "hour", n: ["저녁 일곱 시", "Seven in the evening"], d: ["골목 소식에 구멍 종이를 대자 남은 글자", "The letters left showing through the holes"] },
  night: { by: "grille", n: ["밤 열두 시", "Midnight"], d: ["구멍 종이 구석에 적었다가 지운 말. “애가 자야지”", "Crossed out in a corner: “children sleep by then”"] },
  order: { by: "saver", n: ["달 · 지붕 · 너구리 · 별", "Moon, roof, raccoon, star"], d: ["맨 뒤부터 쌓는 차례", "The stacking order, back to front"] },
  drawn: { by: "cels", slot: "what", n: ["직접 그린 끝 장면", "A last scene drawn by hand"], d: ["구할 수 없어서 밤마다 한 장씩 그렸다", "It couldn't be found, so it was drawn, a frame a night"] },
};
export const SLOTS = [["who", ["누구에게", "For whom"]], ["day", ["며칠에", "On which day"]], ["hour", ["몇 시에", "At what time"]], ["where", ["어디에", "Where"]], ["what", ["무엇을 틀어 줄까", "Showing what"]]];
export const clueList = (G) => Object.keys(CLUES).filter((k) => G.got[CLUES[k].by]);
export const cardScore = (pick) => SLOTS.filter(([s]) => pick[s] && CLUES[pick[s]]?.slot === s).length;

/** 일지: 푼 만큼 쪽이 늘어난다 */
export const LOG = [
  [null, ["12월 3일 일요일", "Sunday, December 3"], ["컴퓨터를 들였다. 가게 장부를 적으려고 샀다고 했다. 반은 거짓말이다.", "Bought a computer. I told everyone it was for the shop's books. Half of that is a lie."]],
  ["carbon", ["12월 5일 화요일", "Tuesday, December 5"], ["솔이가 또 왔다. 그 테이프는 끝에서 끊긴다고 몇 번을 말해도, 이번엔 다를지도 모른다고 한다.", "Sol came again. I keep saying that tape snaps at the end. “Maybe not this time,” Sol says."]],
  ["torn", ["12월 7일 목요일", "Thursday, December 7"], ["약속을 해 버렸다. 들키면 재미가 없으니 여기저기 나눠 적는다. 한 장만 봐서는 아무도 모르게.", "I went and made a promise. It would spoil things to be found out, so I write it down in pieces. No single page gives it away."]],
  ["ledger", ["12월 9일 토요일", "Saturday, December 9"], ["영화사에 전화했다. 그 필름은 이제 없단다. 먼 도시의 창고까지 다녀왔지만 끝은 없었다.", "Phoned the film company. The reel is gone, they said. I went all the way to a warehouse in the city. No ending there either."]],
  ["letter", ["12월 11일 월요일", "Monday, December 11"], ["순자 씨가 웃더니 페인트부터 사 왔다.", "Sunja laughed, then went straight out and bought paint."]],
  ["cal", ["12월 13일 수요일", "Wednesday, December 13"], ["날을 잡았다. 하늘은 무릎만 믿는다.", "The day is set. As for the sky, I trust my knee."]],
  ["grille", ["12월 14일 목요일", "Thursday, December 14"], ["깜깜해야 잘 보이고, 늦으면 아이가 존다. 시간 정하기가 제일 어렵다.", "It must be dark enough to see and early enough to stay awake. Picking the hour is the hardest part."]],
  ["stars", ["12월 17일 일요일", "Sunday, December 17"], ["별을 그리다가 창밖을 보니, 창밖 별이랑 똑같이 그려 놓았다.", "I was drawing stars, looked out of the window, and found I had copied the real ones."]],
  ["saver", ["12월 19일 화요일", "Tuesday, December 19"], ["한 장 그리는 데 하룻밤. 손이 떨려서 선이 다 삐뚤다.", "One night for one drawing. My hands shake, so every line is crooked."]],
  ["cels", ["12월 21일 목요일", "Thursday, December 21"], ["다 됐다. 딱 한 장만 빼고.", "Finished. All but one drawing."]],
  ["card", ["12월 22일 금요일", "Friday, December 22"], ["골목 사람 열여섯 명이 왔다. 솔이는 끝까지 보고, 한 번 더 틀어 달라고 했다. 세 번 틀었다.", "Sixteen people came. Sol watched to the very end and asked to see it once more. We played it three times."]],
];

/* ───── 겹치기에 쓰는 종이들. 크기와 자리는 모두 '칸 단위(u)'이고 화면 크기에 맞춰 함께 커진다 ───── */
export const TV = { w: 240, h: 150, cols: 80, rows: 50, n: [["약속은", "끝에 있다"], ["PROMISE IS", "AT THE END"]] };
const lcg = (s) => () => (s = (s * 48271) % 2147483647) / 2147483647;
/** 시각 암호: 글자 그림을 잡음 두 장으로 나눈다. 한 장만으로는 어느 칸이든 반반이라 아무것도 알 수 없다 */
export function shares(msg, seed = 1995) { const R = lcg(seed), a = [], b = []; for (const m of msg) { const p = R() < 0.5 ? 0 : 1; a.push(p); b.push(m ? 1 - p : p); } return [a, b]; }
/** 무늬 0 = 왼위·오른아래가 검정, 1 = 오른위·왼아래가 검정. 겹치면 다를 때만 네 칸이 모두 검다 */
export const dark = (p, q) => (p === q ? 2 : 4);

export const NOTE = { w: 232, h: 150, t: [["사장님께", "", "그 테이프 또 끝에서 끊겼어요.", "이사 가기 전에 끝 장면을", "꼭 한 번 보고 싶어요.", "", "            — 솔이"], ["Dear Mr. Oh,", "", "The tape snapped at the end again.", "I really want to see the last", "scene before we move away.", "", "                 — Sol"]] };
/** 찢긴 금: 세로 금 x(y), 가로 금 y(x). 조각은 [왼위, 오른위, 왼아래, 오른아래] */
export const cutX = (y) => 116 + 13 * Math.sin(y * 0.09 + 0.6) + ((y * 7) % 11) * 0.5;
export const cutY = (x) => 76 + 11 * Math.sin(x * 0.055 + 2) + ((x * 5) % 9) * 0.5;
export const PIECES = [[0, 0], [98, 0], [0, 60], [98, 60]].map(([x, y], i) => ({ x, y, w: i % 2 ? 232 - 98 : 136, h: i < 2 ? 96 : 90 }));

const RAC = 1;
export const LEDGER = { B: 104, dy: 40, H: 212, row: 20, top: 14, L: { w: 110, h: 172 }, R: { w: 152, h: 172 },
  who: [null, null, ["솔이", "Sol"], ["순자 씨", "Sunja"], ["쌀집 영감", "Rice seller"], ["솔이", "Sol"], ["은이", "Una"], ["솔이", "Sol"], ["학원 선생", "Teacher"], ["은이", "Una"]],
  day: [0, 0, 1, 2, 2, 4, 5, 5, 6, 6],
  what: [["춤추는 우산", "Dancing Umbrella"], ["거꾸로 가는 버스", "Backwards Bus"], ["별을 나르는 너구리", "The Star Raccoon"], ["김치 대작전", "Operation Kimchi"], ["황야의 붕어빵", "Fishcake of the Plains"], ["별을 나르는 너구리", "The Star Raccoon"], ["춤추는 우산", "Dancing Umbrella"], ["별을 나르는 너구리", "The Star Raccoon"], null, null],
  cut: [2, 5, 7], key: RAC };
export const zig = (y) => 104 + 5 * Math.sin(y * 0.19) + (Math.floor(y / 9) % 2 ? 3 : -2);

/** 원고지 편지: 창 폭이 COLS칸일 때 첫 칸을 세로로 읽으면 word. 폭은 6~20칸 */
export const LETTER = [
  { cols: 13, cell: [18, 22], min: 7, max: 18, start: 17, word: "흰벽극장", accept: ["흰벽극장"], text: "흰머리가 또 늘었어요. 벽시계는 자꾸 느려지고 극성맞던 꼬마들도 이제 장난을 덜 치네요. 이만 줄입니다." },
  { cols: 22, cell: [10, 20], min: 12, max: 32, start: 29, word: "Wallshow", accept: ["WALLSHOW"], text: "Winter came early. My aching knee says snow lies ahead. The boxes lean on the door, the shutter sticks and no hinge is quiet. I am, of course, still here with the kettle on." },
];
export const wrap = (text, cols) => { const r = [], c = [...text]; for (let i = 0; i < c.length; i += cols) r.push(c.slice(i, i + cols).join("")); return r; };
export const firsts = (text, cols) => wrap(text, cols).map((l) => l[0]).join("");
export const norm = (s) => String(s).normalize("NFC").replace(/[\s.,'"“”·_-]/g, "").toUpperCase();
export const found = (q, l) => LETTER.some((L) => L.accept.includes(norm(q)));

/** 12월 달력 세 장: 바쁜 날(빗금). 세 장을 겹쳐 하루만 비어야 한다 */
export const CAL = { w: 252, h: 196, cw: 36, ch: 28, top: 26, first: 5, days: 31, answer: 22,
  shop: [1, 2, 3, 4, 6, 7, 9, 10, 11, 14, 15, 17, 18, 20, 21, 23, 24, 25, 26, 27, 28, 29, 30, 31],
  laundry: [1, 2, 3, 4, 6, 7, 8, 10, 11, 13, 15, 16, 17, 18, 21, 23, 24, 26, 28, 30],
  rain: [2, 3, 5, 6, 10, 11, 12, 17, 18, 19, 20, 24, 25, 26, 27, 31] };
export const dayAt = (x, y) => { const c = Math.floor(x / CAL.cw), r = Math.floor((y - CAL.top) / CAL.ch); if (c < 0 || c > 6 || r < 0) return 0; const d = r * 7 + c - CAL.first + 1; return d >= 1 && d <= CAL.days ? d : 0; };
export const freeDays = (...s) => Array.from({ length: CAL.days }, (_, i) => i + 1).filter((d) => !s.some((k) => CAL[k].includes(d)));

/** 골목 소식 + 구멍 종이 */
export const NEWS = [
  { cols: 12, cell: [20, 21], want: "저녁일곱시", head: "골목 소식 · 십이월", text: "첫눈이 왔습니다. 달빛비디오가 저녁 반찬 내기에서 드디어 일등을 했습니다. 세탁소 앞 꽃길도 곱게 쓸어 두었고요. 시장 떡집은 사흘 쉽니다. 은이 씨는 파마를 배웁니다." },
  { cols: 24, cell: [10, 21], want: "seven", head: "ALLEY NEWS · DECEMBER", text: "Snow fell on the alley. The video shop won the supper contest. The laundry swept every path clean. Please walk with care. The rice cake shop rests until Monday. Una learns perms." },
];
const memo = {};
/** 구멍 자리: 글 속에서 want의 글자를 차례로 고르되, 되도록 여러 줄에 흩어지게 */
export function holes(l) { if (memo[l]) return memo[l]; const N = NEWS[l], c = [...N.text], w = [...N.want], pos = []; let from = 0; w.forEach((ch, k) => { const gap = l ? 14 : 0; let i = from; while (i < c.length && c[i] !== ch) i++; if (i >= c.length) throw new Error("grille " + l + ch); pos.push(i); from = i + 1 + (k < w.length - 1 ? gap : 0); }); const rc = pos.map((i) => [i % N.cols, Math.floor(i / N.cols)]), x0 = Math.max(0, Math.min(...rc.map((p) => p[0])) - 1), x1 = Math.min(N.cols, Math.max(...rc.map((p) => p[0])) + 2), y0 = Math.min(...rc.map((p) => p[1])), y1 = Math.max(...rc.map((p) => p[1])) + 1; return (memo[l] = { x0, y0, w: x1 - x0, h: y1 - y0, at: rc.map(([x, y]) => [x - x0, y - y0]) }); }
export const NEWS_TOP = 30, NEWS_PAD = 10;
/** 구멍 종이를 (dx,dy)칸 옮겨 댔을 때 보이는 글자 */
export const through = (l, dx, dy) => { const N = NEWS[l], g = holes(l), c = [...N.text]; return g.at.map(([x, y]) => { const X = g.x0 + dx + x, Y = g.y0 + dy + y; return X < 0 || X >= N.cols || Y < 0 ? " " : c[Y * N.cols + X] ?? " "; }).join(""); };
export const grilleAt = (l) => { const g = holes(l), N = NEWS[l]; return [NEWS_PAD + g.x0 * N.cell[0], NEWS_TOP + g.y0 * N.cell[1]]; };

/** 별 종이: 22일 저녁 일곱 시의 하늘에만 맞는다 */
export const STAR = { w: 200, h: 132, day: 22, hour: 19,
  p: [[36, 22], [58, 40], [100, 34], [142, 40], [164, 22], [172, 70], [146, 104], [100, 118], [54, 104], [28, 70], [76, 70], [124, 70], [100, 90]],
  l: [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 7], [7, 8], [8, 9], [9, 0], [10, 12], [11, 12]] };
export const skyStars = (day) => { if (day === STAR.day) return STAR.p; const R = lcg(day * 977 + 13); R(); return STAR.p.map(() => [14 + Math.floor(R() * 86) * 2, 10 + Math.floor(R() * 56) * 2]); };
export const dark_out = (h) => h >= 19 || h < 5;

/** 쉬는 화면: 네 상자가 네 줄로 흐른다. 셀로판 창 안에 0.6초 머물면 읽힌다 */
export const SAVER = { w: 58, h: 38, cw: 150, ch: 112, hold: 0.6, speed: [52, -64, 58, -46] };
export const CEL = { w: 240, h: 150 };

/* ───── 정답 판정: 창의 '실제 자리'만 보고 정한다 ───── */
export const TOL = 6.5;
/** 붙는 규칙. a를 b에 댔을 때 a의 자리 = b + (dx,dy). b가 'sky'면 바탕화면의 별자리 자리 */
export const RULES = (l) => {
  const r = [["carbon", "tv", 0, 0], ["ledgerR", "ledgerL", LEDGER.B - 6, -LEDGER.dy], ["calL", "calS", 0, 0], ["calR", "calS", 0, 0], ["calR", "calL", 0, 0], ["grille", "news", ...grilleAt(l)], ["star", "sky", 0, 0]];
  for (let i = 0; i < 4; i++) for (let j = 0; j < i; j++) { r.push([`piece${i}`, `piece${j}`, PIECES[i].x - PIECES[j].x, PIECES[i].y - PIECES[j].y], [`cel${i}`, `cel${j}`, 0, 0]); }
  return r;
};
export const fits = (geo, l, a, b, tol = 0.75) => { const r = RULES(l).find((x) => x[0] === a && x[1] === b), A = geo[a], B = geo[b]; return !!(r && A && B && Math.abs(A.x - B.x - r[2]) <= tol && Math.abs(A.y - B.y - r[3]) <= tol); };
/** 지금 창 배치만으로 풀리는 것. (장부·달력은 맞춘 뒤 눌러야 하고, 편지는 찾기, 카드는 단추라 여기 없다) */
export function solvedBy(geo, G, l) {
  const o = [], F = (a, b) => fits(geo, l, a, b), t = todo(G.got);
  if (t.includes("carbon") && F("carbon", "tv") && geo.carbon.z > geo.tv.z) o.push("carbon");
  if (t.includes("torn") && F("piece1", "piece0") && F("piece2", "piece0") && F("piece3", "piece0")) o.push("torn");
  if (t.includes("grille") && F("grille", "news") && geo.grille.z > geo.news.z) o.push("grille");
  if (t.includes("stars") && G.clock.d === STAR.day && G.clock.h === STAR.hour && F("star", "sky")) o.push("stars");
  if (t.includes("saver") && [0, 1, 2, 3].every((i) => G.caught[i])) o.push("saver");
  if (t.includes("cels") && [1, 2, 3].every((i) => F(`cel${i}`, "cel0") && geo[`cel${i}`].z > geo[`cel${i - 1}`].z)) o.push("cels");
  return o;
}
export const ledgerReady = (geo, l) => fits(geo, l, "ledgerR", "ledgerL");
export const calReady = (geo, l) => ["calL", "calR"].filter((k) => fits(geo, l, k, "calS")).length;
/** 카드에서 근거가 되는 단계를 거슬러 올라가 모두 모은다 */
export const ancestry = (id) => { const s = new Set(), go = (x) => stepOf(x).needs.forEach((n) => { if (!s.has(n)) { s.add(n); go(n); } }); go(id); return [...s]; };
