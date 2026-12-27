// The drawings: a few thin lines and one orange mark in each.
import { calm, clamp, lerp, ease } from './core.js';
const TAU = Math.PI * 2, HOT = '#ff5222', MONO = 'ui-monospace,"SF Mono",Menlo,Consolas,monospace';
export const ink = () => { const k = document.documentElement.dataset.theme === 'dark' ? '#efefe9' : '#161513'; return { ink: k, text: k, hi: k, b: HOT }; };
const wide = () => 1.4;
const line = (c, k, pts, col = k.ink, w = wide()) => { c.beginPath(); pts.forEach(p => c.lineTo(...p)); c.strokeStyle = col; c.lineWidth = w; c.lineCap = c.lineJoin = 'round'; c.stroke(); };
const rect = (x, y, w, h) => [[x, y], [x + w, y], [x + w, y + h], [x, y + h]];
const round = (x, y, a, b = a, from = 0, to = TAU, n = 30) => Array.from({ length: n }, (_, i) => { const t = lerp(from, to, i / (to - from >= TAU ? n : n - 1)); return [x + Math.cos(t) * a, y + Math.sin(t) * b]; });
const type = (c, s, x, y, px, col) => { c.font = `500 ${px}px ${MONO}`; c.fillStyle = col; c.textAlign = 'left'; c.textBaseline = 'alphabetic'; c.fillText(s, x, y); };
const fitted = (c, s, px, W) => { c.font = `500 ${px}px ${MONO}`; return px * Math.min(1, W / c.measureText(s).width); };
const dot = (c, k, x, y, r = 5, col = k.b) => { c.beginPath(); c.arc(x, y, r, 0, TAU); c.fillStyle = col; c.fill(); };
export const art = TRIP => ({
  hi(c, w, h, t, p, k) { dot(c, k, clamp(p.x, w * .74, w - 26), clamp(p.y, 26, h - 80), 7); },
  // one line, one step for every stop
  path(c, w, h, t, p, k) { const n = TRIP.length, now = p.in ? clamp(Math.floor(p.x / w * n), 0, n - 1) : calm ? n - 1 : Math.min(n - 1, Math.floor(t * 1.1 % (n + 3))), W = (w - 24) / n, y = i => lerp(h - 22, h * .34, i / (n - 1)), pts = []; for (let i = 0; i < n; i++) pts.push([10 + i * W, y(i)], [10 + (i + 1) * W, y(i)]); line(c, k, pts);
    const X = 10 + (now + .5) * W, Y = y(now) - 9, [when, name] = TRIP[now], px = fitted(c, name, clamp(w * .042, 13, 18), w * .8), nw = c.measureText(name).width, x = clamp(X + 6 - nw, 4, w - nw - 4), over = clamp(Math.floor((x + nw - 10) / W), now, n - 1); dot(c, k, X, Y, 5.5); const b = Math.min(Y - px * 2.1, y(over) - px * 1.9); type(c, name, x, b, px, k.text); c.globalAlpha = .7; type(c, when, x, b + px * 1.25, px * .8, k.text); c.globalAlpha = 1; },
  title(c, w, h, t, p, k) { const T = [['PM', 'Product manager'], ['EM', 'Engineering manager'], ['HM', 'Hiring manager'], ['IC', 'Individual contributor'], ['Whatever', 'it takes.']], u = calm ? 4 : (t / 1.4) % 6.5, i = Math.min(4, Math.floor(u)), f = calm ? 1 : clamp((u - i) / .25, 0, 1), last = i === 4, x = 16, W = w - 32; c.globalAlpha = f;
    if (last) { const s = fitted(c, 'it takes.', h * .3, W); type(c, T[4][0], x, h - 20 - s, s, k.b); type(c, T[4][1], x, h - 20, s, k.b); } else { type(c, T[i][0], x, h - 46, Math.min(h * .4, w * .42), k.text); c.globalAlpha = f * .7; type(c, T[i][1], x, h - 20, fitted(c, T[i][1], 14, W), k.text); } c.globalAlpha = 1; },
  direction(c, w, h, t, p, k) { const R = Math.min(w, h) * .36, X = w / 2, Y = h / 2, a = Math.atan2(p.y - Y, p.x - X); line(c, k, [...round(X, Y, R, R, 0, TAU, 60), [X + R, Y]]); line(c, k, [[X, Y], [X + Math.cos(a) * R * .72, Y + Math.sin(a) * R * .72]], k.b, 2.5); dot(c, k, X, Y, 3, k.ink); },
  // four lines drawn, the fifth still to come
  rough(c, w, h, t, p, k) { const L = Math.min(w * .5, h), x = (w - L) / 2, g = h * .13, y0 = h / 2 - g * 2; for (let i = 0; i < 5; i++) { const y = y0 + (4 - i) * g, u = i < 4 ? 1 : calm ? .35 : ease(clamp(t * .4 % 1.6, 0, 1)); line(c, k, [[x, y], [x + L * u, y]], i < 4 ? k.ink : k.b, i < 4 ? wide() : 2.5); } },
  // the wall, and the way round it
  stepback(c, w, h, t, p, k) { const R = Math.min(w * .34, h * .56), X = w / 2, Y = h * .5 + R * .5, f = calm ? 1 : ease(clamp((t % 4) / 2, 0, 1)), n = Math.max(2, Math.ceil(40 * f)), way = round(X, Y, R, R, Math.PI, TAU, 40).slice(0, n); line(c, k, [[X, Y], [X, Y - R * .68]], k.ink, 1.4); line(c, k, way, k.b, 2.5); dot(c, k, ...way[0], 3, k.ink); dot(c, k, ...way[n - 1], 4.5); },
  fingers(c, w, h, t, p, k) { const g = Math.min(w * .11, h * .2), x0 = w / 2 - g * 2, hs = [.34, .58, .7, .61, .45], act = p.in ? clamp(Math.round((p.x - x0) / g), 0, 4) : Math.floor(t / 1.3) % 5; for (let i = 0; i < 5; i++) line(c, k, [[x0 + i * g, h * .84], [x0 + i * g, h * (.84 - hs[i])]], i === act ? k.b : k.ink, i === act ? 2.5 : 1.4); },
  balance(c, w, h, t, p, k) { const H = h * .56, W = H * .74, g = Math.min(W * .55, (w - W * 3) / 4), x0 = (w - W * 3 - g * 2) / 2, pick = p.in ? clamp(Math.floor(p.x / w * 3), 0, 2) : [1, 0, 2][Math.floor(t / 2.4) % 3]; for (let i = 0; i < 3; i++) { const q = rect(x0 + i * (W + g), (h - H) / 2, W, H); line(c, k, [...q, q[0]], i === pick ? k.b : k.ink, i === pick ? 2.5 : 1.4); } },
  grow(c, w, h, t, p, k) { const u = calm ? 9 : (t * .9) % 7, y = l => h * (.82 - l * .32), x = (l, i) => w / 2 + (i - (2 ** l - 1) / 2) * (Math.min(w * .7, h * 1.3) / 2 ** l); for (let l = 0; l < 2; l++) for (let i = 0; i < 2 ** l; i++) for (const s of [0, 1]) { const f = clamp(u - l * 1.2 - .5, 0, 1); if (f) line(c, k, [[x(l, i), y(l)], [lerp(x(l, i), x(l + 1, i * 2 + s), f), lerp(y(l), y(l + 1), f)]]); } for (let l = 0; l < 3; l++) for (let i = 0; i < 2 ** l; i++) if (u > l * 1.2 + .3 || !l) dot(c, k, x(l, i), y(l), l ? 3.5 : 6, l ? k.ink : k.b); },
  sure(c, w, h, t, p, k) { const n = calm ? 4 : Math.floor(Math.min(5, (t * .7) % 7.5)), s = '99' + (n ? '.' + '9'.repeat(n) : '') + '%'; type(c, s, 16, h - 18, fitted(c, '99.99999%', h * .6, w - 32), k.ink); }
});
