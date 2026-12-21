// Brute-force answers for the olympiad problems (src/olimpiada.ts), written in plain JS and on purpose
// a different way than the C++ solutions, so the examples and hidden tests are checked by two methods.
const nums = (s: string) => s.trim().split(/\s+/).map(BigInt);
const N = (x: bigint) => Number(x);

const rev = (x: number) => Number(String(x).split('').reverse().join(''));
function divsum(x: number) { let s = 0; for (let d = 1; d < x; d++) if (x % d === 0) s += d; return s }
const gcd = (a: number, b: number): number => b ? gcd(b, a % b) : a;
function prime(x: number) { if (x < 2) return false; for (let d = 2; d * d <= x; d++) if (x % d === 0) return false; return true }
function isqrt(x: bigint) { let r = BigInt(Math.floor(Math.sqrt(Number(x)))); while (r * r > x) r--; while ((r + 1n) * (r + 1n) <= x) r++; return r }
const two = (x: number) => String(x).padStart(2, '0');

export const BRUT: Record<string, (inp: string) => string> = {
  trepte(inp) {
    const [c, n, ...h] = nums(inp).map(N);
    const lens: number[] = [];
    for (let i = 0; i < n; i++) { let j = i; while (j + 1 < n && h[j + 1] > h[j]) j++; if (i === 0 || h[i] <= h[i - 1]) lens.push(j - i + 1) }
    const m = Math.max(...lens);
    return String(c === 1 ? m : lens.filter(l => l === m).length);
  },
  oglinda(inp) {
    const [c, n, ...a] = nums(inp).map(N);
    if (c === 1) return String(a.filter(x => rev(x) === x).length);
    return String(a.slice(0, n).reduce((s, x) => s + BigInt(x + rev(x)), 0n));
  },
  bogate(inp) {
    const [c, a, b] = nums(inp).map(N);
    const r: number[] = [];
    for (let x = a; x <= b; x++) if (c === 1 ? divsum(x) > x : divsum(x) === x && x > 1) r.push(x);
    return c === 1 ? String(r.length) : r.length ? r.join(' ') : '0';
  },
  ciocolata(inp) {
    const [c, n, ...v] = nums(inp).map(N);
    if (c === 1) {
      let s = 0n;
      for (let i = 0; i < n; i++) { const a = v[2 * i], b = v[2 * i + 1]; let L = Math.min(a, b); while (a % L || b % L) L--; s += BigInt(a / L) * BigInt(b / L) }
      return String(s);
    }
    let L = Math.min(...v);
    while (v.some(x => x % L)) L--;
    return String(L);
  },
  ceas(inp) {
    const [c, h0, m0, k0] = nums(inp).map(N);
    let t = h0 * 60 + m0, cnt = 0;
    const pal = (t: number) => { const s = two(Math.floor(t / 60)) + two(t % 60); return s === s.split('').reverse().join('') };
    const days = Math.floor(k0 / 1440);
    let k = k0 % 1440;
    if (days) { let perDay = 0; for (let x = 0; x < 1440; x++) if (pal(x)) perDay++; cnt += days * perDay }
    while (k--) { t = (t + 1) % 1440; if (pal(t)) cnt++ }
    t = (h0 * 60 + m0 + k0) % 1440;
    return c === 1 ? two(Math.floor(t / 60)) + ':' + two(t % 60) : String(cnt);
  },
  goldbach(inp) {
    const [c, n] = nums(inp).map(N);
    if (c === 1) { let x = n; while (!prime(x)) x++; return String(x) }
    if (n % 2 === 1) return prime(n - 2) ? 2 + ' ' + (n - 2) : '-1';
    for (let p = 2; p <= n - p; p++) if (prime(p) && prime(n - p)) return p + ' ' + (n - p);
    return '-1';
  },
  semnale(inp) {
    const [c, n, ...a] = nums(inp).map(N);
    const bin = (x: number) => x.toString(2);
    if (c === 2) return String(a.slice(0, n).filter(x => bin(x) === bin(x).split('').reverse().join('')).length);
    let best = a[0];
    for (const x of a) { const k = bin(x).split('1').length - 1, kb = bin(best).split('1').length - 1; if (k > kb || (k === kb && x < best)) best = x }
    return String(best);
  },
  iepuri(inp) {
    const [c, n] = nums(inp);
    const f = [1n, 2n];
    while (f.at(-1)! + f.at(-2)! <= n) f.push(f.at(-1)! + f.at(-2)!);
    if (c === 1n) return String(f.filter(x => x <= n).at(-1));
    // every way to write n with distinct, non-neighbouring terms: there is just one; find it by search
    const out: bigint[] = [];
    function go(i: number, left: bigint): boolean {
      if (left === 0n) return true;
      for (let j = i; j >= 0; j--) if (f[j] <= left) { out.push(f[j]); if (go(j - 2, left - f[j])) return true; out.pop() }
      return false;
    }
    go(f.length - 1, n);
    return out.join(' ');
  },
  holul(inp) {
    const v = nums(inp);
    if (v[0] === 1n) {
      const x = v[1]; let d = 0n;
      for (let i = 1n; i * i <= x; i++) if (x % i === 0n) d += i * i === x ? 1n : 2n;
      return (d % 2n) + ' ' + d;
    }
    const [, a, b] = v;
    if (b - a <= 200000n) { let k = 0; for (let x = a; x <= b; x++) { const r = isqrt(x); if (r * r === x) k++ } return String(k) }
    return String(isqrt(b) - isqrt(a - 1n));
  },
  ultima(inp) {
    const [c, ...v] = nums(inp);
    const pw = (a: bigint, b: bigint) => { let r = 1n, x = a % 10n, e = b; while (e > 0n) { if (e & 1n) r = r * x % 10n; x = x * x % 10n; e >>= 1n } return r };
    if (c === 1n) return String(pw(v[0], v[1]));
    let s = 0n;
    for (let i = 0; i < N(v[0]); i++) s += pw(v[2 * i + 1], v[2 * i + 2]);
    return String(s % 10n);
  },
  drumetie(inp) {
    const [c, n, ...d] = nums(inp).map(N);
    const alt = [0];
    for (let i = 0; i < n; i++) alt.push(alt[i] + d[i]);
    if (c === 1) return String(Math.max(...alt));
    let best = 0;
    for (let i = 0; i < alt.length; i++) for (let j = i; j < alt.length; j++) best = Math.max(best, alt[j] - alt[i]);
    return String(best);
  },
};
