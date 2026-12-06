/* Country and city themes.
   A country sets the background tones and a pattern drawn from its decorative tradition;
   a city sets the accent colour that its line drawing, tickets and buttons use. */

// [accent, accentSoft] for every curated city. The first 36 are the original app's colours.
const CITY_ACCENTS = {
  roma: ['#c9a227', '#8f7420'], milano: ['#93a7b3', '#647884'], napoli: ['#c9713f', '#8f4c28'], paris: ['#6f96c4', '#4a6a90'],
  monako: ['#c34848', '#8a2f2f'], strazburg: ['#b98a5a', '#7d5f3d'], tokyo: ['#c9707a', '#8f4a53'], osaka: ['#5f9270', '#3f634b'],
  kyoto: ['#a1645e', '#6e3f3b'], istanbul: ['#b8543f', '#833a2b'], antalya: ['#5991b3', '#3a6682'], kapadokya: ['#bd8e5b', '#8a6137'],
  barcelona: ['#cf8a52', '#93602f'], madrid: ['#a13a3a', '#6e2525'], sevilla: ['#c7b24c', '#8f7f32'], londra: ['#5b729a', '#3c4d6c'],
  manchester: ['#854e4e', '#5c3232'], edinburgh: ['#4e6659', '#304239'], kahire: ['#cfa15a', '#8f6f3a'], luksor: ['#c17b4d', '#87532f'],
  iskenderiye: ['#427da6', '#2b5573'], atina: ['#5f8fae', '#3f6178'], santorini: ['#4a90b8', '#2f6483'], mikonos: ['#6eb1d9', '#487b99'],
  amsterdam: ['#c97a3a', '#8f5326'], zaanseschans: ['#6a8f5a', '#47603c'], rotterdam: ['#4f6173', '#303c47'], berlin: ['#9c3f42', '#6b2b2d'],
  munih: ['#40583b', '#283825'], hamburg: ['#3f4c6e', '#252e45'], marakes: ['#c1603f', '#874026'], kazablanka: ['#b39352', '#7a6435'],
  fes: ['#ad5337', '#753724'], agra: ['#cf8fa0', '#8f5f6c'], yenidelhi: ['#c9633e', '#8f4227'], mumbai: ['#9351a6', '#633373'],
  lizbon: ['#d0a34a', '#8f6f2c'], porto: ['#4f7fb0', '#335a80'], prag: ['#b8864a', '#7f5b2d'], viyana: ['#c2a15a', '#86703a'],
  budapeste: ['#b8584a', '#7f3a30'], kopenhag: ['#d08a4e', '#93602f'], stockholm: ['#4c86b0', '#305c7c'], oslo: ['#7fa4b8', '#567585'],
  reykjavik: ['#78b0c4', '#4f7c8c'], dublin: ['#4f9a6a', '#336a48'], bruksel: ['#c9a84a', '#8f7530'], zurih: ['#b84a4a', '#803030'],
  varsova: ['#b85a5a', '#803b3b'], krakow: ['#a87a4a', '#74532f'], dubrovnik: ['#d07a4a', '#93532f'], floransa: ['#c6783f', '#8b5228'],
  venedik: ['#3f9a9a', '#2a6b6b'], izmir: ['#4a98c0', '#2f6886'], ankara: ['#a94444', '#742c2c'], mardin: ['#c9a06a', '#8f6f45'],
  trabzon: ['#4f8f5a', '#33623b'], newyork: ['#d0b04a', '#8f7a2f'], sanfrancisco: ['#c95a3f', '#8f3c28'], toronto: ['#b84a52', '#803036'],
  meksikosehri: ['#c94f7a', '#8f3554'], rio: ['#4aa07a', '#2f7053'], buenosaires: ['#6aa0d0', '#46708f'], cusco: ['#b8743f', '#7f4f28'],
  seul: ['#5a7fc9', '#3c5790'], pekin: ['#c43f3f', '#8a2828'], hongkong: ['#c94f5a', '#8f353d'], bangkok: ['#d0a03f', '#8f6e28'],
  singapur: ['#c95a6a', '#8f3e49'], bali: ['#5aa06a', '#3c6f48'], hanoi: ['#c9784a', '#8f5230'], dubai: ['#cfae6a', '#8f7845'],
  tiflis: ['#a9564a', '#743a31'], baku: ['#4a8fc0', '#305f82'], kapstadt: ['#4a90a0', '#30626e'], zanzibar: ['#3fa0a8', '#2a6e74'],
  sidney: ['#4a9ad0', '#30698f'], queenstown: ['#5a9ab0', '#3c6a7a']
};

// Pattern tiles. `c` is the stroke colour; each returns an SVG fragment and its tile size.
const MOTIFS = {
  meander: (c) => [40, `<path d="M0 30h30V10H10v10h10" fill="none" stroke="${c}" stroke-width="1.4"/>`],
  arches: (c) => [28, `<path d="M2 28V14a12 12 0 0 1 24 0v14" fill="none" stroke="${c}" stroke-width="1.2"/>`],
  lattice: (c) => [24, `<path d="M0 12 12 0l12 12-12 12z" fill="none" stroke="${c}" stroke-width="1"/><circle cx="12" cy="12" r="1.6" fill="${c}"/>`],
  seigaiha: (c) => [32, `<g fill="none" stroke="${c}" stroke-width="1"><path d="M0 32a16 16 0 0 1 32 0M6 32a10 10 0 0 1 20 0M11 32a5 5 0 0 1 10 0"/><path d="M-16 16a16 16 0 0 1 32 0M-10 16a10 10 0 0 1 20 0M16 16a16 16 0 0 1 32 0M22 16a10 10 0 0 1 20 0"/></g>`],
  star8: (c) => [36, `<path d="M18 4l4 10 10 4-10 4-4 10-4-10-10-4 10-4z M18 8 8 18l10 10 10-10z" fill="none" stroke="${c}" stroke-width="1"/>`],
  zellij: (c) => [36, `<g fill="none" stroke="${c}" stroke-width="1"><path d="M18 2l5 11 11 5-11 5-5 11-5-11-11-5 11-5z"/><rect x="11" y="11" width="14" height="14" transform="rotate(45 18 18)"/></g>`],
  quatrefoil: (c) => [30, `<path d="M15 3a6 6 0 0 1 0 12 6 6 0 0 1 0-12zM15 15a6 6 0 0 1 0 12 6 6 0 0 1 0-12zM3 15a6 6 0 0 1 12 0 6 6 0 0 1-12 0zM15 15a6 6 0 0 1 12 0 6 6 0 0 1-12 0z" fill="none" stroke="${c}" stroke-width="1"/>`],
  azulejo: (c) => [30, `<g fill="none" stroke="${c}" stroke-width="1"><rect x="1" y="1" width="28" height="28"/><circle cx="15" cy="15" r="7"/><path d="M15 1v6M15 23v6M1 15h6M23 15h6"/></g>`],
  herringbone: (c) => [24, `<path d="M0 6l6-6M6 12l6-6M12 18l6-6M18 24l6-6M6 0l6 6M12 6l6 6M18 12l6 6M0 18l6 6" fill="none" stroke="${c}" stroke-width="1"/>`],
  zigzag: (c) => [24, `<path d="M0 8l6-6 6 6 6-6 6 6M0 20l6-6 6 6 6-6 6 6" fill="none" stroke="${c}" stroke-width="1.1"/>`],
  timber: (c) => [30, `<path d="M1 1h28v28H1zM1 1l28 28M29 1 1 29" fill="none" stroke="${c}" stroke-width="1"/>`],
  jali: (c) => [24, `<g fill="none" stroke="${c}" stroke-width="1"><circle cx="12" cy="12" r="8"/><circle cx="0" cy="0" r="8"/><circle cx="24" cy="0" r="8"/><circle cx="0" cy="24" r="8"/><circle cx="24" cy="24" r="8"/></g>`],
  nordic: (c) => [28, `<path d="M14 4v20M4 14h20M9 9l10 10M19 9 9 19" fill="none" stroke="${c}" stroke-width="1"/>`],
  grid: (c) => [26, `<path d="M0 .5h26M.5 0v26M0 13h26M13 0v26" fill="none" stroke="${c}" stroke-width=".8"/>`],
  steps: (c) => [32, `<path d="M0 24h6v-6h6v-6h8v6h6v6h6M0 32h32" fill="none" stroke="${c}" stroke-width="1.1"/>`],
  waves: (c) => [40, `<path d="M0 10q10-8 20 0t20 0M0 30q10-8 20 0t20 0" fill="none" stroke="${c}" stroke-width="1.1"/>`],
  calcada: (c) => [40, `<path d="M0 20c10 0 10-14 20-14s10 14 20 14M0 40c10 0 10-14 20-14s10 14 20 14" fill="none" stroke="${c}" stroke-width="2"/>`],
  keyfret: (c) => [32, `<path d="M4 4h24v24H4zM10 10h12v12H10zM4 16h6M22 16h6M16 4v6M16 22v6" fill="none" stroke="${c}" stroke-width="1"/>`],
  kilim: (c) => [32, `<path d="M16 2 30 16 16 30 2 16zM16 9l7 7-7 7-7-7z" fill="none" stroke="${c}" stroke-width="1"/><circle cx="16" cy="16" r="1.5" fill="${c}"/>`],
  triangles: (c) => [28, `<path d="M0 26 7 14l7 12M14 26l7-12 7 12M7 12 14 0l7 12" fill="none" stroke="${c}" stroke-width="1"/>`],
  dots: (c) => [18, `<circle cx="4" cy="4" r="1.5" fill="${c}"/><circle cx="13" cy="13" r="1.5" fill="${c}"/>`]
};

// Background tones (dark, light) and pattern per country.
const COUNTRY_THEMES = {
  it: { motif: 'arches', dark: ['#1d1812', '#2a2118'], light: ['#f7f0e3', '#efe2cd'] },
  fr: { motif: 'lattice', dark: ['#161a20', '#20262f'], light: ['#f3f2ee', '#e6e6e0'] },
  mc: { motif: 'lattice', dark: ['#1d1416', '#2a1c1f'], light: ['#f8efee', '#efdedc'] },
  jp: { motif: 'seigaiha', dark: ['#15161d', '#1f2130'], light: ['#f5f1ec', '#ebe3da'] },
  tr: { motif: 'star8', dark: ['#1a1514', '#271d1b'], light: ['#f7efe8', '#efdfd4'] },
  es: { motif: 'quatrefoil', dark: ['#1d1512', '#2b1e19'], light: ['#f8eee4', '#f0ddcb'] },
  pt: { motif: 'azulejo', dark: ['#141922', '#1d2532'], light: ['#f3f4f2', '#e3e8ee'] },
  gb: { motif: 'herringbone', dark: ['#15171c', '#1f2229'], light: ['#f2f1ed', '#e4e2db'] },
  ie: { motif: 'herringbone', dark: ['#131915', '#1b251e'], light: ['#f1f4ef', '#e0e8dd'] },
  eg: { motif: 'zigzag', dark: ['#1d1811', '#2b2318'], light: ['#f8f0e0', '#efe0c4'] },
  gr: { motif: 'meander', dark: ['#121820', '#1a2430'], light: ['#f4f6f8', '#e2eaf0'] },
  nl: { motif: 'azulejo', dark: ['#15171b', '#1e222a'], light: ['#f4f3ef', '#e6e8ea'] },
  be: { motif: 'lattice', dark: ['#18161a', '#232027'], light: ['#f5f2ec', '#e9e3d8'] },
  de: { motif: 'timber', dark: ['#171615', '#22201e'], light: ['#f3f1ec', '#e5e1d8'] },
  ch: { motif: 'timber', dark: ['#181516', '#241f21'], light: ['#f5f2f0', '#e9e3e1'] },
  at: { motif: 'lattice', dark: ['#1a1713', '#26211b'], light: ['#f7f2e9', '#ece3d3'] },
  cz: { motif: 'kilim', dark: ['#1a1613', '#26201b'], light: ['#f6f0e8', '#ebe0d2'] },
  hu: { motif: 'kilim', dark: ['#1b1514', '#281e1c'], light: ['#f7efec', '#eddcd7'] },
  pl: { motif: 'kilim', dark: ['#1b1515', '#281e1e'], light: ['#f7efef', '#ecdcdc'] },
  hr: { motif: 'waves', dark: ['#121a1e', '#1a262c'], light: ['#f1f6f7', '#dfeaee'] },
  dk: { motif: 'nordic', dark: ['#15181c', '#1e2329'], light: ['#f4f4f2', '#e5e8ea'] },
  se: { motif: 'nordic', dark: ['#13181f', '#1b232d'], light: ['#f2f4f6', '#e0e7ee'] },
  no: { motif: 'nordic', dark: ['#13181d', '#1b242b'], light: ['#f2f5f6', '#e0e8eb'] },
  is: { motif: 'nordic', dark: ['#111a1e', '#18262c'], light: ['#f1f6f7', '#dce9ed'] },
  ma: { motif: 'zellij', dark: ['#1d1412', '#2b1c18'], light: ['#f8ede7', '#f0d9cd'] },
  in: { motif: 'jali', dark: ['#1d1416', '#2a1c20'], light: ['#f8eeee', '#f0dcdf'] },
  us: { motif: 'grid', dark: ['#15171b', '#1e2127'], light: ['#f3f3f1', '#e4e5e3'] },
  ca: { motif: 'grid', dark: ['#181516', '#231f20'], light: ['#f5f2f1', '#e8e2e0'] },
  mx: { motif: 'steps', dark: ['#1b1418', '#281c23'], light: ['#f8eef2', '#efdbe3'] },
  br: { motif: 'calcada', dark: ['#121a16', '#1a2620'], light: ['#f1f6f2', '#ddeadf'] },
  ar: { motif: 'waves', dark: ['#13181e', '#1c232c'], light: ['#f2f5f8', '#e0e8f0'] },
  pe: { motif: 'steps', dark: ['#1b1612', '#282019'], light: ['#f7f0e8', '#ede0cf'] },
  kr: { motif: 'keyfret', dark: ['#14161d', '#1d2029'], light: ['#f3f3f6', '#e2e3eb'] },
  cn: { motif: 'keyfret', dark: ['#1d1313', '#2b1b1b'], light: ['#f8eeec', '#f0dad6'] },
  hk: { motif: 'keyfret', dark: ['#1b1416', '#281c1f'], light: ['#f7eff0', '#eddcde'] },
  th: { motif: 'lattice', dark: ['#1c1712', '#29211a'], light: ['#f8f1e4', '#f0e2c8'] },
  sg: { motif: 'dots', dark: ['#1b1517', '#281e21'], light: ['#f7f0f1', '#ecdfe1'] },
  id: { motif: 'triangles', dark: ['#131a15', '#1b261e'], light: ['#f1f6f0', '#dfeadb'] },
  vn: { motif: 'waves', dark: ['#1a1613', '#261f1a'], light: ['#f7f1ea', '#ece1d3'] },
  ae: { motif: 'zellij', dark: ['#1c1813', '#29221a'], light: ['#f8f2e8', '#efe4d0'] },
  ge: { motif: 'kilim', dark: ['#1b1514', '#281e1c'], light: ['#f7efed', '#ecdcd8'] },
  az: { motif: 'kilim', dark: ['#13181e', '#1b232c'], light: ['#f1f4f7', '#dfe7ef'] },
  za: { motif: 'triangles', dark: ['#12191a', '#1a2526'], light: ['#f0f6f6', '#dcebec'] },
  tz: { motif: 'triangles', dark: ['#111a1b', '#182627'], light: ['#eff6f6', '#d9ebec'] },
  au: { motif: 'waves', dark: ['#12181f', '#1a232d'], light: ['#f1f4f7', '#dee7ef'] },
  nz: { motif: 'waves', dark: ['#12191c', '#1a2529'], light: ['#f0f5f6', '#dce8ea'] }
};

const DEFAULT_THEME = { motif: 'meander', dark: ['#1c1913', '#242019'], light: ['#f6f1e4', '#ece4d0'] };
const DEFAULT_ACCENT = { dark: ['#c9a227', '#8f7420'], light: ['#a9791d', '#8f6417'] };

function motifUrl(name, color, opacity) {
  const [size, body] = (MOTIFS[name] || MOTIFS.meander)(color);
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 ${size} ${size}" opacity="${opacity}">${body}</svg>`;
  return `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;
}

// Darkens a hex colour so light-theme accents keep enough contrast on pale backgrounds.
function shade(hex, f) {
  const n = parseInt(hex.slice(1), 16);
  const ch = (v) => Math.max(0, Math.min(255, Math.round(v * f))).toString(16).padStart(2, '0');
  return '#' + ch(n >> 16) + ch((n >> 8) & 255) + ch(n & 255);
}

// Applies a place's theme to the whole page; call with null for the neutral home theme.
function applyPlaceTheme(place) {
  const root = document.documentElement;
  const dark = root.dataset.theme !== 'light';
  const country = (place && COUNTRY_THEMES[place.cc]) || DEFAULT_THEME;
  const cityAccent = place && place.id && CITY_ACCENTS[place.id];
  let [accent, soft] = cityAccent || (dark ? DEFAULT_ACCENT.dark : DEFAULT_ACCENT.light);
  if (!dark && cityAccent) { accent = shade(accent, 0.78); soft = shade(soft, 0.85); }
  const [bg, bgAlt] = dark ? country.dark : country.light;
  root.style.setProperty('--gold', accent);
  root.style.setProperty('--gold-soft', soft);
  root.style.setProperty('--bg', bg);
  root.style.setProperty('--bg-alt', bgAlt);
  root.style.setProperty('--motif', motifUrl(country.motif, accent, dark ? 0.22 : 0.24));
  root.dataset.motif = country.motif;
  const meta = document.querySelector('meta[name="theme-color"]:not([media])') || (() => {
    const m = document.createElement('meta'); m.name = 'theme-color'; document.head.appendChild(m); return m;
  })();
  meta.content = bg;
}

function cityArt(place) {
  return (place && place.id && CITY_ART[place.id]) || '';
}

/* Sky above a city drawing: sun or moon, two drifting clouds, a few birds (stars at night). They share
   the drawing's frame, and tools/city_sky.py places them in the clear space above each skyline, so they
   never cross a building, even at the end of their drift. Only transform and opacity are animated. */
function cityScene(place) {
  const art = cityArt(place);
  const sky = (place && place.id && typeof CITY_SKY !== 'undefined' && CITY_SKY[place.id]) || null;
  const dark = document.documentElement.dataset.theme !== 'light';
  const inner = art.replace(/^<svg[^>]*>/, '').replace(/<\/svg>\s*$/, '');
  let layer = '';
  if (sky) {
    const [sx, sy] = sky.sun;
    const rays = Array.from({ length: 8 }, (_, i) => {
      const a = i * Math.PI / 4;
      return `<path d="M${(15 * Math.cos(a)).toFixed(1)} ${(15 * Math.sin(a)).toFixed(1)} L${(21 * Math.cos(a)).toFixed(1)} ${(21 * Math.sin(a)).toFixed(1)}"/>`;
    }).join('');
    const body = dark
      ? `<g class="sc-moon"><circle r="11"/><circle cx="6" cy="-4" r="10" class="sc-cut"/></g>`
      : `<g class="sc-sun"><circle r="11"/>${rays}</g>`;
    const stars = dark ? `<g class="sc-stars">${sky.stars.map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="1.1" style="--d:${(i * 0.7).toFixed(1)}s"/>`).join('')}</g>` : '';
    const clouds = sky.clouds.map(([x, y, dx], i) => `<g transform="translate(${x} ${y})"><g class="sc-cloud c${i + 1}" style="--dx:${dx}px"><path d="M6 0Q0 0 2-5Q4-9 10-8Q14-14 22-11Q30-15 35-8Q44-8 45-3Q46 0 40 0Z"/></g></g>`).join('');
    const birds = sky.birds ? `<g transform="translate(${sky.birds[0]} ${sky.birds[1]})"><g class="sc-birds" style="--dx:${sky.birds[2]}px"><path d="M0-4q4-4 8 0q4-4 8 0"/><path d="M18-9q3-3 6 0q3-3 6 0"/><path d="M27-2q3-3 6 0q3-3 6 0"/></g></g>` : '';
    layer = `${stars}<g transform="translate(${sx} ${sy})">${body}</g>${clouds}${birds}`;
  }
  return `<div class="scene"><svg viewBox="0 -36 600 126" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">${layer}${inner}</svg></div>`;
}

// Pauses a scene's sky while it is scrolled out of view, and every animation while the app is hidden.
(() => {
  if (typeof IntersectionObserver === 'undefined') return;
  const io = new IntersectionObserver((entries) => entries.forEach((e) => e.target.classList.toggle('idle', !e.isIntersecting)));
  const seen = new WeakSet();
  const scan = () => document.querySelectorAll('.scene').forEach((el) => { if (!seen.has(el)) { seen.add(el); io.observe(el); } });
  new MutationObserver(scan).observe(document.documentElement, { childList: true, subtree: true });
  document.addEventListener('visibilitychange', () => document.documentElement.classList.toggle('app-hidden', document.hidden));
})();
