// ── IATA city/airport lookup ───────────────────────────────
const CITIES = [
  { name: 'Buenos Aires',   iata: 'BUE', country: 'Argentina' },
  { name: 'Córdoba',        iata: 'COR', country: 'Argentina' },
  { name: 'Mendoza',        iata: 'MDZ', country: 'Argentina' },
  { name: 'Bariloche',      iata: 'BRC', country: 'Argentina' },
  { name: 'Iguazú',         iata: 'IGR', country: 'Argentina' },
  { name: 'Salta',          iata: 'SLA', country: 'Argentina' },
  { name: 'Rosario',        iata: 'ROS', country: 'Argentina' },
  { name: 'Neuquén',        iata: 'NQN', country: 'Argentina' },
  { name: 'Tucumán',        iata: 'TUC', country: 'Argentina' },
  { name: 'Mar del Plata',  iata: 'MDQ', country: 'Argentina' },
  { name: 'Miami',          iata: 'MIA', country: 'EEUU' },
  { name: 'Nueva York',     iata: 'NYC', country: 'EEUU' },
  { name: 'Los Ángeles',    iata: 'LAX', country: 'EEUU' },
  { name: 'Orlando',        iata: 'MCO', country: 'EEUU' },
  { name: 'Chicago',        iata: 'CHI', country: 'EEUU' },
  { name: 'Cancún',         iata: 'CUN', country: 'México' },
  { name: 'Ciudad de México', iata: 'MEX', country: 'México' },
  { name: 'Punta Cana',     iata: 'PUJ', country: 'R. Dominicana' },
  { name: 'Bogotá',         iata: 'BOG', country: 'Colombia' },
  { name: 'Cartagena',      iata: 'CTG', country: 'Colombia' },
  { name: 'Lima',           iata: 'LIM', country: 'Perú' },
  { name: 'Cusco',          iata: 'CUZ', country: 'Perú' },
  { name: 'Santiago',       iata: 'SCL', country: 'Chile' },
  { name: 'São Paulo',      iata: 'SAO', country: 'Brasil' },
  { name: 'Río de Janeiro', iata: 'RIO', country: 'Brasil' },
  { name: 'Florianópolis',  iata: 'FLN', country: 'Brasil' },
  { name: 'Montevideo',     iata: 'MVD', country: 'Uruguay' },
  { name: 'Punta del Este', iata: 'PDP', country: 'Uruguay' },
  { name: 'Madrid',         iata: 'MAD', country: 'España' },
  { name: 'Barcelona',      iata: 'BCN', country: 'España' },
  { name: 'Lisboa',         iata: 'LIS', country: 'Portugal' },
  { name: 'París',          iata: 'PAR', country: 'Francia' },
  { name: 'Londres',        iata: 'LON', country: 'Reino Unido' },
  { name: 'Roma',           iata: 'ROM', country: 'Italia' },
  { name: 'Ámsterdam',      iata: 'AMS', country: 'Países Bajos' },
  { name: 'Tokio',          iata: 'TYO', country: 'Japón' },
  { name: 'Dubái',          iata: 'DXB', country: 'Emiratos' },
  { name: 'Ciudad del Cabo', iata: 'CPT', country: 'Sudáfrica' },
  { name: 'Bangkok',        iata: 'BKK', country: 'Tailandia' },
  { name: 'Sydney',         iata: 'SYD', country: 'Australia' },
];

function findCity(text) {
  const q = text.trim().toLowerCase();
  return CITIES.find(c =>
    c.name.toLowerCase().startsWith(q) ||
    c.iata.toLowerCase() === q
  );
}

// ── Autocomplete ───────────────────────────────────────────
function suggest(input, listId) {
  const list = document.getElementById(listId);
  const q = input.value.trim().toLowerCase();
  list.innerHTML = '';
  if (q.length < 1) return;

  const matches = CITIES.filter(c =>
    c.name.toLowerCase().includes(q) || c.iata.toLowerCase().includes(q)
  ).slice(0, 6);

  matches.forEach(city => {
    const li = document.createElement('li');
    li.innerHTML = `<span class="ac-city">${city.name}</span><span class="ac-meta">${city.iata} · ${city.country}</span>`;
    li.onclick = () => {
      input.value = city.name;
      list.innerHTML = '';
    };
    list.appendChild(li);
  });
}

// Close autocomplete lists on outside click
document.addEventListener('click', e => {
  if (!e.target.closest('.field-city')) {
    document.querySelectorAll('.autocomplete-list').forEach(l => l.innerHTML = '');
  }
});

// ── Tab switcher ───────────────────────────────────────────
const FORMS = ['vuelos', 'paquetes', 'hoteles', 'autos'];

function setTab(name) {
  FORMS.forEach(t => {
    document.getElementById('form-' + t).style.display = (t === name) ? 'block' : 'none';
    document.querySelector(`[data-tab="${t}"]`).classList.toggle('active', t === name);
  });
  // hide any stale url previews
  document.querySelectorAll('.url-preview').forEach(el => el.style.display = 'none');
}

// ── Swap helper ────────────────────────────────────────────
function swapCities(idA, idB) {
  const a = document.getElementById(idA);
  const b = document.getElementById(idB);
  [a.value, b.value] = [b.value, a.value];
}

// ── One-way toggle for flights ─────────────────────────────
document.addEventListener('change', e => {
  if (e.target.name === 'triptype') {
    document.getElementById('v-ret-wrap').style.display =
      e.target.value === 'ida' ? 'none' : '';
  }
});

// ── URL builders ───────────────────────────────────────────
// Confirmed format (source: despegar.com.ar affiliate docs):
// /shop/flights/results/{roundtrip|oneway}/{from}/{to}/{dep}/{ret}/{adults}/{children}/{infants}
// All IATA codes must be lowercase.

function buildVuelosUrl(origin, dest, dep, ret, adults, children, tripType) {
  const base  = 'https://www.despegar.com.ar/shop/flights/results';
  const from  = origin.toLowerCase();
  const to    = dest.toLowerCase();
  const inf   = 0;
  if (tripType === 'ida') {
    return `${base}/oneway/${from}/${to}/${dep}/${adults}/${children}/${inf}`;
  }
  return `${base}/roundtrip/${from}/${to}/${dep}/${ret}/${adults}/${children}/${inf}`;
}

function buildPaquetesUrl(origin, dest, dep, ret, adults, rooms) {
  const base = 'https://www.despegar.com.ar/shop/packages/results';
  return `${base}/${origin.toLowerCase()}/${dest.toLowerCase()}/${dep}/${ret}/${adults}/0/0/${rooms}`;
}

function buildHotelesUrl(dest, checkIn, checkOut, rooms, guests) {
  const base = 'https://www.despegar.com.ar/shop/hotels/results';
  return `${base}/${dest.toLowerCase()}/${checkIn}/${checkOut}/${rooms}/${guests}/0`;
}

function buildAutosUrl(city, from, to) {
  const base = 'https://www.despegar.com.ar/shop/cars/results';
  return `${base}/${city.toLowerCase()}/${from}/${to}`;
}

// ── Show URL preview ───────────────────────────────────────
function showUrlPreview(containerId, url) {
  const el = document.getElementById(containerId);
  el.innerHTML = `
    <span class="url-label">🔗 URL generada:</span>
    <a href="${url}" target="_blank" class="url-link">${url}</a>
    <span class="url-hint">(abre en Despegar.com.ar)</span>
  `;
  el.style.display = 'flex';
}

// ── Search handlers ────────────────────────────────────────
function searchVuelos(e) {
  e.preventDefault();
  const originText  = document.getElementById('v-origin').value;
  const destText    = document.getElementById('v-dest').value;
  const dep         = document.getElementById('v-dep').value;
  const ret         = document.getElementById('v-ret').value;
  const adults      = parseInt(document.getElementById('v-adults').value);
  const children    = parseInt(document.getElementById('v-children').value);
  const tripType    = document.querySelector('[name="triptype"]:checked').value;

  const originCity = findCity(originText);
  const destCity   = findCity(destText);

  if (!originCity) return showError('v-origin', 'Ciudad de origen no reconocida');
  if (!destCity)   return showError('v-dest', 'Ciudad de destino no reconocida');
  if (!dep)        return;
  if (tripType === 'ida-y-vuelta' && !ret) return;

  const url = buildVuelosUrl(
    originCity.iata, destCity.iata, fmt(dep), fmt(ret),
    adults, children, tripType
  );
  showUrlPreview('v-url-preview', url);

  // Personalise hero headline for returning visit (Fix #1)
  localStorage.setItem('lastDestination', destCity.name);

  window.open(url, '_blank');
}

function searchPaquetes(e) {
  e.preventDefault();
  const originCity = findCity(document.getElementById('p-origin').value);
  const destCity   = findCity(document.getElementById('p-dest').value);
  const dep    = document.getElementById('p-dep').value;
  const ret    = document.getElementById('p-ret').value;
  const adults = document.getElementById('p-adults').value;
  const rooms  = document.getElementById('p-rooms').value;

  if (!originCity || !destCity || !dep || !ret) return;

  const url = buildPaquetesUrl(originCity.iata, destCity.iata, fmt(dep), fmt(ret), adults, rooms);
  showUrlPreview('p-url-preview', url);
  window.open(url, '_blank');
}

function searchHoteles(e) {
  e.preventDefault();
  const destCity = findCity(document.getElementById('h-dest').value);
  const checkIn  = document.getElementById('h-in').value;
  const checkOut = document.getElementById('h-out').value;
  const rooms    = document.getElementById('h-rooms').value;
  const guests   = document.getElementById('h-guests').value;

  if (!destCity || !checkIn || !checkOut) return;

  const url = buildHotelesUrl(destCity.iata, fmt(checkIn), fmt(checkOut), rooms, guests);
  showUrlPreview('h-url-preview', url);
  window.open(url, '_blank');
}

function searchAutos(e) {
  e.preventDefault();
  const city  = findCity(document.getElementById('a-pickup').value);
  const from  = document.getElementById('a-from').value;
  const to    = document.getElementById('a-to').value;

  if (!city || !from || !to) return;

  const url = buildAutosUrl(city.iata, fmt(from), fmt(to));
  showUrlPreview('a-url-preview', url);
  window.open(url, '_blank');
}

function showError(inputId, msg) {
  const input = document.getElementById(inputId);
  input.style.borderColor = '#ef4444';
  input.placeholder = msg;
  setTimeout(() => {
    input.style.borderColor = '';
    input.placeholder = input.id.includes('origin') ? 'Buenos Aires' : '¿A dónde vas?';
  }, 2000);
}

// ── Email subscribe ────────────────────────────────────────
function handleSubscribe(e) {
  e.preventDefault();
  const success = document.getElementById('emailSuccess');
  const input   = document.getElementById('emailInput');
  if (input.value) {
    success.style.display = 'block';
    input.disabled = true;
    document.querySelector('.btn-subscribe').disabled = true;
    document.querySelector('.btn-subscribe').textContent = '✓ Suscripto';
  }
}

// ── Simulated social proof drift ──────────────────────────
function animateSocialProof() {
  document.querySelectorAll('.social-proof').forEach(el => {
    const match = el.textContent.match(/(\d+)/);
    if (!match) return;
    let count = parseInt(match[1]);
    setInterval(() => {
      count = Math.max(1, count + (Math.floor(Math.random() * 3) - 1));
      el.textContent = `👁 ${count} personas mirando ahora`;
    }, 4000 + Math.random() * 3000);
  });
}

// ── Countdown on the time-limited deal ───────────────────
function startCountdown() {
  let secs = 2 * 3600;
  setInterval(() => {
    secs = Math.max(0, secs - 1);
    const h = String(Math.floor(secs / 3600)).padStart(2, '0');
    const m = String(Math.floor((secs % 3600) / 60)).padStart(2, '0');
    const s = String(secs % 60).padStart(2, '0');
    const el = document.querySelector('.deal-card:nth-child(3) .deal-badge-urgency');
    if (el) el.textContent = `⏰ Precio válido: ${h}:${m}:${s}`;
  }, 1000);
}

// ── Fix #1: personalise hero headline on return visit ─────
function personaliseHero() {
  const last = localStorage.getItem('lastDestination');
  const h1 = document.querySelector('.hero-text h1');
  if (last && h1) {
    h1.textContent = `¿Seguís pensando en ${last}?`;
  }
}

// ── Init ──────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  animateSocialProof();
  startCountdown();
  personaliseHero();
});
