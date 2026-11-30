// SehatKita client-side interactions and safe page routing
const pageMap = Object.freeze({
  home: 'home.html',
  layanan: 'services.html',
  dokter: 'doctors.html',
  artikel: 'articles.html',
  pemeriksaan: 'tools.html',
  kontak: 'contact.html',
  reservasi: 'reservation.html'
});

const allowedServices = new Set([
  'Kesehatan Umum',
  'Spesialis Anak',
  'Kesehatan Gigi',
  'Penyakit Dalam',
  'Kesehatan Paru-paru',
  'Orthopedi'
]);

function toggleMobileMenu() {
  document.getElementById('mobile-menu')?.classList.toggle('open');
}

function closeMobileMenu() {
  document.getElementById('mobile-menu')?.classList.remove('open');
}

function sanitizePageFragment(html) {
  const documentFragment = new DOMParser().parseFromString(html, 'text/html');
  documentFragment.querySelectorAll('script, iframe, object, embed, base').forEach((element) => element.remove());

  documentFragment.querySelectorAll('*').forEach((element) => {
    [...element.attributes].forEach((attribute) => {
      const name = attribute.name.toLowerCase();
      const value = attribute.value.trim().toLowerCase();
      if (name.startsWith('on') || ((name === 'href' || name === 'src') && value.startsWith('javascript:'))) {
        element.removeAttribute(attribute.name);
      }
    });
  });

  return documentFragment.body.innerHTML;
}

function updateActiveNavigation(page) {
  document.querySelectorAll('.navbar-menu a[data-page], .mobile-menu a[data-page]').forEach((link) => {
    link.classList.toggle('active', link.dataset.page === page);
  });
}

async function loadPage() {
  const page = (window.location.hash || '#/').replace('#/', '').replace('#', '') || 'home';
  const targetFile = pageMap[page] || pageMap.home;
  const app = document.getElementById('app');

  try {
    const response = await fetch(`pages/${targetFile}`, {
      credentials: 'same-origin',
      cache: 'no-store'
    });
    if (!response.ok) throw new Error('Halaman tidak ditemukan');
    app.innerHTML = sanitizePageFragment(await response.text());
  } catch {
    app.innerHTML = '<div style="padding:8rem 1rem;text-align:center"><h2>404 - Halaman Tidak Ditemukan</h2><p style="margin:1rem 0;color:#6b7280">Halaman yang Anda tuju tidak tersedia.</p><a href="#/" class="btn-primary">Kembali ke Beranda</a></div>';
  }

  updateActiveNavigation(page in pageMap ? page : 'home');
  closeMobileMenu();
  window.scrollTo(0, 0);
}

function hitungBMI() {
  const tinggi = Number.parseFloat(document.getElementById('tinggi')?.value);
  const berat = Number.parseFloat(document.getElementById('berat')?.value);
  const result = document.getElementById('bmi-result');
  if (!result) return;

  if (!Number.isFinite(tinggi) || !Number.isFinite(berat) || tinggi < 50 || tinggi > 300 || berat < 2 || berat > 500) {
    result.textContent = 'Masukkan tinggi dan berat badan yang valid.';
    result.style.color = '#dc2626';
    return;
  }

  const bmi = berat / Math.pow(tinggi / 100, 2);
  const category = bmi < 18.5 ? 'Berat badan kurang' : bmi < 25 ? 'Berat badan normal' : bmi < 30 ? 'Kelebihan berat badan' : 'Obesitas';
  const color = bmi < 18.5 || bmi >= 25 && bmi < 30 ? '#ca8a04' : bmi >= 30 ? '#dc2626' : 'var(--primary-700)';
  result.textContent = `BMI Anda: ${bmi.toFixed(1)} — ${category}`;
  result.style.color = color;
}

function isSafeText(value, maxLength) {
  return typeof value === 'string' && value.trim().length > 0 && value.trim().length <= maxLength;
}

function submitReservation(form) {
  const name = form.elements.nama.value.trim();
  const service = form.elements.layanan.value;
  const whatsapp = form.elements.whatsapp.value.trim();
  const notes = form.elements.keterangan.value.trim();

  if (!isSafeText(name, 100) || !allowedServices.has(service) || !/^\+?[0-9]{8,15}$/.test(whatsapp) || notes.length > 1000) {
    alert('Periksa kembali data reservasi. Nomor WhatsApp harus berisi 8–15 digit.');
    return;
  }

  const message = [
    'Reservasi SehatKita',
    `Nama: ${name}`,
    `Layanan: ${service}`,
    `WhatsApp: ${whatsapp}`,
    notes ? `Keterangan: ${notes}` : ''
  ].filter(Boolean).join('\n');
  const bookingUrl = new URL('https://wa.me/6281234567890');
  bookingUrl.searchParams.set('text', message);
  window.open(bookingUrl.toString(), '_blank', 'noopener,noreferrer');
  form.reset();
}

// Dynamic content uses event delegation; no inline JavaScript is required.
document.addEventListener('click', (event) => {
  const actionElement = event.target.closest('[data-action]');
  if (!actionElement) return;

  switch (actionElement.dataset.action) {
    case 'toggle-menu':
      if (actionElement.tagName === 'BUTTON') event.preventDefault();
      toggleMobileMenu();
      break;
    case 'bmi-calc':
      event.preventDefault();
      hitungBMI();
      break;
    case 'alert-symptom':
      event.preventDefault();
      alert('Fitur pemeriksa gejala akan segera tersedia.');
      break;
    default:
      break;
  }
});

document.addEventListener('submit', (event) => {
  const form = event.target;
  if (form.id === 'contact-form') {
    event.preventDefault();
    const name = form.elements.nama.value.trim();
    const email = form.elements.email.value.trim();
    const message = form.elements.pesan.value.trim();
    const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

    if (!isSafeText(name, 100) || !validEmail || !isSafeText(message, 2000)) {
      alert('Periksa kembali data. Batas pesan adalah 2.000 karakter.');
      return;
    }
    alert(`Terima kasih, ${name}! Pesan Anda sudah terkirim.`);
    form.reset();
  }

  if (form.id === 'reservation-form') {
    event.preventDefault();
    submitReservation(form);
  }
});

document.querySelectorAll('.navbar-menu a[data-page], .mobile-menu a[data-page]').forEach((link) => {
  link.addEventListener('click', (event) => {
    event.preventDefault();
    window.location.hash = link.dataset.page === 'home' ? '#/' : `#/${link.dataset.page}`;
  });
});

window.addEventListener('hashchange', loadPage);
window.addEventListener('load', loadPage);
