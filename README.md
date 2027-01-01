# TokoKita — Platform E-Commerce Multi-Vendor & Pelaporan Bisnis UMKM

[![Laravel](https://img.shields.io/badge/Laravel-10.x-FF2D20?style=flat-square&logo=laravel&logoColor=white)](https://laravel.com)
[![PHP](https://img.shields.io/badge/PHP-8.1%2B-777BB4?style=flat-square&logo=php&logoColor=white)](https://www.php.net)
[![MySQL](https://img.shields.io/badge/MySQL-8.0-4479A1?style=flat-square&logo=mysql&logoColor=white)](https://www.mysql.com)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.x-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)](https://tailwindcss.com)
[![Playwright](https://img.shields.io/badge/Playwright-E2E_Tested-2EAD33?style=flat-square&logo=playwright&logoColor=white)](https://playwright.dev)
[![License: MIT](https://img.shields.io/badge/License-MIT-emerald?style=flat-square)](./LICENSE)

---

## Deskripsi Singkat

**TokoKita** adalah aplikasi web *marketplace* e-commerce multi-vendor yang dirancang khusus untuk **Usaha Mikro, Kecil, dan Menengah (UMKM)** di Indonesia sebagai proyek skripsi berbasis **Laravel 10** dan **MySQL 8.0**.

Aplikasi ini menyediakan ekosistem operasional toko online secara menyeluruh—mulai dari etalase katalog produk publik, pendaftaran dan verifikasi toko UMKM, manajemen katalog & varian produk, pelacakan mutasi inventaris (*stock movement ledger*), promosi voucher toko, *checkout* multi-toko (*split order*) dengan penguncian stok atomik, pembayaran *dual-mode* (Midtrans Snap Sandbox & Transfer Bank Manual), mekanisme *escrow* dompet toko & pencairan dana (*payout*), pengelolaan komplain/retur, pencatatan biaya operasional, hingga **12 jenis laporan analitik bisnis multi-format** (**Dashboard KPI real-time**, **Grafik Chart.js**, **Cetak PDF/DomPDF**, dan **Ekspor Excel `.xlsx`**).

Seluruh logika bisnis inti dipisahkan secara bersih pada **Service Layer** (`app/Services/`), dilengkapi **Laravel Scheduler** untuk otomatisasi pembatalan pesanan kedaluwarsa, penyelesaian pesanan otomatis, dan pra-agregasi tabel ringkasan laporan, serta terverifikasi melalui pengujian otomatis **PHPUnit** dan **Playwright E2E**.

---

## Daftar Fitur Utama

### 1. Modul Operasional (10 Modul Inti)

| No | Modul | Fitur Utama |
| :-: | :--- | :--- |
| 1 | **Autentikasi, RBAC & Buku Alamat** | Registrasi, login/logout, reset password (Laravel Breeze), pemisahan peran (`guest`, `buyer`, `seller`, `admin`), serta CRUD buku alamat pengiriman pembeli. |
| 2 | **Onboarding & Manajemen Toko UMKM** | Pengajuan buka toko UMKM, verifikasi oleh Admin (`pending`, `active`, `rejected`, `suspended`), pengaturan profil toko, kurir toko, dan halaman etalase publik toko. |
| 3 | **Katalog Produk, Varian & Inventaris** | CRUD produk (SKU, harga jual, HPP, berat, ambang stok minimum), varian produk 1 tingkat, galeri foto produk, validasi form *real-time* (Alpine.js), konfirmasi modal hapus, dan pencatatan mutasi stok (`stock_movements`). |
| 4 | **Storefront, Pencarian & Keranjang Multi-Toko** | Katalog produk dengan pencarian kata kunci, filter kategori & rentang harga (Eloquent Query Scopes), *wishlist*, serta keranjang belanja yang otomatis mengelompokkan item per toko. |
| 5 | **Promosi & Voucher Diskon Toko** | CRUD voucher toko (diskon nominal tetap atau persentase dengan batas maksimal, minimum belanja, kuota total, batas per pembeli, masa berlaku), integrasi *checkout* via `VoucherService`, dan pemulihan kuota otomatis saat pesanan batal. |
| 6 | **Checkout Split Order & Siklus Pesanan** | Pemecahan otomatis 1 `Payment` menjadi `N` `Order` per toko, kalkulasi ongkir per kurir/kota/berat, penguncian stok atomik (`DB::transaction` + `lockForUpdate`), *snapshot* harga/HPP, manajemen status & resi, cetak **Invoice PDF** & **Label Pengiriman PDF**. |
| 7 | **Pembayaran Hybrid, Escrow & Payout** | Dukungan **Midtrans Snap Sandbox** & **Transfer Bank Manual** terverifikasi Admin, pemotongan komisi platform, *settlement* dana *escrow* atomik & idempoten ke `store_wallets` (`wallet_transactions`), serta pengajuan & pemrosesan *payout*. |
| 8 | **Pengiriman, Komplain/Retur & Ulasan** | Manajemen tarif ongkir & resi, pengajuan komplain/retur oleh pembeli, tanggapan penjual, resolusi Admin (`release_to_seller` / `refund_to_buyer` + opsi retur stok), ulasan & rating 1–5 bintang + balasan penjual, serta notifikasi *in-app*. |
| 9 | **Operasional Harian & Biaya UMKM** | Pencatatan biaya operasional toko (`store_expenses`) terhubung ke laporan laba rugi, daftar pelanggan toko (Mini-CRM), dan peringatan stok menipis. |
| 10 | **Administrasi Platform & Audit Log** | Manajemen pengguna, verifikasi toko, master data kategori/kurir/tarif ongkir, moderasi produk & ulasan, pengaturan platform global (`settings`), dan pencatatan jejak audit (`activity_logs`). |

### 2. Modul Pelaporan & Analitik (12 Jenis Laporan Multi-Format)

| Kode | Nama Laporan | Aktor | Dashboard | Grafik (Chart.js) | PDF (DomPDF) | Excel (`.xlsx`) |
| :---: | :--- | :---: | :---: | :---: | :---: | :---: |
| `RPT-01` | Dasbor Kinerja Toko UMKM (*auto-refresh* KPI 5 menit) | Seller | Ya | Line & Doughnut | - | - |
| `RPT-02` | Laporan Penjualan & Omzet Periodik | Seller | Ya | Line Chart | Ya | Ya |
| `RPT-03` | Laporan Laba Rugi Operasional UMKM (*Profit & Loss*) | Seller | Ya | Grouped Bar | Ya | Ya |
| `RPT-04` | Laporan Performa Produk Terlaris & Laba Kotor | Seller | Ya | Horizontal Bar | Ya | Ya |
| `RPT-05` | Laporan Penjualan per Kategori Produk | Seller | Ya | Doughnut Chart | Ya | Ya |
| `RPT-06` | Laporan Inventaris & Valuasi Stok (HPP vs Nilai Jual) | Seller | Ya | Bar Chart | Ya | Ya |
| `RPT-07` | Laporan Riwayat Mutasi Stok (*Stock Movement Ledger*) | Seller | Ya | Bar Chart | Ya | Ya |
| `RPT-08` | Laporan Pemenuhan Pesanan & Pengiriman | Seller | Ya | Doughnut Chart | Ya | Ya |
| `RPT-09` | Laporan Arus Kas Dompet Toko & Pencairan (*Payout*) | Seller | Ya | Bar Chart | Ya | Ya |
| `RPT-10` | Laporan Analisis Pelanggan & Retensi (*Repeat Buyer*) | Seller | Ya | Doughnut Chart | Ya | Ya |
| `RPT-11` | Laporan Efektivitas Promosi & Voucher Toko | Seller | Ya | Bar Chart | Ya | Ya |
| `RPT-12` | Dasbor & Laporan Eksekutif Platform Marketplace | Admin | Ya | Combo & Bar Chart | Ya | Ya |

> Ditambah laporan **Ulasan & Rating** serta **Retur & Komplain** pada panel Seller, dan **2 dokumen cetak operasional PDF**: Faktur Pembelian (*Invoice*) & Label Pengiriman (*Shipping Label*).

### 3. Otomatisasi Terjadwal (Laravel Scheduler)

- `php artisan orders:cancel-expired` *(setiap 15 menit)* — membatalkan pesanan `pending_payment` yang melewati `expires_at`, mengembalikan stok produk, dan memulihkan kuota voucher.
- `php artisan orders:auto-complete` *(setiap jam)* — menyelesaikan otomatis pesanan `delivered` yang melewati batas `auto_complete_days` sekaligus mencairkan dana *escrow* ke dompet toko.
- `php artisan summary` *(setiap hari pukul 01:00 WIB)* — menghitung ulang 3 tabel ringkasan laporan (`daily_store_summaries`, `monthly_product_summaries`, `daily_platform_summaries`) serta menyinkronkan counter `total_sold` produk.

---

## Tangkapan Layar Fitur Utama

### 1. Etalase Katalog Produk UMKM & Detail Produk
![Katalog Produk UMKM](./docs/screenshots/01-storefront-catalog.png)

![Detail Produk UMKM](./docs/screenshots/02-product-detail.png)

### 2. Checkout Multi-Toko & Penerapan Voucher Toko
![Checkout Pesanan dengan Voucher Toko](./docs/screenshots/03-checkout-voucher.png)

### 3. Dashboard Kinerja UMKM (KPI Real-Time & Grafik Chart.js)
![Dashboard Seller UMKM](./docs/screenshots/04-seller-dashboard.png)

### 4. Manajemen Produk UMKM (Pencarian, Filter Kategori & Rentang Harga)
![Manajemen Produk UMKM](./docs/screenshots/05-seller-products.png)

### 5. Laporan Laba Rugi UMKM (Grafik Chart.js + Ekspor PDF & Excel)
![Laporan Laba Rugi Operasional UMKM](./docs/screenshots/06-seller-report-profit-loss.png)

### 6. Dompet Toko UMKM, Saldo Escrow & Buku Besar Mutasi
![Dompet Toko dan Mutasi Saldo](./docs/screenshots/07-seller-wallet.png)

### 7. Dashboard Administrator & Laporan Eksekutif Platform Marketplace
![Dashboard Administrator Platform](./docs/screenshots/08-admin-dashboard.png)

![Laporan Eksekutif Platform Marketplace](./docs/screenshots/09-admin-executive-report.png)

---

## Tumpukan Teknologi (Tech Stack)

| Lapisan | Teknologi & Versi |
| :--- | :--- |
| **Backend Framework** | Laravel `^10.10` (PHP `^8.1`) |
| **Basis Data** | MySQL `8.0` (`utf8mb4_unicode_ci`, 35+ migrasi & tabel ringkasan) |
| **Autentikasi** | Laravel Breeze `^1.29` + Role Middleware |
| **Frontend & UI** | Blade Templates, Tailwind CSS `^3.1`, `@tailwindcss/forms`, Alpine.js `^3.4`, Vite `^5.0` |
| **Visualisasi Grafik** | Chart.js `^4.6` (dibundel lokal melalui Vite) |
| **Ekspor Dokumen** | `barryvdh/laravel-dompdf` `^3.1` (PDF), `maatwebsite/excel` `^3.1` (Excel `.xlsx`) |
| **Payment Gateway** | `midtrans/midtrans-php` `^2.6` (Midtrans Snap Sandbox) + Transfer Bank Manual |
| **Pengujian Otomatis** | PHPUnit `^10.1` (Feature/Unit Test) & Playwright `^1.55` + TypeScript (E2E Chromium) |

---

## Struktur Proyek & Dokumentasi

```text
toko-umkm-app/
├── app/
│   ├── Console/Commands/       # Artisan commands: summary, orders:cancel-expired, orders:auto-complete
│   ├── Exports/                # Kelas ekspor Excel (SellerReportExport, AdminExecutiveReportExport)
│   ├── Http/
│   │   ├── Controllers/        # Storefront, Buyer, Seller, dan Admin Controllers
│   │   ├── Middleware/         # EnsureUserHasRole (RBAC)
│   │   └── Requests/           # Form Request validasi input
│   ├── Models/                 # 30 Model Eloquent dengan relasi, casts, dan query scopes
│   └── Services/               # 18+ Service Layer (Checkout, Order, Voucher, Inventory, Wallet, Report, PDF, Excel, dll.)
├── database/
│   ├── migrations/             # 37 file migrasi terurut sesuai dependensi ERD
│   └── seeders/                # Seeder data demo UMKM realistis (multi-bulan)
├── docs/
│   ├── 01-deskripsi-sistem.md  # Analisis kebutuhan fungsional & non-fungsional
│   ├── 02-scope-aplikasi.md    # Penetapan ruang lingkup 1 semester skripsi & 12 laporan
│   ├── database/               # ERD (erd.dbml), penjelasan relasi (README.md), analisis query laporan
│   ├── screenshots/            # Tangkapan layar fitur utama untuk README
│   └── uml/                    # 108 diagram PlantUML (Use Case, Activity, Sequence, Class Diagram)
├── resources/views/            # Master layout Blade, komponen UI, view CRUD, template PDF & error pages
├── tests/
│   ├── Feature/                # Pengujian PHPUnit (Filter Produk, PDF, Excel, Alur Kritis)
│   └── e2e/                    # 12 suite pengujian End-to-End Playwright TypeScript
└── .agent/                     # Rules, Skills, dan Workflows rekayasa proyek
```

---

## Langkah Instalasi (Dari Clone hingga Aplikasi Berjalan)

### Prasyarat Sistem
- **PHP** `>= 8.1` (dengan ekstensi `pdo_mysql`, `mbstring`, `openssl`, `xml`, `gd`, `zip`, `bcmath`, `fileinfo`, `ctype`, `tokenizer`)
- **Composer** `>= 2.5`
- **Node.js** `>= 18.8` dan **NPM** `>= 8`
- **MySQL** `>= 8.0` (misalnya melalui Laragon, XAMPP, atau Docker)

### 1. Clone Repositori

```bash
git clone <url-repositori-anda> toko-umkm-app
cd toko-umkm-app
```

### 2. Pasang Dependensi Backend & Frontend

```bash
composer install
npm install
```

### 3. Konfigurasi Lingkungan (`.env`)

Salin berkas contoh konfigurasi lalu hasilkan `APP_KEY`:

```bash
cp .env.example .env
php artisan key:generate
```

> Pada Windows PowerShell, gunakan `Copy-Item .env.example .env`.

Buka berkas `.env` dan sesuaikan kredensial basis data MySQL lokal Anda:

```env
DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=tokokita
DB_USERNAME=root
DB_PASSWORD=
```

*(Opsional)* Bila ingin menguji Midtrans Snap Sandbox, isi kunci `MIDTRANS_MERCHANT_ID`, `MIDTRANS_CLIENT_KEY`, dan `MIDTRANS_SERVER_KEY` dari dasbor Midtrans Sandbox Anda.

### 4. Buat Basis Data MySQL

Jalankan perintah SQL berikut pada server MySQL Anda:

```sql
CREATE DATABASE tokokita CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
```

### 5. Migrasi, Seeding Data Demo & Bangun Ringkasan Laporan

```bash
php artisan migrate:fresh --seed
php artisan summary
php artisan storage:link
```

### 6. Kompilasi Aset Frontend (Tailwind CSS, Alpine.js & Chart.js)

Untuk build produksi lokal:

```bash
npm run build
```

Atau untuk mode pengembangan (*hot reload*):

```bash
npm run dev
```

### 7. Jalankan Server Aplikasi

```bash
php artisan serve --host=127.0.0.1 --port=8000
```

Buka aplikasi melalui browser di **`http://127.0.0.1:8000`**.

*(Opsional)* Untuk memeriksa atau menguji tugas terjadwal Laravel Scheduler:

```bash
php artisan schedule:list
php artisan schedule:run
```

### Akun Demo Hasil Seeder

Seluruh akun bawaan `DatabaseSeeder` menggunakan kata sandi **`password123`**:

| Peran | Email | Kata Sandi | Halaman Awal |
| :--- | :--- | :--- | :--- |
| **Administrator** | `admin@tokokita.test` | `password123` | `/admin/dashboard` |
| **Penjual UMKM** | `bagus@tokokita.test` | `password123` | `/seller/dashboard` |
| **Pembeli Umum** | `andi.pratama@gmail.test` | `password123` | `/dashboard` |

---

## Cara Menjalankan Pengujian Otomatis

### A. Pengujian End-to-End (Playwright + TypeScript)

Playwright dikonfigurasi menggunakan browser **Chromium** saja (`playwright.config.ts`), dengan perekaman **trace**, **video**, dan **screenshot saat gagal** aktif secara otomatis.

1. **Pastikan browser Chromium Playwright terpasang** (cukup sekali saat pertama kali instalasi):
   ```bash
   npx playwright install chromium
   ```

2. **Pastikan server Laravel berjalan di `http://127.0.0.1:8000`** pada terminal terpisah:
   ```bash
   php artisan serve --host=127.0.0.1 --port=8000
   ```

3. **Jalankan perintah pengujian Playwright**:
   ```bash
   # Menjalankan seluruh 12 suite pengujian E2E
   npx playwright test

   # Menjalankan satu file pengujian spesifik saja
   npx playwright test tests/e2e/03-seller-crud.spec.ts

   # Menjalankan dengan jendela browser terlihat (debugging visual)
   npx playwright test --headed

   # Menjalankan satu test spesifik dalam mode debug interaktif (Playwright Inspector)
   npx playwright test tests/e2e/12-checkout-voucher-escrow.spec.ts --debug

   # Membuka laporan HTML hasil pengujian (berisi trace, video, dan screenshot)
   npx playwright show-report docs/testing/playwright-report

   # Membuka Trace Viewer untuk menelusuri kegagalan spesifik
   npx playwright show-trace docs/testing/playwright-artifacts/<folder-test>/trace.zip
   ```

#### Daftar Suite Pengujian Playwright (`tests/e2e/`)
- `01-auth-storefront.spec.ts` — Storefront publik, katalog, detail produk, login multi-role, dan proteksi RBAC
- `02-buyer-crud.spec.ts` — CRUD Buku Alamat, Wishlist, Keranjang, Checkout & Pesanan Pembeli
- `03-seller-crud.spec.ts` — CRUD Produk, Inventaris, Voucher, Biaya Operasional, Pesanan, Dompet & Laporan Seller
- `04-admin-crud.spec.ts` — CRUD Kategori, Kurir, Pengguna, Moderasi, Verifikasi, Pengaturan & Audit Log Admin
- `05-buyer-review-crud.spec.ts` — Alur ulasan & rating pembeli pada pesanan `delivered` hingga tampil di detail produk
- `06-seller-product-filter.spec.ts` — Pengujian kombinasi pencarian nama, kategori, dan rentang harga produk
- `07-product-validation-delete-dialog.spec.ts` — Validasi *real-time* form produk & dialog konfirmasi hapus modal
- `08-completed-modules-crud.spec.ts` — CRUD Varian Produk, Galeri Foto Produk, Tarif Ongkir, & Notifikasi In-App
- `09-pdf-reports.spec.ts` — Verifikasi unduhan 14 dokumen PDF (Laporan Seller, Admin Eksekutif, Invoice, Label Pengiriman)
- `10-excel-reports.spec.ts` — Verifikasi unduhan 11 berkas Excel (`.xlsx`) Laporan Seller & Eksekutif Admin
- `11-charts-and-kpi.spec.ts` — Verifikasi render grafik Chart.js & endpoint auto-refresh KPI 5 menit
- `12-checkout-voucher-escrow.spec.ts` — Verifikasi alur penuh Checkout Voucher -> Selesai -> Settlement Escrow Dompet

### B. Pengujian Feature & Unit (PHPUnit)

```bash
php artisan test
```

Atau jalankan suite spesifik (filter produk, ekspor PDF, ekspor Excel, dan alur bisnis kritis):

```bash
php artisan test --filter="ProductFilterTest|PdfExportTest|ExcelExportTest|CriticalBusinessFlowsTest"
```

---

## Informasi Penulis

| Atribut | Keterangan |
| :--- | :--- |
| **Nama** | Gusti Ema Khalilah |
| **NIM** | `[Isi NIM Mahasiswa]` |
| **Program Studi** | `[Isi Program Studi, mis. Teknik Informatika / Sistem Informasi]` |
| **Email Akademik** | `[Isi Email Akademik, mis. nama@mahasiswa.universitas.ac.id]` *(Git: `gusti.ema2005@gmail.com`)* |

---

## Lisensi

Proyek ini dilisensikan di bawah **MIT License** — lihat berkas [LICENSE](./LICENSE) untuk rincian lengkap.
