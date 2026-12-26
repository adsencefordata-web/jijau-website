// The aadharvad: a golden banyan with exactly 20,000 leaves and five aerial roots.
import * as THREE from 'three';

export const LEAVES = 20000;
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const mix = (a, b, t) => a + (b - a) * t;
const smooth = (a, b, x) => { const t = clamp((x - a) / (b - a)); return t * t * (3 - 2 * t); };
let seed = 7;
const rnd = () => { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; };
const V = (x, y, z) => new THREE.Vector3(x, y, z);

const ROOT_ANGLE = [2.55, 1.95, 1.4, 0.85, 0.3];
export const ROOT_POS = ROOT_ANGLE.map((a, i) => V(Math.cos(a) * [7.6, 6.2, 5.4, 6.4, 7.8][i], 0, Math.sin(a) * [4.6, 5.4, 5.8, 5.2, 4.4][i]));

function tubeInto(buf, pts, r0, r1, g0, g1, radial = 7, segs = 14, flare = 0, rad = null) {
  const curve = new THREE.CatmullRomCurve3(pts);
  const fr = curve.computeFrenetFrames(segs, false);
  const base = buf.pos.length / 3;
  for (let i = 0; i <= segs; i++) {
    const t = i / segs, c = curve.getPointAt(t);
    let r = rad ? rad(t) : mix(r0, r1, Math.pow(t, 0.8));
    if (flare) r += flare * Math.pow(Math.max(0, flare > 0 ? 1 - t * 4 : 0), 2);
    for (let j = 0; j < radial; j++) {
      const a = (j / radial) * Math.PI * 2, wob = 1 + 0.16 * Math.sin(a * 3 + t * 9 + r0 * 40);
      const n = V(0, 0, 0).addScaledVector(fr.normals[i], Math.cos(a)).addScaledVector(fr.binormals[i], Math.sin(a));
      buf.pos.push(c.x + n.x * r * wob, c.y + n.y * r * wob, c.z + n.z * r * wob);
      buf.nor.push(n.x, n.y, n.z); buf.cen.push(c.x, c.y, c.z); buf.g.push(mix(g0, g1, t));
      if (i < segs) {
        const p = base + i * radial + j, q = base + i * radial + ((j + 1) % radial);
        buf.idx.push(p, q, p + radial, q, q + radial, p + radial);
      }
    }
  }
}
const newBuf = () => ({ pos: [], nor: [], cen: [], g: [], idx: [] });
function toGeo(b) {
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(b.pos, 3));
  g.setAttribute('normal', new THREE.Float32BufferAttribute(b.nor, 3));
  g.setAttribute('aCen', new THREE.Float32BufferAttribute(b.cen, 3));
  g.setAttribute('aG', new THREE.Float32BufferAttribute(b.g, 1));
  g.setIndex(b.idx);
  return g;
}

// scatter grains evenly over a tube mesh
function grains(b, n) {
  const T = b.idx.length / 3, cum = new Float32Array(T); let sum = 0;
  const P = (a, i, k) => a[b.idx[i] * 3 + k];
  for (let t = 0; t < T; t++) {
    const i = t * 3, ax = P(b.pos, i + 1, 0) - P(b.pos, i, 0), ay = P(b.pos, i + 1, 1) - P(b.pos, i, 1), az = P(b.pos, i + 1, 2) - P(b.pos, i, 2), bx = P(b.pos, i + 2, 0) - P(b.pos, i, 0), by = P(b.pos, i + 2, 1) - P(b.pos, i, 1), bz = P(b.pos, i + 2, 2) - P(b.pos, i, 2);
    sum += Math.pow(Math.hypot(ay * bz - az * by, az * bx - ax * bz, ax * by - ay * bx), .8); cum[t] = sum; // slightly favour thin branches
  }
  const pos = new Float32Array(n * 3), nor = new Float32Array(n * 3), cen = new Float32Array(n * 3), g = new Float32Array(n), r = new Float32Array(n * 2);
  for (let q = 0; q < n; q++) {
    const x = rnd() * sum; let lo = 0, hi = T - 1; while (lo < hi) { const m = (lo + hi) >> 1; if (cum[m] < x) lo = m + 1; else hi = m; }
    let u = rnd(), v = rnd(); if (u + v > 1) { u = 1 - u; v = 1 - v; } const w = 1 - u - v, i = lo * 3;
    for (let k = 0; k < 3; k++) {
      pos[q * 3 + k] = P(b.pos, i, k) * w + P(b.pos, i + 1, k) * u + P(b.pos, i + 2, k) * v; nor[q * 3 + k] = P(b.nor, i, k) * w + P(b.nor, i + 1, k) * u + P(b.nor, i + 2, k) * v; cen[q * 3 + k] = P(b.cen, i, k) * w + P(b.cen, i + 1, k) * u + P(b.cen, i + 2, k) * v;
    }
    g[q] = b.g[b.idx[i]] * w + b.g[b.idx[i + 1]] * u + b.g[b.idx[i + 2]] * v; r[q * 2] = rnd(); r[q * 2 + 1] = rnd();
  }
  const o = new THREE.BufferGeometry(); o.setAttribute('position', new THREE.BufferAttribute(pos, 3)); o.setAttribute('normal', new THREE.BufferAttribute(nor, 3)); o.setAttribute('aCen', new THREE.BufferAttribute(cen, 3)); o.setAttribute('aG', new THREE.BufferAttribute(g, 1)); o.setAttribute('aQ', new THREE.BufferAttribute(r, 2));
  return o;
}

export function createTree(canvas, { map, reduced }) {
  const small = Math.min(innerWidth, innerHeight) < 600;
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 1.75));
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 200);
  const U = {
    uT: { value: 0 }, uGrow: { value: 0 }, uMap: { value: 0 }, uSel: { value: [0, 0, 0, 0, 0] }, uDistMix: { value: 0 },
    uPtr: { value: V(0, -99, 0) }, uPush: { value: 0 }, uBeat: { value: 0 }, uNight: { value: 0 }, uDay: { value: 0 },
    uGust: { value: 0 }, uSize: { value: 1 }, uPx: { value: 1 }
  };

  // ---- wood
  const woodMat = (extra = {}) => new THREE.ShaderMaterial({
    uniforms: { ...U, uGlow: { value: 0 }, uHang: { value: 0 }, ...extra },
    vertexShader: `attribute vec3 aCen; attribute float aG; uniform float uHang,uGrow,uT,uMap,uGlow; varying vec3 vN; varying float vY; varying float vG;
      void main(){ float s=smoothstep(aG-.02,aG+.12,uGrow*1.14)*(1.-smoothstep(0.,.45,uMap)); vec3 p=mix(aCen,mix(aCen,position,.9),s);
      p.x+=sin(uT*.6+p.y*.2)*.02*p.y; float hs=step(.5,uHang)*pow(max(0.,8.3-p.y),2.)*.0055; p.x+=hs*sin(uT*.75+uHang*1.9-p.y*.12); p.z+=hs*.6*sin(uT*.55+uHang*2.7); vN=normalize(normalMatrix*normal); vY=position.y; vG=aG; gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.); if(s<.004) gl_Position=vec4(2.,2.,2.,1.); }`,
    fragmentShader: `varying vec3 vN; varying float vY; uniform float uGlow,uNight,uDay; void main(){ float l=.35+.65*max(0.,dot(vN,normalize(vec3(.5,.7,.6))));
      vec3 c=mix(vec3(.07,.045,.045),vec3(.20,.125,.09),l); c=mix(c,c*vec3(.5,.6,1.),uNight*.7); c+=uDay*vec3(.10,.065,.04)*l;
      c=mix(c,vec3(.80,.50,.10)*(.45+.45*l),uGlow); gl_FragColor=vec4(c,1.); }`
  });
  const barkMat = (extra = {}) => new THREE.ShaderMaterial({
    uniforms: { ...U, uGlow: { value: 0 }, uHang: { value: 0 }, ...extra },
    vertexShader: `attribute vec3 aCen; attribute float aG; attribute vec2 aQ; uniform float uHang,uGrow,uT,uMap,uGlow,uPx,uPush; uniform vec3 uPtr; varying float vL; varying float vR; varying float vF;
      void main(){ float s=smoothstep(aG-.02,aG+.12,uGrow*1.14)*(1.-smoothstep(0.,.45,uMap)); vec3 p=mix(aCen,position+normal*(aQ.x*aQ.x*.07+uGlow*.03),s);
      p.x+=sin(uT*.6+p.y*.2)*.02*p.y; float hs=step(.5,uHang)*pow(max(0.,8.3-p.y),2.)*.0055; p.x+=hs*sin(uT*.75+uHang*1.9-p.y*.12); p.z+=hs*.6*sin(uT*.55+uHang*2.7); vec3 d=p-uPtr; float q=exp(-dot(d,d)*.8)*uPush; p+=normalize(d+normal+.001)*q*aQ.y*.9;
      p+=normal*(1.-s)*aQ.y*2.;
      vec3 n=normalize(normalMatrix*normal); vL=.5+.5*dot(n,normalize(vec3(-.55,.6,.55))); vF=pow(1.-abs(n.z),3.); vR=aQ.y; vec4 m=modelViewMatrix*vec4(p,1.); gl_Position=projectionMatrix*m;
      gl_PointSize=uPx*(.018+.022*aQ.x*aQ.x)*s/-m.z; if(s<.02) gl_Position=vec4(2.,2.,2.,1.); }`,
    fragmentShader: `varying float vL,vR,vF; uniform float uGlow,uNight,uDay; void main(){ vec2 c0=gl_PointCoord-.5; if(dot(c0,c0)>.25) discard;
      float l=vL*vL; vec3 c=mix(vec3(.15,.09,.07),vec3(.62,.43,.28),l); c*=.55+.75*vR; c+=vF*vec3(.55,.34,.12)*.55; c=mix(c,c*vec3(.62,.70,1.05),uNight*.6);
      c=mix(c,mix(vec3(.86,.52,.09),vec3(1.,.86,.50),l*vR+.25*vR),uGlow); gl_FragColor=vec4(c,1.); }`
  });
  const wood = newBuf();
  // the crown is a dome of separate leaf clumps; branches grow toward the clumps (space colonisation), so every bough carries leaves
  const clumps = [];
  for (let i = 0; i < 46; i++) { // golden-angle spread over the dome
    const k = (i + .5) / 46, a = i * 2.39996 + rnd() * .5, h = Math.pow(k, .9), r = Math.sqrt(1 - Math.pow(1 - h, 2)); // h 0 = crown top, 1 = rim
    clumps.push({ c: V(Math.cos(a) * r * (8.3 + rnd() * 1.3), 7.7 + (1 - h) * 5.6 + (rnd() - .5) * 1.1, Math.sin(a) * r * 6.7), r: 1.65 + rnd() * .85 });
  }
  for (let i = 0; i < 12; i++) { const a = i * 2.39996, r = 1.5 + rnd() * 3.6; clumps.push({ c: V(Math.cos(a) * r, 8.9 + rnd() * 1.8, Math.sin(a) * r * .8), r: 1.8 }); }
  let goals = []; clumps.forEach(b => { for (let i = 0; i < 13; i++) goals.push(V(b.c.x + (rnd() - .5) * b.r * 1.3, b.c.y - .15 + (rnd() - .5) * b.r * .6, b.c.z + (rnd() - .5) * b.r * 1.3)); });
  const nodes = []; for (let i = 0; i <= 11; i++) nodes.push({ p: V(Math.sin(i * .33) * .28, i * .42, Math.sin(i * .2) * .15), up: i - 1, kids: [] });
  for (let i = 0; i < 7; i++) {
    const a = i / 7 * 6.283 + .3 + rnd() * .4, rise = .34 + rnd() * .3; let up = 8 + (i % 3), p = nodes[up].p.clone();
    for (let k = 0; k < 9; k++) { p = p.clone().add(V(Math.cos(a + Math.sin(k * .8 + i) * .22) * .42, rise * (1 - k * .05) * .8, Math.sin(a + Math.sin(k * .8 + i) * .22) * .36)); nodes.push({ p, up, kids: [] }); up = nodes.length - 1; }
  }
  const best = goals.map(() => [1e9, 0]), check = n => goals.forEach((g, k) => { const d = g.distanceToSquared(nodes[n].p); if (d < best[k][0]) best[k] = [d, n]; });
  for (let n = 8; n < nodes.length; n++) check(n);
  for (let it = 0; it < 90 && goals.length; it++) {
    const pull = new Map(); goals.forEach((g, k) => { const n = best[k][1]; if (!pull.has(n)) pull.set(n, V(0, 0, 0)); pull.get(n).add(g.clone().sub(nodes[n].p).normalize()); });
    const from = nodes.length;
    pull.forEach((d, n) => { d.normalize(); const q = nodes[n], back = q.up >= 0 ? q.p.clone().sub(nodes[q.up].p).normalize() : V(0, 1, 0); d.addScaledVector(back, .55).add(V((rnd() - .5) * .45, (rnd() - .5) * .3 + .05, (rnd() - .5) * .45)).normalize(); nodes.push({ p: q.p.clone().addScaledVector(d, .42), up: n, kids: [] }); });
    for (let n = from; n < nodes.length; n++) check(n);
    for (let k = goals.length - 1; k >= 0; k--) if (best[k][0] < .5) { goals.splice(k, 1); best.splice(k, 1); }
  }
  nodes.forEach((n, i) => { n.len = n.up < 0 ? 0 : nodes[n.up].len + n.p.distanceTo(nodes[n.up].p); if (n.up >= 0) nodes[n.up].kids.push(i); });
  for (let i = nodes.length - 1; i >= 0; i--) { const n = nodes[i]; n.r = n.kids.length ? Math.pow(n.kids.reduce((q, k) => q + Math.pow(nodes[k].r, 2.05), 0), 1 / 2.05) + .0035 : .026; }
  const far = Math.max(...nodes.map(n => n.len)), starts = [[0, -1]];
  while (starts.length) {
    const [i0, par] = starts.pop(), ch = par >= 0 ? [par] : []; let i = i0;
    while (i !== undefined) { ch.push(i); const ks = nodes[i].kids.slice().sort((a, b) => nodes[b].r - nodes[a].r); ks.slice(1).forEach(k => starts.push([k, i])); i = ks[0]; }
    if (ch.length < 2) continue; const N = ch.map(k => nodes[k]), keep = N.filter((_, k) => k % 2 === 0 || k === N.length - 1), pts = keep.map(n => n.p);
    const R = t => { const x = t * (N.length - 1), a = Math.floor(x), b = Math.min(N.length - 1, a + 1); return Math.min(par >= 0 ? N[1].r * 1.12 : 9, mix(N[a].r, N[b].r, x - a)); };
    const thick = N[Math.min(1, N.length - 1)].r; tubeInto(wood, pts, 0, 0, N[0].len / far * .62, N[N.length - 1].len / far * .62 + .04, thick > .2 ? 9 : thick > .07 ? 6 : 4, Math.max(2, Math.round(N.length * (thick > .1 ? 1 : .6))), 0, R);
  }
  // trunk: strands twist together, swell at the foot and run out over the ground as surface roots
  for (let i = 0; i < 11; i++) {
    const a = i / 11 * 6.283 + rnd() * .3, out = 2.7 + rnd() * 2.6, w = .24 + rnd() * .13, b = a + (rnd() - .5) * .7, tw = .55 + rnd() * .3;
    const at = (q, r, y) => V(Math.cos(q) * r, y, Math.sin(q) * r * .92);
    tubeInto(wood, [at(b, out, -.12), at(mix(a, b, .5), out * .58, .08), at(a, 1.42, .52), at(a + tw * .3, .92, 1.7), at(a + tw * .7, .68, 3.1), at(a + tw, .62, 4.4), at(a + tw * 1.15, .40, 5.5), at(a + tw * 1.3, .14, 7.6), at(a + tw * 1.5, .5, 9.6)], 0, 0, .0, .24, 8, 22, 0, t => t < .3 ? mix(.05, w * 1.15, smooth(0, .3, t)) : mix(w * 1.15, w * .12, (t - .3) / .7));
  }
  tubeInto(wood, [V(0, -.3, 0), V(.08, 2.2, 0), V(.12, 4.6, .05), V(-.1, 7, 0), V(.35, 9.8, .1)], 1.05, .07, 0, .3, 12, 16, .55);
  // a few fine aerial roots hanging in loose groups from the lower boughs
  const low = clumps.filter(b => b.c.y < 9.3 && Math.hypot(b.c.x, b.c.z) > 3.4);
  for (let i = 0; i < 36; i++) {
    const b = low[Math.floor(i / 3) % low.length], x = b.c.x * .86 + (rnd() - .5) * 1.3, z = b.c.z * .86 + (rnd() - .5) * 1.1, y = b.c.y - .5, d = 1.4 + rnd() * 2.6;
    tubeInto(wood, [V(x, y, z), V(x + (rnd() - .5) * .22, y - d * .5, z), V(x + (rnd() - .5) * .3, y - d, z + .05)], .022, .008, .6, .85, 4, 6);
  }
  scene.add(new THREE.Mesh(toGeo(wood), woodMat()));
  const bark = new THREE.Points(grains(wood, small ? 60000 : 150000), barkMat()); bark.frustumCulled = false; scene.add(bark);

  // ---- five programme roots
  const roots = ROOT_POS.map((p, ri) => {
    // aerial roots: a loose bundle hanging from the boughs, each strand thinning to its own tip well above the soil
    const b = newBuf(), top = V(p.x * .95, 8.3, p.z * .95), end = [1.05, 1.35, 1.15, 1.45, 1.1][ri], bx = (rnd() - .5) * .35, bz = (rnd() - .5) * .25;
    for (let k = 0; k < 9; k++) {
      const o = k * 2.4 + rnd() * .5, w = .05 + .02 * k, tip = end + (k < 3 ? k * .3 : .5 + rnd() * 2.8), y = t => mix(top.y, tip, t), at = (q, r, t) => V(mix(top.x, p.x, t) + bx * Math.sin(t * 3.1) + Math.cos(q) * r, y(t), mix(top.z, p.z, t) + bz * Math.sin(t * 3.1) + Math.sin(q) * r), fat = k < 3 ? .1 : .055;
      tubeInto(b, [at(o, w * 2.4, 0), at(o + .9, w, .25), at(o + 1.9, w * .8, .5), at(o + 2.7, w * .95, .76), at(o + 3.1, w * 1.25, 1)], 0, 0, .55, .98, 7, 24, 0, t => mix(fat, .010, Math.pow(t, 1.35)));
    }
    const m = new THREE.Mesh(toGeo(b), woodMat({ uGlow: { value: 0 }, uHang: { value: ri + 1 } })), k = new THREE.Points(grains(b, small ? 9000 : 20000), barkMat({ uGlow: m.material.uniforms.uGlow, uHang: { value: ri + 1 } }));
    k.frustumCulled = false; scene.add(m, k); return m;
  });

  // ---- 20,000 leaves
  const cells = [];
  const names = ['Palghar', 'Thane', 'Raigad', 'Ratnagiri', 'Sindhudurg'];
  const inside = (ring, x, y) => { let c = false; for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) { const [a, b] = ring[i], [d, e] = ring[j]; if ((b > y) !== (e > y) && x < (d - a) * (y - b) / (e - b) + a) c = !c; } return c; };
  const LON = 73.35, LAT = 17.95, K = 3.5, KX = K * Math.cos(18 * Math.PI / 180);
  const mapPt = (lon, lat) => V((lon - LON) * KX, 7.2 + (lat - LAT) * K, 0);
  const step = 0.0105;
  names.forEach((n, d) => map[n].forEach(r => {
    const xs = r.map(p => p[0]), ys = r.map(p => p[1]);
    for (let x = Math.min(...xs); x < Math.max(...xs); x += step) for (let y = Math.min(...ys); y < Math.max(...ys); y += step) if (inside(r, x, y)) cells.push([x, y, d]);
  }));
  for (let i = cells.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [cells[i], cells[j]] = [cells[j], cells[i]]; }
  const centers = names.map((_, d) => { const c = cells.filter(q => q[2] === d); return mapPt(c.reduce((s, q) => s + q[0], 0) / c.length, c.reduce((s, q) => s + q[1], 0) / c.length); });

  const lg = new THREE.InstancedBufferGeometry();
  // one leaf = a pinch of grains laid out in a leaf shape
  const per = small ? 6 : 11, lp = []; for (let i = 0; i < per; i++) { const y = (i + .5) / per, w = Math.sin(Math.PI * Math.pow(y, .8)) * .42; lp.push((((i * .618) % 1) * 2 - 1) * w, y * 1.2, ((i * .37) % 1 - .5) * .35); }
  lg.setAttribute('position', new THREE.Float32BufferAttribute(lp, 3)); lg.setAttribute('aI', new THREE.Float32BufferAttribute(Array.from({ length: per }, (_, i) => (i * .754877) % 1), 1));
  const aP = new Float32Array(LEAVES * 3), aM = new Float32Array(LEAVES * 4), aR = new Float32Array(LEAVES * 4), aO = new Float32Array(LEAVES);
  const cum = []; clumps.reduce((q, b, i) => cum[i] = q + Math.pow(b.r, 2.2), 0); const all = cum[cum.length - 1];
  for (let i = 0; i < LEAVES; i++) {
    const x = rnd() * all, b = clumps[cum.findIndex(q => q >= x)], u = V(rnd() - .5, rnd() - .5, rnd() - .5).normalize(), k = Math.pow(rnd(), .34), up = u.y > 0 ? .74 : .42; // rounded on top, flat beneath
    const edge = 1 + .16 * Math.sin(u.x * 7 + b.c.x) + .13 * Math.sin(u.z * 9 + b.c.z * 2), p = V(b.c.x + u.x * b.r * k * 1.18 * edge, b.c.y + u.y * b.r * k * up, b.c.z + u.z * b.r * k * 1.05 * edge); p.y -= .16 * Math.pow(k * Math.hypot(u.x, u.z), 2) * b.r;
    aP.set([p.x, p.y, p.z], i * 3);
    const c = cells[i % cells.length], m = mapPt(c[0] + (rnd() - .5) * step, c[1] + (rnd() - .5) * step);
    aM.set([m.x, m.y, (rnd() - .5) * .35, c[2]], i * 4); aR.set([rnd(), rnd(), rnd(), rnd()], i * 4);
    aO[i] = clamp(.40 + .42 * u.y * k - .06 * u.x * k + .30 * smooth(7, 13.4, p.y) - .16 * (1 - k)); // light from above, shade inside and under each clump
  }
  lg.setAttribute('aP', new THREE.InstancedBufferAttribute(aP, 3)); lg.setAttribute('aM', new THREE.InstancedBufferAttribute(aM, 4));
  lg.setAttribute('aR', new THREE.InstancedBufferAttribute(aR, 4)); lg.setAttribute('aO', new THREE.InstancedBufferAttribute(aO, 1));
  lg.instanceCount = LEAVES;
  const leafMat = new THREE.ShaderMaterial({
    uniforms: U,
    vertexShader: `attribute vec3 aP; attribute vec4 aM; attribute vec4 aR; attribute float aO,aI; uniform float uPx;
      uniform float uT,uGrow,uMap,uSel[5],uDistMix,uPush,uBeat,uGust,uSize; uniform vec3 uPtr; varying float vO; varying float vR; varying float vL; varying float vD;
      mat3 rot(vec3 a){ vec3 s=sin(a),c=cos(a); return mat3(c.y*c.z,c.y*s.z,-s.y, s.x*s.y*c.z-c.x*s.z,s.x*s.y*s.z+c.x*c.z,s.x*c.y, c.x*s.y*c.z+s.x*s.z,c.x*s.y*s.z-s.x*c.z,c.x*c.y); }
      void main(){
        float g=smoothstep(.0,.16,uGrow*1.2-.60-aR.x*.3-length(aP.xz)*.012);
        float m=smoothstep(0.,1.,clamp(uMap*1.7-aR.y*.7,0.,1.));
        vec3 p=aP; float w=sin(uT*1.3+aP.x*.6+aR.x*6.)*.06+sin(uT*2.1+aP.z)*.04; p+=vec3(w,w*.5,w*.7)*(1.+uGust*4.);
        p+=normalize(aP-vec3(0.,7.5,0.))*uBeat*(.2+.55*aR.z);
        vec3 t=aM.xyz; float sel=smoothstep(0.,1.,uSel[int(clamp(aM.w+.5,0.,4.))]); t.z+=sel*uDistMix*(.7+.3*sin(uT*2.+aR.x*6.));
        vec3 path=vec3(sin(aR.z*6.28+uMap*7.)*5.,sin(aR.w*6.28+uMap*5.)*3.,cos(aR.z*6.28+uMap*6.)*5.)*sin(m*3.1416);
        p=mix(p,t,m)+path;
        vec3 d=p-uPtr; float q=exp(-dot(d,d)*.42)*uPush; p+=normalize(d+vec3(.001,.12,.0))*q*1.9;
        vec3 a=vec3(aR.x*6.28,aR.y*6.28,aR.z*6.28)+vec3(q*3.,w*3.,q*2.)+sin(uT*1.7+aR.w*9.)*.18;
        a=mix(a,vec3(-.3+.25*sin(uT+aR.x*9.),.25*sin(uT*.8+aR.z*9.),aR.w*6.28),m);
        float s=mix(.36,.115,m)*(.7+.6*aR.w)*g*uSize; mat3 R=rot(a); vec3 n=R*vec3(0.,0.,1.);
        vL=abs(dot(n,normalize(vec3(.4,.8,.5)))); vO=mix(aO,.75,m); vR=fract(aR.z+aI); vD=mix(1.,mix(.34,1.12,sel),uDistMix*m);
        vec4 mv=modelViewMatrix*vec4(p+R*position*s,1.); gl_Position=projectionMatrix*mv; gl_PointSize=uPx*mix(.030+.034*vR*vR,.040,m)*g*uSize/-mv.z; if(g<.02) gl_Position=vec4(2.,2.,2.,1.); }`,
    fragmentShader: `varying float vO,vR,vL,vD; uniform float uNight,uBeat,uDay; void main(){ vec2 c0=gl_PointCoord-.5; if(dot(c0,c0)>.25) discard;
      vec3 deep=vec3(.36,.17,.05), mid=vec3(.80,.49,.08), gold=vec3(.98,.73,.20), light=vec3(1.,.93,.70);
      float v=clamp(vO+.26*(vR-.5)+.16*(vL-.5),0.,1.); vec3 c=mix(deep,mid,smoothstep(.12,.42,v)); c=mix(c,gold,smoothstep(.38,.70,v)); c=mix(c,light,smoothstep(.74,1.05,v)*.85);
      c=mix(vec3(dot(c,vec3(.3,.5,.2)))*vec3(.55,.68,.95),c,smoothstep(.3,.9,vD))*mix(.8,1.,smoothstep(.3,.9,vD));
      c=mix(c,c*vec3(.92,.84,.78)+vec3(.10,.06,.01)*vR,uNight); c=mix(c,c*vec3(.98,.88,.72),uDay); c+=uBeat*.12; gl_FragColor=vec4(c,1.); }`
  });
  const leaves = new THREE.Points(lg, leafMat); leaves.frustumCulled = false; scene.add(leaves);

  // ---- ground
  const ground = new THREE.Mesh(new THREE.CircleGeometry(60, 64), new THREE.ShaderMaterial({
    transparent: true, uniforms: U,
    vertexShader: `varying vec2 vP; void main(){ vP=position.xy; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);} `,
    fragmentShader: `varying vec2 vP; uniform float uNight,uMap,uGrow,uDay; void main(){ float r=length(vP); float sh=smoothstep(12.,2.,r)*.55*uGrow; vec3 c=mix(vec3(.070,.125,.225),vec3(.030,.060,.125),sh); c=mix(c,vec3(.022,.042,.095),uNight); c=mix(c,mix(vec3(.84,.79,.62),vec3(.58,.52,.36),sh),uDay);
      gl_FragColor=vec4(c,(1.-smoothstep(16.,46.,r))*(1.-uMap)); }`
  }));
  ground.rotation.x = -Math.PI / 2; ground.position.y = -0.02; ground.renderOrder = -1; scene.add(ground);

  const fn = small ? 5000 : 16000, fp = new Float32Array(fn * 3), fr = new Float32Array(fn * 3);
  for (let i = 0; i < fn; i++) { const fall = i < fn * .06, a = rnd() * 6.283, r = fall ? rnd() * 11 : Math.pow(rnd(), .75) * 17; fp.set([Math.cos(a) * r, fall ? 1 : 0, Math.sin(a) * r * .85], i * 3); fr.set([rnd(), rnd(), rnd()], i * 3); }
  const fg = new THREE.BufferGeometry(); fg.setAttribute('position', new THREE.BufferAttribute(fp, 3)); fg.setAttribute('aQ', new THREE.BufferAttribute(fr, 3));
  const fallen = new THREE.Points(fg, new THREE.ShaderMaterial({ uniforms: U, transparent: true, depthWrite: false,
    vertexShader: `attribute vec3 aQ; uniform float uT,uGrow,uMap,uPx,uGust; varying float vA,vR; void main(){ vec3 p=position; vR=aQ.z; float r=length(p.xz); vA=(1.-smoothstep(7.,17.,r))*.75;
      if(p.y>.5){ float k=fract(aQ.x+uT*(.018+.02*aQ.y)); p.y=9.5*(1.-k); p.x+=sin(uT*.5+aQ.y*20.)*.6+k*1.4*(1.+uGust*3.); p.z+=cos(uT*.4+aQ.z*20.)*.5; vA=smoothstep(0.,.1,k)*smoothstep(1.,.85,k); }
      vA*=smoothstep(.75,1.,uGrow)*(1.-smoothstep(0.,.6,uMap)); vec4 m=modelViewMatrix*vec4(p,1.); gl_Position=projectionMatrix*m; gl_PointSize=uPx*(.03+.03*aQ.y)/-m.z; }`,
    fragmentShader: `varying float vA,vR; void main(){ vec2 c=gl_PointCoord-.5; if(dot(c,c)>.25) discard; gl_FragColor=vec4(mix(vec3(.60,.36,.10),vec3(1.,.82,.42),vR),vA); }` })); fallen.frustumCulled = false; scene.add(fallen);

  // ---- state & camera
  const S = { grow: reduced ? 1 : 0, map: 0, stage: 0, night: 0, root: -1, day: 0, dayNow: 0, dist: -1, distMix: 0, push: 0, beat: 0, gust: 0 };
  const ptrN = new THREE.Vector2(9, 9), ptr = V(0, -99, 0), ray = new THREE.Raycaster(), plane = new THREE.Plane(), look = V(0, 6, 0), pos = V(0, 6, 30);
  let W = 1, H = 1, portrait = false, t0 = performance.now(), last = t0, visible = true;
  function resize() {
    const w = canvas.clientWidth || innerWidth, h = canvas.clientHeight || innerHeight; if (w === W && h === H) return; // a phone's address bar sliding must not redraw the tree
    W = w; H = h; portrait = W / H < .9; renderer.setSize(W, H, false); camera.aspect = W / H; camera.updateProjectionMatrix(); U.uSize.value = portrait ? 1.1 : 1; U.uPx.value = renderer.getPixelRatio() * H / Math.tan(19 * Math.PI / 180) / 2 * (portrait ? 1.45 : 1);
  }
  // camera key per stage: 0 hero, 1..5 roots, 6 map, 7 finale
  function key(i) {
    if (i === 0) return portrait ? [V(0, 5, 48), V(0, .9, 0)] : [V(-1, 4.6, 34), V(-7.6 * Math.min(1, camera.aspect / 1.7), 6.3, 0)];
    if (i >= 1 && i <= 5) {
      const p = ROOT_POS[i - 1], d = V(p.x * .55, 0, p.z).normalize(), side = V(d.z, 0, -d.x);
      const c = p.clone().addScaledVector(d, portrait ? 15 : 10.5); c.y = portrait ? 3.4 : 2.6;
      const l = p.clone().addScaledVector(side, portrait ? 0 : -2.7 * Math.min(1.2, camera.aspect / 1.6)); l.y = portrait ? 1.1 : 3.7; return [c, l];
    }
    if (i === 6) return portrait ? [V(0, .9, 55), V(0, .9, 0)] : [V(-4.9, 7.75, 30.5), V(-4.9, 7.75, 0)];
    return portrait ? [V(0, 3, 44), V(0, 13, 0)] : [V(0, 3, 38), V(0, 11.6, 0)];
  }
  const A = V(0, 0, 0);
  function frame(now) {
    requestAnimationFrame(frame);
    const dt = Math.min(.25, (now - last) / 1000); last = now;
    if (!visible) return;
    if (S.grow < 1) S.grow = Math.min(1, S.grow + dt / (S.stage > .4 ? .9 : 3.2));
    const i = Math.floor(S.stage), f = smooth(.12, .88, S.stage - i), [p0, l0] = key(i), [p1, l1] = key(Math.min(7, i + 1));
    A.copy(p0).lerp(p1, f); pos.lerp(A, reduced ? 1 : 1 - Math.exp(-dt * 5)); A.copy(l0).lerp(l1, f); look.lerp(A, reduced ? 1 : 1 - Math.exp(-dt * 5));
    camera.position.copy(pos);
    if (!reduced) { camera.position.x += clamp(ptrN.x, -1, 1) * .5; camera.position.y += clamp(ptrN.y, -1, 1) * .25; }
    camera.lookAt(look);
    plane.setFromNormalAndCoplanarPoint(camera.getWorldDirection(A).negate(), V(0, 8, S.stage > .5 && S.stage < 5.6 ? 2 : 3 * (1 - S.map)));
    ray.setFromCamera(ptrN, camera); if (ray.ray.intersectPlane(plane, A)) ptr.lerp(A, .22);
    S.push *= Math.exp(-dt * 1.6); S.gust *= Math.exp(-dt * .9);
    U.uT.value = reduced ? 0 : (now - t0) / 1000; U.uGrow.value = S.grow; U.uMap.value = S.map; U.uNight.value = S.night; U.uPtr.value.copy(ptr); U.uPush.value = reduced ? 0 : S.push;
    U.uBeat.value += (S.beat - U.uBeat.value) * .35; U.uGust.value = S.gust; S.dayNow += (S.day - S.dayNow) * (reduced ? 1 : .06); U.uDay.value = S.dayNow;
    S.distMix += ((S.dist >= 0 ? 1 : 0) - S.distMix) * .12; if (S.dist >= 0) for (let k = 0; k < 5; k++) { const a = U.uSel.value, to = k === S.dist ? 1 : 0; a[k] = reduced ? to : a[k] + Math.max(-dt / .4, Math.min(dt / .4, to - a[k])); } U.uDistMix.value = S.distMix;
    roots.forEach((r, k) => { const g = r.material.uniforms.uGlow; g.value += ((S.root === k ? 1 : 0) - g.value) * .1; });
    renderer.render(scene, camera); api.onframe && api.onframe();
  }
  const api = {
    S, resize, names, rootAt: k => ROOT_POS[k],
    setVisible: v => { visible = v; },
    pointer(x, y, v) { ptrN.set(x / W * 2 - 1, -(y / H) * 2 + 1); S.push = Math.min(1.25, S.push + v * .012); },
    burst() { S.push = 2.2; S.gust = 1; },
    hit(x, y) { const n = new THREE.Vector2(x / W * 2 - 1, -(y / H) * 2 + 1); ray.setFromCamera(n, camera); const o = ray.ray.origin, d = ray.ray.direction, k = -o.z / d.z, lon = (o.x + d.x * k) / KX + LON, lat = (o.y + d.y * k - 7.2) / K + LAT; return names.findIndex(q => map[q].some(r => inside(r, lon, lat))); },
    project(v) { A.copy(v).project(camera); return [(A.x * .5 + .5) * W, (-A.y * .5 + .5) * H]; },
    centers
  };
  resize(); addEventListener('resize', resize); requestAnimationFrame(frame);
  return api;
}
