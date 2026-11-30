# SehatKita - Platform Layanan Kesehatan

Platform layanan kesehatan terpadu berbasis web yang menyediakan informasi layanan, dokter, artikel kesehatan, dan sistem reservasi terintegrasi WhatsApp.

## 🎯 Fitur Utama

- **Halaman Beranda** - Hero section dengan search bar dan trust indicators
- **Layanan Kesehatan** - 6 layanan utama (Kesehatan Umum, Spesialis Anak, Kesehatan Gigi, Penyakit Dalam, Kesehatan Paru-paru, Orthopedi)
- **Profil Dokter** - Daftar dokter dengan rating, jadwal praktik, dan spesialisasi
- **Artikel Kesehatan** - Konten edukasi kesehatan (nutrisi, olahraga, mental health, pencegahan)
- **Pemeriksaan Kesehatan** - Kalkulator BMI dan pemeriksa gejala
- **Sistem Reservasi** - Booking appointment terintegrasi WhatsApp
- **Formulir Kontak** - Kontak langsung dengan validasi input

## 🛠️ Teknologi

- **HTML5** - Semantic markup untuk aksesibilitas
- **CSS3** - Custom properties, flexbox, grid, responsive design
- **Vanilla JavaScript** - Client-side routing tanpa framework
- **Font Awesome** - Icon library
- **Google Fonts** - Inter typeface

## 📂 Struktur Folder

```
SehatKita-Simple/
├── index.html              # Shell utama dengan navbar & footer
├── css/
│   └── styles.css         # Stylesheet lengkap (795 lines)
├── js/
│   └── script.js          # Router, handlers, validasi (6KB)
└── pages/
    ├── home.html          # Halaman beranda
    ├── services.html      # Daftar layanan
    ├── doctors.html       # Profil dokter
    ├── articles.html      # Artikel kesehatan
    ├── tools.html         # Pemeriksaan kesehatan (BMI calculator)
    ├── contact.html       # Formulir kontak
    └── reservation.html   # Formulir reservasi
```

## 🚀 Cara Menjalankan

### Local Development

```bash
# Clone repository
git clone https://github.com/CristoDenata/SehatKita.git
cd SehatKita

# Jalankan HTTP server (pilih salah satu)
python3 -m http.server 8000
# atau
npx serve

# Buka browser
http://localhost:8000
```

### Deployment

Website ini adalah static site yang dapat di-deploy ke:
- GitHub Pages
- Netlify
- Vercel
- Cloudflare Pages
- Hosting tradisional (cPanel, shared hosting)

Cukup upload seluruh folder ke root directory hosting.

## 🔒 Keamanan

Implementasi keamanan web modern:

### Content Security Policy (CSP)
- `default-src 'self'` - Hanya konten dari domain sendiri
- `script-src 'self'` - Hanya JavaScript lokal
- `object-src 'none'` - Blokir plugin berbahaya
- `frame-ancestors 'none'` - Anti-clickjacking
- `form-action 'self'` - Form hanya ke domain sendiri

### Input Validation & Sanitasi
- Validasi email dengan regex pattern
- Validasi nomor WhatsApp (8-15 digit)
- Validasi BMI input (tinggi: 50-300cm, berat: 2-500kg)
- Batasan panjang input (nama: 100 char, pesan: 2000 char)
- Sanitasi HTML dinamis (hapus script/iframe/event handlers)

### Security Headers
- `Referrer-Policy: strict-origin-when-cross-origin`
- `rel="noopener noreferrer"` pada link eksternal
- Zero inline event handlers (pakai event delegation)

### Best Practices
- Event delegation untuk semua interaksi
- DOMParser untuk sanitasi HTML
- Frozen object untuk page routing map
- Safe type coercion dengan Number.parseFloat()
- Whitelist untuk layanan reservasi

## 🎨 Design System

### Warna Utama
- **Primary (Emerald)**: `#059669`, `#047857`, `#065f46`, `#10b981`
- **Gray Scale**: `#f9fafb` → `#111827`

### Tipografi
- Font Family: Inter (Google Fonts)
- Heading: 700-800 weight
- Body: 400-600 weight

### Komponen
- Navbar fixed dengan backdrop-blur
- Service cards dengan hover effect
- Doctor cards dengan rating stars
- Mobile-responsive hamburger menu
- Footer 5 kolom

## 📱 Responsive Design

Breakpoints:
- Desktop: 1024px+
- Tablet: 768px - 1023px
- Mobile: < 768px

Grid system otomatis menyesuaikan layout untuk semua ukuran layar.

## 🔗 Hash Routing

Client-side routing tanpa reload:
- `#/` → Home
- `#/layanan` → Services
- `#/dokter` → Doctors
- `#/artikel` → Articles
- `#/pemeriksaan` → Health Tools
- `#/kontak` → Contact
- `#/reservasi` → Reservation

## 📞 Kontak

**Alamat**: Jl. Soekarno-Hatta No.123, Kota Malang.  
**Telepon**: +62 21 555 6666  
**Email**: info@sehatkita.id  
**Jam Operasional**: Senin-Sabtu, 08:00 - 21:00 WIB

## 👨‍💻 Author

**Cristo Denata**  
Teknik Informatika, Institut Teknologi dan Bisnis Asia Malang  
[@YeQiu](https://github.com/CristoDenata)

## 📄 License

© 2026 SehatKita. Semua hak dilindungi.

---

**Dibuat untuk Lomba UI/UX MIA 2026**
