// Timeline of the Einstein short (#10, "Yang Diremehkan, Ternyata…"): shots timed to audio/words.json
// (146 words, 64.98 s; TOTAL = floor(64.975 * 30) = 1949 per the build brief).
// Camera grammar from the bridge template: continuous slow push-ins; symmetric ease-in-out glides ~23 f;
// big reframes are cuts; impacts are 7-frame kicks that flip sign every frame; no hand-held float.
// Year shown on screen: 1952 (the offer year, STUDY.md §a.2).
// Setting: Einstein's Princeton study, 1952 — built as a room set inside the town square
// (world coords, ground y = D0 = 6): desk [0.5, D0, 52.8], blackboard [-3.5, D0, 54.9],
// window [3.8, D0, 54.9]; room x -5.5..5.5, z 43..55 (clear of the street houses at |x| >= 6).
export const FPS = 30;
export const TOTAL = 1949; // floor(64.975 * 30); mix.wav 64.975 s
export const D0 = 6.0; // ground height (m) — MUST be declared before DESK etc. below (TDZ: const used before declaration throws at module load)
export const DESK: V3 = [0.5, D0, 52.8];
export const AT_DESK: V3 = [0.5, D0, 51.7];
export const AT_BOARD: V3 = [-3.5, D0, 53.9];
export const AT_WINDOW: V3 = [3.8, D0, 53.9];
export const CHAIR: V3 = [0.5, D0, 51.3];
export const HALF = 27;
export const FILES = [-1.65, -0.55, 0.55, 1.65];
export const ROW_GAP = 1.3;
export const COUNT = 74;
export const PARK: V3 = [70, D0, -75];
export const FIELD: V3 = [180, D0, 70]; // potato field centre
export const GATE: V3 = [150, D0, 48]; // field gate + PARIS sign
export const SQUARE: V3 = [0, D0, 44]; // town square
export type V3 = [number, number, number];

export const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
export const smooth = (x: number) => { const u = clamp01(x); return u * u * (3 - 2 * u); };
export const easeOut = (u: number) => 1 - (1 - clamp01(u)) ** 4;
const lin = (pts: [number, number][], x: number) => {
  if (x <= pts[0][0]) return pts[0][1];
  for (let i = 1; i < pts.length; i++) if (x <= pts[i][0]) {
    const [x0, y0] = pts[i - 1], [x1, y1] = pts[i];
    return y0 + ((y1 - y0) * (x - x0)) / (x1 - x0);
  }
  return pts[pts.length - 1][1];
};

// ---------------- story physics (kept from the bridge template; potato uses no deck physics) ----------------
export const front = (tau: number) => 26 - 1.6 * (tau - 4.4);
export const marchPhase = (tau: number) => ((tau % 1) + 1) % 1;
export const SNAP = 55.66; // "dijarah!" — the field is found empty; also the impact kick time
export const DROP0 = 36.35, DROP1 = 36.95;
export const amp = (tau: number) =>
  lin([[14.85, 0], [17.8, 0.07], [21.4, 0.13], [27.4, 0.26], [33.0, 0.46], [SNAP, 0.55], [SNAP + 0.35, 0.0]], tau);
export const stomp = (tau: number) => lin([[21.4, 1.0], [27.4, 1.35], [33, 1.5]], tau);
export const shapeZ = (z: number) => (Math.abs(z) < HALF ? Math.cos((Math.PI * z) / (2 * HALF)) : 0);
export const dropW = (z: number) => smooth((20 - z) / 26);
export const dropU = (tau: number) => (tau < DROP0 ? 0 : Math.min(1, ((tau - DROP0) / (DROP1 - DROP0)) ** 2));
export const DROP_H = 6.6;

export type BridgeState = { bounce: number; drop: number; snap: number; collapsed: boolean };
export const deckY = (z: number, b: BridgeState) => D0 + b.bounce * shapeZ(z) - b.drop * DROP_H * dropW(z);

// ---------------- shots (frames from words.json; see STUDY-KENTANG.md §4) ----------------
export type Light = "day" | "golden" | "night";
export type Crowd = "field" | "square" | "garden" | "nightfield" | "none";
export type ShotDef = { id: number; a: number; b: number; light: Light; crowd: Crowd; tau: (t: number) => number; towns?: boolean };
export const SHOTS: ShotDef[] = [
  { id: 1, a: 0, b: 129, light: "golden", crowd: "square", tau: (t) => t }, // HOOK: golden study, Einstein at desk, letter in hand
  { id: 2, a: 129, b: 280, light: "day", crowd: "square", tau: (t) => t }, // 1952: flash -> year card, Einstein at the window, somber
  { id: 3, a: 280, b: 628, light: "day", crowd: "square", tau: (t) => t }, // PEMERINTAH: desk, reads the offer letter (CU letter)
  { id: 4, a: 628, b: 809, light: "golden", crowd: "square", tau: (t) => t }, // NAMA: "Albert Einstein" + letter dated 17 November
  { id: 5, a: 809, b: 1014, light: "day", crowd: "square", tau: (t) => t }, // SEREMONIAL: wide study, the job is head of state
  { id: 6, a: 1014, b: 1146, light: "day", crowd: "square", tau: (t) => t }, // JAWABAN: Einstein writes his reply at the desk
  { id: 7, a: 1146, b: 1589, light: "day", crowd: "square", tau: (t) => t }, // PENOLAKAN: at the blackboard — objective matters, not people
  { id: 8, a: 1589, b: 1714, light: "golden", crowd: "square", tau: (t) => t }, // BUKAN ISRAEL: golden window, he refused the job, not Israel
  { id: 9, a: 1714, b: 1816, light: "day", crowd: "square", tau: (t) => t }, // BEN-ZVI: the chair + name card on the desk
  { id: 10, a: 1816, b: TOTAL, light: "golden", crowd: "square", tau: (t) => t }, // TWIST: golden wide, Einstein laughs — he knows what he cannot do
];
/** crossfades (frames) at place/time changes; a white 4-frame flash at the start of shot 2 (the 1952 card) */
export const XFADE: Record<number, number> = { 2: 8, 4: 8, 6: 8, 8: 8, 9: 8, 10: 8 };
export const FLASH_AT = 129; // start of shot 2 (the 1952 year card)

export const shotAt = (f: number) => SHOTS.find((s) => f >= s.a && f < s.b) ?? SHOTS[SHOTS.length - 1];
/** layers to draw at frame f: base shot, plus the next shot fading in during a crossfade */
export const layersAt = (f: number): { id: number; alpha: number }[] => {
  for (const s of SHOTS) {
    const x = XFADE[s.id];
    if (x && f >= s.a - x / 2 && f < s.a + x / 2) return [{ id: s.id - 1, alpha: 1 }, { id: s.id, alpha: (f - (s.a - x / 2) + 1) / (x + 1) }];
  }
  return [{ id: shotAt(f).id, alpha: 1 }];
};

/** Einstein world is static: no deck bounce, no collapse, no snap */
export const bridgeState = (id: number, t: number): BridgeState => ({ bounce: 0, drop: 0, snap: 0, collapsed: false });

// ---------------- camera ----------------
export type Cam = { pos: V3; look: V3; fov: number; roll: number };
type Shot = Partial<Cam> & { pos: V3; look: V3 };
type Key = { f: number; dur?: number; cut?: boolean; s: (f: number) => Shot };
/** reference camera ease: symmetric smootherstep (attack = release, ~10 f each on a 23 f move) */
export const glide = (u: number) => { const x = clamp01(u); return x * x * x * (x * (6 * x - 15) + 10); };
const mix = (a: Cam, b: Cam, k: number): Cam => ({
  pos: a.pos.map((v, i) => v + (b.pos[i] - v) * k) as V3, look: a.look.map((v, i) => v + (b.look[i] - v) * k) as V3,
  fov: a.fov + (b.fov - a.fov) * k, roll: a.roll + (b.roll - a.roll) * k,
});
const full = (c: Shot): Cam => ({ fov: 40, roll: 0, ...c });
const run = (keys: Key[], f: number) => {
  let cur = full(keys[0].s(f));
  for (let i = 1; i < keys.length; i++) {
    const k = keys[i];
    if (f < k.f) break;
    cur = k.cut ? full(k.s(f)) : mix(cur, full(k.s(f)), glide((f - k.f) / (k.dur ?? 24)));
  }
  return cur;
};
const T = (f: number) => f / FPS;
const Fz = (id: number, f: number) => front(SHOTS[id - 1].tau(T(f)));
/** push-in factor since f0: the subject grows ~rate per frame; `punch` raises it (with 8 f soft edges) for the first n frames */
const pushK = (f: number, f0: number, rate: number, punch = 0, n = 35) => {
  const x = Math.max(0, f - f0);
  let s = rate * x;
  if (punch > rate) for (let i = 0; i < Math.min(x, n); i++) s += (punch - rate) * Math.max(0, Math.min(1, (i + 0.5) / 8, (n - i - 0.5) / 8));
  return Math.exp(-s);
};
/** dolly push: camera slides toward the look point by factor k */
const dolly = (pos: V3, look: V3, k: number, rest: Partial<Cam> = {}): Shot =>
  ({ pos: [look[0] + (pos[0] - look[0]) * k, look[1] + (pos[1] - look[1]) * k, look[2] + (pos[2] - look[2]) * k], look, ...rest });
/** zoom push (camera stays put, for lenses next to walls/houses): tan(fov/2) shrinks by k */
const zoom = (pos: V3, look: V3, fov: number, k: number, rest: Partial<Cam> = {}): Shot =>
  ({ pos, look, fov: (360 / Math.PI) * Math.atan(Math.tan((fov * Math.PI) / 360) * k), ...rest });
/** a roll-only move on top of an existing framing */
const rolled = (s: (f: number) => Shot, roll: number) => (f: number): Shot => ({ ...s(f), roll });

// near-left anchorage where the bolt lives (kept for world.ts; inert in the Einstein world)
export const ANCHOR: V3 = [-2.7, D0 + 0.62, -37];
export const snapEnd = (snap: number): V3 => {
  const u = easeOut(snap);
  return [ANCHOR[0] - 0.6 * u, ANCHOR[1] + 5.5 * u - 2.0 * u * u, ANCHOR[2] + 4.5 * u];
};

// ---- framings (f -> camera); each pushes in from the frame its key starts ----
// All cameras live inside the study (z 44..51, looking +z at the desk / blackboard / window).
// shot 1 (hook, golden study): wide of Einstein at the desk -> MS
const S1a = (f: number) => dolly([0, D0 + 2.8, 44.2], [0.5, D0 + 1.5, 52.5], pushK(f, 0, 0.002), { fov: 46 });
const S1b = (f: number) => dolly([0.5, D0 + 2.0, 47.5], [0.5, D0 + 1.7, 51.7], pushK(f, 60, 0.002), { fov: 40 });
// shot 2 (1952, window): Einstein at the window, head bowed -> CU
const S2a = (f: number) => dolly([2.2, D0 + 2.2, 47.5], [3.8, D0 + 1.7, 53.9], pushK(f, 129, 0.002), { fov: 40 });
const S2b = (f: number) => dolly([3.2, D0 + 1.9, 50.5], [3.8, D0 + 1.75, 53.9], pushK(f, 200, 0.0025), { fov: 34 });
// shot 3 (offer letter): desk MS -> letter CU ("Tawarannya disampaikan") -> Einstein CU reading
const S3a = (f: number) => dolly([-1.5, D0 + 2.2, 47.0], [0.5, D0 + 1.5, 52.2], pushK(f, 280, 0.002), { fov: 42 });
const S3b = (f: number) => dolly([0.5, D0 + 1.9, 49.5], [0.5, D0 + 1.1, 52.6], pushK(f, 420, 0.002), { fov: 36 });
const S3c = (f: number) => dolly([0.5, D0 + 1.9, 49.8], [0.5, D0 + 1.8, 51.7], pushK(f, 520, 0.0025), { fov: 34 });
// shot 4 (name + 17 November): desk MS -> letter CU with the date
const S4a = (f: number) => dolly([0, D0 + 2.0, 48.5], [0.5, D0 + 1.6, 52.0], pushK(f, 628, 0.002), { fov: 40 });
const S4b = (f: number) => dolly([0.5, D0 + 1.6, 50.2], [0.5, D0 + 1.05, 52.8], pushK(f, 720, 0.002), { fov: 36 });
// shot 5 (ceremonial): high wide of the study -> MS Einstein
const S5a = (f: number) => dolly([0, D0 + 3.0, 44.0], [0.5, D0 + 1.6, 52.5], pushK(f, 809, 0.0016), { fov: 46 });
const S5b = (f: number) => dolly([-0.5, D0 + 2.0, 48.0], [0.5, D0 + 1.7, 51.7], pushK(f, 900, 0.002), { fov: 38 });
// shot 6 (the reply): writing CU at the desk -> Einstein CU
const S6a = (f: number) => dolly([1.8, D0 + 1.8, 49.8], [0.5, D0 + 1.2, 52.5], pushK(f, 1014, 0.002), { fov: 36 });
const S6b = (f: number) => dolly([0.5, D0 + 1.9, 49.6], [0.5, D0 + 1.8, 51.7], pushK(f, 1080, 0.0025), { fov: 34 });
// shot 7 (the refusal): blackboard wide -> Einstein at the board CU -> turn to camera (cuts on "objektif" / "manusia")
const S7a = (f: number) => dolly([-1.5, D0 + 2.4, 47.5], [-3.5, D0 + 1.9, 54.5], pushK(f, 1146, 0.002), { fov: 42 });
const S7b = (f: number) => dolly([-2.5, D0 + 1.9, 50.5], [-3.5, D0 + 1.8, 53.9], pushK(f, 1300, 0.0025), { fov: 34 });
const S7c = (f: number) => dolly([-1.0, D0 + 1.9, 50.0], [-2.0, D0 + 1.7, 53.0], pushK(f, 1450, 0.002), { fov: 36 });
// shot 8 (not Israel): golden window wide -> CU, small smile
const S8a = (f: number) => dolly([2.0, D0 + 2.2, 48.0], [3.8, D0 + 1.7, 53.9], pushK(f, 1589, 0.002), { fov: 40 });
const S8b = (f: number) => dolly([3.0, D0 + 1.9, 50.8], [3.8, D0 + 1.75, 53.9], pushK(f, 1650, 0.0025), { fov: 34 });
// shot 9 (Ben-Zvi): desk + chair wide -> name card CU on the desk
const S9a = (f: number) => dolly([0, D0 + 2.2, 47.5], [0.5, D0 + 1.3, 52.5], pushK(f, 1714, 0.002), { fov: 42 });
const S9b = (f: number) => dolly([0.5, D0 + 1.7, 50.0], [0.5, D0 + 1.05, 52.8], pushK(f, 1760, 0.002), { fov: 34 });
// shot 10 (twist): high golden wide of the study, Einstein laughing at the desk
const S10a = (f: number) => dolly([0, D0 + 3.2, 44.0], [0.5, D0 + 1.5, 52.5], pushK(f, 1816, 0.0016), { fov: 46 });

const CAMS: Record<number, Key[]> = {
  1: [
    { f: 0, s: S1a },
    { f: 60, dur: 30, s: S1b },
  ],
  2: [
    { f: 129, s: S2a },
    { f: 200, dur: 24, s: S2b },
  ],
  3: [
    { f: 280, s: S3a },
    { f: 420, dur: 20, s: S3b },
    { f: 520, dur: 20, s: S3c },
  ],
  4: [
    { f: 628, s: S4a },
    { f: 720, dur: 24, s: S4b },
  ],
  5: [
    { f: 809, s: S5a },
    { f: 900, dur: 24, s: S5b },
  ],
  6: [
    { f: 1014, s: S6a },
    { f: 1080, dur: 20, s: S6b },
  ],
  7: [
    { f: 1146, s: S7a },
    { f: 1300, cut: true, s: S7b }, // cut on "objektif"
    { f: 1450, cut: true, s: S7c }, // cut on "manusia"
  ],
  8: [
    { f: 1589, s: S8a },
    { f: 1650, dur: 24, s: S8b },
  ],
  9: [
    { f: 1714, s: S9a },
    { f: 1760, dur: 20, s: S9b },
  ],
  10: [{ f: 1816, s: S10a }],
};

// impact kicks: the image offset flips sign every frame, decays to 0 in 7 f; they start on the first frame
// at/after the event. Two kicks: "ditolak" in the hook (1.30 s) and "TERNYATA" in the twist (62.32 s).
const KICKS: [number, number][] = [[1.3, 0.9], [62.32, 1.2]];
export const kickAt = (t: number) => {
  let a = 0;
  for (const [t0, g] of KICKS) {
    const n = Math.floor((t - t0) * FPS + 1e-6);
    if (n >= 0 && n < 7) a += g * (n % 2 ? -1 : 1) * (1 - n / 7) ** 1.5;
  }
  return a;
};
export const camAt = (id: number, f: number): Cam => {
  const c = run(CAMS[id], f), a = kickAt(T(f));
  if (!a) return c;
  const d: V3 = [c.look[0] - c.pos[0], c.look[1] - c.pos[1], c.look[2] - c.pos[2]];
  const L = Math.hypot(...d), h = Math.hypot(d[0], d[2]) || 1;
  const m = (3 / 640) * Math.tan((c.fov * Math.PI) / 360) * L * a;
  return { ...c, look: [c.look[0] - (d[2] / h) * m, c.look[1] + 0.6 * m, c.look[2] + (d[0] / h) * m], roll: c.roll + a * 0.004 };
};
/** frame at which the current key's move has finished (for picking billboard views per key, not per frame) */
export const keyEnd = (id: number, f: number) => {
  let e = 0;
  for (const k of CAMS[id]) if (f >= k.f) e = k.f + (k.cut ? 0 : k.dur ?? 24);
  return Math.max(f, e);
};

// ---------------- lens: depth of field + foreground framing ----------------
export type Dof = { f: number; dur?: number; cInf: number; focus?: (f: number) => V3 };
const eyesAt = (x: number, z: number) => (f: number): V3 => [x, D0 + 1.6, z];
export const DOF: Dof[] = [
  { f: 0, cInf: 0 }, // hook wide (establishing the study)
  { f: 60, dur: 30, cInf: 10, focus: eyesAt(0.5, 51.7) }, // Einstein at the desk
  { f: 129, cInf: 0 }, // window wide
  { f: 200, dur: 24, cInf: 14, focus: eyesAt(3.8, 53.9) }, // Einstein at the window CU
  { f: 280, cInf: 0 }, // desk wide
  { f: 420, dur: 20, cInf: 12, focus: () => [0.5, D0 + 1.1, 52.6] }, // the offer letter
  { f: 520, dur: 20, cInf: 14, focus: eyesAt(0.5, 51.7) }, // Einstein reading CU
  { f: 628, cInf: 10, focus: eyesAt(0.5, 51.7) }, // name reveal MS
  { f: 720, dur: 24, cInf: 12, focus: () => [0.5, D0 + 1.05, 52.8] }, // letter + date CU
  { f: 809, cInf: 0 }, // study wide
  { f: 900, dur: 24, cInf: 10, focus: eyesAt(0.5, 51.7) }, // Einstein MS
  { f: 1014, cInf: 12, focus: () => [0.5, D0 + 1.2, 52.5] }, // writing CU
  { f: 1080, dur: 20, cInf: 14, focus: eyesAt(0.5, 51.7) }, // Einstein CU
  { f: 1146, cInf: 0 }, // blackboard wide
  { f: 1300, cInf: 14, focus: eyesAt(-3.5, 53.9) }, // Einstein at the board CU
  { f: 1450, cInf: 12, focus: eyesAt(-2.0, 53.0) }, // turn to camera
  { f: 1589, cInf: 0 }, // golden window wide
  { f: 1650, dur: 24, cInf: 14, focus: eyesAt(3.8, 53.9) }, // small smile CU
  { f: 1714, cInf: 0 }, // chair wide
  { f: 1760, dur: 20, cInf: 12, focus: () => [0.5, D0 + 1.05, 52.8] }, // name card CU
  { f: 1816, cInf: 0 }, // twist wide
];
export const dofAt = (f: number) => {
  let i = 0; while (i + 1 < DOF.length && f >= DOF[i + 1].f) i++;
  const d = DOF[i], p = DOF[Math.max(0, i - 1)];
  const k = d.dur ? Math.min(1, (f - d.f) / d.dur) : 1;
  return { cInf: p.cInf + (d.cInf - p.cInf) * k, focus: d.focus };
};
/** what the lens focuses on (DOF): the DOF table's focus point, else the camera look point */
export const focusAt = (id: number, f: number): V3 => {
  const d = dofAt(f);
  return d.focus ? d.focus(f) : camAt(id, f).look;
};

/** near framing objects: none in v1 (field/square framings are kept clear of the lens) */
export type Fg = { a: number; b: number; kit: string; pos: V3; s?: number; yaw?: number };
export const FOREGROUND: Fg[] = [];
