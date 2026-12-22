// The olympiad solutions as pictures: each problem worked step by step on a small input, one picture and one short
// sentence per step. The steps are calculated from the input, so the numbers in a picture are real. No DOM.
// Tests check each drawing's answer (`out`) against brute force, and that the program lines it shows are in the solution.

/** What a coloured piece means, the same in every drawing (see LEGENDA; the page also marks it with a sign, not only a colour). */
export type Stare = '' | 'acum' | 'grup' | 'bun' | 'nu' | 'gol' | 'on' | 'off';
export const LEGENDA: Partial<Record<Stare, string>> = {
  acum: 'aici ne uităm acum', grup: 'face parte din calcul', bun: 'bun, îl păstrăm', nu: 'nu se potrivește', on: 'aprins (1)', off: 'stins (0)', gol: 'lăsat deoparte',
};
/** One box of a row: its text, its meaning and a small text under it. */
export interface Celula { t: string; s?: Stare; sub?: string }
export type Forma =
  /** A row of boxes, with an optional title. */
  | { f: 'rand'; titlu?: string; c: Celula[] }
  /** Columns next to each other, as tall as their numbers; a gap before each index in `taie`. */
  | { f: 'bare'; v: number[]; s: Stare[]; taie?: number[] }
  /** A strip cut in pieces as long as their numbers. */
  | { f: 'banda'; titlu?: string; p: { v: number; t: string; s?: Stare }[] }
  /** A w × h chocolate bar with squares marked on it. */
  | { f: 'tabla'; w: number; h: number; p: { x: number; y: number; l: number; s: Stare }[] }
  /** Values that repeat in a circle. */
  | { f: 'cerc'; c: Celula[] }
  /** A trail: the altitude at each point (up to `pana`), with an arrow for the climb from one point to another. */
  | { f: 'traseu'; v: number[]; pana: number; s: Record<number, Stare>; urcare?: [from: number, to: number] };
/** One step: the picture, what it says (`cod`, **bold**), the variables and the program lines that do it. */
export interface Pas { d: Forma[]; t: string; v?: [name: string, value: string][]; cod?: string[] }
export interface Desen { titlu: string; in: string; out: string; pasi: Pas[] }

const nr = (n: number, one: string, many: string) => n === 1 ? 'un ' + one : n + (n % 100 >= 20 || (n % 100 === 0 && n) ? ' de ' : ' ') + many;
const vars = (o: Record<string, number | string>): [string, string][] => Object.entries(o).map(([k, v]) => [k, String(v)]);
const rand = (c: Celula[], titlu?: string): Forma => ({ f: 'rand', c, titlu });
const cifre = (s: string, st: (i: number) => Stare = () => ''): Celula[] => [...s].map((t, i) => ({ t, s: st(i) }));
const upto = (a: number, b: number) => Array.from({ length: Math.max(0, b - a + 1) }, (_, i) => a + i);
/** The smallest divisor of x bigger than 1 (x itself when x is prime). */
const divMic = (x: number) => { for (let d = 2; d * d <= x; d++) if (x % d === 0) return d; return x };
const prim = (x: number) => x > 1 && divMic(x) === x;

function trepte(c: 1 | 2, h: number[]): Desen {
  const pasi: Pas[] = [];
  let lung = 1, maxim = 1, cate = 1, ends = [0];
  const pic = (i: number): Forma => ({ f: 'bare', v: h, s: h.map((_, j): Stare => j > i ? 'gol' : j === i ? 'acum' : j > i - lung ? 'grup' : '') });
  const v = () => vars(c === 1 ? { lung, maxim } : { lung, maxim, cate });
  pasi.push({ d: [pic(0)], v: v(), t: 'Citim prima treaptă, ' + h[0] + '. Singură, e o porțiune bună de lungime **1**.', cod: ['lung = 1;', 'maxim = 1;'] });
  for (let i = 1; i < h.length; i++) {
    const up = h[i] > h[i - 1];
    lung = up ? lung + 1 : 1;
    let t = up ? h[i] + ' > ' + h[i - 1] + ': **urcă**. Porțiunea se lungește, `lung` = ' + lung + '.'
      : h[i] + (h[i] === h[i - 1] ? ' = ' : ' < ') + h[i - 1] + ': **nu urcă**. Începe o porțiune nouă, `lung` = 1.';
    const cod = up ? ['if (h > prev) {', 'lung++;'] : ['} else {', 'lung = 1;'];
    if (lung > maxim) { maxim = lung; cate = 1; ends = [i]; t += ' E un record nou!'; cod.push('if (lung > maxim) {', 'maxim = lung;'); if (c === 2) cod.push('cate = 1;') }
    else if (lung === maxim) { cate++; ends.push(i); if (c === 2) { t += ' Am ajuns din nou la record, deci `cate` crește.'; cod.push('} else if (lung == maxim) {', 'cate++;') } }
    pasi.push({ d: [pic(i)], v: v(), t, cod });
  }
  pasi.push({
    d: [{ f: 'bare', v: h, s: h.map((_, j) => ends.some(e => j <= e && j > e - maxim) ? 'bun' : ''), taie: ends.flatMap(e => [e - maxim + 1, e + 1]) }], v: v(),
    t: c === 1 ? 'Gata: cea mai lungă porțiune bună are **' + maxim + '** trepte.' : 'Gata: lungimea maximă, ' + maxim + ', apare de **' + cate + '** ori.',
    cod: [c === 1 ? 'cout << maxim;' : 'cout << cate;'],
  });
  return { titlu: c === 1 ? 'Cea mai lungă porțiune' : 'De câte ori apare', in: c + '\n' + h.length + '\n' + h.join(' '), out: String(c === 1 ? maxim : cate), pasi };
}

/** Takes the digits of x (in base b) from its end and builds the mirrored number: used by „Oglinda” and „Semnale”. */
function intoarce(x0: number, b: number, bec: boolean, cod: string[]): { pasi: Pas[]; ogl: number } {
  const s = x0.toString(b), pasi: Pas[] = [];
  const cell = (t: string, st: Stare): Celula => ({ t, s: st || (bec ? (t === '1' ? 'on' : 'off') : '') });
  let x = x0, ogl = 0, facut = '';
  for (let i = s.length - 1; i >= 0; i--) {
    const cif = x % b, vechi = ogl;
    ogl = ogl * b + cif; x = Math.floor(x / b);
    facut += cif;
    pasi.push({
      d: [rand([...s].map((t, j) => cell(t, j === i ? 'acum' : j > i ? 'gol' : '')), 'Numărul ' + x0),
        rand(facut.length ? [...facut].map((t, j) => cell(t, j === facut.length - 1 ? 'acum' : '')) : [], 'Oglinditul')],
      v: vars({ x, ogl }), cod,
      t: 'Ultima cifră este **' + cif + '**. O lipim la oglindit: ' + vechi + ' · ' + b + ' + ' + cif + ' = **' + ogl + '**. Apoi o tăiem din număr.'
        + (facut.replace(/0/g, '') === '' ? ' (Zeroul din față nu se vede în număr.)' : ''),
    });
  }
  return { pasi, ogl };
}
const OGL = ['ogl = ogl * 10 + x % 10;', 'x = x / 10;'];
const invers = (x: number) => Number([...String(x)].reverse().join(''));

function oglinda1(ns: number[]): Desen {
  const pasi: Pas[] = [], cate = ns.filter(x => invers(x) === x).length;
  const { pasi: p, ogl } = intoarce(ns[0], 10, false, OGL), ok = ogl === ns[0];
  pasi.push(...p, {
    d: [rand(cifre(String(ns[0]), () => ok ? 'bun' : 'nu'), 'Numărul'), rand(cifre(String(ogl), () => ok ? 'bun' : 'nu'), 'Oglinditul')],
    t: ok ? 'Sunt **la fel**: ' + ns[0] + ' este palindrom, îl numărăm.' : 'Nu sunt la fel: nu îl numărăm.', cod: ['if (oglindit(x) == x) {', 'cate++;'],
  }, {
    d: [rand(ns.map(x => ({ t: String(x), s: invers(x) === x ? 'bun' : 'nu', sub: '→ ' + invers(x) })), 'Fiecare număr și oglinditul lui')],
    v: vars({ cate }), t: 'La fel facem cu toate numerele. Palindromuri sunt **' + cate + '**.', cod: ['cout << cate;'],
  });
  return { titlu: 'Este palindrom?', in: '1\n' + ns.length + '\n' + ns.join(' '), out: String(cate), pasi };
}
function oglinda2(ns: number[]): Desen {
  const { pasi } = intoarce(ns[0], 10, false, OGL);
  let suma = 0;
  ns.forEach((x, i) => {
    suma += x + invers(x);
    pasi.push({
      d: [rand(ns.map((y, j) => ({ t: y + ' + ' + invers(y), s: j === i ? 'acum' : j < i ? 'bun' : 'gol', sub: j <= i ? '= ' + (y + invers(y)) : '' })))], v: vars({ suma }),
      t: 'Adunăm la `suma` numărul **' + x + '** și oglinditul lui, **' + invers(x) + '**.', cod: ['suma = suma + x;', 'suma = suma + oglindit(x);'],
    });
  });
  pasi.push({
    d: [{ f: 'banda', titlu: 'Cât încape într-un int', p: [{ v: 2147483647, t: 'până la 2147483647', s: 'bun' }, { v: 1852516349, t: '', s: 'gol' }] },
      { f: 'banda', titlu: 'Suma pentru două numere mari', p: [{ v: 1999999998, t: '1999999998', s: 'grup' }, { v: 1999999998, t: '+1999999998', s: 'nu' }] }],
    v: vars({ suma }), t: 'Aici suma e ' + suma + '. **Capcana:** 999999999 cu oglinditul lui aproape umple un `int`. Două astfel de numere **nu mai încap**! De aceea `suma` este `long long`.', cod: ['long long suma = 0;', 'cout << suma;'],
  });
  return { titlu: 'Suma cu oglindiții', in: '2\n' + ns.length + '\n' + ns.join(' '), out: String(suma), pasi };
}

/** The proper divisors of x found in pairs, d and x / d, on a row with all the numbers from 1 to x. */
function perechi(x: number): { pasi: Pas[]; s: number } {
  const pasi: Pas[] = [], gasite = new Set([1]);
  let s = 1;
  const pic = (now: number[], bad: boolean) => rand(upto(1, x).map((k): Celula => ({ t: String(k), s: now.includes(k) ? (bad ? 'nu' : 'acum') : gasite.has(k) ? 'bun' : 'gol' })), 'Numerele de la 1 la ' + x);
  pasi.push({ d: [pic([], false)], v: vars({ x, s }), t: 'Căutăm divizorii lui **' + x + '**. Pe 1 îl știm deja, iar pe ' + x + ' însuși nu îl adunăm. Deci `s` pornește de la 1.', cod: ['int s = 1;'] });
  let d = 2;
  for (; d * d <= x; d++) {
    if (x % d) { pasi.push({ d: [pic([d], true)], v: vars({ x, d, s }), t: x + ' nu se împarte la ' + d + '. Mergem mai departe.', cod: ['if (x % d == 0) {'] }); continue }
    const e = x / d, two = [...new Set([d, e])];
    s += two.reduce((a, b) => a + b, 0);
    pasi.push({
      d: [pic(two, false)], v: vars({ x, d, s }), cod: d === e ? ['s = s + d;'] : ['s = s + d;', 's = s + x / d;'],
      t: d === e ? x + ' = ' + d + ' × ' + d + '. Perechea are același număr de două ori: îl adunăm o singură dată.' : x + ' = ' + d + ' × ' + e + '. Am găsit **doi divizori deodată**: ' + d + ' și ' + e + '.',
    });
    two.forEach(k => gasite.add(k));
  }
  pasi.push({
    d: [pic([], false)], v: vars({ x, d, s }), cod: ['for (int d = 2; d * d <= x; d++) {'],
    t: d + ' × ' + d + ' = ' + d * d + ' > ' + x + ': **ne oprim**. Divizorii mai mari i-am găsit deja, ca perechi. Suma este ' + s + '.',
  });
  return { pasi, s };
}
const suma = (x: number) => upto(1, x - 1).filter(d => x % d === 0).reduce((a, b) => a + b, 0);
function bogate(c: 1 | 2, a: number, b: number, x: number): Desen {
  const { pasi, s } = perechi(x), ok = (k: number) => c === 1 ? suma(k) > k : suma(k) === k, hits = upto(a, b).filter(ok);
  pasi.push({
    d: [{ f: 'banda', titlu: 'Numărul', p: [{ v: x, t: String(x), s: 'grup' }, ...(s > x ? [{ v: s - x, t: '', s: 'gol' as Stare }] : [])] },
      { f: 'banda', titlu: 'Suma divizorilor', p: upto(1, x - 1).filter(d => x % d === 0).map(d => ({ v: d, t: String(d), s: 'bun' as Stare })) }],
    v: vars({ x, s }), t: s > x ? 'Suma întrece numărul: ' + s + ' > ' + x + '. **' + x + ' este bogat.**' : 'Suma are exact lungimea numărului: ' + s + ' = ' + x + '. **' + x + ' este perfect.**',
    cod: [c === 1 ? 'if (c == 1 && s > x) {' : 'if (c == 2 && s == x) {'],
  }, {
    d: [rand(upto(a, b).map(k => ({ t: String(k), s: ok(k) ? 'bun' : '', sub: 's=' + suma(k) })), 'Toate numerele de la ' + a + ' la ' + b)],
    t: c === 1 ? 'Facem la fel pentru fiecare număr de la ' + a + ' la ' + b + '. Bogate sunt **' + hits.length + '**.' : 'Facem la fel pentru fiecare număr de la ' + a + ' la ' + b + '. Perfecte sunt: **' + hits.join(' și ') + '**.',
    cod: [c === 1 ? 'cout << cate;' : 'cout << x << " ";'],
  });
  return { titlu: c === 1 ? 'Este ' + x + ' bogat?' : 'Este ' + x + ' perfect?', in: [c, a, b].join(' '), out: c === 1 ? String(hits.length) : hits.join(' ') || '0', pasi };
}

const cmmdc = (a: number, b: number): number => b ? cmmdc(b, a % b) : a;
function ciocolata1(ts: [number, number][]): Desen {
  const pasi: Pas[] = [], [A, B] = ts[0], W = Math.max(A, B), HH = Math.min(A, B);
  let total = 0, x = 0, y = 0, w = W, h = HH;
  const p: { x: number; y: number; l: number; s: Stare }[] = [];
  pasi.push({ d: [{ f: 'tabla', w: W, h: HH, p: [] }], v: vars({ a: W, b: HH }), t: 'O tabletă de **' + W + ' × ' + HH + '**. Ce pătrate, cât mai mari, o taie fără rest?', cod: ['int g = cmmdc(a, b);'] });
  while (w && h) {
    p.forEach(q => { q.s = 'grup' });
    const long = Math.max(w, h), l = Math.min(w, h), k = Math.floor(long / l), r = long % l;
    for (let i = 0; i < k; i++) { p.push({ x, y, l, s: 'acum' }); if (w >= h) { x += l; w -= l } else { y += l; h -= l } }
    pasi.push({
      d: [{ f: 'tabla', w: W, h: HH, p: p.map(q => ({ ...q })) }], v: vars({ a: l, b: r }), cod: ['int r = a % b;', 'a = b;', 'b = r;'],
      t: 'Punem pătrate cu latura ' + l + ': ' + (k === 1 ? 'încape unul' : 'încap ' + k) + '. ' + long + ' % ' + l + ' = ' + r + ', deci ' + (r ? 'rămâne o fâșie lată de **' + r + '**. Continuăm cu ea.' : '**nu mai rămâne nimic**. Latura căutată este ' + l + '.'),
    });
  }
  ts.forEach(([a, b], i) => {
    const g = cmmdc(a, b), n = a / g * (b / g);
    total += n;
    const ww = Math.max(a, b), hh = Math.min(a, b);
    pasi.push({
      d: [{ f: 'tabla', w: ww, h: hh, p: upto(0, ww / g - 1).flatMap(X => upto(0, hh / g - 1).map(Y => ({ x: X * g, y: Y * g, l: g, s: 'bun' as Stare }))) }], v: vars({ g, total }), cod: ['total = total + (long long)(a / g) * (b / g);'],
      t: (i ? 'Tableta următoare, ' + a + ' × ' + b + ': cmmdc = ' + g + '. ' : 'Tăiem toată tableta în pătrate de ' + g + ' × ' + g + '. ') + 'Sunt ' + ww / g + ' × ' + hh / g + ' = **' + n + '** bucăți.',
    });
  });
  pasi.push({ d: [rand(ts.map(([a, b]) => ({ t: String(a * b / cmmdc(a, b) ** 2), s: 'bun', sub: a + ' × ' + b })), 'Bucăți din fiecare tabletă')], v: vars({ total }), t: 'Le adunăm: în total **' + total + '** de bucăți.', cod: ['cout << total;'] });
  return { titlu: 'Pătrate cât mai mari', in: '1\n' + ts.length + '\n' + ts.map(t => t.join(' ')).join('\n'), out: String(total), pasi };
}
function ciocolata2(ts: [number, number][]): Desen {
  const v = ts.flat(), pasi: Pas[] = [];
  let L = 0;
  v.forEach((x, i) => {
    const old = L;
    L = cmmdc(L, x);
    pasi.push({
      d: [rand(v.map((y, j) => ({ t: String(y), s: j === i ? 'acum' : j < i ? 'grup' : 'gol', sub: j <= i ? '= ' + L + ' · ' + y / L : '' })), 'Laturile tuturor tabletelor')], v: vars({ L }), cod: [i % 2 ? 'L = cmmdc(L, b);' : 'L = cmmdc(L, a);'],
      t: i ? 'cmmdc(' + old + ', ' + x + ') = **' + L + '**. ' + (L === old ? 'Latura ' + L + ' merge și aici, `L` nu se schimbă.' : 'Latura ' + old + ' nu mai merge: `L` se micșorează la ' + L + '.') : 'Pornim cu `L` = 0. cmmdc(0, ' + x + ') = **' + x + '**.',
    });
  });
  pasi.push({ d: [rand(v.map(y => ({ t: String(y), s: 'bun', sub: '= ' + L + ' · ' + y / L })))], v: vars({ L }), t: 'Toate laturile se împart exact la **' + L + '**. Acesta este răspunsul.', cod: ['cout << L;'] });
  return { titlu: 'O latură pentru toate', in: '2\n' + ts.length + '\n' + ts.map(t => t.join(' ')).join('\n'), out: String(L), pasi };
}

const doi = (x: number) => String(x).padStart(2, '0'), ora = (t: number) => doi(Math.floor(t / 60)) + ':' + doi(t % 60);
const ecran = (t: number, s: Stare[] = [], titlu?: string): Forma => rand([...ora(t)].map((c, i) => ({ t: c, s: s[i] || '' })), titlu);
const pal = (t: number) => { const s = ora(t); return s[0] === s[4] && s[1] === s[3] };
function ceas1(h: number, m: number, k: number): Desen {
  const t = h * 60 + m, sum = t + k, u = sum % 1440, zile = Math.floor(sum / 1440), out = ora(u);
  return {
    titlu: 'Ce arată ceasul', in: [1, h, m, k].join(' '), out, pasi: [
      { d: [ecran(t, [], 'Acum')], v: vars({ h, m, k }), t: 'Acum este ' + ora(t) + '. Ce va arăta ceasul peste ' + nr(k, 'minut', 'minute') + '?', cod: ['cin >> c >> h >> m >> k;'] },
      { d: [{ f: 'banda', titlu: 'Minute de la miezul nopții', p: [{ v: t, t: String(t), s: 'grup' }] }], v: vars({ t }), t: 'Lucrăm doar cu minute: ' + h + ' · 60 + ' + m + ' = **' + t + '**.', cod: ['int t = h * 60 + m;'] },
      { d: [{ f: 'banda', titlu: 'Minute de la miezul nopții', p: [{ v: t, t: String(t), s: 'grup' }, { v: k, t: '+' + k, s: 'acum' }] }], v: vars({ t }), t: 'Adăugăm cele ' + nr(k, 'minut', 'minute') + ': ' + t + ' + ' + k + ' = **' + sum + '**.', cod: ['int u = (t + k) % 1440;'] },
      { d: [{ f: 'banda', titlu: 'O zi are 1440 de minute', p: [...upto(1, zile).map(() => ({ v: 1440, t: 'o zi: 1440', s: '' as Stare })), { v: u, t: String(u), s: 'bun' }] }], v: vars({ u }), t: 'După o zi întreagă ceasul arată la fel, deci **tăiem ziua**: ' + sum + ' % 1440 = **' + u + '**.', cod: ['int u = (t + k) % 1440;'] },
      { d: [{ f: 'banda', titlu: u + ' de minute = ore de câte 60 + rest', p: [...upto(1, Math.floor(u / 60)).map(() => ({ v: 60, t: '60', s: 'grup' as Stare })), { v: u % 60, t: String(u % 60), s: 'acum' }] }, ecran(u, ['bun', 'bun', '', 'bun', 'bun'], 'Ceasul')], v: vars({ 'u / 60': Math.floor(u / 60), 'u % 60': u % 60 }), t: 'Ora este ' + u + ' / 60 = ' + Math.floor(u / 60) + ', minutul este restul, ' + u % 60 + '. Punem un **0** în față la numerele mai mici decât 10: **' + out + '**.', cod: ['if (u / 60 < 10) {', 'cout << 0;'] },
    ],
  };
}
function ceas2(h: number, m: number, k: number): Desen {
  const t = h * 60 + m, zile = Math.floor(k / 1440), rest = k % 1440;
  const zi = upto(0, 1439).filter(pal), final = upto(1, rest).map(i => (t + i) % 1440).filter(pal), cate = zile * zi.length + final.length;
  return {
    titlu: 'Orele palindrom', in: [2, h, m, k].join(' '), out: String(cate), pasi: [
      { d: [ecran(741, ['acum', 'grup', '', 'grup', 'acum'], '12:21')], t: 'Comparăm cifrele în perechi: **prima cu ultima** (1 și 1) și **cele din mijloc** (2 și 2). Sunt egale: 12:21 este palindrom.', cod: ['if (h / 10 == m % 10 && h % 10 == m / 10) {'] },
      { d: [ecran(754, ['nu', 'nu', '', 'nu', 'nu'], '12:34')], t: 'La 12:34, prima cifră e 1 și ultima e 4. **Nu** este palindrom.', cod: ['if (h / 10 == m % 10 && h % 10 == m / 10) {'] },
      { d: [rand(zi.map(x => ({ t: ora(x), s: 'bun' })), 'Toate orele palindrom dintr-o zi')], v: vars({ peZi: zi.length }), t: 'Verificăm o dată toate cele 1440 de minute ale unei zile. Sunt mereu **' + zi.length + '** ore palindrom.', cod: ['for (int x = 0; x < 1440; x++) {', 'peZi = peZi + palindrom(x);'] },
      { d: [{ f: 'banda', titlu: 'Cele ' + k + ' de minute', p: [...upto(1, zile).map(i => ({ v: 1440, t: 'ziua ' + i + ': ' + zi.length, s: 'bun' as Stare })), { v: rest, t: String(rest), s: 'acum' }] }], v: vars({ peZi: zi.length, cate: zile * zi.length }), t: 'În ' + k + ' de minute sunt **' + zile + '** zile întregi, fiecare cu ' + zi.length + ' ore palindrom: ' + zile + ' · ' + zi.length + ' = ' + zile * zi.length + '. Nu le mai luăm minut cu minut!', cod: ['int cate = k / 1440 * peZi;'] },
      { d: [rand([{ t: ora(t + 1), s: '' }, { t: '…' }, ...final.flatMap((x): Celula[] => [{ t: ora(x), s: 'bun' }, { t: '…' }]), { t: ora((t + rest) % 1440), s: '' }], 'Restul: ' + nr(rest, 'minut', 'minute'))], v: vars({ peZi: zi.length, cate }), t: 'Doar restul, ' + nr(rest, 'minut', 'minute') + ', îl mergem pas cu pas. Mai găsim ' + final.length + '. În total: ' + zile * zi.length + ' + ' + final.length + ' = **' + cate + '**.', cod: ['for (int i = 1; i <= k % 1440; i++) {', 'cate = cate + palindrom(t);'] },
    ],
  };
}

function prime1(n: number): Desen {
  const pasi: Pas[] = [];
  let p = n; while (!prim(p)) p++;
  const pic = (x: number) => rand(upto(n, p).map((y): Celula => ({ t: String(y), s: y > x ? 'gol' : y === x && prim(y) ? 'bun' : y === x ? 'acum' : 'nu', sub: y <= x && !prim(y) ? '= ' + divMic(y) + ' · ' + y / divMic(y) : '' })));
  for (let x = n; x < p; x++) pasi.push({ d: [pic(x)], v: vars({ n: x }), t: x + ' = ' + divMic(x) + ' · ' + x / divMic(x) + ', deci **nu este prim**. Trecem la următorul.', cod: ['while (!prim(n)) {', 'n++;'] });
  const r = Math.floor(Math.sqrt(p));
  pasi.push({
    d: [rand([...upto(2, r).map((d): Celula => ({ t: String(d), s: 'nu', sub: 'rest ' + p % d })), { t: String(r + 1), s: 'gol', sub: (r + 1) + '²=' + (r + 1) ** 2 }, { t: '…', s: 'gol' }], 'Căutăm un divizor al lui ' + p)], v: vars({ n: p }),
    t: 'La **' + p + '** niciun împărțitor de la 2 la ' + r + ' nu dă rest 0. La ' + (r + 1) + ' ne oprim: ' + (r + 1) + ' · ' + (r + 1) + ' > ' + p + '.', cod: ['for (int d = 2; d * d <= x; d++) {'],
  }, { d: [pic(p)], v: vars({ n: p }), t: '**' + p + '** este prim. Primul găsit este și cel mai mic, deci ne oprim.', cod: ['cout << n;'] });
  return { titlu: 'Următorul număr prim', in: '1 ' + n, out: String(p), pasi };
}
function prime2(n: number): Desen {
  const pasi: Pas[] = [];
  let out = '-1';
  for (let p = 2; p <= n - p; p++) {
    const q = n - p, a = prim(p), b = prim(q);
    pasi.push({
      d: [{ f: 'banda', titlu: n + ' tăiat în două bucăți', p: [{ v: p, t: String(p), s: a ? 'bun' : 'nu' }, { v: q, t: String(q), s: b ? 'bun' : 'nu' }] }], v: vars({ p, 'n - p': q }),
      t: a && b ? '**' + p + '** și **' + q + '** sunt amândouă prime. Ne oprim: p este cel mai mic posibil.'
        : [a ? '' : p + ' = ' + divMic(p) + ' · ' + p / divMic(p), b ? '' : q + ' = ' + divMic(q) + ' · ' + q / divMic(q)].filter(Boolean).join(' și ') + ', deci perechea ' + p + ' + ' + q + ' **nu e bună**.',
      cod: a && b ? ['if (prim(p) && prim(n - p)) {', 'cout << p << " " << n - p;'] : ['if (prim(p) && prim(n - p)) {'],
    });
    if (a && b) { out = p + ' ' + q; break }
  }
  return { titlu: 'Sumă de două prime', in: '2 ' + n, out, pasi };
}
function prime3(n: number): Desen {
  const q = n - 2, ok = prim(q);
  return {
    titlu: 'Capcana: n impar', in: '2 ' + n, out: ok ? '2 ' + q : '-1', pasi: [
      { d: [rand([{ t: 'impar', s: 'grup' }, { t: '+' }, { t: 'impar', s: 'grup' }, { t: '=' }, { t: 'par', s: 'nu' }]), rand([{ t: 'par', s: 'acum' }, { t: '+' }, { t: 'impar', s: 'grup' }, { t: '=' }, { t: 'impar', s: 'bun' }])], v: vars({ n }), t: n + ' este impar. Două numere impare au suma pară, deci **unul dintre ele trebuie să fie par**.', cod: ['if (n % 2 == 1) {'] },
      { d: [rand([{ t: '2', s: 'bun', sub: 'prim' }, ...[4, 6, 8, 10].map((x): Celula => ({ t: String(x), s: 'nu', sub: '= 2 · ' + x / 2 })), { t: '…', s: 'nu' }], 'Numerele pare')], v: vars({ n }), t: 'Singurul număr prim par este **2**. Avem de încercat o singură pereche!', cod: ['if (n % 2 == 1) {'] },
      { d: [{ f: 'banda', titlu: n + ' tăiat în două bucăți', p: [{ v: 2, t: '2', s: 'bun' }, { v: q, t: String(q), s: ok ? 'bun' : 'nu' }] }], v: vars({ 'n - 2': q }), t: ok ? 'Și ' + q + ' este prim: am găsit perechea.' : n + ' − 2 = ' + q + ' = ' + divMic(q) + ' · ' + q / divMic(q) + ', nu este prim. Nu se poate: afișăm **-1**.', cod: ['if (prim(n - 2)) {', ...(ok ? [] : ['cout << -1;'])] },
    ],
  };
}

const bin = (x: number) => x.toString(2), unu = (x: number) => [...bin(x)].filter(c => c === '1').length;
const becuri = (x: number, titlu: string): Forma => rand(cifre(bin(x), i => bin(x)[i] === '1' ? 'on' : 'off'), titlu);
function semnale1(ns: number[]): Desen {
  const pasi: Pas[] = [], x0 = ns[0], s = bin(x0);
  let x = x0, k = 0;
  for (let i = s.length - 1; i >= 0; i--) {
    const c = x % 2, old = x;
    k += c; x = Math.floor(x / 2);
    pasi.push({ d: [rand([...s].map((t, j): Celula => ({ t, s: j === i ? 'acum' : j > i ? 'gol' : t === '1' ? 'on' : 'off' })), x0 + ' în baza 2')], v: vars({ x, k }), t: old + ' % 2 = **' + c + '**: ' + (c ? 'becul e aprins, `k` crește.' : 'becul e stins, `k` rămâne la fel.') + ' Apoi ' + old + ' / 2 = ' + x + '.', cod: ['k = k + x % 2;', 'x = x / 2;'] });
  }
  let cel = x0;
  ns.slice(1).forEach(y => {
    const a = unu(y), b = unu(cel), better = a > b || (a === b && y < cel), old = cel;
    if (better) cel = y;
    pasi.push({
      d: [becuri(old, 'Cel mai bun până acum: ' + old + ' (aprinse: ' + b + ')'), becuri(y, 'Numărul nou: ' + y + ' (aprinse: ' + a + ')')], v: vars({ x: y, cel }), cod: ['if (unu(x) > unu(cel) || (unu(x) == unu(cel) && x < cel)) {', ...(better ? ['cel = x;'] : [])],
      t: a > b ? y + ' are **mai multe** becuri aprinse: îl păstrăm.' : a < b ? y + ' are **mai puține** becuri aprinse: rămâne ' + old + '.' : 'Au **la fel de multe**. Câștigă cel mai mic: ' + cel + '.',
    });
  });
  pasi.push({ d: [rand(ns.map(y => ({ t: String(y), s: y === cel ? 'bun' : '', sub: 'k=' + unu(y) })))], v: vars({ cel }), t: 'Am terminat: răspunsul este **' + cel + '**.', cod: ['cout << cel;'] });
  return { titlu: 'Cele mai multe becuri aprinse', in: '1\n' + ns.length + '\n' + ns.join(' '), out: String(cel), pasi };
}
function semnale2(ns: number[]): Desen {
  const { pasi } = intoarce(ns[0], 2, true, ['ogl = ogl * 2 + x % 2;', 'x = x / 2;']);
  let cate = 0;
  for (const x of ns) {
    const s = bin(x), r = [...s].reverse().join(''), ok = s === r;
    if (ok) cate++;
    pasi.push({
      d: [becuri(x, x + ' citit de la stânga'), rand(cifre(r, i => r[i] !== s[i] ? 'nu' : r[i] === '1' ? 'on' : 'off'), 'citit de la dreapta')], v: vars({ x, 'oglindit2(x)': parseInt(r, 2), cate }),
      t: ok ? 'Se văd **la fel** din ambele părți: `cate` crește.' : '**Nu** se văd la fel: becurile marcate diferă.', cod: ['if (oglindit2(x) == x) {', ...(ok ? ['cate++;'] : [])],
    });
  }
  pasi.push({ d: [rand(ns.map(x => { const s = bin(x); return { t: s, sub: String(x), s: [...s].reverse().join('') === s ? 'bun' : 'nu' } }))], v: vars({ cate }), t: 'Răspunsul: **' + cate + '** numere arată la fel din ambele părți.', cod: ['cout << cate;'] });
  return { titlu: 'La fel din ambele părți', in: '2\n' + ns.length + '\n' + ns.join(' '), out: String(cate), pasi };
}

const cerc = (u: number, acum: number, s: Stare = 'acum'): Forma => { const c: Celula[] = []; let r = 1; for (let i = 1; i <= 4; i++) { r = r * u % 10; c.push({ t: String(r), s: i === acum ? s : i < acum ? 'grup' : '', sub: u + (['', '¹', '²', '³', '⁴'])[i] }) } return { f: 'cerc', c } };
const ult = (a: number, b: number) => { let r = 1; for (let i = 1; i <= (b % 4 || 4); i++) r = r * (a % 10) % 10; return r };
function ultima1(a: number, b: number): Desen {
  const pasi: Pas[] = [], u = a % 10, e = b % 4 || 4;
  let full = 1, r = 1;
  const row: Celula[] = [];
  for (let i = 1; i <= 5; i++) { full *= u; r = r * u % 10; row.push({ t: String(full), sub: '…' + r }) }
  pasi.push({ d: [rand(row.map((c, i) => ({ ...c, s: i === 0 || i === 4 ? 'acum' : '' })), 'Puterile lui ' + u + ' și ultima lor cifră')], v: vars({ u }), t: 'Ne uităm doar la **ultima cifră** a puterilor. A cincea este iar ' + r + ', ca prima: de aici se repetă!', cod: ['int u = a % 10, e = b % 4, r = 1;'] });
  pasi.push({ d: [cerc(u, 0)], v: vars({ u }), t: 'Ultimele cifre merg **în cerc**, din 4 în 4. După 4 înmulțiri suntem de unde am plecat.' });
  pasi.push({ d: [{ f: 'banda', titlu: 'Cele ' + b + ' înmulțiri', p: [...upto(1, (b - e) / 4).map(() => ({ v: 4, t: 'un tur: 4', s: 'gol' as Stare })), { v: e, t: String(e), s: 'acum' }] }], v: vars({ b, e }), t: 'Tururile întregi nu schimbă nimic. Din ' + b + ' înmulțiri contează doar **' + e + '**' + (b % 4 ? ' (restul împărțirii lui ' + b + ' la 4).' : ' (restul e 0, deci facem un tur întreg).'), cod: ['int u = a % 10, e = b % 4, r = 1;'] });
  r = 1;
  for (let i = 1; i <= e; i++) { const o = r; r = r * u % 10; pasi.push({ d: [cerc(u, i, i === e ? 'bun' : 'acum')], v: vars({ e, i, r }), t: 'Pasul ' + i + ': ' + o + ' · ' + u + ' = ' + o * u + ', păstrăm ultima cifră, **' + r + '**.' + (i === e ? ' Aici ne oprim: acesta e răspunsul.' : ''), cod: ['r = r * u % 10;'] }) }
  return { titlu: 'Cercul ultimelor cifre', in: '1\n' + a + ' ' + b, out: String(r), pasi };
}
function ultima2(ps: [number, number][]): Desen {
  const pasi: Pas[] = [];
  let s = 0;
  ps.forEach(([a, b], i) => {
    const r = ult(a, b), old = s;
    s = (s + r) % 10;
    pasi.push({
      d: [rand(ps.map(([x, y], j) => ({ t: x + '^' + y, s: j === i ? 'acum' : j < i ? 'grup' : 'gol', sub: j <= i ? '…' + ult(x, y) : '' }))), cerc(a % 10, b % 4 || 4, 'bun')], v: vars({ a, b, s }), cod: ['s = (s + ultima(a, b)) % 10;'],
      t: a + '^' + b + ' (' + a + ' la puterea ' + b + ') se termină în **' + r + '**. ' + old + ' + ' + r + ' = ' + (old + r) + ', păstrăm ultima cifră: `s` = **' + s + '**.',
    });
  });
  pasi.push({ d: [rand([...ps.flatMap(([a, b], i): Celula[] => [...(i ? [{ t: '+' }] : []), { t: String(ult(a, b)), s: 'grup', sub: a + '^' + b }]), { t: '→' }, { t: String(s), s: 'bun' }], 'Doar ultimele cifre')], v: vars({ s }), t: 'Ultima cifră a sumei este **' + s + '**.', cod: ['cout << s;'] });
  return { titlu: 'Ultima cifră a unei sume', in: '2\n' + ps.length + '\n' + ps.map(p => p.join(' ')).join('\n'), out: String(s), pasi };
}

function sir(n: number) { const f = [1, 2]; while (f[f.length - 1] <= n) f.push(f[f.length - 1] + f[f.length - 2]); return f }
function iepuri1(n: number): Desen {
  const f = sir(n), pasi: Pas[] = [];
  for (let i = 1; i < f.length; i++) {
    const a = f[i - 1], b = f[i], gata = b > n;
    pasi.push({
      d: [rand(f.slice(0, i + 1).map((x, j): Celula => ({ t: String(x), s: gata ? (j === i ? 'nu' : j === i - 1 ? 'bun' : '') : j >= i - 1 ? 'acum' : '', sub: j === i ? 'b' : j === i - 1 ? 'a' : '' })), 'Șirul')], v: vars({ a, b }),
      t: gata ? b + ' trece de ' + n + ', deci ne oprim. Răspunsul este `a` = **' + a + '**.' : i === 1 ? 'Pornim cu primii doi termeni: `a` = 1 și `b` = 2.' : '`b` nou = ' + f[i - 2] + ' + ' + a + ' = **' + b + '**. Fereastra `a`, `b` se mută cu un loc.',
      cod: gata ? ['while (b <= n) {', 'return a;'] : i === 1 ? ['long long a = 1, b = 2;'] : ['long long t = a + b;', 'a = b;', 'b = t;'],
    });
  }
  return { titlu: 'Fereastra care merge pe șir', in: '1 ' + n, out: String(f[f.length - 2]), pasi };
}
function iepuri2(n0: number): Desen {
  const f = sir(n0), pasi: Pas[] = [], luate: number[] = [];
  let n = n0;
  const row = () => rand(f.slice(0, -1).map((x, i): Celula => ({ t: String(x), s: luate.includes(x) ? 'bun' : luate.includes(f[i + 1]) || luate.includes(f[i - 1]) ? 'nu' : '' })), 'Șirul (✗ = vecin cu unul luat)');
  const bar = (): Forma => ({ f: 'banda', titlu: 'Banda de ' + n0 + (n ? ' (punctat: mai rămâne ' + n + ')' : ''), p: [...luate.map(x => ({ v: x, t: String(x), s: 'bun' as Stare })), ...(n ? [{ v: n, t: String(n), s: 'gol' as Stare }] : [])] });
  pasi.push({ d: [bar(), row()], v: vars({ n }), t: 'Trebuie să umplem o bandă de lungime **' + n0 + '** cu termeni din șir.', cod: ['while (n > 0) {'] });
  while (n > 0) {
    const a = Math.max(...f.filter(x => x <= n)), old = n;
    n -= a; luate.push(a);
    pasi.push({ d: [bar(), row()], v: vars({ a, n }), t: 'Cel mai mare termen care încape în ' + old + ' este **' + a + '**. ' + old + ' − ' + a + ' = ' + n + (n ? '. Ce rămâne e prea mic pentru vecinul lui ' + a + '.' : ': banda e plină, **gata**!'), cod: ['long long a = celMaiMare(n);', 'cout << a << " ";', 'n = n - a;'] });
  }
  return { titlu: 'Umplem banda cu termeni mari', in: '2 ' + n0, out: luate.join(' '), pasi };
}

const divi = (x: number) => upto(1, x).filter(d => x % d === 0);
function holul1(x: number): Desen {
  const ds = divi(x), pasi: Pas[] = [], bec = (on: boolean): Forma => rand([{ t: on ? '1' : '0', s: on ? 'on' : 'off' }], 'Becul ' + x);
  ds.forEach((k, i) => {
    const on = i % 2 === 0;
    pasi.push({ d: [bec(on), rand(upto(1, x).map(e => ({ t: String(e), s: e === k ? 'acum' : e > k ? 'gol' : x % e ? '' : 'grup' })), 'Elevii')], v: vars({ 'apăsări': i + 1 }), t: 'Elevul **' + k + '** ajunge la becul ' + x + ', pentru că ' + x + ' = ' + k + ' · ' + x / k + '. Becul ' + (on ? '**se aprinde**.' : '**se stinge**.') });
  });
  const mici = ds.filter(d => d * d <= x);
  pasi.push({
    d: [rand(mici.map(d => ({ t: d * d === x ? String(d) : d + ' și ' + x / d, s: 'bun', sub: d + ' · ' + x / d })), 'Divizorii, în perechi')], v: vars({ div: ds.length }), cod: ['for (long long d = 1; d * d <= x; d++) {', 'div = div + 2;'],
    t: 'Apăsările sunt **divizorii** lui ' + x + '. În program îi numărăm câte doi: când găsim d, îl știm și pe x / d.',
  }, {
    d: [bec(ds.length % 2 === 1)], v: vars({ div: ds.length, 'div % 2': ds.length % 2 }), t: 'Sunt ' + ds.length + ' apăsări, un număr ' + (ds.length % 2 ? 'impar: becul rămâne **aprins**.' : 'par: becul rămâne **stins**.'), cod: ['cout << div % 2 << " " << div;'],
  });
  return { titlu: 'Un singur bec', in: '1 ' + x, out: ds.length % 2 + ' ' + ds.length, pasi };
}
function holul2(a: number, b: number): Desen {
  const pat = (x: number) => Number.isInteger(Math.sqrt(x)), R = (x: number) => Math.floor(Math.sqrt(x)), k = R(b) - R(a - 1);
  const per = (x: number) => rand(divi(x).filter(d => d * d <= x).map(d => ({ t: d * d === x ? String(d) : d + ' și ' + x / d, s: d * d === x ? 'acum' : 'grup', sub: d + ' · ' + x / d })), 'Divizorii lui ' + x);
  return {
    titlu: 'Care becuri rămân aprinse', in: [2, a, b].join(' '), out: String(k), pasi: [
      { d: [per(12), per(16)], t: 'La 12 toți divizorii au pereche: numărul lor e **par**. La 16, perechea 4 · 4 are **un singur număr**: numărul lor e **impar**.' },
      { d: [rand(upto(1, b).map(x => ({ t: String(x), s: pat(x) ? 'on' : 'off', sub: pat(x) ? R(x) + '·' + R(x) : '' })), 'Holul, după ce au trecut toți')], t: 'Deci rămân aprinse doar becurile de forma r · r: **pătratele perfecte**.' },
      { d: [rand(upto(1, R(b) + 1).map(r => ({ t: String(r), s: r * r <= b ? 'bun' : 'nu', sub: r + '·' + r + '=' + r * r })), 'Câte pătrate sunt până la ' + b)], v: vars({ ['radical(' + b + ')']: R(b) }), t: 'Creștem r cât timp r · r ≤ ' + b + '. Sunt **' + R(b) + '** pătrate până la ' + b + '.', cod: ['while ((r + 1) * (r + 1) <= x) {', 'r++;'] },
      { d: [rand(upto(1, b).map(x => ({ t: String(x), s: x < a ? (pat(x) ? 'nu' : 'gol') : pat(x) ? 'bun' : 'off' })), 'Ne interesează doar de la ' + a + ' la ' + b)], v: vars({ ['radical(' + b + ')']: R(b), ['radical(' + (a - 1) + ')']: R(a - 1) }), t: 'Scădem pătratele de dinainte de ' + a + ', care sunt ' + R(a - 1) + ': ' + R(b) + ' − ' + R(a - 1) + ' = **' + k + '**.', cod: ['cout << radical(b) - radical(a - 1);'] },
    ],
  };
}

function drumetie(c: 1 | 2, d: number[]): Desen {
  const v = [0], pasi: Pas[] = [];
  d.forEach((x, i) => v.push(v[i] + x));
  let hi = 0, lo = 0, urc = 0, best: [number, number] | undefined;
  const semn = (x: number) => x < 0 ? '−' + -x : String(x);
  pasi.push({ d: [{ f: 'traseu', v, pana: 0, s: { 0: 'acum' } }], v: vars(c === 1 ? { alt: 0, maxim: 0 } : { alt: 0, minim: 0, urcare: 0 }), t: 'Pornim de la cabană, la altitudinea **0**.' });
  for (let i = 1; i < v.length; i++) {
    const alt = v[i];
    let t = (d[i - 1] < 0 ? 'Coborâm ' : 'Urcăm ') + Math.abs(d[i - 1]) + ': `alt` = **' + semn(alt) + '**. ';
    const cod = ['alt = alt + d;'];
    if (c === 1) {
      const rec = alt > v[hi];
      if (rec) { hi = i; cod.push('if (alt > maxim) {', 'maxim = alt;') }
      t += rec ? 'E cel mai sus punct de până acum!' : 'Nu trece de maximul ' + v[hi] + '.';
      pasi.push({ d: [{ f: 'traseu', v, pana: i, s: { [i]: 'acum', [hi]: 'bun' } }], v: vars({ alt: semn(alt), maxim: v[hi] }), t, cod });
    } else {
      const dif = alt - v[lo], start = lo;
      if (dif > 0) t += 'Față de cel mai jos punct, ' + semn(v[lo]) + ', am urcat ' + dif + '. ';
      if (dif > urc) { urc = dif; best = [lo, i]; t += '**Record!** '; cod.push('if (alt - minim > urcare) {', 'urcare = alt - minim;') }
      if (alt < v[lo]) { lo = i; t += 'Acum aici e cel mai jos punct.'; cod.push('if (alt < minim) {', 'minim = alt;') }
      pasi.push({ d: [{ f: 'traseu', v, pana: i, s: { [i]: 'acum', [lo]: 'grup' }, urcare: dif > 0 ? [start, i] : undefined }], v: vars({ alt: semn(alt), minim: semn(v[lo]), urcare: urc }), t: t.trim(), cod });
    }
  }
  pasi.push(c === 1
    ? { d: [{ f: 'traseu', v, pana: d.length, s: { [hi]: 'bun' } }], v: vars({ maxim: v[hi] }), t: 'Cea mai mare altitudine este **' + v[hi] + '**.', cod: ['cout << maxim;'] }
    : { d: [{ f: 'traseu', v, pana: d.length, s: best ? { [best[0]]: 'bun', [best[1]]: 'bun' } : {}, urcare: best }], v: vars({ urcare: urc }), t: 'Cea mai mare urcare: ' + (best ? 'de la ' + semn(v[best[0]]) + ' la ' + semn(v[best[1]]) + ', adică ' : '') + '**' + urc + '** de metri.', cod: ['cout << urcare;'] });
  return { titlu: c === 1 ? 'Cel mai sus punct' : 'Cea mai mare urcare', in: c + '\n' + d.length + '\n' + d.join(' '), out: String(c === 1 ? v[hi] : urc), pasi };
}

/** The drawings of each olympiad problem, by its slug: both requirements, and sometimes the trap. */
export const DESENE: Record<string, Desen[]> = {
  trepte: [trepte(1, [3, 5, 8, 2, 4, 6, 9, 1, 7]), trepte(2, [1, 2, 3, 1, 5, 9, 4, 4])],
  oglinda: [oglinda1([121, 45, 7, 1200, 3443]), oglinda2([1200, 12])],
  bogate: [bogate(1, 10, 20, 12), bogate(2, 1, 30, 28)],
  ciocolata: [ciocolata1([[10, 6], [7, 3]]), ciocolata2([[12, 18], [30, 24], [6, 42]])],
  ceas: [ceas1(23, 50, 75), ceas2(12, 0, 3000)],
  goldbach: [prime1(90), prime2(28), prime3(27)],
  semnale: [semnale1([13, 8, 7, 11, 6]), semnale2([6, 9, 10, 21, 15])],
  ultima: [ultima1(7, 6), ultima2([[2, 5], [3, 2], [12, 3]])],
  iepuri: [iepuri1(100), iepuri2(100)],
  holul: [holul1(12), holul2(5, 30)],
  drumetie: [drumetie(1, [100, -300, 200, 150, -50, 80]), drumetie(2, [100, -300, 200, 150, -50, 80])],
};

/** A solution's text cut into parts with a sign each: the idea, each requirement, the trick, the trap. */
export type Fel = '' | 'idee' | 'cerinta' | 'truc' | 'capcana';
export interface Parte { fel: Fel; titlu: string; text: string }
export function parti(s: string): Parte[] {
  const r: Parte[] = [];
  for (const b of s.replace(/ (Truc|Atenție la mărime): /g, '\n\n$1: ').split(/\n\s*\n/)) {
    const m = /^(Ideea pentru cerința (\d)|Ideea|Cerința (\d)|Truc|Capcana|Atenție la mărime): /.exec(b);
    if (!m) { const last = r[r.length - 1]; if (last && last.fel) last.text += '\n\n' + b; else r.push({ fel: '', titlu: '', text: b }); continue }
    const cer = m[2] || m[3], rest = b.slice(m[0].length);
    r.push({ fel: cer ? 'cerinta' : m[1] === 'Ideea' ? 'idee' : m[1] === 'Truc' ? 'truc' : 'capcana', titlu: cer ? 'Cerința ' + cer : m[1] === 'Truc' ? 'Trucul' : m[1], text: rest[0].toUpperCase() + rest.slice(1) });
  }
  return r;
}
