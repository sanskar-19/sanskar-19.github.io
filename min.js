// The professional bento. Every graphic is drawn from the idea it sits under.
import { IDEAS as ALL, SURE, toy, calm, clamp, lerp, ease } from './core.js';
import { YEARS } from './github.js';
import { art, ink } from './quiet.js';
const $ = s => document.querySelector(s), TAU = Math.PI * 2, root = document.documentElement, dark = () => root.dataset.theme === 'dark';
const POST = 'https://medium.com/@sanskaaragrawal2001/from-founding-engineer-to-whatever-comes-next-000e0596f34a', GH = 'https://github.com/sanskar-19', LINKS = [['Resume', 'resume.html'], ['LinkedIn', 'https://www.linkedin.com/in/sanskarag/'], ['GitHub', GH], ['Medium', 'https://medium.com/@sanskaaragrawal2001'], ['Email', 'mailto:sanskar.agrawal.cse@gmail.com']];
// when, where, what as, the one line to remember (<em> is orange), the detail under it, a link. Oldest first; the last one is now.
const MOM = 'https://www.linkedin.com/feed/update/urn:li:activity:7366073193964519425/';
const TRIP = [
  ['Before school', 'Mom', 'At home', 'My first teacher was <em>my mom</em>.', 'She made me chapter notebooks, asked me questions out loud, and gave me “mini-exams” after work. I was a little scared when she came to check my answers. Looking back, it wasn’t about being strict. It was how she made learning stick, and it taught me to focus, keep at it and stay curious.', ['Read the story Flint shared', MOM]],
  ['2018', 'Tagore Public School', 'Higher secondary, maths and computer science', 'I finished school with <em>95.8%</em>.', 'I studied maths and computer science in Allahabad, then went on to a computer science degree.'],
  ['2019', 'Institute of Engineering and Technology', 'BTech, computer science', 'One degree, and <em>six internships</em> on the side.', 'I graduated in 2023 with 9.06 out of 10. By then I’d already worked at six companies.'],
  ['2021', 'BookSouls', 'Web engineer, intern', 'Where it all <em>started</em>.', 'My first internship: two months of building web pages that work on any screen.'],
  ['2021', 'TrainerGoesOnline', 'Founding engineer, intern', '100+ trainers.<br><em>$1M+</em> in new sales.', 'I was a founding engineer, still in college. We built sales pages for fitness trainers around the world. I raised the page speed score by 74%, and India Today featured the company.'],
  ['2021', 'QuillHash', 'Web engineer, intern', 'Launch, check and watch <em>smart contracts</em> in one place.', 'I helped build Quillplay, the platform that does it.'],
  ['2021', 'Indian Influencer Network', 'Software engineer, intern', 'A <em>new line of business</em>, started as an intern.', 'I introduced a marketplace for brands and influencers, and cut the code the site loads by 34%.'],
  ['2022', 'NestAway', 'Backend engineer, intern', 'Own a home the way you own <em>stocks</em>.', 'I built a way for several people to share one property. I also cut the code the site loads to under 4% of its original size.'],
  ['2022', 'My3dMeta', 'Intern, then founding engineer', 'The first version helped raise <em>~$1.3M</em>.', 'I built it as an intern, then became a founding engineer. Version two brought in 11,000+ 3D designers and game developers.'],
  ['2024', 'BrowserStack', 'Full stack engineer', 'I did the <em>research</em>, not just the code.', 'I worked on accessibility testing, and studied what a new group of customers needed from it.'],
  ['2024', 'Flint', 'Founding product engineer', '<em>~$2M</em> in revenue.<br>Two engineers.', 'I was employee #2. With the CTO, I built an AI teaching assistant for schools, took it from 80 workspaces to 53,000, and made it over 8x faster. We raised a $15M Series A.'],
  ['2025', 'Flint', 'Engineering manager', 'Still building the product,<br>and now <em>the team too</em>.', 'I built Flint’s engineering machine from the ground up: from just me to a team that’s now 6 engineers. Hiring, onboarding, 1:1s, and unblocking whoever was stuck.'],
  ['2026', 'Flint', 'Chief of staff, product', 'Find the blocker.<br>See the loop.<br><em>Ship the idea.</em>', 'I look for what slows us down and the pattern behind it, then fix it or try something new. That’s helped the team get 5x more done and got non-engineers shipping code.', ['Read my post: From founding engineer to whatever comes next', POST]]];
const DRAW = art(TRIP);
// one brick a day, a week to a column; the more he did that day, the brighter it is. One scale for every year, so growth shows.
const TOP = Math.log(1 + Math.max(...YEARS.flatMap(y => y.days))), day = i => new Date(yr.year, 0, 1 + i, 12);
let yr = YEARS.at(-1), born = null, was = null, note = '';
const total = () => `${yr.total.toLocaleString('en')} contributions in ${yr.year}`, lit = n => n ? .26 + .74 * clamp(Math.log(1 + n) / TOP * 1.25, 0, 1) ** 1.4 : 0;
const year = (c, w, h, t, p, k) => { born ??= t; const W = w / 53.4, H = Math.min(h / 7, W * 1.7), y0 = (h - H * 7) / 2, g = Math.max(1.4, W * .2), skip = day(0).getDay(), n = day(0).getFullYear() % 4 ? 365 : 366, sel = p.in ? Math.floor(p.x / W) * 7 + Math.floor((p.y - y0) / H) - skip : -1;
  for (let i = 0; i < n; i++) { const q = i + skip, col = Math.floor(q / 7), u = calm ? 1 : ease(clamp((t - born) * 1.6 - col * .02, 0, 1)), a = lerp(lit(was?.days[i]), lit(yr.days[i]), u), hit = i === sel && i < yr.days.length; c.fillStyle = hit ? k.ink : a ? k.hi : k.ink; c.globalAlpha = hit ? 1 : a || .08; c.beginPath(); c.roundRect(col * W + g / 2, y0 + (q % 7) * H + g / 2, W - g, H - g, Math.min(3, W * .22)); c.fill(); } c.globalAlpha = 1;
  const d = yr.days[sel], s = d === undefined ? total() : `${d || 'No'} contribution${d === 1 ? '' : 's'} on ${day(sel).toLocaleDateString('en', { day: 'numeric', month: 'long' })}`; if (s !== note) $('#count').textContent = note = s; };
const ICON = {
  Email: '<path d="M3 5.5h18v13H3zM3.5 6.5 12 13l8.500-6.500" fill="none" stroke="currentColor" stroke-width="2.200" stroke-linejoin="round"/>',
  LinkedIn: '<path d="M4.980 3a2.500 2.500 0 1 1 0 5 2.500 2.500 0 0 1 0-5zM3 9.500h4V21H3zM9.500 9.500h3.800v1.600c.6-1.100 1.900-1.900 3.600-1.900 3.600 0 4.100 2.300 4.100 5.300V21h-4v-5.500c0-1.400 0-3-1.800-3s-2 1.400-2 2.900V21H9.500z"/>',
  Medium: '<ellipse cx="6.800" cy="12" rx="6.800" ry="6.800"/><ellipse cx="17.500" cy="12" rx="3.400" ry="6.400"/><ellipse cx="22.800" cy="12" rx="1.200" ry="5.700"/>',
  Resume: '<path d="M5 3h9l5 5v13H5zM9 12.500h6M9 16.500h6" fill="none" stroke="currentColor" stroke-width="2.200" stroke-linejoin="round" stroke-linecap="round"/>',
  GitHub: '<path d="M12 .297c-6.630 0-12 5.373-12 12 0 5.303 3.438 9.800 8.205 11.385.6.113.82-.258.82-.577 0-.285-.010-1.040-.015-2.040-3.338.724-4.042-1.610-4.042-1.610C4.422 18.070 3.633 17.700 3.633 17.700c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.070 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.760-1.605-2.665-.300-5.466-1.332-5.466-5.930 0-1.310.465-2.380 1.235-3.220-.135-.303-.540-1.523.105-3.176 0 0 1.005-.322 3.300 1.230.960-.267 1.980-.399 3-.405 1.020.006 2.040.138 3 .405 2.280-1.552 3.285-1.230 3.285-1.230.645 1.653.240 2.873.120 3.176.765.840 1.230 1.910 1.230 3.220 0 4.610-2.805 5.625-5.475 5.920.420.360.810 1.096.810 2.220 0 1.606-.015 2.896-.015 3.286 0 .315.210.690.825.570C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/>' };
// the route: who I am, where I've been, how I think, say hi. 
const IDEAS = ['title', 'direction', 'rough', 'stepback', 'fingers', 'balance', 'grow'].map(n => ALL.find(d => d.toy === n)), ROUTE = ['hi', 'trip', ...IDEAS.map(d => d.toy), 'sure', 'links'];
const NOW = TRIP.at(-1), pic = (host, name) => toy(host, DRAW[name] || name, ink), out = u => u.startsWith('mailto') ? '' : ' target="_blank" rel="me noopener"';
$('#grid').innerHTML = `<section class="b" id="hi"><div class="pic"></div><h1>Hi, I’m <br>Sanskar.</h1><p>I love learning, finding new patterns, optimising workflows, closing the loops and iterating on them.</p><button id="mode" aria-label="Dark mode"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="2.4"/><path d="M12 3a9 9 0 0 1 0 18z" fill="currentColor"/></svg></button></section>`
  + `<button class="b" id="trip" aria-haspopup="dialog"><h2>Road so far</h2><div class="pic" aria-hidden="true"></div><div class="now"><h4>${NOW[2]} at ${NOW[1]}</h4><h3>${NOW[3]}</h3><p>I look for what slows us down, then fix it or try something new.</p></div></button>`
  + IDEAS.map((d, i) => `<button class="b" id="${d.toy}" data-i="${i}" style="grid-area:${d.toy}"><h2>${d.head}</h2><div class="pic" aria-hidden="true"></div></button>`).join('')
  + `<section class="b" id="sure" style="grid-area:sure"><h2 style="max-width:none">${SURE}</h2><div class="pic" style="top:104px" aria-hidden="true"></div></section>`
  + `<section class="b" id="links"><header><h2>Come say hi</h2><span id="count"></span><div id="years" role="group" aria-label="GitHub contributions by year">${YEARS.map((y, i) => `<button data-y="${i}">${y.year}</button>`).join('')}</div></header><a id="gh" href="${GH}" target="_blank" rel="noopener"></a><nav aria-label="Contact">${LINKS.map(([n, u]) => `<a href="${u}"${out(u)}><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">${ICON[n]}</svg>${n}</a>`).join('')}</nav></section>`;

pic($('#hi .pic'), 'hi'); IDEAS.forEach(d => pic($(`#${d.toy} .pic`), d.toy)); pic($('#sure .pic'), 'sure'); toy($('#trip .pic'), DRAW.path, ink); toy($('#gh'), year, ink);
const pick = i => { was = yr; yr = YEARS[i]; born = null; $('#count').textContent = note = total(); $('#gh').setAttribute('aria-label', `GitHub: ${total()}`); document.querySelectorAll('#years button').forEach((b, n) => b.setAttribute('aria-pressed', n === i)); };
pick(YEARS.length - 1); was = null; $('#years').onclick = e => { const b = e.target.closest('button'); if (b) pick(+b.dataset.y); };
// light or dark: follows the system until someone picks
const paint = m => { root.dataset.theme = m; $('#mode').setAttribute('aria-pressed', m === 'dark'); }; paint(root.dataset.theme);
$('#mode').onclick = () => { const m = dark() ? 'light' : 'dark'; paint(m); try { localStorage.theme = m; } catch {} };
matchMedia('(prefers-color-scheme:dark)').addEventListener('change', e => { try { if (localStorage.theme) return; } catch {} paint(e.matches ? 'dark' : 'light'); });
// the whole journey, from the first teacher to now
const jr = $('#journey'), road = $('#road');
$('#road ol').innerHTML = TRIP.map(([when, at, role, line, did, link], i) => `<li${i === TRIP.length - 1 ? ' class="last"' : ''}><time>${when}</time><div><h4>${at}<span>${role}</span></h4><h3>${line}</h3><p>${did}</p>${link ? `<a href="${link[1]}" target="_blank" rel="noopener">${link[0]}</a>` : ''}</div></li>`).join('');
const walk = () => { const mark = road.scrollTop >= road.scrollHeight - road.clientHeight - 4 ? 1e9 : road.getBoundingClientRect().top + road.clientHeight * .55; document.querySelectorAll('#road li').forEach(l => l.classList.toggle('been', l.getBoundingClientRect().top < mark)); };
road.addEventListener('scroll', walk, { passive: true });
$('#trip').onclick = () => { jr.showModal(); road.scrollTop = 0; walk(); road.focus(); };
jr.onclick = e => { if (e.target === jr || e.target.closest('[data-x]')) jr.close(); };
// an opened idea
const dlg = $('dialog'); let at = 0;
const show = i => { at = (i + IDEAS.length) % IDEAS.length; const d = IDEAS[at]; const box = $('#art'); box.replaceChildren(); toy(box, DRAW[d.toy], ink); $('#sayh').textContent = d.head; $('#say blockquote').textContent = `“${d.say}”`; $('#say nav span').textContent = `${at + 1} of ${IDEAS.length}`; };
$('#grid').addEventListener('click', e => { const b = e.target.closest('[data-i]'); if (b) { show(+b.dataset.i); dlg.showModal(); } });
let x0 = null; dlg.onclick = e => { const g = e.target.closest('[data-go]'); if (g) show(at + +g.dataset.go); else if (e.target === dlg || e.target.closest('[data-x]')) dlg.close(); }; dlg.onkeydown = e => { if (e.key === 'ArrowRight') show(at + 1); if (e.key === 'ArrowLeft') show(at - 1); }; dlg.ontouchstart = e => x0 = e.touches[0].clientX; dlg.ontouchend = e => { const d = e.changedTouches[0].clientX - x0; if (Math.abs(d) > 60) show(at - Math.sign(d)); }; dlg.onclose = () => $('#art').replaceChildren();
