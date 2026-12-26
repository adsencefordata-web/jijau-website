// Jijau's own ambulance (Mahindra Bolero Neo+), drawn side-on from their fleet video: checker band, blue lettering, red AMBULANCE.
const wheel = x => `<g transform="translate(${x} 232)"><circle r="39" fill="#1b1d21"/><circle r="39" fill="none" stroke="#2f3237" stroke-width="3"/><g class="wh"><circle r="25" fill="#c3c8ce"/><circle r="25" fill="none" stroke="#8b9198" stroke-width="2.5"/>${[0, 60, 120, 180, 240, 300].map(a => `<path d="M-4-7L-6.500-22H6.500L4-7Z" fill="#7a8087" transform="rotate(${a})"/>`).join('')}<circle r="7.500" fill="#e6e9ec"/><circle r="3" fill="#8b9198"/></g></g>`;
let uid = 0;
export function ambulance() {
  const id = 'am' + (++uid), ck = []; // red / amber checker that breaks up toward the tail
  for (let c = 0; c < 9; c++) for (let r = 0; r < 3; r++) if (c > 2 || (c + r) % 2 === 0 || c === 2) ck.push(`<path d="M${322 + c * 15} ${152 + r * 14}h15v14h-15z" fill="${(c + r) % 2 ? '#f2a32c' : '#c8202a'}"/>`);
  return `<defs><linearGradient id="${id}b" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff"/><stop offset=".52" stop-color="#f4f6f8"/><stop offset="1" stop-color="#cfd6dd"/></linearGradient><linearGradient id="${id}g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#4b5b6b"/><stop offset=".5" stop-color="#26313c"/><stop offset="1" stop-color="#182028"/></linearGradient></defs>
  <ellipse cx="322" cy="272" rx="292" ry="7" fill="#000" opacity=".35"/>
  <path d="M34 214C28 190 28 150 34 122L52 66Q57 50 74 48L356 42Q376 42 390 52L452 112L566 124Q596 129 602 148L608 200Q609 222 598 228H40Q35 226 34 214Z" fill="url(#${id}b)"/>
  <path d="M36 206H606L606 220Q604 229 596 229H42Q36 226 36 206Z" fill="#2a2e33"/>
  <path d="M76 45H352" stroke="#e8b23a" stroke-width="4" stroke-linecap="round"/>
  <path d="M64 108L74 68Q76 62 84 61L156 59V108Z" fill="#f3f0e4"/><path d="M166 59L262 57V110H166Z" fill="#e9eef2"/><path d="M274 57L352 55Q368 55 378 64L424 111H274Z" fill="url(#${id}g)"/><path d="M390 58L448 112H434L380 59Z" fill="url(#${id}g)"/>
  <path d="M64 108L74 68Q76 62 84 61L156 59V108ZM166 59L262 57V110H166Z" fill="none" stroke="#59636d" stroke-width="2.500"/>
  <path d="M300 58L330 57L318 110H286Z" fill="#fff" opacity=".13"/>
  <image href="img/logo.webp" x="93" y="63" width="32" height="43"/>
  <path d="M34 138H466" stroke="#2f3338" stroke-width="6"/>
  <path d="M268 54V206M162 54V200M440 116V200" stroke="#a9b2ba" stroke-width="1.800" fill="none"/>
  <path d="M284 146h22M178 146h22" stroke="#555d65" stroke-width="5" stroke-linecap="round"/>
  ${ck.join('')}
  <g class="tx"><text x="224" y="131" text-anchor="middle" font-size="17" font-weight="700" fill="#1d3f94" textLength="350" lengthAdjust="spacingAndGlyphs">जिजाऊ शैक्षणिक व सामाजिक संस्था, महाराष्ट्र</text></g>
  <g class="tx"><text x="252" y="180" text-anchor="middle" font-size="25" font-weight="800" fill="#c8202a" textLength="126" lengthAdjust="spacingAndGlyphs">AMBULANCE</text><text x="252" y="195" text-anchor="middle" font-size="11.500" font-weight="700" fill="#c8202a" textLength="112">PATIENT TRANSPORT</text></g>
  <path d="M412 112l22-1q6 0 6 7v8q0 6-7 6h-14q-7 0-8-8z" fill="#23272c"/>
  <path d="M552 134L596 141Q600 150 600 160L560 157Q550 146 552 134Z" fill="#dfe8ef" stroke="#69737c" stroke-width="2"/><circle cx="582" cy="150" r="5.500" fill="#fff"/>
  <path d="M600 160H605L608 188H594Z" fill="#23272c"/><rect x="566" y="190" width="27" height="9" rx="4" fill="#23272c"/>
  <path d="M33 128h8v34h-9z" fill="#b71e27"/>
  <path d="M98 232a50 50 0 0 1 100 0zM458 232a50 50 0 0 1 100 0z" fill="#1a1c20"/>${wheel(148)}${wheel(508)}
  <rect x="338" y="36" width="34" height="8" rx="2" fill="#2b3036"/><path d="M343 37V22Q343 14 355 14T367 22V37Z" fill="#2458e6"/><path class="bl" d="M343 37V22Q343 14 355 14T367 22V37Z" fill="#8fc0ff"/>`;
}
