# 🚗 OtoCare - Website Dealer & Bengkel Otomotif

Website profesional untuk dealer motor/mobil, bengkel resmi, dan layanan servis kendaraan.

## 📋 Daftar Isi
- [Fitur Utama](#fitur-utama)
- [Struktur Project](#struktur-project)
- [Cara Menjalankan](#cara-menjalankan)
- [Mengganti Media](#mengganti-media)
- [Konten Website](#konten-website)

## ✨ Fitur Utama

- **Hero Section dengan Video MP4** - Video otomotif autoplay untuk tampilan menarik
- **Inventory Lengkap** - Daftar mobil dan motor dengan spesifikasi detail
- **Layanan Komprehensif** - 6 kategori layanan utama dengan deskripsi
- **Bengkel Resmi** - Informasi lokasi, jam operasional, dan fasilitas
- **Galeri Foto** - Showcase showroom, bengkel, dan kendaraan dengan overlay effect
- **Form Kontak/Booking** - Form responsif untuk inquiry dan booking servis
- **Responsive Design** - Sempurna di desktop, tablet, dan mobile
- **Smooth Scrolling** - Navigasi halus dengan scroll animation
- **Menu Mobile** - Hamburger menu untuk perangkat mobile
- **SEO Friendly** - Meta tags dan struktur HTML yang optimal

## 🏗️ Struktur Project

```
otomotif/
├── index.html                 # Halaman utama (10 sections)
├── css/
│   └── style.css             # Styling responsif (~800 lines)
├── js/
│   └── script.js             # Interaktivitas & menu toggle
├── images/
│   ├── car1.svg              # Placeholder mobil MPV
│   ├── car2.svg              # Placeholder SUV
│   ├── car3.svg              # Placeholder motor sport
│   ├── service1.svg          # Placeholder servis
│   ├── service2.svg          # Placeholder workshop
│   └── workshop.svg          # Placeholder workshop full
└── README.md                 # File ini
```

## 🚀 Cara Menjalankan

### Opsi 1: Buka Langsung di Browser
1. Double-click file `index.html` di Windows Explorer
2. Atau tarik file ke browser Anda

### Opsi 2: Server Lokal (Direkomendasikan untuk Video/CORS)

**Menggunakan Python 3:**
```powershell
cd "c:\Users\TKJ 26\Documents\otomotif"
python -m http.server 8000
# Buka browser ke: http://localhost:8000
```

**Menggunakan PHP Built-in Server:**
```powershell
cd "c:\Users\TKJ 26\Documents\otomotif"
php -S localhost:8000
```

**Menggunakan VS Code Live Server:**
1. Install extension "Live Server" di VS Code
2. Klik kanan pada `index.html`
3. Pilih "Open with Live Server"

## 🖼️ Mengganti Media

### Mengganti Video Hero
Edit `index.html` baris ~76 dalam `<video>` tag:
```html
<video class="hero-video" autoplay muted loop playsinline>
    <source src="URL_VIDEO_ANDA.mp4" type="video/mp4">
</video>
```

**Rekomendasi Video:**
- Format: MP4 dengan codec H.264
- Resolusi: 1920x1080 atau lebih tinggi
- Ukuran: < 50MB (untuk loading cepat)
- Durasi: 10-30 detik untuk loop

**Sumber Video Gratis:**
- Pexels.com (video stock gratis)
- Unsplash.com (koleksi multimedia)
- Pixabay.com (library multimedia)

### Mengganti Gambar Inventory & Galeri
Edit path gambar dalam `index.html`:
```html
<!-- Dari SVG placeholder ke foto asli -->
<img src="images/car1.svg" alt="...">
<!-- Menjadi -->
<img src="images/car-avanza.jpg" alt="Toyota Avanza">
```

**Tempat Menyimpan Gambar:**
- Letakkan file gambar di folder `images/`
- Format: JPG, PNG, atau WebP
- Ukuran optimal: 1200x600px untuk inventory, 800x800px untuk galeri

## 📄 Konten Website

### 1. Header & Navigation
- Logo "OtoCare"
- Menu navigasi: Home, Inventory, Layanan, Bengkel, Galeri, Kontak
- Responsive menu hamburger untuk mobile

### 2. Hero Section
- Video MP4 autoplay (fullscreen background)
- Overlay gelap untuk readability
- Headline: "Solusi Otomotif Terpercaya"
- 2 CTA buttons: "Lihat Inventory" & "Hubungi Kami"

### 3. Inventory Section
- 6 kendaraan (3 mobil + 3 motor)
- Untuk setiap kendaraan:
  - Foto/gambar
  - Nama & tipe
  - Spesifikasi teknis (mesin, tenaga, transmisi, bahan bakar)
  - Harga mulai dari
  - Button "Tanya Harga" → link ke form kontak

**Kendaraan dalam Demo:**
- Toyota Avanza 2024 - Rp 180M
- Honda CR-V 2024 - Rp 420M
- Yamaha R15 2024 - Rp 35M
- Honda CB150R 2024 - Rp 28M
- Daihatsu Sigra 2024 - Rp 140M
- Suzuki GSX-R150 2024 - Rp 32M

### 4. Layanan Section
6 kartu layanan dengan emoji & deskripsi:
1. 🚗 Penjualan Kendaraan
2. 🔧 Servis Berkala
3. ⚙️ Perbaikan Mesin
4. 🎨 Bodywork & Cat
5. 🛡️ Asuransi & Klaim
6. ✨ Modifikasi & Aksesoris

### 5. Bengkel Resmi Section
- Informasi Bengkel Pusat:
  - Alamat: Jl. Raya Otomotif No. 123
  - Telepon: (021) 1234-5678
  - Email: bengkel@otocare.com
  - Jam Operasional: Senin-Sabtu 08:00-17:00
- Daftar Fasilitas & Keunggulan (8 poin)

### 6. Galeri Foto
- 6 gambar dalam grid responsif
- Hover effect dengan overlay text
- Zoom effect pada hover

### 7. Kontak Section
**Form Kontak/Booking:**
- Nama Lengkap (required)
- Email (required)
- Nomor Telepon (required)
- Jenis Kendaraan (dropdown)
- Keperluan (dropdown, required)
  - Penjualan Kendaraan
  - Servis Berkala
  - Perbaikan
  - Aksesoris & Modifikasi
  - Konsultasi Gratis
  - Lainnya
- Pesan/Keterangan (textarea, required)
- Button Submit → Menampilkan alert sukses

**Info Kontak:**
- Telepon: (021) 1234-5678
- WhatsApp: +62 812-3456-7890
- Email: info@otocare.com
- Alamat: Jl. Raya Otomotif No. 123

### 8. Footer
- Ringkasan OtoCare
- Quick Links
- Contact Info
- Social Links
- Copyright

## 🎨 Desain & Styling

### Color Scheme
- Primary: #1a73e8 (Biru)
- Secondary: #ea4335 (Merah)
- Accent: #fbbc04 (Kuning)
- Dark: #0f1419 (Hitam)
- Light: #f8f9fa (Abu-abu terang)

### Breakpoints Responsive
- Desktop: > 1024px
- Tablet: 768px - 1024px
- Mobile: < 768px
- Small Mobile: < 480px

## 💻 Fitur JavaScript

1. **Menu Toggle** - Hamburger menu untuk mobile
2. **Form Validation** - Validasi field required di form kontak
3. **Success Message** - Alert ketika form berhasil dikirim
4. **Smooth Scroll** - Scroll halus saat navigasi ke section
5. **Lazy Loading** - Images loading on demand
6. **Intersection Observer** - Fade-in animation saat scroll
7. **Active Menu Indicator** - Menu highlight sesuai section aktif

## 📱 Responsiveness

Website ini dioptimalkan untuk:
- ✅ Desktop (1920px+)
- ✅ Laptop (1366px)
- ✅ Tablet (768px - 1024px)
- ✅ Mobile (< 768px)
- ✅ Small Mobile (320px - 480px)

## 🔄 Mengupdate Informasi

### Mengubah Nama Dealer
Cari & ganti "OtoCare" dengan nama dealer Anda di:
- `index.html` (beberapa tempat)
- `css/style.css` (jika ada referensi)

### Mengubah Kontak
Edit section Kontak di `index.html`:
```html
<p>(021) 1234-5678</p>           <!-- Ganti nomor telepon -->
<p>+62 812-3456-7890</p>         <!-- Ganti WhatsApp -->
<p>info@otocare.com</p>          <!-- Ganti email -->
<p>Jl. Raya Otomotif No. 123</p>  <!-- Ganti alamat -->
```

### Mengubah Inventory
Edit section Inventory, ubah:
- Nama kendaraan
- Spesifikasi
- Harga
- Gambar

## 🚀 Deployment

### Upload ke Hosting
1. Compress folder `otomotif` menjadi `.zip`
2. Upload ke hosting cPanel/FTP
3. Extract file
4. Pastikan `index.html` accessible dari root domain

### Subdomain
```
Jika domain: www.example.com
Upload ke: public_html/otomotif/
Akses: www.example.com/otomotif
```

## 📝 Notes

- Placeholder SVG bisa diganti dengan foto asli
- Video hero bisa dioptimalkan dengan tools seperti HandBrake atau FFmpeg
- Form saat ini menampilkan alert lokal; untuk backend, perlu integrasi Node.js/PHP/Firebase
- Google Maps bisa ditambahkan di section bengkel untuk menampilkan lokasi

## 📞 Support

Untuk pertanyaan atau update lebih lanjut, hubungi tim development Anda.

---
**Dibuat:** Desember 2024  
**Version:** 1.0  
**Status:** ✅ Production Ready
