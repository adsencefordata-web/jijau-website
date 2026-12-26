import { createTree } from './tree.js';
import DATA from './data.json';
import { ambulance } from './ambulance.js';

const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const linkify = s => esc(s).replace(/(\d{5} ?\d{5})/g, m => `<a href="tel:${m.replace(/\s/g, '')}">${m}</a>`);
const store = { get: k => { try { return localStorage.getItem(k); } catch { return null; } }, set: (k, v) => { try { localStorage.setItem(k, v); } catch { } } };
const pic = (id, s = 'f') => `img/${s}/${id}.webp`;

// ---------------------------------------------------------------- language
let L = 0; // 0 English, 1 Marathi
const t = a => a[L];
const onLang = [];
const nodes = $$('[data-mr]').map(n => [n, n.innerHTML, n.dataset.mr]);
function setLang(l) {
  L = l; document.documentElement.lang = l ? 'mr' : 'en';
  nodes.forEach(([n, en, mr]) => { n.innerHTML = l ? mr : en; });
  $('#lang').textContent = l ? 'English' : 'मराठी'; $('#lang').setAttribute('aria-label', l ? 'English, switch language' : 'मराठी, switch language to Marathi');
  store.set('jijau-lang', l); onLang.forEach(f => f());
}
$('#lang').onclick = () => setLang(1 - L);

// ---------------------------------------------------------------- day and night
const root = document.documentElement; let day = root.classList.contains('day');
function setDay(d) {
  day = d; root.classList.toggle('day', d); store.set('jijau-theme', d ? 'day' : 'night'); $('meta[name=theme-color]').content = d ? '#fbf8f1' : '#0c1424';
  if (tree) { tree.S.day = d ? 1 : 0; onScroll(); } themeText();
}
const themeText = () => $$('[data-theme-btn]').forEach(b => { const x = day ? t(['Switch to night', 'रात्रीचे रूप']) : t(['Switch to day', 'दिवसाचे रूप']); b.setAttribute('aria-label', x); b.title = x; const s = $('span', b); if (s) s.textContent = x; });
$$('[data-theme-btn]').forEach(b => { b.onclick = () => setDay(!day); }); onLang.push(themeText);

// numbers roll up from zero to their value, keeping any words or plus sign around them
function roll(b) {
  if (reduced) return; const full = b.dataset.full || b.textContent, m = full.match(/\d[\d,]*/); if (!m) return; const N = +m[0].replace(/,/g, ''); if (N < 2) return;
  b.dataset.full = full; const id = b._r = (b._r || 0) + 1, t0 = performance.now(), D = N < 10 ? 700 : 1500;
  const go = n => { if (b._r !== id) return; const p = clamp((n - t0) / D), v = Math.round(N * (1 - Math.pow(1 - p, 4))); b.textContent = p < 1 ? full.replace(m[0], m[0].includes(',') ? v.toLocaleString('en-IN') : v) : full; if (p < 1) requestAnimationFrame(go); }; go(t0);
}

// each number rolls once, the first time it is really on view
const rolled = new WeakSet(), rollIn = el => $$('b', el).forEach(b => { if (!rolled.has(b)) { rolled.add(b); roll(b); } });
const rollSeen = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { rollSeen.unobserve(e.target); if (!rolled.has(e.target)) { rolled.add(e.target); roll(e.target); } } }), { threshold: .6 });
const watchRolls = () => $$('.base b,.year b,.mini b,.trio b,.trio3 b,.tools b').forEach(b => { if (!rolled.has(b)) rollSeen.observe(b); });

// ---------------------------------------------------------------- 3D tree
let tree = null;
try { tree = createTree($('#tree'), { map: DATA.map, reduced }); } catch (e) { document.documentElement.classList.add('no3d'); }

const PROG = [
  { k: 'healthcare', to: '#health', n: ['Healthcare', 'आरोग्यसेवा'], p: ['No one should have to choose between getting treatment and making ends meet.', 'उपचार घेणे आणि दैनंदिन गरजा भागवणे यापैकी एक निवडण्याची वेळ कोणावरही येऊ नये.'], s: [['3', 'free multispeciality hospitals', 'मोफत मल्टिस्पेशालिटी रुग्णालये'], ['50+', 'free clinics', 'मोफत दवाखाने'], ['35', 'free ambulances', 'मोफत रुग्णवाहिका']] },
  { k: 'education', to: '#education', n: ['Education', 'शिक्षण'], p: ['CBSE and English-medium schooling for children in remote villages, at no cost to the family.', 'दुर्गम गावांतील मुलांसाठी CBSE इंग्रजी माध्यमाचे शिक्षण, पूर्णपणे मोफत.'], s: [['10', 'free CBSE schools', 'मोफत CBSE शाळा'], ['20,000+', 'students benefited', 'विद्यार्थ्यांना लाभ'], ['405+', 'children with disabilities in our residential school', 'दिव्यांग मुले निवासी शाळेत']] },
  { k: 'careers', to: '#careers', n: ['Careers', 'करिअर'], p: ['Libraries, coaching and physical training for young people aiming at public service.', 'शासकीय सेवेचे ध्येय असणाऱ्या युवकांसाठी अभ्यासिका, मार्गदर्शन आणि मैदानी प्रशिक्षण.'], s: [['54', 'free UPSC-MPSC coaching academies', 'मोफत UPSC-MPSC प्रशिक्षण केंद्रे'], ['36', 'free police and army academies', 'मोफत पोलीस व सैन्य अकादमी'], ['4,000+', 'government officers created', 'घडलेले शासकीय अधिकारी']] },
  { k: 'women', to: '#women', n: ['Women', 'महिला'], p: ['Free training, tools and self-help groups, so a skill becomes an income.', 'मोफत प्रशिक्षण, साधने आणि बचत गट, म्हणजे कौशल्यातून उत्पन्न.'], s: [['1 lakh+', 'women trained for employment', 'महिलांना रोजगार प्रशिक्षण'], ['80,000+', 'in self-help groups', 'बचत गटांशी जोडलेल्या'], ['2,900+', 'sewing machines given', 'शिलाई मशीनचे वाटप']] },
  { k: 'farming', to: '#farming', n: ['Farming', 'शेती'], p: ['Free guidance that helps farming families earn in every season.', 'शेतकरी कुटुंबांना प्रत्येक हंगामात उत्पन्न मिळावे यासाठी मोफत मार्गदर्शन.'], s: [['6', 'areas of guidance, from dairy to vegetables', 'मार्गदर्शनाची क्षेत्रे, दुग्धव्यवसाय ते भाजीपाला']] }
];
// Counts come from the ambulance station list and the centre lists on jijausanstha.com
const DIST = [
  { n: ['Palghar', 'पालघर'], i: 'heal3', f: [['130+', 'bed free hospital at Zadpoli; 50 lakh+ people treated', 'खाटांचे मोफत रुग्णालय, झडपोली. ५० लाखांहून अधिक रुग्णांवर उपचार'], ['13', 'free ambulances, from Dahanu to Nalasopara', 'मोफत रुग्णवाहिका, डहाणू ते नालासोपारा'], ['405+', 'children with disabilities in a free residential school', 'दिव्यांग मुले मोफत निवासी शाळेत'], ['CBSE', 'free schools, including Zadpoli, Khodala and Mokhada', 'मोफत शाळा: झडपोली, खोडाळा, मोखाडा व इतर']] },
  { n: ['Thane', 'ठाणे'], i: 'heal22', f: [['130+', 'bed free hospital at Shahapur, with heart, cancer and dialysis care', 'खाटांचे मोफत रुग्णालय, शहापूर. हृदय, कर्करोग व डायलिसिस सेवा'], ['12', 'free ambulances, from Kasara to Badlapur', 'मोफत रुग्णवाहिका, कसारा ते बदलापूर'], ['CBSE', 'free schools, including Dolkhamb, Ambadi and Kasara', 'मोफत शाळा: डोळखांब, आंबाडी, कसारा व इतर'], ['Jobs', 'free police and army training at Shahapur, Murbad and Thane', 'पोलीस व सैन्य भरतीचे मोफत प्रशिक्षण: शहापूर, मुरबाड, ठाणे']] },
  { n: ['Raigad', 'रायगड'], i: 'gal162', f: [['2', 'free ambulances on call, day and night', 'मोफत रुग्णवाहिका, २४ तास'], ['Study', 'free libraries for students preparing for exams', 'स्पर्धा परीक्षांच्या विद्यार्थ्यांसाठी मोफत अभ्यासिका'], ['Books', 'free notebooks for schoolchildren every year', 'शालेय विद्यार्थ्यांना दरवर्षी मोफत वह्या']] },
  { n: ['Ratnagiri', 'रत्नागिरी'], i: 'heal21', f: [['130+', 'bed free hospital in Ratnagiri city, with cancer and heart care', 'खाटांचे मोफत रुग्णालय, रत्नागिरी शहर. कर्करोग व हृदय उपचार'], ['6', 'free ambulances at Ratnagiri, Lanja and Rajapur', 'मोफत रुग्णवाहिका: रत्नागिरी, लांजा, राजापूर'], ['Jobs', 'free police and army training at Ratnagiri and Lanja', 'पोलीस व सैन्य भरतीचे मोफत प्रशिक्षण: रत्नागिरी, लांजा'], ['Study', 'free libraries and UPSC-MPSC coaching', 'मोफत अभ्यासिका व UPSC-MPSC मार्गदर्शन']] },
  { n: ['Sindhudurg', 'सिंधुदुर्ग'], i: 'gal140', f: [['2', 'free ambulances on call, day and night', 'मोफत रुग्णवाहिका, २४ तास'], ['Books', 'free notebooks for schoolchildren every year', 'शालेय विद्यार्थ्यांना दरवर्षी मोफत वह्या']] }
];
const FW = { CBSE: 'CBSE', Jobs: 'भरती', Study: 'अभ्यास', Books: 'वह्या' };
let step = -1, dist = -1;
const rootsEl = $('#roots');
const goStep = i => { const r = rootsEl.getBoundingClientRect(), top = r.top + scrollY, span = r.height - innerHeight; scrollTo({ top: top + span * (i + .5) / 6, behavior: reduced ? 'auto' : 'smooth' }); };
onLang.push(() => {
  $('#rootnav').innerHTML = PROG.map((p, i) => `<li><button type="button" data-i="${i}" aria-current="${step === i}">${t(p.n)}</button></li>`).join('');
  $('#rootpanels').innerHTML = PROG.map((p, i) => `<article class="rp${step === i ? ' on' : ''}"><h2>${t(p.n)}</h2><p>${t(p.p)}</p><ul>${p.s.map(s => `<li><b>${L ? s[0].replace('1 lakh+', '१ लाख+') : s[0]}</b>${s[1 + L]}</li>`).join('')}</ul><a class="btn gold" href="${p.to}">${t(['See this work', 'हे कार्य पाहा'])}</a></article>`).join('');
  $('#dists').innerHTML = DIST.map((d, i) => `<button type="button" data-d="${i}" aria-pressed="${dist === i}">${t(d.n)}</button>`).join('');
  $('#pins').innerHTML = DIST.map(d => `<span>${t(d.n)}</span>`).join('');
  // all five cards stay in place and cross-fade, so switching never reloads a photo or changes the height
  $('#glimpse').innerHTML = DIST.map(d => `<div class="gc"><figure><img src="${pic(d.i)}" alt="" decoding="async">${d.i[0] === 'g' ? `<figcaption>${t(['Notebook distribution, all five districts', 'वही वाटप, पाचही जिल्हे'])}</figcaption>` : ''}</figure><ul>${d.f.map(f => `<li><b>${L ? FW[f[0]] || f[0] : f[0]}</b><span>${f[1 + L]}</span></li>`).join('')}</ul></div>`).join('');
  setDist(Math.max(0, dist));
});
let distHold = -1e9, distTimer = 0;
function setDist(i) {
  dist = i; $$('#dists button').forEach((x, k) => x.setAttribute('aria-pressed', k === i)); $$('#pins span').forEach((x, k) => x.classList.toggle('at', k === i));
  $$('.gc').forEach((x, k) => { x.classList.toggle('on', k === i); x.setAttribute('aria-hidden', k !== i); if (k === i && step === 5) rollIn(x); });
  if (tree) tree.S.dist = step === 5 ? i : -1;
}
$('#rootnav').onclick = e => { const b = e.target.closest('button'); if (b) goStep(+b.dataset.i); };
// pointing at a district, on its name or on the map itself, is enough; tapping and keys work too
$('#dists').addEventListener('pointerover', e => { const b = e.target.closest('button'); if (b && e.pointerType === 'mouse') { distHold = performance.now(); if (+b.dataset.d !== dist) setDist(+b.dataset.d); } });
$('.stick').addEventListener('pointermove', e => { if (step !== 5 || !tree || e.pointerType !== 'mouse' || tree.S.map < .9 || e.target.closest('#mapstep')) return; const i = tree.hit(e.clientX, e.clientY); $('.stick').style.cursor = i < 0 ? '' : 'pointer'; if (i >= 0) { distHold = performance.now(); if (i !== dist) setDist(i); } });
$('.stick').addEventListener('click', e => { if (step !== 5 || !tree || e.target.closest('#mapstep')) return; const i = tree.hit(e.clientX, e.clientY); if (i >= 0) { distHold = performance.now(); setDist(i); } });
$('#dists').onclick = e => { const b = e.target.closest('button'); if (!b) return; distHold = performance.now(); setDist(+b.dataset.d); b.scrollIntoView({ block: 'nearest', inline: 'center', behavior: 'smooth' }); };
setInterval(() => { if (step === 5 && performance.now() - distHold > 9000 && !reduced && !$('#mapstep').matches(':hover,:focus-within')) { if (++distTimer % 5 === 0) setDist((dist + 1) % 5); } else distTimer = 0; }, 1000);

let lastY = scrollY;
function onScroll() {
  const y = scrollY, vh = innerHeight, r = rootsEl.getBoundingClientRect(), span = r.height - vh, q = -r.top / span * 6; // 0..6 inside roots
  const fin = $('#join').getBoundingClientRect(), solid = $('.solid').getBoundingClientRect();
  const s = q < 0 ? -1 : Math.min(5, Math.floor(q));
  if (s !== step) { step = s; $$('.rp').forEach((p, i) => p.classList.toggle('on', i === s)); $$('#rootnav button').forEach((b, i) => { b.setAttribute('aria-current', i === s); if (i === s) { const n = $('#rootnav'); n.scrollTo({ left: b.offsetLeft - (n.clientWidth - b.offsetWidth) / 2, behavior: reduced ? 'auto' : 'smooth' }); } }); if (s >= 0 && s < 5) $$('.rp')[s].querySelectorAll('li b').forEach(roll); $('#rootnav').style.visibility = s < 0 || s === 5 ? 'hidden' : 'visible'; $('#mapstep').classList.toggle('on', s === 5); if (s === 5) rollIn($$('.gc')[dist]); if (tree) tree.S.dist = s === 5 ? dist : -1; }
  rootsEl.classList.toggle('in', q > -.12);
  if (tree) {
    const inFin = fin.top < vh * 1.2;
    let st = q < 0 ? clamp(1 + r.top / -vh, 0, 1) : clamp(q + .5, 1, 6);
    if (q >= 0) { const f = q - Math.floor(q), k = Math.min(5, Math.floor(q)); st = k + 1 + (k < 5 ? clamp((f - .72) / .28) : 0); }
    tree.S.stage = inFin ? 7 : st; tree.S.root = !inFin && q > -.25 && q < 5 ? Math.max(0, Math.floor(q)) : -1;
    tree.S.map = inFin ? 0 : clamp((q - 4.6) / .48); tree.S.night = inFin && !day ? 1 : 0;
    document.documentElement.style.setProperty('--night-on', inFin ? 1 : step === 5 ? .85 : 0);
    tree.setVisible(solid.top > 0 || solid.bottom < vh);
    $('#pins').classList.toggle('on', q > 5.08 && !inFin);
  }
  $('#nav').classList.toggle('on', y > vh * .45);
  $('#nav').classList.toggle('hide', y > lastY + 4 && solid.top < 0 && !$('#nav').classList.contains('open')); if (Math.abs(y - lastY) > 4) lastY = y;
}
addEventListener('scroll', onScroll, { passive: true }); addEventListener('resize', onScroll);
if (tree) {
  tree.onframe = () => { if (!$('#pins').classList.contains('on')) return; $$('#pins span').forEach((s, i) => { const [x, y] = tree.project(tree.centers[i]); s.style.transform = `translate(${x}px,${y}px) translate(-50%,-50%)`; }); };
  let px = 0, py = 0;
  addEventListener('pointermove', e => { tree.pointer(e.clientX, e.clientY, Math.hypot(e.clientX - px, e.clientY - py)); px = e.clientX; py = e.clientY; }, { passive: true });
  $$('.hero,.fin,.roots').forEach(s => s.addEventListener('click', e => { if (!e.target.closest('a,button')) tree.burst(); }));
}
$('#burger').onclick = () => { const o = $('#nav').classList.toggle('open'); $('#nav').classList.remove('hide'); $('#burger').setAttribute('aria-expanded', o); };
$('#menu').onclick = e => { if (e.target.closest('a')) { $('#nav').classList.remove('open'); $('#burger').setAttribute('aria-expanded', false); } };

// ---------------------------------------------------------------- song: the tree dances to it
const audio = $('#audio'); let an = null, buf, ac;
$('#song').onclick = async () => {
  if (!audio.paused) return audio.pause();
  if (!ac && location.protocol !== 'file:') try { ac = new AudioContext(); an = ac.createAnalyser(); an.fftSize = 256; buf = new Uint8Array(an.frequencyBinCount); const s = ac.createMediaElementSource(audio); s.connect(an); an.connect(ac.destination); } catch { an = null; }
  ac && ac.resume(); try { await audio.play(); } catch { } beat();
};
['play', 'pause', 'ended'].forEach(v => audio.addEventListener(v, () => $('#song').setAttribute('aria-pressed', !audio.paused)));
// soft background piece: starts with the visitor's first tap (browsers allow no sound before that), steps aside for the song and videos
const hope = $('#hope'), snd = $('#snd'); let want = store.get('jijau-snd') !== '0', busy = false, fade = 0;
hope.volume = 0;
function hopeTo(v) { cancelAnimationFrame(fade); const a = hope.volume, t0 = performance.now(); if (v && hope.paused) hope.play().catch(() => { }); const go = n => { const p = clamp((n - t0) / (v ? 3500 : 700)); hope.volume = clamp(a + (v - a) * p); if (p < 1) fade = requestAnimationFrame(go); else if (!v) hope.pause(); }; fade = requestAnimationFrame(go); }
const music = () => { snd.setAttribute('aria-pressed', want); hopeTo(want && !busy && !document.hidden ? .4 : 0); };
snd.setAttribute('aria-pressed', want); ['play', 'pause'].forEach(v => hope.addEventListener(v, () => snd.classList.toggle('live', !hope.paused)));
snd.onclick = () => { want = hope.paused || !want; store.set('jijau-snd', want ? 1 : 0); music(); };
const first = e => { ['pointerup', 'keydown'].forEach(v => removeEventListener(v, first)); if (want && !e.target.closest?.('#snd,#song,[data-play],#screen,#reel')) music(); };
['pointerup', 'keydown'].forEach(v => addEventListener(v, first)); document.addEventListener('visibilitychange', () => { if (!hope.paused || document.visibilityState === 'visible' && snd.dataset.on) music(); snd.dataset.on = want && !busy ? 1 : ''; });
const quiet = b => { if (b === busy) return; busy = b; if (b ? !hope.paused : want) music(); };
['play', 'pause', 'ended'].forEach(v => audio.addEventListener(v, () => quiet(!audio.paused)));
let avg = 0;
function beat() {
  if (audio.paused || !tree) { if (tree) tree.S.beat = 0; return; }
  let b; if (an) { an.getByteFrequencyData(buf); b = 0; for (let i = 1; i < 7; i++) b += buf[i]; b /= 6 * 255; avg += (b - avg) * .04; b = clamp((b - avg) * 5 + b * .22); } else b = Math.pow(Math.abs(Math.sin(audio.currentTime * 3.1)), 8) * .7;
  tree.S.beat = reduced ? 0 : b; requestAnimationFrame(beat);
}

// ---------------------------------------------------------------- helpers
const seen = (el, fn, o = {}) => new IntersectionObserver((es, ob) => es.forEach(e => { if (e.isIntersecting) { fn(true); if (o.once) ob.disconnect(); } else if (!o.once) fn(false); }), { threshold: o.th || 0 }).observe(el);
function fit(c) { const r = c.getBoundingClientRect(), d = Math.min(devicePixelRatio, 2); c.width = r.width * d; c.height = r.height * d; const x = c.getContext('2d'); x.setTransform(d, 0, 0, d, 0, 0); return [x, r.width, r.height]; }
// redraw only when the element itself changes size, not every time a phone's address bar slides
const onSize = (el, fn) => { let w = el.clientWidth, h = el.clientHeight, id = 0; new ResizeObserver(() => { if (el.clientWidth === w && el.clientHeight === h) return; w = el.clientWidth; h = el.clientHeight; clearTimeout(id); id = setTimeout(fn, 120); }).observe(el); };
const pos = (e, el) => { const r = el.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };

// founder: words light up as you read
const vow = $('#vow');
onLang.push(() => { vow.innerHTML = vow.textContent.split(' ').map(w => `<span>${esc(w)}</span>`).join(' '); vowLit(); });
const vowLit = () => { const r = vow.getBoundingClientRect(), k = clamp((innerHeight * .88 - r.top) / (innerHeight * .6)), s = $$('span', vow); s.forEach((w, i) => w.classList.toggle('lit', reduced || i / s.length < k)); };
addEventListener('scroll', vowLit, { passive: true });
{
  // the portrait gathers out of the same grain as the tree; growth rings carry what the work has become
  const RING = [[265, '1', ['village', 'गाव'], -80], [290, '3', ['free hospitals', 'मोफत रुग्णालये'], -153], [315, '10', ['free CBSE schools', 'मोफत CBSE शाळा'], -36], [340, '35', ['free ambulances', 'मोफत रुग्णवाहिका'], -141], [363, '54', ['free libraries', 'मोफत अभ्यासिका'], -55], [387, '5', ['districts of Konkan', 'कोकणातील जिल्हे'], -100]];
  const st = $('#story'), im = $('#pair'), c = $('#grainp'), b = Uint8Array.from(atob(DATA.pair), q => q.charCodeAt(0)), N = b.length / 4; let g, W, H, on = false, k = -1, tm = 0;
  const G = Array.from({ length: N }, (_, i) => { const v = b[i * 4 + 2] << 8 | b[i * 4 + 3], a = Math.random() * 6.283, r = .5 + Math.random() * .9; return [b[i * 4] / 256, b[i * 4 + 1] / 256, `rgb(${(v >> 11) * 8},${(v >> 5 & 63) * 4},${(v & 31) * 8})`, Math.cos(a) * r, Math.sin(a) * r, Math.random()]; });
  const ring = r => { let d = ''; for (let i = 0; i <= 90; i++) { const a = i / 90 * 6.2832 - 1.57, q = r * (1 + .012 * Math.sin(a * 3 + r) + .009 * Math.sin(a * 5 + r * 2)); d += (i ? 'L' : 'M') + (400 + Math.cos(a) * q).toFixed(1) + ' ' + (400 + Math.sin(a) * q).toFixed(1); } return d; };
  onLang.push(() => { $('#rings').innerHTML = RING.map(([r, n, l, a]) => { const x = 400 + Math.cos(a * Math.PI / 180) * r, y = 400 + Math.sin(a * Math.PI / 180) * r; return `<path d="${ring(r)}" pathLength="1" stroke-dasharray="1 1"/><text x="${x}" y="${y + 6}" text-anchor="middle"><tspan>${n}</tspan> ${t(l)}</text>`; }).join(''); k = -1; });
  const size = () => { [g, W, H] = fit(c); k = -1; };
  function draw(now) {
    if (!on) return; const r = st.getBoundingClientRect(), p = clamp(-r.top / (r.height - innerHeight)), e = reduced ? 1 : clamp((-r.top + innerHeight * .75) / (innerHeight * 1.15));
    if (Math.abs(p - k) > .0004 || e < 1) {
      k = p; const i = p < .3 ? 0 : p < .6 ? 1 : 2; $$('.chap').forEach((x, q) => x.classList.toggle('on', q === i));
      const ph = clamp((p - .1) / .12); im.style.opacity = ph; c.style.opacity = 1 - clamp((p - .16) / .1);
      if (ph < 1 || p < .27) { g.clearRect(0, 0, W, H); const s = Math.max(1.5, W / 190); for (const q of G) { const f = clamp(e * 1.6 - q[5] * .6), z = 1 - f * f * (3 - 2 * f); g.fillStyle = q[2]; g.globalAlpha = 1 - z * .7; g.fillRect((q[0] + q[3] * z) * W, (q[1] + q[4] * z + (z ? Math.sin(now / 900 + q[5] * 9) * .01 : 0)) * H, s, s); } }
      $$('#rings path').forEach((x, q) => { const f = clamp((p - .32 - q * .085) / .13); x.style.strokeDashoffset = 1 - f; x.style.opacity = f ? 1 - q * .06 : 0; }); $$('#rings text').forEach((x, q) => { const v = p > .4 + q * .085; if (v && x.style.opacity !== '1') roll(x.firstElementChild); x.style.opacity = v ? 1 : 0; });
    }
    requestAnimationFrame(draw);
  }
  size(); onSize(st.firstElementChild, size); seen(st, v => { if (v && !on) { on = true; requestAnimationFrame(draw); } else if (!v) on = false; });
}

// ---------------------------------------------------------------- cataract
{
  const c = $('#fog'), sec = $('.sight'), im = $('.sight-img'); let g, W, H, raf = 0;
  const paint = () => {
    [g, W, H] = fit(c); g.globalCompositeOperation = 'source-over'; g.clearRect(0, 0, W, H);
    const iw = im.naturalWidth || 4, ih = im.naturalHeight || 3, s = Math.max(W / iw, H / ih) * 1.06, sm = document.createElement('canvas'); sm.width = 60; sm.height = Math.max(8, Math.round(36 * H / W));
    const k = sm.width / W; let src = im, sw = iw, sh = ih; // halve step by step, so the blur stays soft instead of streaky
    while (sw > iw * s * k * 2) { const h = document.createElement('canvas'); h.width = Math.ceil(sw / 2); h.height = Math.ceil(sh / 2); h.getContext('2d').drawImage(src, 0, 0, h.width, h.height); src = h; sw = h.width; sh = h.height; }
    sm.getContext('2d').drawImage(src, (W - iw * s) / 2 * k, (H - ih * s) * .3 * k, iw * s * k, ih * s * k);
    g.imageSmoothingEnabled = true; g.imageSmoothingQuality = 'high'; g.drawImage(sm, 0, 0, W, H); g.fillStyle = 'rgba(226,222,205,.56)'; g.fillRect(0, 0, W, H);
  };
  const wipe = (x, y, r) => { g.globalCompositeOperation = 'destination-out'; const q = g.createRadialGradient(x, y, r * .25, x, y, r); q.addColorStop(0, 'rgba(0,0,0,.9)'); q.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = q; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); };
  const ready = () => { paint(); onSize(sec, () => { if (!sec.classList.contains('clear')) paint(); else [g, W, H] = fit(c); }); };
  im.complete && im.naturalWidth ? ready() : im.addEventListener('load', ready);
  // one deliberate act: the click clears the lens, and the words change to what that act means
  const clear = (x, y) => {
    if (!g || raf || sec.classList.contains('clear')) return; const t0 = performance.now(), D = reduced ? 1 : 2600, R = Math.hypot(Math.max(x, W - x), Math.max(y, H - y)) * 1.5;
    const go = n => { const p = clamp((n - t0) / D), r = 30 + R * p * p * (3 - 2 * p); wipe(x, y, r); wipe(x, y, r * .9); if (p < 1) raf = requestAnimationFrame(go); else { g.clearRect(0, 0, W, H); raf = 0; } }; raf = requestAnimationFrame(go);
    setTimeout(() => sec.classList.add('clear'), reduced ? 0 : 1100);
  };
  $('#clearfog').onclick = e => { clear(W * .62, H * .42); };
  sec.addEventListener('click', e => { if (!e.target.closest('.sight-txt')) clear(...pos(e, sec)); });
  $('#refog').onclick = () => { if (raf) return; sec.classList.remove('clear'); c.style.transition = 'none'; c.style.opacity = 0; paint(); c.offsetWidth; c.style.transition = 'opacity .9s'; c.style.opacity = 1; $('#clearfog').focus({ preventScroll: true }); };
}

// ---------------------------------------------------------------- hospitals
const S = { x: ['X-rays', 'एक्स-रे'], s: ['sonographies', 'सोनोग्राफी'], d: ['dental check-ups', 'दंत तपासण्या'], c: ['cataract surgeries', 'मोतीबिंदू शस्त्रक्रिया'], o: ['surgeries', 'शस्त्रक्रिया'], oo: ['other operations', 'इतर शस्त्रक्रिया'] };
const HOSP = [
  { n: ['Zadpoli', 'झडपोली'], i: 'heal3', tel: '9921892219', p: ['More than 50 lakh people have received free care here, in a mostly tribal region, over more than a decade. The infant care centre has supported more than 10,000 births.', 'दहा वर्षांहून अधिक काळ प्रामुख्याने आदिवासी भागात सेवा. ५० लाखांहून अधिक लोकांना येथे मोफत उपचार मिळाले आहेत.'], v: [[100, 'x'], [100, 's'], [100, 'd'], [25, 'c'], [10, 'oo']] },
  { n: ['Shahapur', 'शहापूर'], i: 'heal22', tel: '9921892219', p: ['Crystal Care hospital: cancer surgery, angiography, angioplasty and spine surgery, with a free dialysis centre.', 'क्रिस्टल केअर रुग्णालय: कर्करोग शस्त्रक्रिया, अँजिओग्राफी, अँजिओप्लास्टी, मणक्याच्या शस्त्रक्रिया आणि मोफत डायलिसिस केंद्र.'], v: [[100, 's'], [25, 'c'], [20, 'o']] },
  { n: ['Ratnagiri', 'रत्नागिरी'], i: 'heal21', tel: '7208612222', p: ['Specialised care for the south of Konkan: cancer surgery, angiography, angioplasty, spine surgery and dialysis.', 'कर्करोग शस्त्रक्रिया, अँजिओग्राफी, अँजिओप्लास्टी, मणक्याच्या शस्त्रक्रिया आणि डायलिसिससह विशेष सेवा.'], v: [[50, 's'], [25, 'c'], [20, 'o']] }
];
let hi = 1, ht = 0, stopped = false, hin = false;
function hosp() {
  $('#htabs').innerHTML = HOSP.map((x, i) => `<button role="tab" type="button" id="ht${i}" aria-controls="hp${i}" data-i="${i}">${t(x.n)}<i></i></button>`).join('');
  $('#hbody').innerHTML = HOSP.map((h, q) => `<div class="hp" id="hp${q}" role="tabpanel" aria-labelledby="ht${q}"><div class="hpic"><img src="${pic(h.i)}" alt="${t(['Jijau hospital, ', 'जिजाऊ रुग्णालय, '])}${t(h.n)}" loading="lazy"></div><div class="hinfo"><p>${t(h.p)}</p>${h.v.map(([n, k]) => `<div class="svc"><b>${n}+</b><span>${t(S[k])}</span><div class="dots" aria-hidden="true">${Array.from({ length: n }, (_, i) => `<i style="--i:${i}"></i>`).join('')}</div></div>`).join('')}<div class="row"><a class="btn gold" href="tel:${h.tel}">${t(['Call', 'कॉल करा'])} ${h.tel}</a><button class="btn line" type="button" data-sheet="healthcare">${t(['Full details', 'सविस्तर माहिती'])}</button></div></div></div>`).join(''); goH(hi);
}
function goH(i) { hi = i; ht = 0; $$('#htabs button').forEach((b, k) => { b.setAttribute('aria-selected', k === i); b.tabIndex = k === i ? 0 : -1; b.lastElementChild.style.transform = ''; }); $$('.hp').forEach((p, k) => p.classList.toggle('on', k === i)); if (hin) rollIn($$('.hp')[i]); $('#hhold').textContent = stopped ? t(['Resume slideshow', 'पुन्हा सुरू करा']) : t(['Pause slideshow', 'स्लाइड थांबवा']); $('#hhold').setAttribute('aria-pressed', stopped); }
// moves on every 4 seconds; waits while the pointer or keyboard focus is on it
{
  const el = $('#hospitals'); let last = 0; if (reduced) stopped = true;
  const held = () => stopped || document.hidden || $('#hbody').matches(':hover') || $('#htabs').matches(':hover') || $('#hbody').matches(':focus-within') || $$('dialog').some(d => d.open);
  const tick = n => { if (!hin) return; const d = Math.min(1500, n - last); last = n; if (!held()) { ht += d; if (ht >= 4e3) goH((hi + 1) % 3); } const b = $$('#htabs i')[hi]; if (b) b.style.transform = `scaleX(${stopped ? 1 : ht / 4e3})`; requestAnimationFrame(tick); };
  seen($('#hbody'), v => { if (v && !hin) { hin = true; rollIn($$('.hp')[hi]); last = performance.now(); requestAnimationFrame(tick); } else if (!v) hin = false; }, { th: .15 });
  $('#hhold').onclick = () => { stopped = !stopped; goH(hi); };
}
$('#htabs').onclick = e => { const b = e.target.closest('button'); if (b) goH(+b.dataset.i); };
$('#htabs').onkeydown = e => { const d = { ArrowRight: 1, ArrowLeft: 2 }[e.key]; if (d) { goH((hi + d) % 3); $('#ht' + hi).focus(); } };
onLang.push(hosp, () => {
  $('#trio').innerHTML = [['50+', ['free clinics with 100+ doctors, where patients are treated without paying a rupee', 'मोफत दवाखाने, १०० हून अधिक डॉक्टर. एक रुपयाही न घेता उपचार.']], ['25,000+', ['patients treated at the clinics so far', 'रुग्णांवर दवाखान्यांत उपचार']], ['50,000+', ['health check-ups carried out', 'आरोग्य तपासण्या पूर्ण']]].map(x => `<div><b>${x[0]}</b><p>${t(x[1])}</p></div>`).join('');
});

// ---------------------------------------------------------------- ambulance map
{
  const ST = [['Titwala', 'टिटवाळा', 73.203, 19.297, 1], ['Thane', 'ठाणे', 72.978, 19.218, 2], ['Kalyan', 'कल्याण', 73.135, 19.243, 1], ['Badlapur', 'बदलापूर', 73.265, 19.155, 1], ['Boisar', 'बोईसर', 72.756, 19.80, 1], ['Jawhar', 'जव्हार', 73.228, 19.913, 1], ['Rajapur', 'राजापूर', 73.518, 16.657, 1], ['Ambadi', 'अंबाडी', 73.06, 19.44, 1], ['Vikramgad', 'विक्रमगड', 73.09, 19.82, 1], ['Wada', 'वाडा', 73.135, 19.655, 1], ['Ratnagiri', 'रत्नागिरी', 73.33, 16.99, 4], ['Palghar', 'पालघर', 72.775, 19.697, 2], ['Lanja', 'लांजा', 73.548, 16.855, 1], ['Dahanu', 'डहाणू', 72.75, 19.97, 1], ['Kasara', 'कसारा', 73.475, 19.645, 1], ['Sindhudurg', 'सिंधुदुर्ग', 73.69, 16.11, 2], ['Raigad', 'रायगड', 73.18, 18.52, 2], ['Nalasopara', 'नालासोपारा', 72.83, 19.418, 1], ['Bhiwandi', 'भिवंडी', 73.063, 19.296, 1], ['Shahapur', 'शहापूर', 73.33, 19.452, 3], ['Zadpoli', 'झडपोली', 73.045, 19.752, 3], ['Safale', 'सफाळे', 72.835, 19.577, 1], ['Murbad', 'मुरबाड', 73.39, 19.257, 1], ['Mokhada', 'मोखाडा', 73.34, 19.93, 1]];
  const NS = 'http://www.w3.org/2000/svg', svg = $('#ambmap'), KX = Math.cos(18.3 * Math.PI / 180) * 100, X = lon => (lon - 72.5) * KX, Y = lat => (20.4 - lat) * 100, km = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]) * 1.112;
  const Z = [[['Palghar & Thane', 'पालघर, ठाणे'], 72.6, 73.85, 19.0, 20.25], [['Raigad', 'रायगड'], 72.75, 73.75, 17.85, 19.1], [['Ratnagiri & Sindhudurg', 'रत्नागिरी, सिंधुदुर्ग'], 72.95, 74.3, 15.65, 18.0], [['All Konkan', 'संपूर्ण कोकण'], 72.4, 74.4, 15.65, 20.3]];
  let z = 0, vb = null, anim = 0, last = null, unit = 1;
  svg.innerHTML = `<g>${Object.values(DATA.map).flat().map(r => `<path class="d" d="M${r.map(p => X(p[0]).toFixed(1) + ' ' + Y(p[1]).toFixed(1)).join('L')}Z"/>`).join('')}</g><g id="m-dn"></g><line id="m-l" stroke="#ffc51f" stroke-dasharray="6 6" stroke-width="3" vector-effect="non-scaling-stroke" visibility="hidden"/><g id="m-st"></g><g id="m-t" visibility="hidden"><circle r="1.6" fill="none" stroke="#fff" stroke-width="3" vector-effect="non-scaling-stroke"/><circle r=".6" fill="#fff"/></g><g id="m-calls"></g><g id="m-vans"></g>`;
  const el = id => svg.querySelector(id);
  const target = () => { const b = Z[z], r = svg.getBoundingClientRect(), a = r.width / r.height; let x = X(b[1]), y = Y(b[4]), w = X(b[2]) - x, h = Y(b[3]) - y; if (w / h < a) { const n = h * a; x -= (n - w) / 2; w = n; } else { const n = w / a; y -= (n - h) / 2; h = n; } return [x, y, w, h]; };
  function draw() {
    const u = vb[2] / svg.getBoundingClientRect().width; svg.setAttribute('viewBox', vb.join(' '));
    const hit = [], show = new Set();
    ST.map((s, i) => i).sort((a, b) => (b === last) - (a === last) || ST[b][4] - ST[a][4]).forEach(i => { const s = ST[i], w = (s[L].length * 4.4 + 5) * u, x = X(s[2]), y = Y(s[3]) - 16 * u; if (hit.every(h => Math.abs(h[0] - x) > h[2] + w || Math.abs(h[1] - y) > 17 * u)) { hit.push([x, y, w]); show.add(i); } });
    el('#m-st').innerHTML = ST.map((s, i) => { const x = X(s[2]), y = Y(s[3]); return `<g>${Array.from({ length: s[4] }, (_, k) => `<circle cx="${x + (k - (s[4] - 1) / 2) * 9 * u}" cy="${y}" r="${(last === i ? 7.5 : 5.2) * u}" fill="#ffc51f" stroke="#0d2467" stroke-width="${1.6 * u}"/>`).join('')}${(z === 3 && s[3] > 19) || !show.has(i) ? '' : `<text x="${x}" y="${y - 11 * u}" text-anchor="middle" font-size="${15 * u}">${s[L]}</text>`}</g>`; }).join('');
    el('#m-dn').innerHTML = z === 3 ? DIST.map((d, i) => [d, [[73.55, 20.12], [73.75, 19.28], [73.6, 18.62], [73.95, 17.35], [74.1, 15.95]][i]]).map(([d, p]) => `<text class="dn" x="${X(p[0])}" y="${Y(p[1])}" font-size="${17 * u}" text-anchor="start">${t(d.n)}</text>`).join('') : '';
    unit = u;
  }
  function zoomTo(i) {
    z = i; $$('#zoom button').forEach((b, k) => b.setAttribute('aria-pressed', k === i)); const a = vb || target(), b = target(), t0 = performance.now(); cancelAnimationFrame(anim);
    const go = n => { const p = reduced ? 1 : clamp((n - t0) / 700), e = 1 - Math.pow(1 - p, 3); vb = a.map((v, j) => v + (b[j] - v) * e); draw(); if (p < 1) anim = requestAnimationFrame(go); }; go(t0);
  }
  // vehicles answer calls near stations on their own; a click sends the nearest one from its station to that spot, once
  const vans = Array.from({ length: 5 }, (_, i) => { const g = document.createElementNS(NS, 'g'); g.setAttribute('class', 'van-s'); g.innerHTML = ambulance(); el('#m-vans').append(g); return { g, x: 0, y: 0, h: null, s: 'idle', w: i * 1100, f: 1, tx: [...g.querySelectorAll('.tx')], bl: g.querySelector('.bl') }; });
  let on = false, tl = 0, mine = null; const land = $$('path.d', svg), ME = vans[0];
  const near = p => { let b = 0, d = 1e9; ST.forEach((s, i) => { const k = km(p, [X(s[2]), Y(s[3])]); if (k < d) { d = k; b = i; } }); return [b, d]; };
  const dry = p => { const q = svg.createSVGPoint(); q.x = p[0]; q.y = p[1]; return land.some(l => l.isPointInFill(q)); };
  const say = (b, d) => { const s = ST[b], n = Math.max(1, Math.round(d)); $('#dispatch').textContent = L ? `सर्वात जवळचे ठिकाण: ${s[1]}, सरळ रेषेत सुमारे ${n} किमी. येथे ${s[4]} रुग्णवाहिका.` : `Closest station: ${s[0]}, about ${n} km in a straight line. ${s[4] > 1 ? s[4] + ' ambulances are' : 'One ambulance is'} based there.`; };
  const mark = b => { if (b !== last) { last = b; draw(); } };
  const at = e => { const p = new DOMPoint(e.clientX, e.clientY).matrixTransform(svg.getScreenCTM().inverse()); return [p.x, p.y]; };
  const send = (v, i, p) => { const s = ST[i]; v.h = i; v.x = X(s[2]); v.y = Y(s[3]); v.pin = p; v.f = p[0] < v.x ? -1 : 1; v.goal = [p[0] - v.f * 38 * unit, p[1] - 6 * unit]; v.f = v.goal[0] < v.x ? -1 : 1; v.s = 'go'; };
  const clearVans = () => { vans.forEach((v, i) => { v.s = 'idle'; v.w = 500 + i * 900; }); mine = null; };
  svg.addEventListener('pointermove', e => { if (!mine && e.pointerType === 'mouse') mark(near(at(e))[0]); });
  svg.addEventListener('pointerleave', () => { if (!mine) mark(null); });
  svg.addEventListener('click', e => {
    let p = at(e); const [b, d0] = near(p), s = ST[b], q = [X(s[2]), Y(s[3])]; if (!dry(p)) for (let k = .04; k < 1; k += .04) { const m = [p[0] + (q[0] - p[0]) * k, p[1] + (q[1] - p[1]) * k]; if (dry(m)) { p = m; break; } } // a click at sea lands on the nearest shore
    mine = p; mark(b); say(b, km(p, q)); send(ME, b, p); if (reduced) { ME.x = ME.goal[0]; ME.y = ME.goal[1]; } if (!on || reduced) { on = true; tl = performance.now(); requestAnimationFrame(live); }
  });
  const inView = s => { const x = X(s[2]), y = Y(s[3]), mx = vb[2] * .06, my = vb[3] * .06; return x > vb[0] + mx && x < vb[0] + vb[2] - mx && y > vb[1] + my && y < vb[1] + vb[3] - my; };
  function live(n) {
    if (!on) return; const dt = Math.min(60, n - tl); tl = n; const size = unit * (svg.clientWidth < 500 ? .088 : .105), l = el('#m-l'), m = el('#m-t');
    vans.forEach((v, i) => {
      if (v.s === 'idle') { v.w -= dt; if (v.w <= 0 && i && !reduced) { const free = ST.map((s, k) => k).filter(k => inView(ST[k]) && !vans.some(o => o !== v && o.s !== 'idle' && km([X(ST[o.h][2]), Y(ST[o.h][3])], [X(ST[k][2]), Y(ST[k][3])]) < 75 * unit)); v.w = 700; if (free.length) { const k = free[Math.floor(Math.random() * free.length)], s = ST[k]; for (let q = 0; q < 12; q++) { const a = Math.random() * 6.28, r = (75 + Math.random() * 45) * unit, p = [X(s[2]) + Math.cos(a) * r, Y(s[3]) + Math.sin(a) * r * .7]; if (dry(p)) { send(v, k, p); break; } } } } }
      else if (v.s === 'stay') { v.w -= dt; if (v.w <= 0) { v.s = 'back'; v.goal = [X(ST[v.h][2]), Y(ST[v.h][3])]; if (Math.abs(v.goal[0] - v.x) > 2 * unit) v.f = v.goal[0] < v.x ? -1 : 1; if (v === ME) { mine = null; mark(null); } } }
      else { const dx = v.goal[0] - v.x, dy = v.goal[1] - v.y, d = Math.hypot(dx, dy), sp = (v === ME ? .075 : .034) * unit * dt; if (d <= sp || d < .01) { [v.x, v.y] = v.goal; if (v.s === 'go') { v.s = 'stay'; v.w = v === ME ? 3500 : 1300; if (v === ME) v.f = v.x < v.pin[0] ? 1 : -1; } else { v.s = 'idle'; v.w = 900 + Math.random() * 2600; } } else { v.x += dx / d * sp; v.y += dy / d * sp; } }
      v.g.setAttribute('visibility', v.s === 'idle' ? 'hidden' : 'visible'); if (v.s === 'idle') return; v.g.setAttribute('transform', `translate(${v.x},${v.y}) scale(${v.f * size},${size}) translate(-320,-160)`);
      if (v.pf !== v.f) { v.pf = v.f; v.tx.forEach((q, k) => q.setAttribute('transform', v.f < 0 ? `translate(${[448, 504][k]},0) scale(-1,1)` : '')); } v.bl.setAttribute('opacity', Math.floor(n / 220 + i) % 2 ? 1 : 0);
    });
    el('#m-calls').innerHTML = vans.filter(v => v !== ME && (v.s === 'go' || v.s === 'stay')).map(v => [0, .5].map(o => { const q = (n / 1500 + o) % 1; return `<circle class="pulse" cx="${v.pin[0]}" cy="${v.pin[1]}" r="${(4 + q * 16) * unit}" opacity="${1 - q}"/>`; }).join('') + `<circle cx="${v.pin[0]}" cy="${v.pin[1]}" r="${3.5 * unit}" fill="#fff"/>`).join('');
    if (mine) { const s = ST[ME.h]; [l, m].forEach(e => e.setAttribute('visibility', 'visible')); l.setAttribute('x1', X(s[2])); l.setAttribute('y1', Y(s[3])); l.setAttribute('x2', mine[0]); l.setAttribute('y2', mine[1]); m.setAttribute('transform', `translate(${mine}) scale(${unit * 9})`); } else [l, m].forEach(e => e.setAttribute('visibility', 'hidden'));
    if (!reduced) requestAnimationFrame(live);
  }
  seen(svg, v => { if (v && !on) { on = true; tl = performance.now(); requestAnimationFrame(live); } else if (!v) on = false; }, { th: .1 });
  onLang.push(() => { $('#zoom').innerHTML = Z.map((q, i) => `<button type="button" data-i="${i}" aria-pressed="${i === z}">${t(q[0])}</button>`).join(''); $('#dispatch').textContent = ''; vb = target(); draw(); });
  $('#zoom').onclick = e => { const b = e.target.closest('button'); if (b) { clearVans(); last = null; $('#dispatch').textContent = ''; zoomTo(+b.dataset.i); } };
  onSize(svg, () => { vb = target(); draw(); });
  // the real vehicle crosses the top of the section as you scroll
  $('#van').innerHTML = `<svg viewBox="0 0 640 286">${ambulance()}</svg>`; const van = $('#van'), wh = $$('.wh', van), bl = $('.bl', van); let vx = 0, vt = 0, don = false;
  const road = n => { if (!don) return; const r = $('#drive').getBoundingClientRect(), w = innerWidth, k = clamp((innerHeight - r.top) / (innerHeight + r.height)); vt = -van.clientWidth * .6 + k * (w * .95); vx += (vt - vx) * .07; van.style.transform = `translateX(${vx}px)`; wh.forEach(q => q.setAttribute('transform', `rotate(${vx * 1.7})`)); bl.setAttribute('opacity', Math.floor(n / 240) % 2 ? 1 : 0); requestAnimationFrame(road); };
  seen($('#drive'), v => { if (v && !don) { don = true; requestAnimationFrame(road); } else if (!v) don = false; });
}

// ---------------------------------------------------------------- notebook
{
  const PG = [
    ['10', ['free CBSE schools', 'मोफत CBSE शाळा'], ['English-medium schools with buses, science labs, computer rooms, books and residential places, all free of charge.', 'स्कूल बस, विज्ञान प्रयोगशाळा, संगणक कक्ष, पुस्तके आणि निवास, सर्व काही मोफत.'], 'educ17'],
    ['35 lakh+', ['notebooks every year', 'वह्या दरवर्षी'], ['Handed out free to students in all five districts of Konkan.', 'कोकणातील पाचही जिल्ह्यांतील विद्यार्थ्यांना मोफत वाटप.'], 'educ45', '३५ लाख+'],
    ['15,000+', ['students in free coaching', 'विद्यार्थी मोफत शिकवणीत'], ['Extra classes for standards 5 to 10. From standard 9, free JEE and NEET preparation with teachers from IIT backgrounds.', 'इयत्ता ५ ते १० साठी शिकवणी. नववीपासून IIT पार्श्वभूमीच्या शिक्षकांकडून JEE व NEET ची मोफत तयारी.'], 'educ16'],
    ['405+', ['children, one home', 'मुले, एक घर'], ['A free residential school in Zadpoli for children with disabilities. Five alumni work at IDBI Bank; 11 hold administrative posts.', 'झडपोली येथील दिव्यांग मुलांसाठी मोफत निवासी शाळा. ५ माजी विद्यार्थी IDBI बँकेत, ११ प्रशासकीय पदांवर.'], 'educ0'],
    ['50,000+', ['at career camps each year', 'विद्यार्थी दरवर्षी करिअर शिबिरांत'], ['Free guidance on careers, higher education and competitive exams.', 'करिअर, उच्च शिक्षण आणि स्पर्धा परीक्षांविषयी मोफत मार्गदर्शन.'], 'educ34'],
    ['50+', ['new schools ahead', 'नवीन शाळांचे ध्येय'], ['We aspire to establish 50+ new CBSE schools in Maharashtra.', 'महाराष्ट्रात ५० हून अधिक नवीन CBSE शाळा उभारण्याचे आमचे ध्येय.'], 'educ27']
  ]; let cur = 0;
  const pad = $('#pad'); let inSight = false; seen(pad, () => { inSight = true; show(); }, { th: .5, once: true });
  const show = () => $$('.pg', pad).forEach((p, i) => { p.classList.toggle('gone', i < cur); p.tabIndex = i === cur ? 0 : -1; p.setAttribute('aria-hidden', i !== cur); if (i === cur && inSight) rollIn(p); });
  onLang.push(() => { pad.innerHTML = PG.map((p, i) => `<button type="button" class="pg" style="z-index:${PG.length - i}"><span class="in"><span><b>${L && p[4] ? p[4] : p[0]}</b><h3>${t(p[1])}</h3><p>${t(p[2])}</p></span><img src="${pic(p[3])}" alt="" loading="lazy"></span><small>${i < PG.length - 1 ? t(['Lift to turn', 'पान उचला']) : t(['Start again', 'पुन्हा सुरुवातीपासून'])}</small></button>`).join(''); show(); });
  // take hold of a page and lift it; let go past a third and it turns
  let hold = null, moved = 0; const H0 = () => pad.clientHeight;
  const lift = (p, a) => { p.style.setProperty('--a', a + 'deg'); p.style.setProperty('--sh', Math.min(.9, Math.abs(a) / 90)); };
  const turn = d => { const n = cur + d; $$('.pg', pad).forEach(p => { p.classList.remove('held'); p.style.removeProperty('--a'); p.style.removeProperty('--sh'); }); cur = n >= PG.length ? 0 : Math.max(0, n); show(); };
  pad.addEventListener('pointerdown', e => { const p = $$('.pg', pad)[cur]; hold = { x: e.clientX, y: e.clientY, p, back: null, a: 0, touch: e.pointerType === 'touch' }; moved = 0; });
  pad.addEventListener('pointermove', e => {
    if (!hold) { if (e.pointerType === 'mouse' && !reduced) { const p = $$('.pg', pad)[cur], y = pos(e, pad)[1] / H0(); lift(p, Math.max(0, y - .35) * 26); } return; }
    const dx = e.clientX - hold.x, dy = hold.y - e.clientY, d = hold.touch ? (Math.abs(dx) > Math.abs(dy) ? -dx : 0) : dy; moved = Math.max(moved, Math.abs(d)); if (moved > 6) pad.setPointerCapture(e.pointerId);
    if (d >= 0) { if (hold.back) { hold.back.classList.remove('held'); hold.back.style.removeProperty('--a'); hold.back = null; } hold.p.classList.add('held'); hold.a = Math.min(178, d / H0() * (hold.touch ? 260 : 200)); lift(hold.p, hold.a); hold.p.style.visibility = hold.a > 90 ? 'hidden' : ''; }
    else if (cur > 0) { const b = $$('.pg', pad)[cur - 1]; lift(hold.p, 0); hold.back = b; b.classList.remove('gone'); b.classList.add('held'); hold.a = Math.max(0, 90 + d / H0() * 170); lift(b, hold.a); }
  });
  const drop = () => { if (!hold) return; const h = hold; hold = null; h.p.style.visibility = ''; if (moved < 6) return turn(1); if (h.back) return h.a < 62 ? turn(-1) : turn(0); turn(h.a > 50 ? 1 : 0); };
  pad.addEventListener('pointerup', drop); pad.addEventListener('pointercancel', () => { if (hold) { hold = null; $$('.pg', pad).forEach(p => { p.style.visibility = ''; }); turn(0); } }); pad.addEventListener('pointerleave', () => { if (!hold) lift($$('.pg', pad)[cur], 0); });
  pad.onkeydown = e => { const d = { ArrowLeft: -1, ArrowRight: 1, ' ': 1, Enter: 1 }[e.key]; if (d) { e.preventDefault(); turn(d); $$('.pg', pad)[cur].focus({ preventScroll: true }); } };
}

// ---------------------------------------------------------------- careers: every grain is one person who got the job
{
  const sec = $('#crowd'), c = $('#people'), A = 4000, B = 8000, N = A + B; let g, W, H, on = false, st = -1, px = -999, py = -999, tl = 0;
  const P = new Float32Array(N * 2), T0 = new Float32Array(N * 2), T1 = new Float32Array(N * 2), T2 = new Float32Array(N * 2), R = Float32Array.from({ length: N }, Math.random); let T = T0;
  const word = (txt, n) => { // n evenly shuffled points inside the lettering
    const o = document.createElement('canvas'), w = o.width = Math.round(W), h = o.height = Math.round(H), x = o.getContext('2d', { willReadFrequently: true }); let f = Math.min(W * .30, H * .46); x.font = `750 ${f}px Anek`; const m = x.measureText(txt).width; if (m > W * .86) f *= W * .86 / m; x.font = `750 ${f}px Anek`; x.textAlign = 'center'; x.fillText(txt, w / 2, h * .44 + f * .3);
    const d = x.getImageData(0, 0, w, h).data; let area = 0; for (let i = 3; i < d.length; i += 4) if (d[i] > 128) area++; const s = Math.sqrt(area / n) * .985, out = []; for (let y = 0; y < h; y += s) for (let q = 0; q < w; q += s) if (d[(Math.floor(y) * w + Math.floor(q)) * 4 + 3] > 128) out.push([q + (Math.random() - .5) * s * .5, y + (Math.random() - .5) * s * .5]);
    for (let i = out.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [out[i], out[j]] = [out[j], out[i]]; } return out;
  };
  function setup() {
    [g, W, H] = fit(c); const a = word('4,000+', A), b = word('8,000+', B);
    for (let i = 0; i < N; i++) {
      const an = R[i] * 6.283 * 7, r = Math.sqrt((i * .618034) % 1); T0[i * 2] = W / 2 + Math.cos(an) * r * W * .8; T0[i * 2 + 1] = H / 2 + Math.sin(an) * r * H * .8;
      const far = k => { T1[i * 2] = T2[i * 2] = 0; }, edge = (o) => { const y = R[i] < .5 ? R[(i + 7) % N] * H * .10 : H * (.90 + R[(i + 7) % N] * .1); o[i * 2] = R[(i + 3) % N] * W; o[i * 2 + 1] = y; }; far();
      if (i < A) { const q = a[i % a.length]; T1[i * 2] = q[0]; T1[i * 2 + 1] = q[1]; edge(T2); } else { const q = b[(i - A) % b.length]; T2[i * 2] = q[0]; T2[i * 2 + 1] = q[1]; edge(T1); }
    }
    if (st < 0) P.set(T0);
  }
  function loop(n) {
    if (!on) return; const dt = Math.min(3, (n - tl) / 16.7 || 1); tl = n; const r = sec.getBoundingClientRect(), p = clamp(-r.top / (r.height - innerHeight)), i = p < .24 ? 0 : p < .62 ? 1 : 2;
    if (i !== st) { st = i; T = [T0, T1, T2][i]; $$('.cw').forEach((x, k) => x.classList.toggle('on', k === i)); }
    g.clearRect(0, 0, W, H); const s = Math.max(1.25, Math.min(2.3, W / 640)), w = n / 1000;
    for (let k = 0; k < 2; k++) {
      const a = k ? A : 0, z = k ? N : A, lit = st === 0 || st === k + 1; g.globalAlpha = st === 0 ? .8 : lit ? 1 : .28; g.fillStyle = day ? (k ? '#1c3a6e' : '#a8690c') : k ? '#f4eddc' : '#f0b63a'; 
      for (let q = a; q < z; q++) { const j = q * 2, e = 1 - Math.pow(1 - (.035 + .06 * R[q]), dt), dr = st === 0 || !lit ? 9 : .5; let x = P[j], y = P[j + 1]; x += (T[j] + Math.sin(w * .5 + R[q] * 40) * dr - x) * (reduced ? 1 : e); y += (T[j + 1] + Math.cos(w * .4 + R[q] * 70) * dr - y) * (reduced ? 1 : e); const dx = x - px, dy = y - py, d = dx * dx + dy * dy; if (d < 5200) { const f = (1 - d / 5200) * 7 / (Math.sqrt(d) + 1); x += dx * f; y += dy * f; } P[j] = x; P[j + 1] = y; const v = s * (.75 + R[q] * .5) * (lit && st ? 1.55 : 1); g.fillRect(x, y, v, v); }
    }
    g.globalAlpha = 1; requestAnimationFrame(loop);
  }
  sec.addEventListener('pointermove', e => { [px, py] = pos(e, c); }); sec.addEventListener('pointerleave', () => { px = -999; });
  document.fonts.ready.then(() => document.fonts.load('750 100px Anek', '4,000+')).then(() => { setup(); onSize(sec.firstElementChild, setup); seen(sec, v => { if (v && !on) { on = true; requestAnimationFrame(loop); } else if (!v) on = false; }); });
}

// ---------------------------------------------------------------- embroidery: satin stitch in gold thread on khadi
{
  const box = $('#hoop'), c = $('#cloth'), o = $('#needle'); let g, n2, W, H, ST = [], left = [], on = false, head = [0, 0], tip = [0, 0], ptr = null, idle = 0, tl = 0, prev = null, acc = 0;
  function setup() {
    [g, W, H] = fit(c); [n2] = fit(o); ST = []; let f = H * .92; const cv = document.createElement('canvas'), w = cv.width = Math.round(W), h = cv.height = Math.round(H), x = cv.getContext('2d', { willReadFrequently: true });
    x.font = `750 ${f}px Anek`; const m = x.measureText('1,00,000+').width; if (m > W * .94) { f *= W * .94 / m; x.font = `750 ${f}px Anek`; } x.textBaseline = 'alphabetic'; const tw = x.measureText('1,00,000+').width, x0 = (W - tw) / 2, y0 = H / 2 + f * .34; x.fillText('1,00,000+', x0, y0);
    // tailor's chalk outline
    g.font = x.font; g.setLineDash([5, 5]); g.lineWidth = 1.2; g.strokeStyle = '#8a7a5a90'; g.strokeText('1,00,000+', x0, y0); g.setLineDash([]);
    const d = x.getImageData(0, 0, w, h).data, ink = (a, b) => a >= 0 && b >= 0 && a < w && b < h && d[(Math.floor(b) * w + Math.floor(a)) * 4 + 3] > 120, th = Math.max(1.7, f / 118), sl = -.32, max = f * .125; let gx = x0;
    '1,00,000+'.split('').forEach((ch, k) => { const e = x0 + x.measureText('1,00,000+'.slice(0, k + 1)).width; const L = [];
      for (let y = y0 - f; y < y0 + f * .35; y += th) { let s = null; for (let q = gx - 2; q <= e + 2; q += 1) { const yy = y + (q - gx) * sl, i = q >= gx && q < e && ink(q, yy); if (i && s === null) s = q; if (!i && s !== null) { const n = Math.max(1, Math.round((q - s) / max)), off = n > 1 ? ((Math.round(y / th) % 3) / 3 - .33) * max * .5 : 0; for (let a = 0; a < n; a++) { const l = a ? s + (q - s) * a / n + off : s - .8, r = a < n - 1 ? s + (q - s) * (a + 1) / n + off : q + .8; if (r > l) L.push([l, y + (l - gx) * sl, r, y + (r - gx) * sl, th, L.length]); } s = null; } } }
      ST.push(...L); gx = e; });
    left = ST.map((_, i) => i); prev = null; if (reduced) { ST.forEach(sew); left = []; } head = ST[0] ? [ST[0][0], ST[0][1]] : [0, 0]; tip = [...head];
  }
  function sew(s) {
    const [a, b, q, r, th] = s, j = Math.random(); g.lineCap = 'round';
    g.strokeStyle = '#4a320c66'; g.lineWidth = th * 1.25; g.beginPath(); g.moveTo(a + .6, b + th * .75); g.lineTo(q + .6, r + th * .75); g.stroke();
    const l = g.createLinearGradient(a, b, q, r); l.addColorStop(0, '#8a5a10'); l.addColorStop(.22, '#cf9526'); l.addColorStop(.42 + j * .16, j > .5 ? '#ffe3a0' : '#f7cf74'); l.addColorStop(.8, '#c98e22'); l.addColorStop(1, '#80530e'); g.strokeStyle = l; g.lineWidth = th * 1.08; g.beginPath(); g.moveTo(a, b); g.lineTo(q, r); g.stroke();
    g.strokeStyle = '#fff3cf59'; g.lineWidth = th * .28; g.beginPath(); g.moveTo(a + (q - a) * .25, b + (r - b) * .25 - th * .25); g.lineTo(a + (q - a) * .72, b + (r - b) * .72 - th * .25); g.stroke();
  }
  function loop(n) {
    if (!on) return; const dt = Math.min(200, n - tl); tl = n; let goal = head;
    if (left.length) {
      if (ptr) { const R2 = Math.pow(Math.max(26, H * .15), 2), keep = []; let k = 0; for (const i of left) { const s = ST[i], x = (s[0] + s[2]) / 2 - ptr[0], y = (s[1] + s[3]) / 2 - ptr[1]; if (k < 26 && x * x + y * y < R2) { sew(s); k++; prev = s; } else keep.push(i); } left = keep; goal = ptr; }
      else { acc += dt * ST.length / 11000; while (acc >= 1 && left.length) { acc--; prev = ST[left.shift()]; sew(prev); } if (prev) goal = left.length % 2 ? [prev[0], prev[1]] : [prev[2], prev[3]]; }
    } else if (ptr) goal = ptr; else goal = [W * .96, H * .2];
    const q = 1 - Math.exp(-dt / (ptr ? 40 : 90)); head[0] += (goal[0] - head[0]) * q; head[1] += (goal[1] - head[1]) * q;
    // needle with thread running back to the last stitch
    n2.clearRect(0, 0, W, H); const L0 = Math.max(44, H * .24), a = -.62 + (ptr ? 0 : Math.sin(n / 130) * .05), ex = head[0] + Math.cos(a) * L0, ey = head[1] + Math.sin(a) * L0;
    if (prev) { n2.strokeStyle = '#4a320c40'; n2.lineWidth = 2; const sg = 14 + 10 * Math.sin(n / 500); n2.beginPath(); n2.moveTo(prev[2] + 2, prev[3] + 4); n2.quadraticCurveTo((prev[2] + ex) / 2 + 2, Math.max(prev[3], ey) + sg + 30, ex + 2, ey + 4); n2.stroke(); n2.strokeStyle = '#d9a137'; n2.lineWidth = 1.8; n2.beginPath(); n2.moveTo(prev[2], prev[3]); n2.quadraticCurveTo((prev[2] + ex) / 2, Math.max(prev[3], ey) + sg + 24, ex, ey); n2.stroke(); }
    n2.save(); n2.translate(head[0], head[1]); n2.rotate(a); n2.fillStyle = '#0003'; n2.beginPath(); n2.moveTo(2, 5); n2.lineTo(L0, 2.5 + 5); n2.lineTo(L0, 7.500); n2.fill(); const mt = n2.createLinearGradient(0, -2.6, 0, 2.6); mt.addColorStop(0, '#f6f8fa'); mt.addColorStop(.45, '#aeb6be'); mt.addColorStop(1, '#5e666e'); n2.fillStyle = mt; n2.beginPath(); n2.moveTo(0, 0); n2.quadraticCurveTo(L0 * .3, -2.4, L0 * .94, -2.7); n2.quadraticCurveTo(L0 + 5, 0, L0 * .94, 2.7); n2.quadraticCurveTo(L0 * .3, 2.4, 0, 0); n2.fill(); n2.fillStyle = '#5a4a2a'; n2.beginPath(); n2.ellipse(L0 * .93, 0, 5, 1, 0, 0, 7); n2.fill(); n2.restore();
    if (!reduced) requestAnimationFrame(loop);
  }
  box.addEventListener('pointermove', e => { ptr = pos(e, box); }); box.addEventListener('pointerdown', e => { ptr = pos(e, box); }); ['pointerleave', 'pointercancel'].forEach(v => box.addEventListener(v, () => { ptr = null; }));
  document.fonts.ready.then(() => document.fonts.load('750 100px Anek', '1,0+')).then(() => { setup(); let w = innerWidth; addEventListener('resize', () => { if (innerWidth !== w) { w = innerWidth; setup(); } }); seen(box, v => { if (v && !on) { on = true; tl = performance.now(); requestAnimationFrame(loop); } else if (!v) on = false; }, { th: .2 }); });
  onLang.push(() => {
    $('#tools').innerHTML = [['2,900+', ['sewing machines given to women in need', 'गरजू महिलांना शिलाई मशीन']], ['2,700+', ['flour mills (gharghanti) for home businesses', 'गरजू महिलांना घरघंटी']], ['16+', ['leaf-plate (patravali) making machines', 'पत्रावळी बनवण्याची यंत्रे']], ['10,000+', ['ASHA workers, health workers and policewomen honoured with a Paithani every year', 'आशा सेविका, आरोग्य कर्मचारी व महिला पोलिसांचा दरवर्षी पैठणी देऊन सन्मान']]].map(x => `<li><b>${x[0]}</b>${t(x[1])}</li>`).join('');
    $('#learn').textContent = t(['Free courses include mehendi, beauty parlour skills, personality development, cake making, aari work and sewing.', 'मोफत प्रशिक्षण: मेहंदी, ब्युटी पार्लर, व्यक्तिमत्त्व विकास, केक बनविणे, आरी वर्क आणि शिवणकाम.']);
  });
}

// ---------------------------------------------------------------- farming: a field that sprouts where you pass
{
  const AR = [[['Dairy', 'दुग्धव्यवसाय'], ['extra income through dairy activities', 'दुग्ध उपक्रमांतून पूरक उत्पन्न']], [['Vegetables', 'भाजीपाला लागवड'], ['making better use of available farmland', 'उपलब्ध जमिनीचा चांगला वापर']], [['Animal husbandry', 'पशुपालन'], ['livestock care and allied activities', 'पशुधनाची काळजी आणि संलग्न उपक्रम']], [['Year-round crops', 'बारमाही शेती'], ['keeping the land working in every season', 'प्रत्येक हंगामात सुरू राहणारी लागवड']], [['Poultry', 'कुक्कुटपालन'], ['an additional livelihood for the family', 'कुटुंबासाठी अतिरिक्त उपजीविका']], [['Better methods', 'कृषी विकास'], ['improving practice and using resources well', 'सुधारित पद्धती आणि संसाधनांचा उत्पादक वापर']]];
  onLang.push(() => { $('#areas').innerHTML = AR.map(a => `<li><b>${t(a[0])}</b><span>${t(a[1])}</span></li>`).join(''); });
  const el = $('#field'), c = $('#crop'); let g, W, H, pl = [], px = -1, on = false, tl = 0, t0 = 0;
  const setup = () => { [g, W, H] = fit(c); pl = []; const rows = 11; for (let r = 0; r < rows; r++) { const k = r / (rows - 1), y = H * (.30 + .72 * Math.pow(k, 1.35)), z = .34 + k * .95, st = 13 * z; for (let x = -st; x < W + st; x += st) pl.push({ x: x + (Math.random() - .5) * st * .6, y: y + (Math.random() - .5) * 5 * z, z, g: reduced ? 1 : 0, v: 0, h: .7 + Math.random() * .6, s: Math.random() }); } };
  function loop(n) {
    if (!on) return; const dt = Math.min(200, n - tl) / 1000; t0 += dt; tl = n; const w = n / 1000, sweep = t0 * .3 * W;
    const sk = g.createLinearGradient(0, 0, 0, H); sk.addColorStop(0, '#e9ecdf'); sk.addColorStop(.26, '#dfe0c4'); sk.addColorStop(.27, '#6d5135'); sk.addColorStop(1, '#2a2118'); g.fillStyle = sk; g.fillRect(0, 0, W, H);
    for (const p of pl) {
      const d = Math.abs(p.x - px); if (px >= 0 && d < 40 + p.s * p.s * 130) p.v = 1; else if (p.v < .5 && p.x < sweep) p.v = .55; if (p.g < p.v) p.g = Math.min(p.v, p.g + dt * (.5 + p.s * .5));
      const h = 62 * p.z * p.h * p.g; g.fillStyle = '#1f170f'; g.fillRect(p.x - 2 * p.z, p.y, 5 * p.z, 1.6 * p.z); if (h < 1) continue;
      const b = Math.sin(w * 1.1 + p.x * .012 + p.s) * .1 + (px >= 0 && d < 90 ? (p.x < px ? -1 : 1) * (1 - d / 90) * .28 : 0), m = 9; const ripe = clamp((p.g - .55) / .45);
      g.fillStyle = `rgb(${Math.round(70 + 60 * ripe + 26 * p.s)},${Math.round(104 + 26 * p.s)},${Math.round(56 - 10 * ripe)})`;
      for (let i = 0; i < m; i++) { const f = i / m, s = Math.max(1, 1.7 * p.z); g.fillRect(p.x + b * h * f * f + (i % 2 ? 1 : -1) * p.z * (i % 3) * 1.4, p.y - h * f, s, s * 1.8); }
      if (ripe > 0) { g.fillStyle = p.s > .5 ? '#efc25c' : '#d19a33'; const tx = p.x + b * h, ty = p.y - h; for (let i = 0; i < 7; i++) { const s = 2 * p.z * ripe; g.fillRect(tx + ((i % 2) * 2 - 1) * p.z * 1.7 + b * i * 2, ty - i * 2.1 * p.z + 6 * p.z, s, s * 1.3); } }
    }
    if (!reduced) requestAnimationFrame(loop);
  }
  setup(); let w0 = innerWidth; addEventListener('resize', () => { if (innerWidth !== w0) { w0 = innerWidth; setup(); } }); el.addEventListener('pointermove', e => { px = pos(e, el)[0]; }); el.addEventListener('pointerleave', () => { px = -1; });
  seen(el, v => { if (v && !on) { on = true; tl = performance.now(); requestAnimationFrame(loop); } else if (!v) on = false; });
}

// ---------------------------------------------------------------- photos
let set = DATA.photos, at = 0, still = reduced;
const light = $('#light');
const showP = i => { at = (i + set.length) % set.length; $('#light-i').src = pic(set[at][0]); $('#light-i').alt = CAT[set[at][1]][0]; };
const openP = (list, i) => { set = list; showP(i); light.showModal(); };
$('#lp').onclick = () => showP(at - 1); $('#ln').onclick = () => showP(at + 1);
light.addEventListener('keydown', e => { if (e.key === 'ArrowLeft') showP(at - 1); if (e.key === 'ArrowRight') showP(at + 1); });
const CAT = { all: ['Everything', 'सर्व'], community: ['Schools & community', 'शाळा व समाज'], health: ['Healthcare', 'आरोग्य'], education: ['Education', 'शिक्षण'], women: ['Women', 'महिला'], careers: ['Careers', 'करिअर'], farming: ['Farming', 'शेती'] };
$$('[data-strip]').forEach(s => { const l = DATA.photos.filter(p => p[1] === s.dataset.strip); const one = h => l.map((p, i) => `<button type="button" data-i="${i}"${h} aria-label="${CAT[p[1]][0]} photo ${i + 1}"><img src="${pic(p[0], 't')}" alt="" loading="lazy" width="${Math.round(210 * p[2])}" height="210"></button>`).join(''); s.innerHTML = one('') + (reduced ? '' : one(' tabindex="-1" aria-hidden="true"')); s.onclick = e => { const b = e.target.closest('button'); if (b) openP(l, +b.dataset.i); }; 
  // drifts on its own in a loop; waits under the pointer, a finger or keyboard focus
  if (reduced) return; let on = false, x = 0, last = 0, wait = 0; const half = () => s.children[l.length].offsetLeft - s.children[0].offsetLeft;
  const go = n => { if (!on) return; const dt = Math.min(60, n - last); last = n; if (Math.abs(s.scrollLeft - x) > 2) x = s.scrollLeft; if (!still && n > wait && !s.matches(':hover') && !s.contains(document.activeElement) && !$$('dialog').some(d => d.open)) { x += dt * .045; const h = half(); if (h > 0 && x >= h) x -= h; s.scrollLeft = x; } requestAnimationFrame(go); };
  ['touchstart', 'touchmove', 'touchend', 'wheel'].forEach(v => s.addEventListener(v, () => { wait = performance.now() + 1800; }, { passive: true }));
  seen(s, v => { if (v && !on) { on = true; last = performance.now(); requestAnimationFrame(go); } else if (!v) on = false; });
});
{
  const w = $('#wall'); let cat = 'all', list = [], x = 0, y = 0, vx = -.35, vy = -.12, down = null, moved = 0, on = false, pool = new Map(), CW, CH;
  const mod = (a, n) => ((a % n) + n) % n;
  const pick = c => { cat = c; list = DATA.photos.filter(p => c === 'all' || p[1] === c); if (c === 'all') list = list.map((p, i) => [p, (i * 7919) % 401]).sort((a, b) => a[1] - b[1]).map(p => p[0]); pool.forEach(n => n.remove()); pool.clear(); lay(); };
  onLang.push(() => { $('#gchips').innerHTML = Object.keys(CAT).map(k => `<button type="button" data-c="${k}" aria-pressed="${k === cat}">${t(CAT[k])}</button>`).join(''); });
  $('#gchips').onclick = e => { const b = e.target.closest('button'); if (b) { pick(b.dataset.c); $$('#gchips button').forEach(q => q.setAttribute('aria-pressed', q === b)); } };
  const say = () => { $('#still').textContent = still ? t(['Start movement', 'हालचाल सुरू करा']) : t(['Pause movement', 'हालचाल थांबवा']); $('#still').setAttribute('aria-pressed', still); };
  $('#still').onclick = () => { still = !still; say(); }; onLang.push(say);
  function lay() {
    const W = w.clientWidth, H = w.clientHeight; CW = W < 700 ? 190 : 300; CH = W < 700 ? 150 : 220; const G = 10, want = new Set(), rows = Math.ceil(H / CH) + 1;
    for (let c = Math.floor(-x / CW) - 1; c <= Math.ceil((W - x) / CW); c++) { const off = mod(c, 2) * CH * .5; for (let r = Math.floor((-y - off) / CH) - 1; r <= Math.floor((-y - off) / CH) + rows; r++) { const k = c + ',' + r; want.add(k); let n = pool.get(k); if (!n) { n = document.createElement('button'); n.type = 'button'; n.tabIndex = -1; n.setAttribute('aria-label', 'Open photo'); const i = mod(c * 37 + r * 23, list.length); n.dataset.i = i; n.style.width = CW - G + 'px'; n.style.height = CH - G + 'px'; n.innerHTML = `<img src="${pic(list[i][0], 't')}" alt="" draggable="false">`; w.append(n); pool.set(k, n); } n.style.transform = `translate(${c * CW + x}px,${r * CH + off + y}px)`; } }
    pool.forEach((n, k) => { if (!want.has(k)) { n.remove(); pool.delete(k); } });
  }
  function loop() { if (!on) return; if (!down) { x += vx; y += vy; vx += ((still ? 0 : -.35) - vx) * .03; vy += ((still ? 0 : -.12) - vy) * .03; } if (!still || Math.abs(vx) + Math.abs(vy) > .01) lay(); requestAnimationFrame(loop); }
  w.addEventListener('pointerdown', e => { down = [e.clientX, e.clientY]; moved = 0; w.classList.add('drag'); });
  addEventListener('pointermove', e => { if (!down) return; const dx = e.clientX - down[0], dy = e.clientY - down[1]; moved += Math.abs(dx) + Math.abs(dy); x += dx; y += dy; vx = dx; vy = dy; down = [e.clientX, e.clientY]; lay(); });
  ['pointerup', 'pointercancel'].forEach(v => addEventListener(v, () => { down = null; w.classList.remove('drag'); }));
  w.addEventListener('click', e => { const b = e.target.closest('button'); if (b && moved < 8) openP(list, +b.dataset.i); });
  w.addEventListener('keydown', e => { const d = { ArrowLeft: [22, 0], ArrowRight: [-22, 0], ArrowUp: [0, 22], ArrowDown: [0, -22] }[e.key]; if (d) { e.preventDefault(); [vx, vy] = d; } if (e.key === 'Enter' && e.target === w) openP(list, 0); });
  seen(w, s => { if (s && !on) { on = true; if (!list.length) pick('all'); loop(); } else if (!s) on = false; }); addEventListener('resize', () => list.length && lay());
}

// ---------------------------------------------------------------- videos
const frame = id => `<iframe src="https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&playsinline=1" title="YouTube video" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe>`;
const local = location.protocol === 'file:'; // YouTube refuses to embed in pages opened straight from disk
const playV = (box, id) => { audio.pause(); quiet(true); if (local) return window.open('https://www.youtube.com/watch?v=' + id, '_blank', 'noopener'); box.innerHTML = frame(id); return true; };
const vdlg = $('#vdlg'); vdlg.addEventListener('close', () => { $('#vbox').innerHTML = ''; quiet(false); });
const openV = (id, v) => { $('#vbox').classList.toggle('v', !!v); if (playV($('#vbox'), id) === true) vdlg.showModal(); };
{
  const VC = { healing: ['Patients', 'रुग्णांचे अनुभव'], learning: ['Students', 'विद्यार्थी'], women: ['Women', 'महिला'], songs: ['Songs & talks', 'गाणी व भाषणे'], shorts: ['Shorts', 'शॉर्ट्स'] }; let vc = 'healing', cur = 'Oy5PSmJQ_QU';
  const screen = () => { const v = DATA.yt.find(q => q[0] === cur); $('#screen').innerHTML = `<button type="button" aria-label="${esc(v[2])}"><img src="img/yt/${cur}.jpg" alt="" loading="lazy"><i class="play"></i><strong>${esc(v[2])}</strong></button>`; };
  const reel = () => { $('#vchips').innerHTML = Object.keys(VC).map(k => `<button type="button" data-c="${k}" aria-pressed="${k === vc}">${t(VC[k])}</button>`).join(''); $('#reel').innerHTML = DATA.yt.filter(v => v[1] === vc).map(v => `<button type="button" data-v="${v[0]}" class="${vc === 'shorts' ? 'v' : ''}" aria-current="${v[0] === cur}"><img src="img/yt/${v[0]}.jpg" alt="" loading="lazy"><span>${esc(v[2])}</span></button>`).join(''); };
  $('#screen').onclick = e => { if (e.target.closest('button')) playV($('#screen'), cur); };
  $('#vchips').onclick = e => { const b = e.target.closest('button'); if (b) { vc = b.dataset.c; reel(); $('#reel').scrollLeft = 0; } };
  $('#reel').onclick = e => { const b = e.target.closest('button'); if (!b) return; if (vc === 'shorts') return openV(b.dataset.v, 1); cur = b.dataset.v; screen(); $$('#reel button').forEach(q => q.setAttribute('aria-current', q === b)); playV($('#screen'), cur); $('#screen').scrollIntoView({ block: 'center', behavior: reduced ? 'auto' : 'smooth' }); };
  onLang.push(reel); screen(); seen($('#videos'), v => { if (!v && $('#screen iframe')) { screen(); quiet(false); } });
}

// ---------------------------------------------------------------- help finder
{
  const N = [[['a free ambulance', 'मोफत रुग्णवाहिका'], '9689148614', ['Open 24 hours, across Konkan.', '२४ तास, संपूर्ण कोकणात.']], [['the Zadpoli or Shahapur hospital', 'झडपोली किंवा शहापूर रुग्णालय'], '9921892219', ['Free treatment, surgery, tests and medicines.', 'मोफत उपचार, शस्त्रक्रिया, तपासण्या व औषधे.']], [['the Ratnagiri hospital', 'रत्नागिरी रुग्णालय'], '7208612222', ['Free treatment, surgery, tests and medicines.', 'मोफत उपचार, शस्त्रक्रिया, तपासण्या व औषधे.']], [['another hospital enquiry', 'इतर रुग्णालयीन चौकशी'], '9046635111', ['Hospital enquiries.', 'रुग्णालयीन चौकशी.']], [['a free clinic', 'मोफत दवाखाना'], '8805200520', ['50+ clinics, 100+ doctors.', '५०+ दवाखाने, १००+ डॉक्टर.']], [['a school place', 'शाळेत प्रवेश'], '9921892219', ['General and education enquiries.', 'सामान्य व शैक्षणिक चौकशी.']], [['the school for children with disabilities', 'दिव्यांग मुलांची निवासी शाळा'], '8390310710', ['Free residential school in Zadpoli.', 'झडपोली येथील मोफत निवासी शाळा.']], [['a library or exam coaching', 'अभ्यासिका किंवा स्पर्धा परीक्षा मार्गदर्शन'], '9325877687', ['Free libraries and UPSC-MPSC centres.', 'मोफत अभ्यासिका व UPSC-MPSC केंद्रे.']], [['police or army training', 'पोलीस किंवा सैन्य भरती प्रशिक्षण'], '7083454777', ['36 free pre-recruitment academies.', '३६ मोफत भरतीपूर्व अकादमी.']], [['training for women', 'महिलांसाठी प्रशिक्षण'], '9046635111', ['Women’s empowerment programmes.', 'महिला सक्षमीकरण उपक्रम.']], [['farming guidance', 'शेतीविषयक मार्गदर्शन'], '9921892219', ['Free guidance for farming families.', 'शेतकरी कुटुंबांसाठी मोफत मार्गदर्शन.']], [['something else', 'इतर काही'], '7798856788', ['Our main office.', 'आमचे मुख्य कार्यालय.']]];
  const b = $('#need'), ul = $('#needs'); let at = 0, hot = 0;
  const ans = () => { const n = N[at]; b.textContent = t(n[0]); $('#answer').innerHTML = `<a href="tel:${n[1]}">${n[1]}</a><p>${t(n[2])}</p>`; };
  const mark = i => { hot = (i + N.length) % N.length; $$('li', ul).forEach((l, k) => l.classList.toggle('hi', k === hot)); ul.setAttribute('aria-activedescendant', 'nd' + hot); $$('li', ul)[hot].scrollIntoView({ block: 'nearest' }); };
  const open = o => { ul.hidden = !o; b.setAttribute('aria-expanded', o); if (o) { mark(at); ul.focus({ preventScroll: true }); } };
  const choose = i => { at = i; $$('li', ul).forEach((l, k) => l.setAttribute('aria-selected', k === i)); ans(); open(false); b.focus({ preventScroll: true }); };
  onLang.push(() => { ul.innerHTML = N.map((n, i) => `<li role="option" id="nd${i}" aria-selected="${i === at}">${t(n[0])}</li>`).join(''); ans(); });
  b.onclick = () => open(ul.hidden); ul.onclick = e => { const l = e.target.closest('li'); if (l) choose($$('li', ul).indexOf(l)); }; ul.onpointermove = e => { const l = e.target.closest('li'); if (l) { const i = $$('li', ul).indexOf(l); if (i !== hot) mark(i); } };
  ul.onkeydown = e => { const d = { ArrowDown: 1, ArrowUp: -1 }[e.key]; if (d) { e.preventDefault(); mark(hot + d); } else if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); choose(hot); } else if (e.key === 'Escape') { open(false); b.focus(); } else if (e.key === 'Tab') open(false); };
  b.onkeydown = e => { if (e.key === 'ArrowDown') { e.preventDefault(); open(true); } }; addEventListener('pointerdown', e => { if (!e.target.closest('.pick')) open(false); });
  $('#vol').onsubmit = e => { e.preventDefault(); $('#volmsg').innerHTML = t(['If no email app opened, call our office on ', 'ईमेल अ‍ॅप उघडले नाही तर कार्यालयाला कॉल करा: ']) + '<a href="tel:7798856788">7798856788</a>.'; const d = new FormData(e.target); location.href = `mailto:jijaucsr@gmail.com?subject=${encodeURIComponent('Volunteer: ' + d.get('name'))}&body=${encodeURIComponent(`Name: ${d.get('name')}\nPhone: ${d.get('phone')}\nHow I would like to help: ${d.get('how') || '-'}`)}`; };
}

// ---------------------------------------------------------------- full-text sheets
const sheet = $('#sheet');
const SHEETCAT = { healthcare: 'health', education: 'education', careers: 'careers', women: 'women', farming: 'farming' };
document.addEventListener('click', e => {
  const s = e.target.closest('[data-sheet]'), v = e.target.closest('[data-play]'), x = e.target.closest('[data-close]');
  if (v) openV(v.dataset.play, 'tall' in v.dataset);
  if (x) x.closest('dialog').close();
  if (s) {
    const k = s.dataset.sheet, d = DATA.sheets[k][L ? 'mr' : 'en'], ph = DATA.photos.filter(p => p[1] === SHEETCAT[k]);
    $('#sheet-t').textContent = d.t;
    $('#sheet-b').innerHTML = d.s.map(b => `<h3>${esc(b.h)}</h3>${b.p.map(p => `<p>${linkify(p)}</p>`).join('')}${b.l ? `<ul>${b.l.map(p => `<li>${esc(p)}</li>`).join('')}</ul>` : ''}${(b.p2 || []).map(p => `<p>${linkify(p)}</p>`).join('')}`).join('') + (ph.length ? `<div class="sheet-pics">${ph.map((p, i) => `<button type="button" data-i="${i}" aria-label="Open photo ${i + 1}"><img src="${pic(p[0], 't')}" alt="" loading="lazy"></button>`).join('')}</div>` : '');
    $('#sheet-b').onclick = q => { const b = q.target.closest('.sheet-pics button'); if (b) openP(ph, +b.dataset.i); };
    sheet.showModal(); sheet.scrollTop = 0;
  }
});
$$('dialog').forEach(d => d.addEventListener('click', e => { if (e.target === d) d.close(); }));

// current section in the menu
$$('#menu a').forEach(a => { const s = $(a.getAttribute('href')); new IntersectionObserver(es => es.forEach(e => a.classList.toggle('cur', e.isIntersecting)), { rootMargin: '-45% 0px -50%' }).observe(s); });

onLang.push(watchRolls);
setLang(store.get('jijau-lang') === '1' ? 1 : 0); onScroll();
if (tree) { tree.S.day = tree.S.dayNow = day ? 1 : 0; }
themeText();
