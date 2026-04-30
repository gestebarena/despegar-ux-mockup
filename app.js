// Tab switcher
function setTab(el, name) {
  document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
  el.classList.add('active');
}

// Swap origin/destination
function swapFields() {
  const inputs = document.querySelectorAll('.search-form input[type="text"]');
  if (inputs.length >= 2) {
    const tmp = inputs[0].value;
    inputs[0].value = inputs[1].value;
    inputs[1].value = tmp;
  }
}

// Email subscribe
function handleSubscribe(e) {
  e.preventDefault();
  const success = document.getElementById('emailSuccess');
  const input = document.getElementById('emailInput');
  if (input.value) {
    success.style.display = 'block';
    input.disabled = true;
    document.querySelector('.btn-subscribe').disabled = true;
    document.querySelector('.btn-subscribe').textContent = '✓ Suscripto';
  }
}

// Simulated social proof counter (randomised slight drift)
function animateSocialProof() {
  document.querySelectorAll('.social-proof').forEach(el => {
    const match = el.textContent.match(/(\d+)/);
    if (!match) return;
    const base = parseInt(match[1]);
    setInterval(() => {
      const delta = Math.floor(Math.random() * 3) - 1; // -1, 0, or +1
      const next = Math.max(1, base + delta);
      el.textContent = `👁 ${next} personas mirando ahora`;
    }, 4000 + Math.random() * 3000);
  });
}

// Countdown timer on the time-limited deal
function startCountdown() {
  const card = document.querySelector('.deal-badge-urgency:last-of-type');
  let secs = 2 * 3600; // 2 hours
  setInterval(() => {
    secs--;
    const h = String(Math.floor(secs / 3600)).padStart(2, '0');
    const m = String(Math.floor((secs % 3600) / 60)).padStart(2, '0');
    const s = String(secs % 60).padStart(2, '0');
    const el = document.querySelector('.deal-card:nth-child(3) .deal-badge-urgency');
    if (el) el.textContent = `⏰ Precio válido: ${h}:${m}:${s}`;
  }, 1000);
}

// FIX #1 demo: if a "last search" exists in localStorage, personalise the hero headline
function personaliseHero() {
  const last = localStorage.getItem('lastDestination');
  const h1 = document.querySelector('.hero-text h1');
  if (last && h1) {
    h1.textContent = `¿Seguís pensando en ${last}?`;
  }
  // Store a demo destination on search
  document.querySelector('.btn-search').addEventListener('click', () => {
    const dest = document.querySelectorAll('.field input[type="text"]')[1].value;
    if (dest) localStorage.setItem('lastDestination', dest);
  });
}

document.addEventListener('DOMContentLoaded', () => {
  animateSocialProof();
  startCountdown();
  personaliseHero();
});
