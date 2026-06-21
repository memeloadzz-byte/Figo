/* ═══════════════════════════════════════════
   EL FUEGO — app.js
   State · Cart · SPA Routing · EmailJS
   ═══════════════════════════════════════════ */

const EMAILJS_SERVICE_ID            = "service_gieb7yc";
const EMAILJS_TEMPLATE_ID           = "template_lr6e7i8";   // → your inbox (order notification)
const EMAILJS_TEMPLATE_CUSTOMER     = "template_pfq93gs";   // → customer inbox (order confirmation)
const EMAILJS_PUBLIC_KEY            = "kx-1t5sqFVk131XoW";

/* ── CATEGORY LABELS ────────────────────── */
const CAT_LABELS = {
  'all':                'All Products',
  'streetwear-denim':   'Streetwear & Denim',
  'oversize-shoulders': 'Oversize & Drop Shoulders',
  'glasses':            'Glasses',
  'jersey':             'Jerseys',
};

/* ── PRODUCT CATALOG ────────────────────── */
const PRODUCTS = [

  // ── STREETWEAR & DENIM ──────────────────
  {
    id: 1, name: 'Dhaka Heat Graphic Tee',
    category: 'streetwear-denim', price: 1290, tag: 'New',
    image: './assets/images/product-1.jpg',
    images: ['./assets/images/product-1.jpg','./assets/images/product-1b.jpg','./assets/images/product-1c.jpg'],
    g1: '#1a1a2e', g2: '#302b63', accent: '#e63030',
    desc: 'Bold street graphics inspired by the heat of Dhaka. 100% premium cotton, relaxed fit. Drop-shoulder cut for the urban explorer.',
    sizes: ['S','M','L','XL'], unavailableSizes: [],
  },
  {
    id: 2, name: 'Urban Static Drop Tee',
    category: 'streetwear-denim', price: 1490,
    image: './assets/images/product-2.jpg',
    images: ['./assets/images/product-2.jpg','./assets/images/product-2b.jpg','./assets/images/product-2c.jpg'],
    g1: '#2c3e50', g2: '#1a1a2e', accent: '#74b9ff',
    desc: 'Static-print artwork on ultra-soft cotton blend. Oversized boxy fit with ribbed crew neck.',
    sizes: ['S','M','L','XL'], unavailableSizes: [],
  },
  {
    id: 3, name: 'BD Concrete Graphic Tee',
    category: 'streetwear-denim', price: 1190, tag: 'Bestseller',
    image: './assets/images/product-3.jpg',
    images: ['./assets/images/product-3.jpg','./assets/images/product-3b.jpg','./assets/images/product-3c.jpg'],
    g1: '#2d2d2d', g2: '#111111', accent: '#C9A96E',
    desc: 'The concrete jungle in print form. Heavy-wash cotton with distressed graphic detailing.',
    sizes: ['S','M','L','XL'], unavailableSizes: [],
  },
  {
    id: 4, name: 'Street Noise Print Tee',
    category: 'streetwear-denim', price: 1350,
    image: './assets/images/product-4.jpg',
    images: ['./assets/images/product-4.jpg','./assets/images/product-4b.jpg','./assets/images/product-4c.jpg'],
    g1: '#1c1c1c', g2: '#383838', accent: '#fd79a8',
    desc: 'All-over noise print in a four-color palette. Regular fit, crew neck, preshrunk cotton.',
    sizes: ['S','M','L','XL'], unavailableSizes: [],
  },
  {
    id: 5, name: 'Midnight Slim Denim',
    category: 'streetwear-denim', price: 2890, tag: 'Bestseller',
    image: './assets/images/product-5.jpg',
    images: ['./assets/images/product-5.jpg','./assets/images/product-5b.jpg','./assets/images/product-5c.jpg'],
    g1: '#0d1b2a', g2: '#1b2838', accent: '#4a6fa5',
    desc: 'Dark indigo slim-fit denim with subtle distressing at the knees. 98% cotton, 2% elastane for comfort.',
    sizes: ['S','M','L','XL'], unavailableSizes: [],
  },
  {
    id: 6, name: 'Indigo Raw Wash Jeans',
    category: 'streetwear-denim', price: 3190,
    image: './assets/images/product-6.jpg',
    images: ['./assets/images/product-6.jpg','./assets/images/product-6b.jpg','./assets/images/product-6c.jpg'],
    g1: '#1a1a4e', g2: '#2d2d8e', accent: '#6c63ff',
    desc: 'Raw-wash indigo with authentic fading details for a lived-in feel. Straight leg, mid-rise cut.',
    sizes: ['S','M','L','XL'], unavailableSizes: [],
  },
  {
    id: 7, name: 'Dark Cargo Denim',
    category: 'streetwear-denim', price: 3490, tag: 'New',
    image: './assets/images/product-7.jpg',
    images: ['./assets/images/product-7.jpg','./assets/images/product-7b.jpg','./assets/images/product-7c.jpg'],
    g1: '#1f1f3d', g2: '#141432', accent: '#a29bfe',
    desc: 'Utility cargo pockets on a denim canvas. Relaxed tapered fit with adjustable ankle cuffs.',
    sizes: ['S','M','L','XL'], unavailableSizes: [],
  },

  // ── OVERSIZE & DROP SHOULDERS ────────────
  {
    id: 8, name: 'Drop Shoulder Shadow Tee',
    category: 'oversize-shoulders', price: 1590, tag: 'Hot',
    image: './assets/images/product-11.jpg',
    images: ['./assets/images/product-11.jpg','./assets/images/product-11b.jpg','./assets/images/product-11c.jpg'],
    g1: '#1a1a1a', g2: '#333333', accent: '#e63030',
    desc: 'Heavy 320gsm cotton, extreme drop shoulder. Shadow-tone print at chest.',
    sizes: ['S','M','L','XL'], unavailableSizes: [],
  },
  {
    id: 9, name: 'Box Fit Washed Tee',
    category: 'oversize-shoulders', price: 1490,
    image: './assets/images/product-12.jpg',
    images: ['./assets/images/product-12.jpg','./assets/images/product-12b.jpg','./assets/images/product-12c.jpg'],
    g1: '#2a2a3a', g2: '#1a1a2a', accent: '#C9A96E',
    desc: 'Garment-washed box fit tee for that lived-in vintage feel. Boxy silhouette, ribbed cuffs and collar.',
    sizes: ['S','M','L','XL'], unavailableSizes: [],
  },
  {
    id: 10, name: 'Oversized Crewneck',
    category: 'oversize-shoulders', price: 2290,
    image: './assets/images/product-13.jpg',
    images: ['./assets/images/product-13.jpg','./assets/images/product-13b.jpg','./assets/images/product-13c.jpg'],
    g1: '#333333', g2: '#1a1a1a', accent: '#00cec9',
    desc: 'Midweight French terry crewneck sweatshirt. Dropped shoulder, ribbed hem and cuffs. EL FUEGO embroidered logo.',
    sizes: ['S','M','L','XL'], unavailableSizes: [],
  },
  {
    id: 11, name: 'Boxy Logo Oversize Tee',
    category: 'oversize-shoulders', price: 1690, tag: 'New',
    image: './assets/images/product-14.jpg',
    images: ['./assets/images/product-14.jpg','./assets/images/product-14b.jpg','./assets/images/product-14c.jpg'],
    g1: '#1e1e1e', g2: '#2e2e2e', accent: '#fdcb6e',
    desc: 'Clean boxy silhouette with an oversized EL FUEGO chest logo. Premium pima cotton, pre-washed.',
    sizes: ['S','M','L','XL'], unavailableSizes: [],
  },

  // ── GLASSES ──────────────────────────────
  {
    id: 12, name: 'Fuego Shield Shades',
    category: 'glasses', price: 1890, tag: 'New',
    image: './assets/images/product-glasses-1.jpg',
    images: ['./assets/images/product-glasses-1.jpg','./assets/images/product-glasses-1b.jpg','./assets/images/product-glasses-1c.jpg'],
    g1: '#0a0a0a', g2: '#2d2d2d', accent: '#C9A96E',
    desc: 'Oversized shield frame sunglasses with smoke lens. UV400 protection, lightweight acetate frame.',
    sizes: [], unavailableSizes: [],
  },
  {
    id: 13, name: 'Street Wrap Sunglasses',
    category: 'glasses', price: 1590,
    image: './assets/images/product-glasses-2.jpg',
    images: ['./assets/images/product-glasses-2.jpg','./assets/images/product-glasses-2b.jpg','./assets/images/product-glasses-2c.jpg'],
    g1: '#1a1a2e', g2: '#0d0d1a', accent: '#e63030',
    desc: 'Wraparound sport frame with polarized mirrored lens. Flexible rubber nose bridge, adjustable temples.',
    sizes: [], unavailableSizes: [],
  },
  {
    id: 14, name: 'Retro Square Frames',
    category: 'glasses', price: 1390,
    image: './assets/images/product-glasses-3.jpg',
    images: ['./assets/images/product-glasses-3.jpg','./assets/images/product-glasses-3b.jpg','./assets/images/product-glasses-3c.jpg'],
    g1: '#3d2b1f', g2: '#1a1208', accent: '#C9A96E',
    desc: 'Classic oversized square frame in tortoise shell acetate. Dark gradient lens, gold temple hardware.',
    sizes: [], unavailableSizes: [],
  },
  {
    id: 15, name: 'Matte Aviator Pro',
    category: 'glasses', price: 1790, tag: 'Hot',
    image: './assets/images/product-glasses-4.jpg',
    images: ['./assets/images/product-glasses-4.jpg','./assets/images/product-glasses-4b.jpg','./assets/images/product-glasses-4c.jpg'],
    g1: '#1c1c1c', g2: '#3a3a3a', accent: '#74b9ff',
    desc: 'Matte black aviator with double bridge. Blue mercury lens, stainless steel frame.',
    sizes: [], unavailableSizes: [],
  },

  // ── JERSEYS — NATIONAL ───────────────────
  {
    id: 16, name: "Argentina Home Kit '24",
    category: 'jersey', price: 2490, country: 'Argentina',
    image: './assets/images/product-15.jpg',
    images: ['./assets/images/product-15.jpg','./assets/images/product-15b.jpg','./assets/images/product-15c.jpg'],
    g1: '#5dade2', g2: '#1a5276', accent: '#FFEAA7',
    desc: 'Replica Argentina home jersey in lightweight breathable polyester. Sublimated badge, classic stripe design.',
    sizes: ['S','M','L','XL'], unavailableSizes: [],
  },
  {
    id: 17, name: "Brazil Home Kit '24",
    category: 'jersey', price: 2490, country: 'Brazil',
    image: './assets/images/product-16.jpg',
    images: ['./assets/images/product-16.jpg','./assets/images/product-16b.jpg','./assets/images/product-16c.jpg'],
    g1: '#f9ca24', g2: '#f0932b', accent: '#1e8449',
    desc: 'Iconic Brazil yellow home jersey. Moisture-wicking fabric with embroidered crest.',
    sizes: ['S','M','L','XL'], unavailableSizes: [],
  },
  {
    id: 18, name: "Bangladesh Kit '24",
    category: 'jersey', price: 2190, country: 'Bangladesh', tag: 'New',
    image: './assets/images/product-17.jpg',
    images: ['./assets/images/product-17.jpg','./assets/images/product-17b.jpg','./assets/images/product-17c.jpg'],
    g1: '#1e8449', g2: '#0a3d1a', accent: '#e63030',
    desc: 'Celebrate Bangladesh with the official replica jersey. Breathable poly-jersey fabric, embroidered crest.',
    sizes: ['S','M','L','XL'], unavailableSizes: [],
  },
  {
    id: 19, name: "Spain Home Kit '24",
    category: 'jersey', price: 2490, country: 'Spain',
    image: './assets/images/product-21.jpg',
    images: ['./assets/images/product-21.jpg','./assets/images/product-21b.jpg','./assets/images/product-21c.jpg'],
    g1: '#c0392b', g2: '#7b241c', accent: '#f39c12',
    desc: 'Iconic Spain red home jersey. Soft-touch fabric, traditional crest, relaxed athletic fit.',
    sizes: ['S','M','L','XL'], unavailableSizes: [],
  },
  {
    id: 20, name: "England Test Jersey",
    category: 'jersey', price: 2390, country: 'England',
    image: './assets/images/product-19.jpg',
    images: ['./assets/images/product-19.jpg','./assets/images/product-19b.jpg','./assets/images/product-19c.jpg'],
    g1: '#c0392b', g2: '#922b21', accent: '#fafafa',
    desc: 'England red Test jersey in breathable performance knit. Classic cut with embroidered three lions.',
    sizes: ['S','M','L','XL'], unavailableSizes: [],
  },

  // ── JERSEYS — CLUB ───────────────────────
  {
    id: 21, name: "FC Barcelona Home Kit",
    category: 'jersey', price: 2690, country: 'Barcelona',
    image: './assets/images/product-jersey-barca.jpg',
    images: ['./assets/images/product-jersey-barca.jpg','./assets/images/product-jersey-barca-b.jpg','./assets/images/product-jersey-barca-c.jpg'],
    g1: '#004d98', g2: '#a50044', accent: '#EDBB00',
    desc: 'FC Barcelona home jersey in iconic blaugrana stripes. Breathable dry-fit fabric, embroidered crest.',
    sizes: ['S','M','L','XL'], unavailableSizes: [],
  },
  {
    id: 22, name: "Real Madrid Home Kit",
    category: 'jersey', price: 2690, country: 'Real Madrid',
    image: './assets/images/product-jersey-madrid.jpg',
    images: ['./assets/images/product-jersey-madrid.jpg','./assets/images/product-jersey-madrid-b.jpg','./assets/images/product-jersey-madrid-c.jpg'],
    g1: '#c8c8c8', g2: '#a0a0a0', accent: '#FFD700',
    desc: "Real Madrid's iconic all-white home kit. Premium performance fabric with official badge.",
    sizes: ['S','M','L','XL'], unavailableSizes: [],
  },
  {
    id: 23, name: "Arsenal Home Kit",
    category: 'jersey', price: 2690, country: 'Arsenal',
    image: './assets/images/product-jersey-arsenal.jpg',
    images: ['./assets/images/product-jersey-arsenal.jpg','./assets/images/product-jersey-arsenal-b.jpg','./assets/images/product-jersey-arsenal-c.jpg'],
    g1: '#EF0107', g2: '#9B0000', accent: '#FAFAFA',
    desc: "Arsenal's classic red home jersey. Lightweight breathable knit with embroidered cannon crest.",
    sizes: ['S','M','L','XL'], unavailableSizes: [],
  },
  {
    id: 24, name: "Man City Home Kit",
    category: 'jersey', price: 2690, country: 'Man City',
    image: './assets/images/product-jersey-mancity.jpg',
    images: ['./assets/images/product-jersey-mancity.jpg','./assets/images/product-jersey-mancity-b.jpg','./assets/images/product-jersey-mancity-c.jpg'],
    g1: '#6CABDD', g2: '#1C2C5B', accent: '#FAFAFA',
    desc: 'Manchester City sky blue home jersey. Moisture-wicking performance fabric, official badge.',
    sizes: ['S','M','L','XL'], unavailableSizes: [],
  },
  {
    id: 25, name: "Man United Home Kit",
    category: 'jersey', price: 2690, country: 'Man United',
    image: './assets/images/product-jersey-manutd.jpg',
    images: ['./assets/images/product-jersey-manutd.jpg','./assets/images/product-jersey-manutd-b.jpg','./assets/images/product-jersey-manutd-c.jpg'],
    g1: '#DA020E', g2: '#7A0000', accent: '#FBE122',
    desc: 'Manchester United iconic red home jersey. Club crest embroidered, premium polyester knit.',
    sizes: ['S','M','L','XL'], unavailableSizes: [],
  },
  {
    id: 26, name: "Liverpool Home Kit",
    category: 'jersey', price: 2690, country: 'Liverpool',
    image: './assets/images/product-jersey-liverpool.jpg',
    images: ['./assets/images/product-jersey-liverpool.jpg','./assets/images/product-jersey-liverpool-b.jpg','./assets/images/product-jersey-liverpool-c.jpg'],
    g1: '#C8102E', g2: '#8B0000', accent: '#00B2A9',
    desc: "Liverpool's iconic red home kit. Breathable fabric with Liverbird crest, perfect stadium replica.",
    sizes: ['S','M','L','XL'], unavailableSizes: [],
  },
];

/* ── JERSEY COUNTRIES ───────────────────── */
const JERSEY_COUNTRIES = [
  { flag: '🇦🇷', name: 'Argentina',  type: 'national' },
  { flag: '🇧🇩', name: 'Bangladesh', type: 'national' },
  { flag: '🇧🇷', name: 'Brazil',     type: 'national' },
  { flag: '🏴󠁧󠁢󠁥󠁮󠁧󠁿', name: 'England',    type: 'national' },
  { flag: '🇪🇸', name: 'Spain',      type: 'national' },
  { flag: '⚽', name: 'Arsenal',    type: 'club' },
  { flag: '⚽', name: 'Barcelona',  type: 'club' },
  { flag: '⚽', name: 'Liverpool',  type: 'club' },
  { flag: '⚽', name: 'Man City',   type: 'club' },
  { flag: '⚽', name: 'Man United', type: 'club' },
  { flag: '⚽', name: 'Real Madrid',type: 'club' },
];

/* ── BANGLADESH LOCATIONS ───────────────── */
const BD_LOCATIONS = {
  'Dhaka':      ['Dhaka City', 'Gulshan', 'Banani', 'Dhanmondi', 'Mirpur', 'Uttara', 'Mohakhali', 'Savar', 'Narayanganj', 'Gazipur'],
  'Chittagong': ['Chittagong City', 'Agrabad', 'Nasirabad', "Cox's Bazar", 'Comilla', 'Chandpur', 'Lakshmipur'],
  'Sylhet':     ['Sylhet City', 'Moulvibazar', 'Habiganj', 'Sunamganj', 'Zindabazar'],
  'Rajshahi':   ['Rajshahi City', 'Bogra', 'Naogaon', 'Natore', 'Chapainawabganj', 'Pabna'],
  'Khulna':     ['Khulna City', 'Jessore', 'Satkhira', 'Bagerhat', 'Narail', 'Chuadanga'],
  'Barisal':    ['Barisal City', 'Patuakhali', 'Bhola', 'Pirojpur', 'Barguna'],
  'Rangpur':    ['Rangpur City', 'Dinajpur', 'Gaibandha', 'Nilphamari', 'Kurigram', 'Thakurgaon'],
  'Mymensingh': ['Mymensingh City', 'Kishoreganj', 'Netrokona', 'Sherpur', 'Jamalpur', 'Tangail'],
};

/* ── APP STATE ───────────────────────────── */
let state = { category: 'all', country: null, searchQuery: '' };
let cart       = [];
let cartOpen   = false;
let searchOpen = false;
let payMethod  = 'cod';

/* ── PDP STATE ───────────────────────────── */
let pdpProduct  = null;
let pdpQty      = 1;
let pdpSize     = null;
let pdpThumbIdx = 0;

/* ════════════════════════════════════════════
   INIT
════════════════════════════════════════════ */
(function init() {
  emailjs.init(EMAILJS_PUBLIC_KEY);

  // Restore cart for this session only (clears when browser closes)
  try {
    const saved = sessionStorage.getItem('elfuego_cart');
    if (saved) cart = JSON.parse(saved);
  } catch(e) { cart = []; }

  buildJerseyList();
  populateDistricts();
  renderAll();
  bindNavScroll();
  bindProductClicks();
  bindSearchClose();
  initHeroMedia();
  initHistory();
})();

/* ════════════════════════════════════════════
   HISTORY API — back/forward browser buttons
   Every view push pushes a state object.
   popstate restores the correct view silently.
════════════════════════════════════════════ */
function initHistory() {
  // Stamp the initial page with a shop state so back/forward has something to return to
  history.replaceState(
    { view: 'shop', category: 'all', country: null },
    '',
    location.pathname + location.search
  );

  window.addEventListener('popstate', (e) => {
    const s = e.state;

    // No state (very old entry) → treat as shop root
    if (!s || s.view === 'shop') {
      const cat     = (s && s.category) || 'all';
      const country = (s && s.country)  || null;
      // Restore shop state silently (no new history push)
      state.category    = cat;
      state.country     = country;
      state.searchQuery = '';
      document.getElementById('categoryTitle').textContent =
        (CAT_LABELS[cat] || 'All Products') + (country ? ' · ' + country : '');
      document.querySelectorAll('.nav-link[data-cat]').forEach(el => {
        el.classList.toggle('nav-active', el.dataset.cat === cat);
      });
      renderAll();
      showProductsSection();
      window.scrollTo({ top: 0, behavior: 'smooth' });

    } else if (s.view === 'product') {
      openProductDetail(s.id, true);   // silent — don't push again

    } else if (s.view === 'checkout') {
      if (cart.length > 0) openCheckout(true);
      else showProductsSection();
    }
  });
}

/* Hero: hide image fallback if video loads */
function initHeroMedia() {
  const video    = document.getElementById('heroVideo');
  const fallback = document.getElementById('heroFallback');
  if (!video || !fallback) return;
  video.addEventListener('loadeddata', () => { fallback.style.display = 'none'; });
}

/* ════════════════════════════════════════════
   NAV SCROLL
════════════════════════════════════════════ */
function bindNavScroll() {
  const nav  = document.getElementById('mainNav');
  const hero = document.getElementById('heroSection');
  const check = () => {
    if (!hero) return;
    const heroBottom = hero.offsetTop + hero.offsetHeight;
    nav.classList.toggle('nav-scrolled', window.scrollY > heroBottom - 80);
  };
  window.addEventListener('scroll', check, { passive: true });
  check();
}

/* ════════════════════════════════════════════
   MODAL
════════════════════════════════════════════ */
function closeModal() {
  const m = document.getElementById('introModal');
  m.style.opacity = '0';
  m.style.pointerEvents = 'none';
  setTimeout(() => m.classList.add('hidden'), 300);
}

/* ════════════════════════════════════════════
   SEARCH — with live dropdown
════════════════════════════════════════════ */
function toggleSearch(e) {
  if (e) e.stopPropagation();
  searchOpen = !searchOpen;
  const panel = document.getElementById('searchPanel');
  panel.classList.toggle('search-open', searchOpen);
  if (searchOpen) {
    setTimeout(() => document.getElementById('searchInput').focus(), 100);
  } else {
    clearSearch();
  }
}

function clearSearch() {
  const input = document.getElementById('searchInput');
  if (input) input.value = '';
  state.searchQuery = '';
  closeSearchDropdown();
}

function handleSearch(val) {
  state.searchQuery = val.toLowerCase().trim();
  renderAll();
  renderSearchDropdown(val.trim());
}

function renderSearchDropdown(query) {
  const dd = document.getElementById('searchDropdown');
  if (!dd) return;
  if (!query || query.length < 1) { dd.classList.remove('search-dd-open'); dd.innerHTML = ''; return; }

  const q = query.toLowerCase();
  const results = PRODUCTS.filter(p =>
    p.name.toLowerCase().includes(q) ||
    p.category.toLowerCase().includes(q) ||
    (CAT_LABELS[p.category] || '').toLowerCase().includes(q) ||
    (p.country && p.country.toLowerCase().includes(q))
  ).slice(0, 6);

  if (results.length === 0) {
    dd.innerHTML = `<div class="search-no-results">No products found for "<strong>${esc(query)}</strong>"</div>`;
  } else {
    dd.innerHTML = results.map(p => {
      const grad = `linear-gradient(145deg, ${p.g1}, ${p.g2})`;
      return `
        <div class="search-result-item" onclick="openProductDetail(${p.id}); closeSearchDropdown();">
          <div class="search-result-thumb" style="background:${grad};position:relative;overflow:hidden;">
            ${p.image ? `<img src="${p.image}" alt="${esc(p.name)}" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover;" onerror="this.style.display='none'" />` : ''}
          </div>
          <div>
            <p class="search-result-name">${esc(p.name)}</p>
            <p class="search-result-cat">${CAT_LABELS[p.category] || p.category}${p.country ? ' · ' + p.country : ''}</p>
          </div>
          <span class="search-result-price">৳${p.price.toLocaleString()}</span>
        </div>`;
    }).join('');
  }
  dd.classList.add('search-dd-open');
}

function closeSearchDropdown() {
  const dd = document.getElementById('searchDropdown');
  if (dd) { dd.classList.remove('search-dd-open'); dd.innerHTML = ''; }
}

function bindSearchClose() {
  document.addEventListener('click', e => {
    const wrap = document.getElementById('searchWrap');
    if (searchOpen && wrap && !wrap.contains(e.target)) {
      searchOpen = false;
      const panel = document.getElementById('searchPanel');
      if (panel) panel.classList.remove('search-open');
      closeSearchDropdown();
    }
  });
}

/* ════════════════════════════════════════════
   CATEGORY FILTER
════════════════════════════════════════════ */
function filterCategory(cat, country = null, silent = false) {
  state.category    = cat;
  state.country     = country;
  state.searchQuery = '';
  const input = document.getElementById('searchInput');
  if (input) input.value = '';
  closeSearchDropdown();
  closeMobileMenu(); // always close mobile drawer on category select

  document.querySelectorAll('.nav-link[data-cat]').forEach(el => {
    el.classList.toggle('nav-active', el.dataset.cat === cat);
  });

  const countryLabel = country ? ` · ${country}` : '';
  document.getElementById('categoryTitle').textContent = (CAT_LABELS[cat] || 'Products') + countryLabel;

  closeProductDetailSection();
  showProductsSection();
  renderAll();
  scrollToSection('productsSection');

  // Push history state so browser back/forward works
  if (!silent) {
    const urlPart = cat === 'all'
      ? location.pathname + location.search
      : '#shop/' + encodeURIComponent(cat) + (country ? '/' + encodeURIComponent(country) : '');
    history.pushState({ view: 'shop', category: cat, country: country || null }, '', urlPart);
  }
}

/* ════════════════════════════════════════════
   FILTER LOGIC
════════════════════════════════════════════ */
function getFiltered() {
  return PRODUCTS.filter(p => {
    const catOk     = state.category === 'all' || p.category === state.category;
    const countryOk = !state.country || p.country === state.country;
    const q         = state.searchQuery;
    const searchOk  = !q ||
      p.name.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q) ||
      (CAT_LABELS[p.category] || '').toLowerCase().includes(q) ||
      (p.country && p.country.toLowerCase().includes(q)) ||
      String(p.price).includes(q);
    return catOk && countryOk && searchOk;
  });
}

/* ════════════════════════════════════════════
   RENDER — MASTER
════════════════════════════════════════════ */
function renderAll() {
  const filtered = getFiltered();
  renderFilterPills();
  renderHeroProducts(filtered);
  renderAllGrid(filtered);
  updateAllLabel(filtered);

  const empty    = document.getElementById('emptyState');
  const heroSect = document.getElementById('heroProductsSection');
  const allSect  = document.getElementById('allProductsSection');

  if (filtered.length === 0) {
    heroSect.classList.add('hidden');
    allSect.classList.add('hidden');
    empty.classList.remove('hidden');
  } else {
    heroSect.classList.remove('hidden');
    allSect.classList.remove('hidden');
    empty.classList.add('hidden');
  }
}

function renderFilterPills() {
  const cats = ['all', 'streetwear-denim', 'oversize-shoulders', 'glasses', 'jersey'];
  document.getElementById('filterPills').innerHTML = cats.map(c => `
    <button class="filter-pill ${state.category === c ? 'pill-active' : ''}" onclick="filterCategory('${c}')">
      ${CAT_LABELS[c] || c}
    </button>
  `).join('');
}

function renderHeroProducts(filtered) {
  const feat = filtered[0];
  const grid = filtered.slice(1, 5);
  document.getElementById('featureSlot').innerHTML = feat
    ? makeFeatureCard(feat)
    : `<div class="feature-card bg-surface flex items-center justify-center min-h-[400px]"><p class="text-muted text-sm">No products found</p></div>`;
  document.getElementById('heroGrid').innerHTML = grid.map(p => makeProductCard(p)).join('');
}

function renderAllGrid(filtered) {
  const rest = filtered.slice(5);
  document.getElementById('allGrid').innerHTML = rest.map(p => makeProductCard(p)).join('');
}

/* Always just show "Full Collection" — no item count */
function updateAllLabel() {
  document.getElementById('allLabel').textContent = 'Full Collection';
}

/* ── Product Card HTML ───────────────────── */
function makeProductCard(p) {
  const grad = `linear-gradient(145deg, ${p.g1} 0%, ${p.g2} 100%)`;
  return `
    <div class="product-card group" data-id="${p.id}" onclick="openProductDetail(${p.id})">
      <div class="product-media" style="background:${grad}">
        ${p.image
          ? `<img src="${p.image}" alt="${esc(p.name)}" class="product-thumb" style="object-fit:cover;width:100%;height:100%;position:absolute;inset:0;" onerror="this.style.display='none'" />`
          : `<div class="product-thumb" style="background:${grad}"></div>`
        }
        <div class="card-blob" style="width:80px;height:80px;top:20%;left:60%;background:${p.accent};"></div>
        <div class="card-blob" style="width:50px;height:50px;top:55%;left:20%;background:${p.accent};filter:blur(20px);opacity:0.15;"></div>
        <div class="product-overlay"></div>
        ${p.tag ? `<span class="product-tag">${p.tag}</span>` : ''}
        <button class="product-atc" onclick="addToCart(${p.id});event.stopPropagation()">
          + Add to Cart
        </button>
      </div>
      <div class="product-info">
        <p class="product-cat">${CAT_LABELS[p.category] || p.category}${p.country ? ' · ' + p.country : ''}</p>
        <h3 class="product-name">${esc(p.name)}</h3>
        <p class="product-price">৳${p.price.toLocaleString()}</p>
      </div>
    </div>`;
}

function makeFeatureCard(p) {
  const grad = `linear-gradient(145deg, ${p.g1} 0%, ${p.g2} 100%)`;
  return `
    <div class="feature-card h-full" style="min-height:500px" onclick="openProductDetail(${p.id})">
      <div class="feature-inner" style="background:${grad}">
        ${p.image
          ? `<img src="${p.image}" alt="${esc(p.name)}" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover;" onerror="this.style.display='none'" />`
          : `<div style="width:100%;height:100%;background:${grad}"></div>`
        }
      </div>
      <div class="card-blob" style="width:160px;height:160px;top:15%;left:50%;background:${p.accent};filter:blur(50px);opacity:0.18;position:absolute;border-radius:50%;pointer-events:none;"></div>
      <div class="feature-veil"></div>
      <div class="feature-body">
        <p class="feature-label">Featured</p>
        ${p.tag ? `<span class="product-tag" style="position:static;display:inline-block;margin-bottom:8px">${p.tag}</span>` : ''}
        <h3 class="feature-name">${esc(p.name)}</h3>
        <p class="text-[9px] tracking-[0.4em] uppercase text-chalk/40 mb-3">${CAT_LABELS[p.category] || p.category}${p.country ? ' · ' + p.country : ''}</p>
        <div class="flex items-center justify-between mt-4">
          <p class="feature-price">৳${p.price.toLocaleString()}</p>
          <button class="feature-cta" onclick="addToCart(${p.id});event.stopPropagation()">
            Add to Cart
            <svg class="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
              <path stroke-linecap="round" stroke-linejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3"/>
            </svg>
          </button>
        </div>
      </div>
    </div>`;
}

function bindProductClicks() {
  // Clicks handled inline via onclick="openProductDetail(id)"
}

/* ════════════════════════════════════════════
   PRODUCT DETAIL PAGE
════════════════════════════════════════════ */
function openProductDetail(id, silent = false) {
  const p = PRODUCTS.find(x => x.id === id);
  if (!p) return;
  pdpProduct  = p;
  pdpQty      = 1;
  pdpSize     = null;
  pdpThumbIdx = 0;

  const catDisplay = CAT_LABELS[p.category] || p.category;

  document.getElementById('pdpBreadcrumbCat').textContent  = catDisplay + (p.country ? ' · ' + p.country : '');
  document.getElementById('pdpBreadcrumbName').textContent = p.name;
  document.getElementById('pdpName').textContent           = p.name;
  document.getElementById('pdpPrice').textContent          = '৳' + p.price.toLocaleString();
  document.getElementById('pdpCat').textContent            = catDisplay.toUpperCase() + (p.country ? ' · ' + p.country.toUpperCase() : '');

  const tagEl = document.getElementById('pdpTag');
  if (p.tag) { tagEl.textContent = p.tag; tagEl.style.display = 'inline-block'; }
  else        { tagEl.style.display = 'none'; }

  document.getElementById('pdpDesc').textContent = p.desc || 'Premium quality EL FUEGO piece.';

  renderPdpSizes(p);
  document.getElementById('pdpQtyDisplay').textContent = 1;
  buildPdpImages(p);
  document.getElementById('pdpSizeError').classList.add('hidden');
  showProductDetailSection();
  document.querySelectorAll('.pdp-accordion-content').forEach(el => el.classList.remove('open'));
  window.scrollTo({ top: 0, behavior: 'smooth' });

  // Push history so back button returns to previous view
  if (!silent) {
    history.pushState({ view: 'product', id }, '', '#product/' + id);
  }
}

function buildPdpImages(p) {
  const hasRealImages = p.images && p.images.length > 0;
  const gradientImages = [
    { g1: p.g1, g2: p.g2,      accent: p.accent },
    { g1: p.g2, g2: p.accent,  accent: p.g1 },
    { g1: p.accent, g2: p.g1,  accent: p.g2 },
  ];

  setMainPdpImage(hasRealImages ? p.images[0] : null, gradientImages[0], p.accent);

  const thumbsEl = document.getElementById('pdpThumbnails');
  if (hasRealImages) {
    thumbsEl.innerHTML = p.images.map((src, i) => {
      const grad = `linear-gradient(145deg, ${gradientImages[i] ? gradientImages[i].g1 : p.g1}, ${gradientImages[i] ? gradientImages[i].g2 : p.g2})`;
      return `
        <div class="pdp-thumb ${i === 0 ? 'pdp-thumb-active' : ''}" onclick="switchPdpImage(${i})" data-idx="${i}">
          <div class="pdp-thumb-inner" style="background:${grad};position:relative;overflow:hidden;">
            <img src="${src}" alt="View ${i + 1}" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover;" onerror="this.style.display='none'" />
          </div>
        </div>`;
    }).join('');
  } else {
    thumbsEl.innerHTML = gradientImages.map((img, i) => {
      const grad = `linear-gradient(145deg, ${img.g1}, ${img.g2})`;
      return `
        <div class="pdp-thumb ${i === 0 ? 'pdp-thumb-active' : ''}" onclick="switchPdpImage(${i})" data-idx="${i}">
          <div class="pdp-thumb-inner" style="background:${grad}"></div>
        </div>`;
    }).join('');
  }

  document.getElementById('pdpMainImageWrap').dataset.images         = JSON.stringify(hasRealImages ? p.images : gradientImages);
  document.getElementById('pdpMainImageWrap').dataset.hasRealImages  = hasRealImages ? '1' : '0';
}

function setMainPdpImage(imgSrc, gradientData, accent) {
  const mainImage = document.getElementById('pdpMainImage');
  const grad = `linear-gradient(145deg, ${gradientData.g1}, ${gradientData.g2})`;
  mainImage.style.background     = grad;
  mainImage.style.width          = '100%';
  mainImage.style.height         = '100%';
  mainImage.style.backgroundSize = 'cover';
  mainImage.style.position       = 'relative';

  if (imgSrc) {
    mainImage.innerHTML = `<img src="${imgSrc}" alt="Product" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover;display:block;" onerror="this.style.display='none'" />`;
    setupZoom(`url('${imgSrc}')`, accent, true);
  } else {
    mainImage.innerHTML = '';
    setupZoom(grad, accent, false);
  }
}

function switchPdpImage(idx) {
  const wrap          = document.getElementById('pdpMainImageWrap');
  const hasRealImages = wrap.dataset.hasRealImages === '1';
  const stored        = JSON.parse(wrap.dataset.images || '[]');
  if (!stored[idx]) return;
  pdpThumbIdx = idx;

  const gradientImages = pdpProduct ? [
    { g1: pdpProduct.g1, g2: pdpProduct.g2,     accent: pdpProduct.accent },
    { g1: pdpProduct.g2, g2: pdpProduct.accent,  accent: pdpProduct.g1 },
    { g1: pdpProduct.accent, g2: pdpProduct.g1,  accent: pdpProduct.g2 },
  ] : [];
  const gradData = gradientImages[idx] || gradientImages[0] || { g1: '#111', g2: '#333', accent: '#fff' };

  if (hasRealImages) {
    setMainPdpImage(stored[idx], gradData, pdpProduct ? pdpProduct.accent : '#fff');
  } else {
    setMainPdpImage(null, stored[idx], pdpProduct ? pdpProduct.accent : '#fff');
  }

  document.querySelectorAll('.pdp-thumb').forEach((el, i) => {
    el.classList.toggle('pdp-thumb-active', i === idx);
  });
}

/* ════════════════════════════════════════════
   ZOOM — Lens follows cursor inside image,
           result appears fixed RIGHT of the image
   Lens: 90×90  |  Result: 260×260 fixed beside image
════════════════════════════════════════════ */
function setupZoom(backgroundValue, accent, isImage) {
  const wrap   = document.getElementById('pdpMainImageWrap');
  const lens   = document.getElementById('pdpZoomLens');
  const result = document.getElementById('pdpZoomResult');

  if (isImage) {
    result.style.backgroundImage = backgroundValue;
    result.style.backgroundColor = '#f0f0f0';
  } else {
    result.style.background = backgroundValue;
  }

  function onMouseMove(e) {
    const rect  = wrap.getBoundingClientRect();
    const lensW = lens.offsetWidth;   // 90
    const lensH = lens.offsetHeight;  // 90

    // Clamp lens inside image bounds
    let x = e.clientX - rect.left - lensW / 2;
    let y = e.clientY - rect.top  - lensH / 2;
    x = Math.max(0, Math.min(x, rect.width  - lensW));
    y = Math.max(0, Math.min(y, rect.height - lensH));

    lens.style.left = x + 'px';
    lens.style.top  = y + 'px';

    // Place result: immediately to the RIGHT of the image, top-aligned with it
    result.style.left = (rect.right + 16) + 'px';
    result.style.top  = rect.top + 'px';

    // Zoom ratio ≈ 2.9× (260 / 90)
    const cx = result.offsetWidth  / lensW;
    const cy = result.offsetHeight / lensH;

    result.style.backgroundSize     = `${rect.width * cx}px ${rect.height * cy}px`;
    result.style.backgroundPosition = `-${x * cx}px -${y * cy}px`;
  }

  function onEnter() {
    const rect = wrap.getBoundingClientRect();
    result.style.left = (rect.right + 16) + 'px';
    result.style.top  = rect.top + 'px';
    lens.style.display   = 'block';
    result.style.display = 'block';
  }
  function onLeave() { lens.style.display = 'none'; result.style.display = 'none'; }

  wrap.removeEventListener('mousemove',  wrap._zoomMove);
  wrap.removeEventListener('mouseenter', wrap._zoomEnter);
  wrap.removeEventListener('mouseleave', wrap._zoomLeave);

  wrap._zoomMove  = onMouseMove;
  wrap._zoomEnter = onEnter;
  wrap._zoomLeave = onLeave;

  wrap.addEventListener('mousemove',  onMouseMove);
  wrap.addEventListener('mouseenter', onEnter);
  wrap.addEventListener('mouseleave', onLeave);
}

function renderPdpSizes(p) {
  const sizeGrid    = document.getElementById('pdpSizeGrid');
  const sizeSection = document.getElementById('pdpSizeSection');

  if (!p.sizes || p.sizes.length === 0) { sizeSection.classList.add('hidden'); return; }
  sizeSection.classList.remove('hidden');

  sizeGrid.innerHTML = p.sizes.map(sz => {
    const unavail = p.unavailableSizes && p.unavailableSizes.includes(sz);
    return `
      <button class="size-btn ${unavail ? 'size-unavailable' : ''}"
        data-size="${sz}" ${unavail ? 'disabled' : ''}
        onclick="selectSize('${sz}')">
        ${sz}
      </button>`;
  }).join('');
}

function selectSize(sz) {
  pdpSize = sz;
  document.querySelectorAll('.size-btn').forEach(btn => {
    btn.classList.toggle('size-selected', btn.dataset.size === sz);
  });
  document.getElementById('pdpSizeError').classList.add('hidden');
}

function pdpQtyChange(delta) {
  pdpQty = Math.max(1, pdpQty + delta);
  document.getElementById('pdpQtyDisplay').textContent = pdpQty;
}

function pdpAddToCart() {
  if (!pdpProduct) return;
  const p = pdpProduct;

  if (p.sizes && p.sizes.length > 0 && p.sizes[0] !== 'One Size' && !pdpSize) {
    document.getElementById('pdpSizeError').classList.remove('hidden');
    document.getElementById('pdpSizeGrid').scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    return;
  }

  // Always produce a consistent cartKey: "id-size"
  const sizeToUse = pdpSize || 'One Size';
  const cartKey   = p.id + '-' + sizeToUse;
  const existing  = cart.find(i => i.cartKey === cartKey);

  if (existing) {
    existing.qty += pdpQty;
    showToast(`${p.name} — qty updated`, '↑');
  } else {
    cart.push({ ...p, cartKey, size: sizeToUse, qty: pdpQty });
    showToast(`${p.name} added to cart`);
  }

  saveCart();
  renderCart();
  openCart();
}

function pdpBuyNow() {
  pdpAddToCart();
  setTimeout(() => {
    if (cart.length > 0) { closeCartDrawer(); openCheckout(); }
  }, 300);
}

function showProductDetailSection() {
  document.getElementById('productDetailSection').classList.remove('hidden');
  document.getElementById('productsSection').classList.add('hidden');
  document.getElementById('heroSection').classList.add('hidden');
  document.getElementById('checkoutSection').classList.add('hidden');
}

function closeProductDetailSection() {
  document.getElementById('productDetailSection').classList.add('hidden');
}

function closeProductDetail() {
  history.back();
}

function toggleAccordion(id) {
  const content = document.getElementById(id);
  const icon    = document.getElementById(id + '-icon');
  if (!content) return;
  const isOpen = content.classList.contains('open');
  content.classList.toggle('open', !isOpen);
  if (icon) icon.style.transform = isOpen ? '' : 'rotate(180deg)';
}

/* ════════════════════════════════════════════
   JERSEY DROPDOWN — National + Club sections
════════════════════════════════════════════ */
function buildJerseyList() {
  const desktopEl = document.getElementById('jerseyList');
  const mobileEl  = document.getElementById('mobileJerseyList');
  if (!desktopEl && !mobileEl) return;

  const nationals = JERSEY_COUNTRIES.filter(c => c.type === 'national');
  const clubs     = JERSEY_COUNTRIES.filter(c => c.type === 'club');

  /* ── Desktop dropdown (existing) ── */
  let desktopHtml = '';
  if (nationals.length) {
    desktopHtml += `<div style="padding:6px 16px;background:#f7f7f7;border-bottom:1px solid #eee;">
      <p style="font-size:8px;letter-spacing:0.4em;text-transform:uppercase;color:#999;font-weight:700;margin:0;">National</p>
    </div>`;
    desktopHtml += nationals.map(c => `<button class="country-btn" onclick="filterCategory('jersey','${c.name}')">${c.flag} ${c.name}</button>`).join('');
  }
  if (clubs.length) {
    desktopHtml += `<div style="padding:6px 16px;background:#f7f7f7;border-bottom:1px solid #eee;border-top:1px solid #eee;margin-top:4px;">
      <p style="font-size:8px;letter-spacing:0.4em;text-transform:uppercase;color:#999;font-weight:700;margin:0;">Club</p>
    </div>`;
    desktopHtml += clubs.map(c => `<button class="country-btn" onclick="filterCategory('jersey','${c.name}')">${c.flag} ${c.name}</button>`).join('');
  }
  if (desktopEl) desktopEl.innerHTML = desktopHtml;

  /* ── Mobile drawer list ── */
  let mobileHtml = '';
  if (nationals.length) {
    mobileHtml += `<p class="mob-jersey-section-head">National</p>`;
    mobileHtml += nationals.map(c => `
      <button class="mob-country-btn" onclick="filterCategory('jersey','${c.name}'); closeMobileMenu();">
        <span>${c.flag}</span>
        <span>${c.name}</span>
      </button>`).join('');
  }
  if (clubs.length) {
    mobileHtml += `<p class="mob-jersey-section-head" style="margin-top:8px;">Club</p>`;
    mobileHtml += clubs.map(c => `
      <button class="mob-country-btn" onclick="filterCategory('jersey','${c.name}'); closeMobileMenu();">
        <span>${c.flag}</span>
        <span>${c.name}</span>
      </button>`).join('');
  }
  if (mobileEl) mobileEl.innerHTML = mobileHtml;
}

/* ════════════════════════════════════════════
   CART STATE
════════════════════════════════════════════ */
function saveCart() {
  try { sessionStorage.setItem('elfuego_cart', JSON.stringify(cart)); } catch(e) {}
}

function addToCart(id) {
  const product = PRODUCTS.find(p => p.id === id);
  if (!product) return;

  const defaultSize = (product.sizes && product.sizes.length > 0)
    ? (product.sizes.find(s => !product.unavailableSizes || !product.unavailableSizes.includes(s)) || product.sizes[0])
    : 'One Size';
  const cartKey = product.id + '-' + defaultSize;

  const existing = cart.find(i => i.cartKey === cartKey);
  if (existing) {
    existing.qty++;
    showToast(`${product.name} · ${defaultSize} — qty updated`, '↑');
  } else {
    cart.push({ ...product, cartKey, size: defaultSize, qty: 1 });
    // Tell customer which size was auto-selected so there are no surprises
    showToast(`Added · ${product.name} · Size ${defaultSize}`, '✓');
  }
  saveCart();
  renderCart();
  openCart();
}

function removeFromCart(cartKey) {
  cart = cart.filter(i => i.cartKey !== cartKey);
  saveCart();
  renderCart();
}

function updateQty(cartKey, delta) {
  const item = cart.find(i => i.cartKey === cartKey);
  if (!item) return;
  const newQty = item.qty + delta;
  if (newQty <= 0) {
    cart = cart.filter(i => i.cartKey !== cartKey);
  } else {
    item.qty = newQty;
  }
  saveCart();
  renderCart();
}

function cartSubtotal() { return cart.reduce((s, i) => s + i.price * i.qty, 0); }
function cartShipping()  { const sub = cartSubtotal(); return sub === 0 ? 0 : sub >= 3000 ? 0 : 80; }
function cartTotal()     { return cartSubtotal() + cartShipping(); }

/* ── Render Cart ─────────────────────────── */
function renderCart() {
  const badge      = document.getElementById('cartBadge');
  const countLabel = document.getElementById('cartCount');
  const bodyEl     = document.getElementById('cartItems');
  const emptyEl    = document.getElementById('cartEmpty');
  const footerEl   = document.getElementById('cartFooter');
  const subtotalEl = document.getElementById('cartSubtotal');

  const total = cart.reduce((s, i) => s + i.qty, 0);
  const sub   = cartSubtotal();
  const ship  = cartShipping();

  badge.textContent = total;
  badge.classList.toggle('visible', total > 0);
  countLabel.textContent = `${total} item${total !== 1 ? 's' : ''}`;

  if (cart.length === 0) {
    bodyEl.innerHTML = '';
    emptyEl.style.pointerEvents = 'all';
    emptyEl.style.opacity       = '1';
    footerEl.classList.add('hidden');

    // If the checkout page is open and cart just became empty → go back to shop
    const chk = document.getElementById('checkoutSection');
    if (chk && !chk.classList.contains('hidden')) {
      showToast('Cart is empty — returning to shop', '!');
      setTimeout(() => history.back(), 700);
    }
    return;
  }

  emptyEl.style.opacity       = '0';
  emptyEl.style.pointerEvents = 'none';
  footerEl.classList.remove('hidden');

  /* ─────────────────────────────────────────────────────────────────
     CART FIX: Use single-quoted string literals in onclick attributes.
     Previously JSON.stringify added double-quotes which broke the HTML
     attribute (e.g. onclick="fn("1-S")"). Now: onclick="fn('1-S')"
  ───────────────────────────────────────────────────────────────── */
  bodyEl.innerHTML = cart.map(item => {
    const grad = `linear-gradient(145deg, ${item.g1}, ${item.g2})`;
    const ck   = item.cartKey;   // e.g.  "1-S"  or  "16-M"
    return `
      <div class="cart-item">
        <div class="cart-thumb" style="background:${grad};position:relative;overflow:hidden;">
          ${item.image ? `<img src="${item.image}" alt="${esc(item.name)}" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover;" onerror="this.style.display='none'" />` : ''}
        </div>
        <div class="cart-item-details">
          <p class="cart-item-name">${esc(item.name)}</p>
          <p class="cart-item-cat">${CAT_LABELS[item.category] || item.category}${item.country ? ' · ' + item.country : ''}${item.size && item.size !== 'One Size' ? ' · ' + item.size : ''}</p>
          <div class="qty-control">
            <button class="qty-btn" type="button" onclick="updateQty('${ck}', -1)">−</button>
            <span class="qty-num">${item.qty}</span>
            <button class="qty-btn" type="button" onclick="updateQty('${ck}', 1)">+</button>
          </div>
        </div>
        <div class="flex flex-col items-end gap-2 ml-2">
          <p class="cart-item-price">৳${(item.price * item.qty).toLocaleString()}</p>
          <button class="cart-remove" type="button" onclick="removeFromCart('${ck}')" aria-label="Remove">✕</button>
        </div>
      </div>`;
  }).join('');

  subtotalEl.textContent = `৳${sub.toLocaleString()}`;

  const progress  = Math.min((sub / 3000) * 100, 100);
  const remaining = Math.max(3000 - sub, 0);
  const msgEl     = document.getElementById('shippingMsg');
  const barEl     = document.getElementById('shippingBar');
  barEl.style.width = progress + '%';
  msgEl.textContent = ship === 0
    ? '✓ You qualify for FREE shipping!'
    : `৳${remaining.toLocaleString()} away from free shipping`;

  // Live-update checkout order summary whenever cart changes while on checkout page
  const chk = document.getElementById('checkoutSection');
  if (chk && !chk.classList.contains('hidden')) {
    renderOrderSummary();
  }
}

/* ── Cart Drawer Toggle ──────────────────── */
function openCart() {
  cartOpen = true;
  document.getElementById('cartDrawer').classList.add('cart-open');
  document.getElementById('cartBackdrop').classList.add('cart-open');
  document.body.style.overflow = 'hidden';
}

function closeCartDrawer() {
  cartOpen = false;
  document.getElementById('cartDrawer').classList.remove('cart-open');
  document.getElementById('cartBackdrop').classList.remove('cart-open');
  document.body.style.overflow = '';
}

function toggleCart() { cartOpen ? closeCartDrawer() : openCart(); }

/* ════════════════════════════════════════════
   CHECKOUT
════════════════════════════════════════════ */
function openCheckout(silent = false) {
  closeCartDrawer();
  if (cart.length === 0) { showToast('Your cart is empty!', '!'); return; }

  // Reset form state so a second order can be placed cleanly
  const btn     = document.getElementById('placeOrderBtn');
  const success = document.getElementById('orderSuccess');
  if (btn)     { btn.disabled = false; btn.textContent = 'Place Order →'; btn.classList.remove('hidden'); }
  if (success) { success.classList.add('hidden'); }

  document.getElementById('productsSection').classList.add('hidden');
  document.getElementById('heroSection').classList.add('hidden');
  document.getElementById('productDetailSection').classList.add('hidden');
  document.getElementById('checkoutSection').classList.remove('hidden');
  document.getElementById('checkoutSection').classList.add('page-fade-in');
  renderOrderSummary();
  window.scrollTo({ top: 0, behavior: 'smooth' });

  // Push history so back button exits checkout
  if (!silent) {
    history.pushState({ view: 'checkout' }, '', '#checkout');
  }
}

function closeCheckout() {
  history.back();
}

function showProductsSection() {
  document.getElementById('checkoutSection').classList.add('hidden');
  document.getElementById('productDetailSection').classList.add('hidden');
  document.getElementById('productsSection').classList.remove('hidden');
  document.getElementById('heroSection').classList.remove('hidden');
}

function renderOrderSummary() {
  const itemsEl = document.getElementById('orderItems');
  const subEl   = document.getElementById('sumSubtotal');
  const shipEl  = document.getElementById('sumShipping');
  const totalEl = document.getElementById('sumTotal');
  const sub     = cartSubtotal();
  const ship    = cartShipping();
  const tot     = cartTotal();

  itemsEl.innerHTML = cart.map(item => {
    const grad = `linear-gradient(145deg, ${item.g1}, ${item.g2})`;
    const ck   = item.cartKey;
    return `
      <div class="order-item" style="align-items:flex-start;gap:12px;padding-bottom:14px;border-bottom:1px solid #f0f0f0;margin-bottom:14px;">
        <div class="order-thumb" style="background:${grad};position:relative;overflow:hidden;flex-shrink:0;">
          ${item.image ? `<img src="${esc(item.image)}" alt="${esc(item.name)}" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover;" onerror="this.style.display='none'" />` : ''}
        </div>
        <div style="flex:1;min-width:0;">
          <p style="font-size:12px;font-weight:500;line-height:1.35;margin-bottom:2px;">${esc(item.name)}</p>
          <p style="font-size:10px;color:#888;letter-spacing:0.1em;text-transform:uppercase;margin-bottom:8px;">
            ${item.size && item.size !== 'One Size' ? 'Size ' + item.size + ' · ' : ''}৳${item.price.toLocaleString()} each
          </p>
          <div class="qty-control">
            <button class="qty-btn" type="button" onclick="updateQty('${ck}', -1)">−</button>
            <span class="qty-num">${item.qty}</span>
            <button class="qty-btn" type="button" onclick="updateQty('${ck}', 1)">+</button>
          </div>
        </div>
        <div style="display:flex;flex-direction:column;align-items:flex-end;gap:6px;flex-shrink:0;">
          <p style="font-size:13px;font-weight:700;">৳${(item.price * item.qty).toLocaleString()}</p>
          <button type="button" onclick="updateQty('${ck}', -${item.qty})"
            style="font-size:10px;color:#bbb;background:none;border:none;cursor:pointer;padding:0;transition:color 0.15s;"
            onmouseover="this.style.color='#E63030'" onmouseout="this.style.color='#bbb'">
            Remove
          </button>
        </div>
      </div>`;
  }).join('');

  subEl.textContent   = `৳${sub.toLocaleString()}`;
  shipEl.textContent  = ship === 0 ? 'FREE' : `৳${ship.toLocaleString()}`;
  totalEl.textContent = `৳${tot.toLocaleString()}`;
}
function selectPayment(method) {
  payMethod = method;
  document.getElementById('btnCOD').classList.toggle('pay-active', method === 'cod');
  document.getElementById('btnQR').classList.toggle('pay-active',  method === 'qr');
  document.getElementById('codPanel').classList.toggle('hidden', method !== 'cod');
  document.getElementById('qrPanel').classList.toggle('hidden',  method !== 'qr');
}

function populateDistricts() {
  const sel = document.getElementById('fDistrict');
  if (!sel) return;
  Object.keys(BD_LOCATIONS).sort().forEach(d => {
    const opt = document.createElement('option');
    opt.value = d; opt.textContent = d;
    sel.appendChild(opt);
  });
}

function populateCities(district) {
  const sel = document.getElementById('fCity');
  sel.innerHTML = '<option value="">Select City / Area</option>';
  if (!district || !BD_LOCATIONS[district]) return;
  BD_LOCATIONS[district].forEach(c => {
    const opt = document.createElement('option');
    opt.value = c; opt.textContent = c;
    sel.appendChild(opt);
  });
}

/* ════════════════════════════════════════════
   PLACE ORDER + EmailJS
════════════════════════════════════════════ */
async function placeOrder() {
  const fEmail    = v('fEmail');
  const fFirst    = v('fFirst');
  const fLast     = v('fLast');
  const fMobile   = v('fMobile');
  const fAddr1    = v('fAddr1');
  const fAddr2    = v('fAddr2');
  const fCountry  = v('fCountry');
  const fDistrict = v('fDistrict');
  const fCity     = v('fCity');
  const fZip      = v('fZip');

  const required = [fEmail, fFirst, fLast, fMobile, fAddr1, fDistrict, fCity, fZip];
  if (required.some(f => !f)) { showToast('Please fill in all required fields', '!'); highlightEmpty(); return; }
  if (cart.length === 0)      { showToast('Your cart is empty!', '!'); return; }

  const cartLines = cart.map(i => `${i.name} (${i.size || 'One Size'})${i.country ? ' ['+i.country+']' : ''} × ${i.qty} = ৳${(i.price*i.qty).toLocaleString()}`).join('\n');
  const sub  = cartSubtotal();
  const ship = cartShipping();
  const tot  = cartTotal();

  const sharedParams = {
    customer_email:   fEmail,
    customer_name:    `${fFirst} ${fLast}`,
    customer_mobile:  fMobile,
    customer_address: [fAddr1, fAddr2, fCity, fDistrict, fCountry, fZip].filter(Boolean).join(', '),
    cart_items:       cartLines,
    item_count:       String(cart.reduce((s, i) => s + i.qty, 0)),
    subtotal:         `৳${sub.toLocaleString()}`,
    shipping:         ship === 0 ? 'FREE' : `৳${ship.toLocaleString()}`,
    grand_total:      `৳${tot.toLocaleString()}`,
    payment_method:   payMethod === 'cod' ? 'Cash on Delivery' : 'QR Code Payment',
    order_date:       new Date().toLocaleString('en-BD', { timeZone: 'Asia/Dhaka' }),
    order_id:         'ELF-' + Date.now(),
  };

  // Owner email — routes to elfuegobd@gmail.com (hardcoded in template To Email)
  const ownerParams = {
    ...sharedParams,
    to_name:   'EL Fuego Store',
    to_email:  'elfuegobd@gmail.com',
    reply_to:  fEmail,              // reply goes to customer
  };

  // Customer email — routes to whoever placed the order
  const customerParams = {
    ...sharedParams,
    to_name:   `${fFirst} ${fLast}`,
    to_email:  fEmail,              // THIS is what fills {{customer_email}} in the template
    reply_to:  'elfuegobd@gmail.com',
  };

  const btn = document.getElementById('placeOrderBtn');
  btn.disabled = true;
  btn.textContent = 'Placing Order…';

  // Snapshot cart NOW before it gets cleared — invoice needs it
  const cartSnapshot = cart.map(i => ({ ...i }));

  try {
    // Email 1 → your inbox: full order notification
    const ownerResult = await emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, ownerParams);
    console.log('Owner email sent:', ownerResult);

    // Email 2 → customer inbox: friendly confirmation receipt
    try {
      const customerResult = await emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_CUSTOMER, customerParams);
      console.log('Customer email sent:', customerResult);
    } catch (customerErr) {
      console.error('Customer confirmation failed:', customerErr);
    }

    // Step 1: show small email notice popup — customer reads it then clicks NEXT for invoice
    showEmailNotice({
      ...ownerParams,
      cartSnapshot,
    });

    // Hide checkout, reset button for next time
    document.getElementById('checkoutSection').classList.add('hidden');
    btn.disabled = false;
    btn.textContent = 'Place Order →';
    btn.classList.remove('hidden');
    document.getElementById('orderSuccess').classList.add('hidden');

    showToast('Order placed! Check inbox or spam for confirmation.', '✓');
  } catch (err) {
    console.error('EmailJS error:', err);
    // Save failed order to localStorage as backup so it's not completely lost
    try {
      const failed = JSON.parse(localStorage.getItem('elfuego_failed_orders') || '[]');
      failed.push({ ...ownerParams, failedAt: new Date().toISOString() });
      localStorage.setItem('elfuego_failed_orders', JSON.stringify(failed));
    } catch(e) {}
    btn.disabled = false;
    btn.textContent = 'Place Order →';
    showToast('Something went wrong. Please try again or contact us.', '!');
  }
}

function highlightEmpty() {
  const ids = ['fEmail','fFirst','fLast','fMobile','fAddr1','fDistrict','fCity','fZip'];
  ids.forEach(id => {
    const el = document.getElementById(id);
    if (el && !el.value.trim()) {
      el.style.borderColor = '#e63030';
      el.addEventListener('input', () => el.style.borderColor = '', { once: true });
    }
  });
}

/* ════════════════════════════════════════════
   ORDER INVOICE — two-step: notice → invoice
════════════════════════════════════════════ */

let pendingInvoiceData = null; // holds data between step 1 and step 2

/* Step 1: show small email notice popup */
function showEmailNotice(data) {
  pendingInvoiceData = data;
  document.getElementById('emailNoticeModal').classList.remove('hidden');
  document.body.style.overflow = 'hidden';
}

/* Step 2: NEXT button clicked — hide notice, show invoice */
function proceedToInvoice() {
  document.getElementById('emailNoticeModal').classList.add('hidden');
  if (pendingInvoiceData) showOrderInvoice(pendingInvoiceData);
}

/* Populate and display the invoice modal */
function showOrderInvoice(data) {
  document.getElementById('inv-order-id').textContent = data.order_id;
  document.getElementById('inv-date').textContent      = data.order_date;
  document.getElementById('inv-payment').textContent   = data.payment_method;
  document.getElementById('inv-name').textContent      = data.customer_name;
  document.getElementById('inv-email').textContent     = data.customer_email;
  document.getElementById('inv-mobile').textContent    = data.customer_mobile;
  document.getElementById('inv-address').textContent   = data.customer_address;
  document.getElementById('inv-subtotal').textContent  = data.subtotal;
  document.getElementById('inv-shipping').textContent  = data.shipping;
  document.getElementById('inv-grand').textContent     = data.grand_total;

  // Render item rows from cart snapshot
  document.getElementById('inv-items').innerHTML = data.cartSnapshot.map(item => `
    <div class="inv-item-row">
      <div class="inv-item-left">
        <p class="inv-item-name">${esc(item.name)}</p>
        <p class="inv-item-meta">${item.size && item.size !== 'One Size' ? 'Size ' + item.size + ' · ' : ''}Qty ${item.qty}</p>
      </div>
      <p class="inv-item-price">৳${(item.price * item.qty).toLocaleString()}</p>
    </div>
  `).join('');

  document.getElementById('invoiceModal').classList.remove('hidden');
  document.body.style.overflow = 'hidden';
}

/* Done button: close invoice, clear cart, go home */
function closeInvoice() {
  document.getElementById('invoiceModal').classList.add('hidden');
  document.getElementById('emailNoticeModal').classList.add('hidden');
  document.body.style.overflow = '';
  pendingInvoiceData = null;
  cart = [];
  saveCart();
  try { sessionStorage.removeItem('elfuego_cart'); } catch(e) {}
  renderCart();
  history.pushState({ view: 'shop', category: 'all', country: null }, '', location.pathname);
  showProductsSection();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}
let toastTimer;
function showToast(msg, icon = '✓') {
  const inner = document.getElementById('toastInner');
  const msgEl = document.getElementById('toastMsg');
  const icnEl = document.getElementById('toastIcon');
  clearTimeout(toastTimer);
  msgEl.textContent = msg;
  icnEl.textContent = icon;
  inner.classList.add('toast-show');
  toastTimer = setTimeout(() => inner.classList.remove('toast-show'), 2800);
}

/* ════════════════════════════════════════════
   MOBILE MENU
════════════════════════════════════════════ */
function toggleMobileMenu() {
  const menu     = document.getElementById('mobileMenu');
  const backdrop = document.getElementById('mobileMenuBackdrop');
  const isOpen   = menu.classList.contains('mob-open');
  if (isOpen) {
    closeMobileMenu();
  } else {
    menu.classList.add('mob-open');
    backdrop.classList.add('mob-open');
    document.body.style.overflow = 'hidden';
  }
}

function closeMobileMenu() {
  document.getElementById('mobileMenu').classList.remove('mob-open');
  document.getElementById('mobileMenuBackdrop').classList.remove('mob-open');
  document.body.style.overflow = '';
  // Collapse jersey list too
  const jerseyList   = document.getElementById('mobileJerseyList');
  const jerseyToggle = document.getElementById('mobileJerseyToggleBtn');
  if (jerseyList)   jerseyList.classList.remove('mob-open');
  if (jerseyToggle) jerseyToggle.classList.remove('expanded');
}

let mobileJerseyOpen = false;
function toggleMobileJersey() {
  const list   = document.getElementById('mobileJerseyList');
  const toggle = document.getElementById('mobileJerseyToggleBtn');
  mobileJerseyOpen = !mobileJerseyOpen;
  list.classList.toggle('mob-open',   mobileJerseyOpen);
  toggle.classList.toggle('expanded', mobileJerseyOpen);
}

/* Close mobile menu when Escape is pressed */
function scrollToSection(id) {
  const el = document.getElementById(id);
  if (!el) return;
  const navH = 32 + 64;
  const top  = el.getBoundingClientRect().top + window.scrollY - navH;
  window.scrollTo({ top, behavior: 'smooth' });
}

/* ════════════════════════════════════════════
   UTILITIES
════════════════════════════════════════════ */
function v(id) {
  const el = document.getElementById(id);
  return el ? el.value.trim() : '';
}

function esc(str) {
  const d = document.createElement('div');
  d.textContent = str;
  return d.innerHTML;
}

document.addEventListener('keydown', e => {
  if (e.key === 'Escape') {
    if (cartOpen) closeCartDrawer();
    closeMobileMenu();
    const m = document.getElementById('introModal');
    if (m && !m.classList.contains('hidden')) closeModal();
    closeSearchDropdown();
  }
});
