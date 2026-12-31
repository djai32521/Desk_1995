/* art.js — 아이콘, 골목 바탕화면, 비치는 종이, 필름 여덟 장. 전부 코드로 찍은 점이다 */
import { TV, NOTE, PIECES, cutX, cutY, LEDGER, zig, CAL, NEWS, holes, NEWS_TOP, NEWS_PAD, STAR, skyStars, dark_out, SAVER, shares, wrap } from "./story.js";
export const C = { ink: "#2b1f38", plum: "#4a3560", milk: "#efe6d2", paper: "#fbf5e4", shade: "#c9b894", must: "#e0a62b", teal: "#2f8078", red: "#cf4f38", sky: "#8fb9c4", white: "#fffaf0" };
export const FONT = (px, b) => `${b ? 700 : 400} ${px}px "G11","Malgun Gothic",sans-serif`;
const lcg = (s) => () => (s = (s * 48271) % 2147483647) / 2147483647;
export const make = (w, h) => { const c = document.createElement("canvas"); c.width = Math.max(1, Math.round(w)); c.height = Math.max(1, Math.round(h)); return c; };
const px = (g, s = 1, ox = 0, oy = 0) => (c, x, y, w = 1, h = 1) => { g.fillStyle = c; g.fillRect(ox + x * s, oy + y * s, w * s, h * s); };
const PAL = { k: C.ink, g: "#8b8398", d: "#5e566e", w: C.white, r: C.red, y: C.must, t: C.teal, m: C.milk, s: C.shade, p: C.plum, b: "#5f93b4", o: "#e58a4a", f: "#ffe9a0" };
export const bits = (g, rows, s, ox, oy, flip) => rows.forEach((r, y) => [...r].forEach((c, x) => { if (PAL[c]) { g.fillStyle = PAL[c]; g.fillRect(ox + (flip ? r.length - 1 - x : x) * s, oy + y * s, s, s); } }));

/* 아이콘 16×16: [색, x, y, w, h] */
const I = {
  tv: [["k", 1, 3, 14, 11], ["s", 2, 4, 12, 9], ["d", 3, 5, 8, 7], ["w", 4, 6, 1, 1], ["w", 7, 8, 1, 1], ["w", 9, 6, 1, 1], ["w", 5, 10, 1, 1], ["g", 6, 7, 1, 1], ["r", 12, 5, 1, 2], ["k", 12, 8, 1, 1], ["k", 5, 1, 1, 2], ["k", 10, 1, 1, 2], ["k", 3, 14, 2, 1], ["k", 11, 14, 2, 1]],
  sheet: [["k", 3, 1, 10, 14], ["b", 4, 2, 8, 12], ["p", 5, 4, 2, 1], ["p", 8, 5, 3, 1], ["p", 5, 8, 4, 1], ["p", 7, 11, 3, 1], ["w", 4, 2, 1, 12]],
  notes: [["k", 2, 1, 12, 14], ["t", 3, 2, 10, 12], ["w", 5, 3, 7, 5], ["r", 8, 2, 2, 2], ["k", 6, 5, 5, 1], ["y", 5, 9, 4, 4], ["k", 3, 2, 1, 12]],
  log: [["k", 2, 2, 12, 12], ["w", 3, 3, 5, 10], ["m", 8, 3, 5, 10], ["k", 8, 3, 1, 10], ["b", 4, 5, 3, 1], ["b", 4, 7, 3, 1], ["b", 10, 5, 2, 1], ["b", 10, 7, 2, 1], ["r", 11, 2, 1, 5]],
  play: [["k", 1, 6, 14, 9], ["r", 2, 7, 12, 7], ["y", 2, 7, 12, 2], ["k", 4, 2, 4, 4], ["t", 5, 3, 2, 3], ["k", 9, 1, 4, 5], ["b", 10, 2, 2, 4], ["w", 7, 10, 2, 2]],
  drawer: [["k", 1, 2, 14, 13], ["s", 2, 3, 12, 5], ["s", 2, 9, 12, 5], ["m", 2, 3, 12, 1], ["m", 2, 9, 12, 1], ["k", 6, 5, 4, 1], ["k", 6, 11, 4, 1]],
  trash: [["k", 3, 4, 10, 11], ["g", 4, 5, 8, 9], ["k", 6, 6, 1, 7], ["k", 9, 6, 1, 7], ["k", 2, 3, 12, 1], ["w", 5, 1, 4, 2], ["m", 9, 2, 3, 1]],
  search: [["k", 2, 2, 8, 8], ["f", 3, 3, 6, 6], ["w", 4, 4, 2, 2], ["k", 9, 9, 2, 2], ["o", 10, 10, 3, 3], ["k", 12, 12, 2, 2]],
  box: [["k", 1, 5, 14, 10], ["o", 2, 6, 12, 8], ["k", 3, 2, 10, 4], ["d", 4, 3, 8, 3], ["w", 5, 4, 2, 1], ["w", 9, 4, 2, 1], ["f", 6, 9, 4, 2]],
  wall: [["k", 1, 2, 14, 12], ["w", 2, 3, 12, 8], ["s", 2, 11, 12, 2], ["y", 7, 5, 2, 2], ["f", 5, 6, 1, 1], ["f", 10, 5, 1, 1], ["k", 4, 11, 2, 2], ["k", 9, 11, 2, 2]],
  clock: [["k", 3, 2, 10, 12], ["k", 2, 3, 12, 10], ["w", 3, 3, 10, 10], ["k", 7, 4, 2, 5], ["r", 4, 7, 4, 2], ["y", 7, 12, 2, 1]],
  scene: [["k", 1, 3, 14, 11], ["p", 2, 4, 12, 9], ["f", 9, 5, 3, 3], ["p", 11, 5, 1, 1], ["w", 4, 6, 1, 1], ["w", 6, 9, 1, 1], ["o", 2, 11, 12, 2], ["k", 2, 2, 5, 1]],
  card: [["k", 1, 3, 14, 10], ["w", 2, 4, 12, 8], ["r", 6, 6, 2, 2], ["r", 8, 6, 2, 2], ["r", 7, 8, 2, 1], ["b", 3, 10, 10, 1]],
  film: [["k", 1, 3, 14, 10], ["f", 3, 5, 4, 6], ["b", 9, 5, 4, 6], ["w", 2, 4, 1, 1], ["w", 5, 4, 1, 1], ["w", 8, 4, 1, 1], ["w", 11, 4, 1, 1], ["w", 2, 11, 1, 1], ["w", 5, 11, 1, 1], ["w", 8, 11, 1, 1], ["w", 11, 11, 1, 1]],
  paint: [["k", 1, 2, 11, 11], ["w", 2, 3, 9, 9], ["t", 3, 9, 3, 2], ["r", 6, 5, 2, 2], ["y", 4, 4, 1, 1], ["k", 11, 1, 3, 3], ["o", 10, 4, 2, 5], ["k", 9, 9, 2, 2]],
  tune: [["k", 1, 4, 14, 9], ["m", 2, 5, 12, 7], ["k", 4, 5, 1, 4], ["k", 7, 5, 1, 4], ["k", 10, 5, 1, 4], ["r", 12, 1, 1, 3], ["r", 13, 1, 2, 1]],
  decor: [["k", 2, 2, 5, 5], ["r", 3, 3, 3, 3], ["k", 8, 2, 6, 5], ["t", 9, 3, 4, 3], ["k", 2, 9, 5, 5], ["y", 3, 10, 3, 3], ["k", 8, 8, 6, 6], ["b", 9, 9, 4, 4]],
  owner: [["k", 5, 1, 6, 6], ["m", 6, 2, 4, 4], ["k", 2, 8, 12, 7], ["t", 3, 9, 10, 5], ["w", 7, 9, 2, 3], ["k", 7, 3, 1, 1], ["k", 9, 3, 1, 1]],
  ledger: [["k", 3, 1, 10, 14], ["w", 4, 2, 8, 12], ["r", 6, 2, 1, 12], ["b", 4, 4, 8, 1], ["b", 4, 7, 8, 1], ["b", 4, 10, 8, 1]],
  text: [["k", 3, 1, 10, 14], ["w", 4, 2, 8, 12], ["d", 5, 4, 6, 1], ["d", 5, 6, 6, 1], ["d", 5, 8, 4, 1], ["d", 5, 11, 6, 1]],
  news: [["k", 1, 2, 14, 12], ["m", 2, 3, 12, 10], ["k", 3, 4, 10, 2], ["g", 3, 7, 4, 4], ["d", 8, 7, 5, 1], ["d", 8, 9, 5, 1], ["d", 8, 11, 5, 1]],
  cal: [["k", 2, 2, 12, 13], ["r", 3, 3, 10, 3], ["w", 3, 6, 10, 8], ["g", 4, 7, 2, 2], ["g", 7, 7, 2, 2], ["y", 10, 10, 2, 2], ["g", 4, 10, 2, 2], ["k", 5, 1, 1, 3], ["k", 10, 1, 1, 3]],
  scrap: [["k", 2, 4, 9, 9], ["w", 3, 5, 7, 7], ["w", 10, 6, 3, 2], ["w", 10, 9, 2, 2], ["d", 4, 7, 5, 1], ["d", 4, 9, 4, 1]],
  grille: [["k", 2, 2, 12, 12], ["o", 3, 3, 10, 10], ["k", 5, 4, 2, 2], ["k", 9, 6, 2, 2], ["k", 4, 9, 2, 2], ["k", 10, 10, 2, 2]],
  cello: [["k", 2, 2, 12, 12], ["r", 3, 3, 10, 10], ["o", 4, 4, 3, 1], ["o", 4, 6, 1, 2], ["f", 9, 9, 2, 2]],
  star: [["k", 2, 2, 12, 12], ["p", 3, 3, 10, 10], ["f", 5, 5, 1, 1], ["f", 10, 6, 1, 1], ["f", 7, 9, 1, 1], ["f", 11, 11, 1, 1], ["b", 6, 5, 4, 1], ["b", 8, 8, 1, 1]],
  saver: [["k", 1, 2, 14, 10], ["p", 2, 3, 12, 8], ["o", 4, 5, 3, 2], ["t", 9, 7, 3, 2], ["k", 6, 12, 4, 2], ["k", 4, 14, 8, 1]],
  cel: [["k", 1, 3, 14, 10], ["b", 2, 4, 12, 8], ["w", 2, 4, 12, 1], ["f", 9, 6, 3, 3], ["p", 4, 9, 4, 2]],
  tape: [["k", 1, 4, 14, 9], ["d", 2, 5, 12, 7], ["w", 4, 6, 8, 3], ["k", 5, 7, 2, 1], ["k", 9, 7, 2, 1], ["o", 3, 10, 10, 1]],
};
export function icon(name, s = 3) { const c = make(16 * s, 16 * s), p = px(c.getContext("2d"), s); for (const [k, ...r] of I[name] ?? I.text) p(PAL[k], ...r); return c; }

export const RACCOON = ["..kk......kk..", ".kggk....kggk.", ".kgggkkkkgggk.", ".kggggggggggk.", "kgggwwggwwgggk", "kgwkkkggkkkwgk", "kgkkwkwwkwkkgk", ".kwkkkwwkkkwk.", ".kkwwwkkwwwkk.", "..kkwwwwwwkk..", "..rrrrrrrrrr..", "..kggwwwwggk..", "..kggwwwwggk..", "..kkk....kkk.."];
const TAIL = ["..kk.", ".kggk", ".kddk", "kggk.", "kddk.", "kggk.", ".kk.."];
const BIG = ["...f...", "...f...", ".fyyyf.", "ffyyyff", ".fyyyf.", "..f.f..", ".f...f."];
/** 도우미 깜빡이: 네모난 깜빡이(커서)에 눈과 발이 달렸다 */
export const BLINK = ["..kkkkkk..", ".kttttttk.", ".kttttttk.", ".ktwttwtk.", ".ktkttktk.", ".kttttttk.", ".kttrrttk.", ".kttttttk.", ".kttttttk.", ".kttttttk.", "..kkkkkk..", "..kk..kk.."];
export const BLINK2 = BLINK.map((r, i) => (i === 3 ? ".kttttttk." : i === 4 ? ".ktkkkktk.".replace("kkkk", "kttk") : r));
/** 선반 오른쪽 단추 */
export const TOOLS = {
  undo: ["...k........", "..kk........", ".kkkkkkkk...", "kkkkkkkkkk..", ".kkkkkkkkk..", "..kk....kkk.", "...k....kkk.", "........kk..", "...kkkkkkk..", "...kkkkk...."],
  pair: ["kkkkk.kkkkk.", "kwwwk.kwwwk.", "kwwwk.kwwwk.", "kwwwk.kwwwk.", "kwwwk.kwwwk.", "kwwwk.kwwwk.", "kwwwk.kwwwk.", "kwwwk.kwwwk.", "kkkkk.kkkkk."],
  bare: ["kkkkkkkkkkkk", "kttttttttttk", "kttttttttttk", "kttttttttttk", "kttttttttttk", "kttttttttttk", "kkkkkkkkkkkk", "....kkkk....", "..kkkkkkkk.."],
  leave: [".....rr.....", ".....rr.....", "..kk.rr.kk..", ".kk..rr..kk.", "kk...rr...kk", "kk........kk", "kk........kk", ".kk......kk.", "..kkkkkkkk..", "....kkkk...."],
};
export const STICKERS = {
  moon: ["..kkkk..", ".kfffk..", "kfffk...", "kffk....", "kffk....", "kfffk.kk", ".kffffk.", "..kkkk.."],
  heart: [".kk..kk.", "krrkkrrk", "krwrrrrk", "krrrrrrk", ".krrrrk.", "..krrk..", "...kk..."],
  tape: ["kkkkkkkk", "kddddddk", "kwkwwkwk", "kwwwwwwk", "kooooook", "kkkkkkkk"],
  cat: ["k.....k.", "kk...kk.", "kokkkok.", "kwoooow.", "kkoookk.", "koorook.", ".koook..", "..kkk..."],
  leaf: ["....kk..", "..kkttk.", ".kttttk.", "kttttk..", "kttkkk..", "kkk.....", "k......."],
  bulb: ["..kkk..", ".kfffk.", "kfwfffk", "kffyffk", ".kfffk.", "..ksk..", "..kkk.."],
};

/* ───── 골목 바탕화면: 화면 한 점 = 2u ───── */
const SKY = [[0, "#0d0f2b", "#1d1f4a"], [5, "#1c1d4c", "#4a3e74"], [7, "#6a76a8", "#f0b48a"], [10, "#8fbccb", "#e9e6cf"], [15, "#86b3c2", "#efe0c0"], [17, "#5b4c8c", "#ee9f62"], [18, "#2f2c62", "#b9606c"], [19, "#141639", "#3d3569"], [24, "#0d0f2b", "#1d1f4a"]];
const hex = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16)), mix = (a, b, t) => hex(a).map((v, i) => Math.round(v + (hex(b)[i] - v) * t)), css = (v) => `rgb(${v})`;
const BAY = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];
function skyAt(h) { let i = 0; while (SKY[i + 1][0] <= h) i++; const [a, b] = [SKY[i], SKY[i + 1]], t = (h - a[0]) / (b[0] - a[0]); return [mix(a[1], b[1], t), mix(a[2], b[2], t)]; }
/** 별자리가 놓일 자리(점 단위). 창의 자리는 이 값의 2배 */
export const skyBox = (vw, vh) => { const port = vh > vw; return { x: Math.round(port ? (vw - STAR.w / 2) / 2 : Math.min(vw - STAR.w / 2 - 14, vw * 0.52)), y: Math.round(port ? Math.max(8, vh * 0.52 - 74) : Math.max(24, (vh - 92 - STAR.h / 2) * 0.5)) }; };
export const wallBox = (vw, vh) => ({ x: Math.round(vw / 2) + 44, y: vh - 14 - 47, w: 48, h: 30 });
const DAYWX = CAL.rain;
export function wallpaper(g, vw, vh, day, hour, lang, frame) {
  const [a, b] = skyAt(hour), nt = hour >= 18 || hour < 6, img = g.createImageData(vw, vh), hz = vh - 40; for (let y = 0; y < vh; y++) for (let x = 0; x < vw; x++) { const t = Math.min(1, y / hz) * 7, f = Math.floor(t), q = (f + (t - f > (BAY[(y & 3) * 4 + (x & 3)] + 0.5) / 16 ? 1 : 0)) / 7, o = (y * vw + x) * 4; for (let k = 0; k < 3; k++) img.data[o + k] = a[k] + (b[k] - a[k]) * q; img.data[o + 3] = 255; } g.putImageData(img, 0, 0);
  const p = px(g), R = lcg(1995), gy = vh - 14, cx = Math.round(vw / 2), night = dark_out(hour), wet = DAYWX.includes(day);
  if (night && !wet) { const s = skyBox(vw, vh); for (const [x, y] of skyStars(day)) { const X = s.x + x / 2, Y = s.y + y / 2; p("#fff3c4", X - 1, Y, 3, 1); p("#fff3c4", X, Y - 1, 1, 3); p("#ffffff", X, Y); } for (let i = 0; i < vw / 9; i++) { const X = Math.floor(R() * vw), Y = Math.floor(R() * hz * 0.7); if (X > s.x - 4 && X < s.x + 104 && Y > s.y - 4 && Y < s.y + 70) continue; p("#8f8fc4", X, Y); } }
  else if (!night && !wet && hour < 18) { const t = (hour - 6) / 12, X = Math.round(vw * (0.12 + t * 0.76)), Y = Math.round(hz * (0.62 - Math.sin(Math.PI * Math.max(0, t)) * 0.46)); for (let y = -5; y <= 5; y++) { const w = Math.floor(Math.sqrt(30 - y * y)); p("#fff0b8", X - w, Y + y, w * 2 + 1); } }
  if (wet) for (let i = 0; i < vw * vh / 260; i++) p(nt ? "#7c84b4" : "#eef4f2", Math.floor(R() * vw), Math.floor(R() * gy), 1, 2);
  const wallC = nt ? ["#3a3158", "#443a5e", "#2f2a4e", "#4d3f5c"] : ["#a48f8a", "#b59d86", "#8d8794", "#c0a78e"], roof = nt ? "#1f1935" : "#5b4a5e", lit = hour >= 17 || hour < 1;
  const house = (x, w, h, c, rf, win) => { p(c, x, gy - h, w, h); for (let i = 0; i < 6; i++) p(roof, x - 3 + i, gy - h - i, w + 6 - i * 2); if (win) for (let k = 0; k < Math.floor(w / 13); k++) for (let j = 0; j < Math.floor((h - 12) / 15); j++) { const on = lit && R() < 0.6; p(roof, x + 5 + k * 13, gy - h + 7 + j * 15, 7, 8); p(on ? "#ffd98a" : nt ? "#252044" : "#dfe6dc", x + 6 + k * 13, gy - h + 8 + j * 15, 5, 6); p(roof, x + 8 + k * 13, gy - h + 8 + j * 15, 1, 6); } };
  for (let s of [-1, 1]) { let x = s < 0 ? cx - 98 : cx + 104; while (s < 0 ? x > -4 : x < vw + 4) { const w = 34 + Math.floor(R() * 26), h = 34 + Math.floor(R() * 34); house(s < 0 ? x - w : x, w, h, wallC[Math.floor(R() * 4)], 0, 1); x += s * (w + 5 + Math.floor(R() * 4)); } }
  /* 달빛비디오 */
  house(cx - 92, 82, 56, nt ? "#54406a" : "#c98f6a"); p(C.ink, cx - 88, gy - 54, 74, 18); p(lit ? "#ffcf5c" : "#d8a94a", cx - 87, gy - 53, 72, 16); g.fillStyle = C.ink; g.font = FONT(12, !lang); g.textBaseline = "alphabetic"; g.textAlign = "center"; g.fillText(["달빛비디오", "MOONLIGHT"][lang], cx - 51, gy - 40, 70); g.textAlign = "left";
  p(C.ink, cx - 86, gy - 33, 48, 25); p(lit ? "#ffe3a0" : "#b9ccd0", cx - 85, gy - 32, 46, 23); for (let j = 0; j < 2; j++) for (let k = 0; k < 14; k++) p(["#cf4f38", "#2f8078", "#4a3560", "#e0a62b", "#5f93b4"][Math.floor(R() * 5)], cx - 83 + k * 3, gy - 29 + j * 11, 2, 8); p(C.ink, cx - 85, gy - 21, 46, 1); p(C.ink, cx - 32, gy - 32, 16, 32); p(lit ? "#f4bf6a" : "#8a6a5a", cx - 31, gy - 31, 14, 31); p(C.ink, cx - 20, gy - 16, 1, 3);
  /* 하얀세탁: 옆벽이 하얗다 */
  house(cx + 2, 98, 56, nt ? "#5d5a78" : "#d9d5c8"); p(nt ? (night ? "#c9c8dc" : "#b9b4c8") : "#fffdf4", cx + 40, gy - 53, 58, 53); p(C.ink, cx + 5, gy - 54, 32, 18); p("#e9f1ee", cx + 6, gy - 53, 30, 16); g.fillStyle = "#2f8078"; g.font = FONT(12, !lang); g.textAlign = "center"; g.fillText(["하얀", "WASH"][lang], cx + 21, gy - 40, 28); g.textAlign = "left"; p(C.ink, cx + 7, gy - 30, 12, 30); p(lit ? "#f4bf6a" : "#7f8f90", cx + 8, gy - 29, 10, 29); p(C.ink, cx + 23, gy - 28, 13, 14); p(lit ? "#ffe3a0" : "#b9ccd0", cx + 24, gy - 27, 11, 12); p("#8a93b0", cx + 26, gy - 24, 7, 7); p("#dfe9ee", cx + 28, gy - 22, 3, 3);
  if (frame) { const w = wallBox(vw, vh); p("#fff6da", w.x - 1, w.y - 1, w.w + 2, w.h + 2); g.imageSmoothingEnabled = false; g.drawImage(frame, w.x, w.y, w.w, w.h); const kx = cx + 2; for (let i = 0; i < 16; i++) { const X = Math.round(kx - 36 + i * 8 + (i % 3)), H = 5 + (i * 7) % 4; p(C.ink, X, gy + 1 - H, 5, H + 4); p(["#6a5a86", "#7a4a58", "#3f6a72"][i % 3], X + 1, gy + 5 - H, 3, H); } }
  /* 가로등, 전봇대, 고양이 */
  const lx = cx - 5; p(C.ink, lx, gy - 46, 1, 46); p(C.ink, lx - 3, gy - 47, 7, 2); if (lit) { p("#ffe9a0", lx - 2, gy - 45, 5, 2); g.fillStyle = "rgba(255,226,140,.16)"; g.beginPath(); g.moveTo(lx, gy - 45); g.lineTo(lx - 20, gy); g.lineTo(lx + 20, gy); g.fill(); }
  const tx = cx - 104; p(roof, tx, gy - 88, 2, 88); p(roof, tx - 8, gy - 82, 18, 1); p(roof, tx - 5, gy - 77, 12, 1); for (let x = 0; x < vw; x++) { const t = (x - tx) / 150; p(roof, x, Math.round(gy - 81 + 9 * (1 - (2 * (t - Math.floor(t)) - 1) ** 2))); }
  p(nt ? "#241d3c" : "#8d7f78", 0, gy, vw, 14); p(nt ? "#352b52" : "#a7968a", 0, gy, vw, 2); if (day >= 3) for (let i = 0; i < vw / 5; i++) p(nt ? "#8d8cb8" : "#f6f6ee", Math.floor(R() * vw), gy + 3 + Math.floor(R() * 10), 2 + Math.floor(R() * 5), 1);
}
/** 필름 여덟 장(48×30점). 마지막 한 장은 빈 필름 */
export function film(i, mine) {
  const c = make(48, 30), g = c.getContext("2d"), p = px(g); p("#191a45", 0, 0, 48, 30); const R = lcg(77), many = [6, 6, 6, 6, 40, 70, 90][i] ?? 0; if (i === 7) { if (mine) { g.imageSmoothingEnabled = false; g.drawImage(mine, 0, 0, 48, 30); } else { p("#fff6da", 0, 0, 48, 30); for (let x = 2; x < 46; x += 4) { p("#d9c9a0", x, 2, 2, 1); p("#d9c9a0", x, 27, 2, 1); } } return c; }
  for (let k = 0; k < many; k++) p(k % 4 ? "#8f8fc4" : "#fff3c4", Math.floor(R() * 48), Math.floor(R() * 20)); const moon = (x, y, r) => { for (let q = -r; q <= r; q++) { const w = Math.floor(Math.sqrt(r * r - q * q)); p("#ffe9a0", x - w, y + q, w * 2 + 1); } p("#f0cf74", x - 2, y - 2, 2, 2); p("#f0cf74", x + 2, y + 1, 2, 1); }; if (i !== 3) moon(38, 8, 5);
  const roofs = (lit) => { p("#3b2a55", 0, 23, 48, 7); for (let k = 0; k < 4; k++) { const x = k * 13 - 2; for (let j = 0; j < 4; j++) p("#5a3f6e", x + j, 23 - j, 12 - j * 2); p(lit ? "#ffd98a" : "#2a2044", x + 4, 25, 3, 3); } }, star = (x, y) => bits(g, BIG, 1, x, y), rac = (x, y, f) => { bits(g, TAIL, 1, x + (f ? -3 : 12), y + 6, f); bits(g, RACCOON, 1, x, y, f); };
  if (i === 0) { roofs(0); rac(6, 9); star(20, 15); } else if (i === 1) { roofs(0); rac(12, 7); star(25, 8); } else if (i === 2) { roofs(0); for (let y = 6; y < 24; y += 3) p("#c9b894", 29, y, 8); p("#c9b894", 28, 4, 1, 20); p("#c9b894", 37, 4, 1, 20); rac(26, 9); star(38, 13); } else if (i === 3) { moon(24, 20, 16); rac(12, 6); star(27, 3); } else if (i === 4) { roofs(0); star(20, 3); rac(17, 12); } else if (i === 5) { roofs(1); star(20, 2); rac(4, 9); } else if (i === 6) { roofs(1); star(20, 1); rac(8, 9); bits(g, ["ff.ff", "fffff", ".fff.", "..f.."], 1, 33, 15); }
  return c;
}
/** 셀(비치는 필름) 네 장: 뒤에서부터 달, 지붕, 너구리, 별. 48×30점 */
export function cel(i) {
  const c = make(48, 30), g = c.getContext("2d"), p = px(g);
  if (i === 0) { p("#191a45", 0, 0, 48, 30); const R = lcg(5); for (let k = 0; k < 26; k++) p("#8f8fc4", Math.floor(R() * 48), Math.floor(R() * 26)); for (let q = -10; q <= 10; q++) { const w = Math.floor(Math.sqrt(104 - q * q)); p("#ffe9a0", 25 - w, 13 + q, w * 2 + 1); } p("#f0cf74", 20, 9, 4, 3); p("#f0cf74", 28, 15, 3, 2); }
  if (i === 1) { p("#3b2a55", 0, 22, 48, 8); for (let k = 0; k < 4; k++) { const x = k * 13 - 2; for (let j = 0; j < 5; j++) p("#5a3f6e", x + j, 22 - j, 12 - j * 2); p("#ffd98a", x + 4, 25, 3, 3); } p("#5a3f6e", 40, 11, 5, 9); p("#7a5a8e", 39, 10, 7, 2); }
  if (i === 2) { bits(g, TAIL, 1, 30, 15); bits(g, RACCOON, 1, 18, 9); }
  if (i === 3) { p(C.ink, 18, 21, 14, 8); p("#fff6da", 19, 22, 12, 6); for (let k = 0; k < 6; k++) { p("#c9b894", 19 + k, 22 + Math.floor(k / 2)); p("#c9b894", 30 - k, 22 + Math.floor(k / 2)); } p(C.red, 24, 24, 2, 2); bits(g, BIG, 1, 33, 5); }
  return c;
}

/* ───── 비치는 종이들. g는 1u = 1로 맞춰져 있다 ───── */
let SH = {};
export function noise(l) { if (SH[l]) return SH[l]; const c = make(TV.cols, TV.rows), g = c.getContext("2d", { willReadFrequently: true }); g.fillStyle = "#fff"; g.fillRect(0, 0, 80, 50); g.fillStyle = "#000"; g.font = FONT(12, 1); g.textBaseline = "top"; TV.n[l].forEach((t, i) => { const w = Math.min(78, g.measureText(t).width); g.fillText(t, Math.round((80 - w) / 2), 5 + i * 15, 78); }); /* 열쇠 */ [[30, 38, 7, 7], [37, 40, 14, 3], [44, 43, 2, 3], [48, 43, 3, 4]].forEach((r) => g.fillRect(...r)); g.fillStyle = "#fff"; g.fillRect(32, 40, 3, 3); const d = g.getImageData(0, 0, 80, 50).data, m = Array.from({ length: 4000 }, (_, i) => (d[i * 4] < 140 ? 1 : 0)); const [a, b] = shares(m); return (SH[l] = { m, a, b }); }
export const resetNoise = () => (SH = {});
function dots(g, s, col) { g.fillStyle = col; const q = 1.5; s.forEach((p, i) => { const x = (i % 80) * 3, y = Math.floor(i / 80) * 3; g.fillRect(x + (p ? q : 0), y, q, q); g.fillRect(x + (p ? 0 : q), y + q, q, q); }); }
export const D = {
  tv(g, l) { g.fillStyle = "#f3ead3"; g.fillRect(0, 0, 240, 150); dots(g, noise(l).a, "#33264a"); },
  carbon(g, l) { g.fillStyle = "rgba(95,147,180,.16)"; g.fillRect(0, 0, 240, 150); dots(g, noise(l).b, "#33264a"); },
  /** 붙은 뒤: 잡음은 흐려지고 글자만 또렷 */
  clear(g, l) { g.fillStyle = "#f3ead3"; g.fillRect(0, 0, 240, 150); const m = noise(l).m; m.forEach((v, i) => { g.fillStyle = v ? "#33264a" : (i * 7919) % 5 ? "#f3ead3" : "#e6dabd"; g.fillRect((i % 80) * 3, Math.floor(i / 80) * 3, 3.05, 3.05); }); },
  piece(g, l, i) { const P = PIECES[i], r = i % 2, b = i > 1; g.save(); g.translate(-P.x, -P.y); g.beginPath(); const pts = []; for (let y = 0; y <= 150; y += 2) pts.push([cutX(y), y]); const hy = []; for (let x = 0; x <= 232; x += 2) hy.push([x, cutY(x)]); const clipV = () => { g.beginPath(); g.moveTo(r ? 232 : 0, 0); pts.forEach((q) => g.lineTo(...q)); g.lineTo(r ? 232 : 0, 150); g.closePath(); g.clip(); }, clipH = () => { g.beginPath(); g.moveTo(0, b ? 150 : 0); hy.forEach((q) => g.lineTo(...q)); g.lineTo(232, b ? 150 : 0); g.closePath(); g.clip(); }; clipV(); clipH(); g.fillStyle = "#fff8e2"; g.fillRect(0, 0, 232, 150); g.fillStyle = "#e9d9b4"; for (let y = 29; y < 150; y += 19) g.fillRect(8, y, 216, 1); g.fillStyle = "#37508a"; g.font = FONT(12); g.textBaseline = "alphabetic"; NOTE.t[l].forEach((t, k) => g.fillText(t, 14, 25 + k * 19, 208)); g.lineWidth = 2.4; g.strokeStyle = "#c7b48a"; g.beginPath(); pts.forEach((q, k) => (k ? g.lineTo(...q) : g.moveTo(...q))); g.stroke(); g.beginPath(); hy.forEach((q, k) => (k ? g.lineTo(...q) : g.moveTo(...q))); g.stroke(); g.restore(); },
  ledger(g, l, right, T, hi) { const L = LEDGER, y0 = right ? 0 : L.dy, x0 = right ? L.B - 6 : 0; g.save(); g.translate(-x0, -y0); g.beginPath(); g.moveTo(right ? 300 : 0, -10); for (let y = -10; y <= 230; y += 1) g.lineTo(zig(y), y); g.lineTo(right ? 300 : 0, 230); g.closePath(); g.clip(); g.fillStyle = "#fdf7e6"; g.fillRect(0, -10, 300, 250); if (hi) { g.fillStyle = "#ffe9a0"; for (const k of L.cut) g.fillRect(0, L.top + k * L.row - 14, 300, L.row); } g.fillStyle = "#bcd3d6"; for (let k = 0; k < 11; k++) g.fillRect(0, L.top + k * L.row + 5, 300, 1); g.fillStyle = "#dd8f7f"; g.fillRect(28, 0, 1, 230); g.fillStyle = C.ink; g.font = FONT(12); g.textBaseline = "alphabetic"; for (let k = 0; k < 10; k++) { const y = L.top + k * L.row; if (!right && L.who[k]) { g.fillText(String(L.day[k]), 9, y); g.fillText(L.who[k][l], 36, y, 62); } if (right && L.what[k]) { g.fillStyle = C.ink; g.fillText(L.what[k][l], 114, y, L.cut.includes(k) ? 96 : 130); if (L.cut.includes(k)) { g.fillStyle = C.red; g.fillText(T, 213, y, 34); } } } g.strokeStyle = "#c7b48a"; g.lineWidth = 2; g.beginPath(); for (let y = -10; y <= 230; y++) g.lineTo(zig(y), y); g.stroke(); g.restore(); },
  cal(g, l, kind, T) { const base = kind === "shop"; if (base) { g.fillStyle = "#fdf7e6"; g.fillRect(0, 0, 252, 196); g.fillStyle = C.plum; g.fillRect(0, 0, 252, 13); } else { g.fillStyle = kind === "rain" ? "rgba(95,147,180,.13)" : "rgba(47,128,120,.11)"; g.fillRect(0, 0, 252, 196); } g.textBaseline = "alphabetic"; g.font = FONT(12, base);
    if (base) { g.fillStyle = "#fff"; g.fillText(T.mon, 6, 11); g.fillStyle = C.ink; [...T.wk].forEach((w, i) => g.fillText(w, i * 36 + 13, 24)); g.fillStyle = "#d9c9a0"; for (let c = 0; c <= 7; c++) g.fillRect(c * 36 - (c === 7 ? 1 : 0), 26, 1, 170); for (let r = 0; r <= 6; r++) g.fillRect(0, 26 + r * 28, 252, 1); }
    const box = (d) => { const k = d - 1 + CAL.first; return [(k % 7) * 36, 26 + Math.floor(k / 7) * 28]; }; for (const d of CAL[kind]) { const [x, y] = box(d); g.save(); g.beginPath(); g.rect(x + 2, y + 2, 33, 25); g.clip(); g.strokeStyle = { shop: C.plum, laundry: C.teal, rain: "#4a7fa8" }[kind]; g.globalAlpha = 0.72; g.lineWidth = 2; for (let k = -30; k < 60; k += 7) { g.beginPath(); if (kind === "rain") { g.moveTo(x + k + 8, y); g.lineTo(x + k + 8, y + 28); } else if (kind === "shop") { g.moveTo(x + k, y + 28); g.lineTo(x + k + 28, y); } else { g.moveTo(x + k, y); g.lineTo(x + k + 28, y + 28); } g.stroke(); } g.restore(); }
    if (base) { g.fillStyle = C.ink; g.font = FONT(12, 1); for (let d = 1; d <= 31; d++) { const [x, y] = box(d); g.fillStyle = "#fdf7e6"; g.fillRect(x + 2, y + 2, d > 9 ? 17 : 10, 12); g.fillStyle = C.ink; g.fillText(String(d), x + 4, y + 12); } } g.font = FONT(12, 1); const nm = { shop: T.calN, laundry: T.calLN, rain: T.calRN }[kind], ox = { shop: 170, laundry: 6, rain: 98 }[kind]; g.fillStyle = base ? "#fff" : kind === "rain" ? "#2f6288" : "#1f665f"; if (base) g.fillText(nm, ox, 11, 78); else { const [bx, by] = [ox, 178]; g.fillStyle = "rgba(255,250,240,.85)"; g.fillRect(bx + 32, by, 80, 15); g.fillStyle = kind === "rain" ? "#2f6288" : "#1f665f"; g.fillText(nm, bx + 36, by + 12, 74); }
    g.strokeStyle = C.ink; g.lineWidth = 1; if (!base) for (const [x, y] of [[4, 4], [248, 4], [4, 192], [248, 192]]) { g.beginPath(); g.arc(x, y, 2.5, 0, 7); g.stroke(); } },
  news(g, l, hi) { const N = NEWS[l], [cw, ch] = N.cell, W = N.cols * cw + NEWS_PAD * 2, R = wrap(N.text, N.cols), h = holes(l); g.fillStyle = "#f2ecda"; g.fillRect(0, 0, W, 260); g.fillStyle = C.ink; g.font = FONT(12, 1); g.textBaseline = "alphabetic"; g.fillText(N.head, NEWS_PAD, 17); g.fillRect(NEWS_PAD, 22, W - NEWS_PAD * 2, 2); g.font = FONT(12); g.textAlign = "center"; R.forEach((r, y) => [...r].forEach((c, x) => { if (hi && !h.at.some((p) => p[0] + h.x0 === x && p[1] + h.y0 === y)) g.globalAlpha = 0.25; g.fillText(c, NEWS_PAD + (x + 0.5) * cw, NEWS_TOP + (y + 0.5) * ch + 5); g.globalAlpha = 1; })); g.textAlign = "left"; corner(g, NEWS_PAD + h.x0 * cw, NEWS_TOP + h.y0 * ch, h.w * cw, h.h * ch, C.red); },
  grille(g, l) { const N = NEWS[l], [cw, ch] = N.cell, h = holes(l), W = h.w * cw, H = h.h * ch; g.fillStyle = "#d9a45c"; g.fillRect(0, 0, W, H); g.fillStyle = "#c98f45"; for (let y = 4; y < H; y += 7) g.fillRect(0, y, W, 1); for (const [x, y] of h.at) { g.clearRect(x * cw + 1, y * ch + 2, cw - 2, ch - 4); g.strokeStyle = C.ink; g.lineWidth = 1.5; g.strokeRect(x * cw + 1, y * ch + 2, cw - 2, ch - 4); } corner(g, 0, 0, W, H, C.red); },
  star(g, l, done) { g.fillStyle = done ? "rgba(255,240,180,.14)" : "rgba(170,190,230,.17)"; g.fillRect(0, 0, 200, 132); g.strokeStyle = done ? "#ffe9a0" : "#d5dcf5"; g.lineWidth = 1.5; g.setLineDash(done ? [] : [4, 3]); for (const [a, b] of STAR.l) { const [p, q] = [STAR.p[a], STAR.p[b]], L = Math.hypot(q[0] - p[0], q[1] - p[1]), u = [(q[0] - p[0]) / L * 7, (q[1] - p[1]) / L * 7]; g.beginPath(); g.moveTo(p[0] + u[0], p[1] + u[1]); g.lineTo(q[0] - u[0], q[1] - u[1]); g.stroke(); } g.setLineDash([]); g.lineWidth = 2; for (const [x, y] of STAR.p) { g.beginPath(); g.arc(x + 1, y + 1, 6.5, 0, 7); g.stroke(); } },
};
function corner(g, x, y, w, h, c) { g.fillStyle = c; for (const [X, Y, a, b] of [[x, y, 1, 1], [x + w, y, -1, 1], [x, y + h, 1, -1], [x + w, y + h, -1, -1]]) { g.fillRect(Math.min(X, X + a * 9), Math.min(Y, Y + b * 2.5), 9, 2.5); g.fillRect(Math.min(X, X + a * 2.5), Math.min(Y, Y + b * 9), 2.5, 9); } }
/** 쉬는 화면의 상자: read면 셀로판 너머로 읽힌 모습 */
const CAP = [["달", "MOON"], ["지붕", "ROOF"], ["너구리", "RACCOON"], ["별", "STAR"]];
export function tapeBox(g, i, l, read) { const w = SAVER.w, h = SAVER.h; g.fillStyle = C.ink; g.fillRect(0, 0, w, h); g.fillStyle = ["#7a4a58", "#3f6a72", "#6a5a86", "#8a6a3a"][i]; g.fillRect(2, 2, w - 4, h - 4); g.fillStyle = read ? "#fff6da" : "#b8aca0"; g.fillRect(5, 6, w - 10, 18); if (read) { g.fillStyle = C.ink; g.font = FONT(12, 1); g.textAlign = "center"; g.textBaseline = "alphabetic"; g.fillText(`${i + 1} ${CAP[i][l]}`, w / 2, 19, w - 14); g.textAlign = "left"; } else { g.fillStyle = "#a3978c"; for (let k = 0; k < 5; k++) g.fillRect(9 + k * 9, 12 + (k % 2) * 3, 6, 3); } g.fillStyle = C.ink; g.fillRect(8, 28, 8, 5); g.fillRect(w - 16, 28, 8, 5); }
