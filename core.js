// The words and the small living pictures. All three designs share this file.
export const IDEAS = [
  { toy: 'direction', short: 'Not too far out', head: 'I don’t plan too far out.', say: 'I do have a direction. But if I add a structure to it, I get lazy enough to fit that structure. Why plan to be there in six months, when I’d aim for one?' },
  { toy: 'rough', short: 'Rough is fine. Empty isn’t.', head: 'Rough is fine. Empty isn’t.', say: 'There is no perfect solution. Get to the first 80%, then iterate. But the first version still has to hold some value. Never launch something just for the sake of doing it.' },
  { toy: 'stepback', short: 'Stuck? Step back.', head: 'Stuck? Step back.', say: 'Engineers are DFS. They go super deep. I had to learn BFS, and it was really hard. But most of the hardest problems end up having a super simple solution.' },
  { toy: 'grow', short: 'Grow people', head: 'Doing it myself is linear.', say: 'I could have done it faster myself. But then how would other people grow? I’d end up becoming the bottleneck. I want everybody to grow, below me or above me.' },
  { toy: 'fingers', short: 'Ask. Don’t guess.', head: 'Ask. Don’t guess.', say: 'We say ‘be in the user’s shoes’, but it’s actually really hard. No two minds are the same, like the fingers of your hand. That’s why I value human to human interaction.' },
  { toy: 'balance', short: 'AI writes. We choose.', head: 'AI can write it. We still choose.', say: 'I haven’t written code by hand in about a year, and I feel good about that. What won’t get replaced is choosing the direction. There’s no perfect system, only trade-offs. And guard the data.' },
  { toy: 'title', short: 'What do I do?', head: 'What exactly do I do?', say: 'It’s the question I keep coming back to, and it works in my favour. I do whatever I’m best at, given the situation. Hand me one fixed title and I’d get bored of it.' }];
export const SURE = 'We can never say we’re 100% sure about something.';
export const calm = matchMedia('(prefers-reduced-motion: reduce)').matches, clamp = (x, a, b) => Math.min(b, Math.max(a, x)), lerp = (a, b, t) => a + (b - a) * t, ease = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
const hash = (a, b = 0) => { const s = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return s - Math.floor(s); }, TAU = Math.PI * 2;

export const ptr = { x: innerWidth * .6, y: innerHeight * .4, at: -9e9 }; addEventListener('pointermove', e => { ptr.x = e.clientX; ptr.y = e.clientY; ptr.at = performance.now(); }, { passive: true });
const dot = (c, x, y, r, f) => { c.fillStyle = f; c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); c.fill(); };
// each picture: (context, width, height, seconds, pointer inside it, colours, its own memory)
const DRAW = {};
// Runs one picture inside an element, only while it is on screen.
export function toy(el, name, colours) {
  const cv = document.createElement('canvas'), c = cv.getContext('2d'); cv.setAttribute('aria-hidden', 'true'); el.append(cv); let w = 0, h = 0, on = true, box = null; const seed = Math.random() * 2, t0 = performance.now(), q = { x: 0, y: 0, in: false };
  const fit = () => { w = el.clientWidth; h = el.clientHeight; const d = Math.min(2, devicePixelRatio || 1); cv.width = Math.max(1, w * d); cv.height = Math.max(1, h * d); c.setTransform(d, 0, 0, d, 0, 0); }; new ResizeObserver(fit).observe(el); fit(); new IntersectionObserver(e => on = e.at(-1).isIntersecting).observe(el);
  (function loop(n) { requestAnimationFrame(loop); if (!on || !w || !h) return; const t = (n - t0) / 1000 + seed; box = cv.getBoundingClientRect(); const idle = n - ptr.at > 3500, sx = w / (box.width || 1), tx = idle ? w * (.5 + .46 * Math.cos(t * .55)) : (ptr.x - box.left) * sx, ty = idle ? h * (.5 + .42 * Math.sin(t * .8)) : (ptr.y - box.top) * sx; q.x = lerp(q.x, tx, .12); q.y = lerp(q.y, ty, .12); q.in = !idle && ptr.x > box.left && ptr.x < box.right && ptr.y > box.top && ptr.y < box.bottom; c.clearRect(0, 0, w, h); (DRAW[name] || name)(c, w, h, t, q, typeof colours === 'function' ? colours() : colours); })(performance.now());
}
