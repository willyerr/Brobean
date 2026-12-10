# Dokumentasi Perubahan UI Brobean v1.3 — React Native + Expo

## 1. Ringkasan

Pada versi 1.3, antarmuka mobile Brobean dipindahkan dari pendekatan web yang dibungkus untuk perangkat mobile menjadi aplikasi **React Native dengan Expo**. Tujuannya adalah menyediakan pengalaman yang lebih sesuai untuk penggunaan di ponsel: navigasi tab bawah, komponen native, area sentuh yang nyaman, serta halaman yang disusun khusus untuk layar portrait.

Perubahan ini berfokus pada frontend mobile. Backend Express dan database SQLite yang sudah ada tetap digunakan, sedangkan aplikasi web lama di `apps/web` tetap dipertahankan.

## 2. Teknologi dan struktur aplikasi

Teknologi utama pada aplikasi mobile:

- **React 19** dan **React Native 0.88** untuk membangun antarmuka native.
- **Expo SDK 58** untuk menjalankan dan mengembangkan aplikasi.
- **Expo Router** untuk navigasi berbasis file.
- **TypeScript** untuk tipe data dan pemeriksaan kode.
- **Axios** untuk komunikasi HTTP dengan API Brobean.
- **Expo SQLite** untuk penyimpanan lokal, cache data API, dan resep.
- **React Native Safe Area Context** dan **React Native Screens** untuk dukungan layout layar perangkat.

Struktur direktori utama:

```text
apps/mobile/
├── app/
│   ├── (tabs)/
│   │   ├── _layout.tsx
│   │   ├── index.tsx
│   │   ├── beans.tsx
│   │   ├── brew.tsx
│   │   ├── recipes.tsx
│   │   └── profile.tsx
│   ├── _layout.tsx
│   └── preparations.tsx
└── src/
    ├── api.ts
    ├── db.ts
    ├── theme.ts
    ├── types.ts
    └── components/
        └── ui.tsx
```

## 3. Perubahan navigasi

Aplikasi menggunakan navigasi utama berbentuk **bottom tab** dengan lima menu:

| Menu | Fungsi |
|---|---|
| Home | Ringkasan aktivitas kopi, jumlah bean aktif, jumlah brew log, dan brew terbaru. |
| Beans | Mengelola daftar kopi yang dimiliki, mencari bean, menambahkan bean, dan mengarsipkan bean. |
| Brew | Mencatat aktivitas penyeduhan, memilih bean dan metode, memberi rating, serta menyimpan parameter dan tasting notes. |
| Recipes | Menyimpan resep seduh pribadi, termasuk rasio, dosis kopi, air, suhu, ukuran gilingan, durasi, langkah, dan catatan. |
| Profile | Mengatur alamat API, membuka Preparation Library, dan melihat informasi aplikasi. |

Preparation Library ditempatkan sebagai halaman lanjutan yang dapat dibuka dari menu Profile. Halaman ini menampilkan metode seduh, detail parameter berdasarkan tahap penyeduhan, serta opsi menambah dan mengarsipkan metode custom.

## 4. Dokumentasi halaman dan perubahan UI

### 4.1 Home Dashboard

Home menjadi halaman ringkasan setelah aplikasi dibuka.

Elemen UI:
- Sapaan dan identitas visual Brobean.
- Status koneksi API atau informasi bahwa data cache sedang ditampilkan.
- Kartu utama untuk mengarahkan pengguna membuat Brew Log.
- Ringkasan jumlah bean aktif dan total brew log.
- Daftar maksimal tiga aktivitas brew terbaru.
- Tarik layar ke bawah (*pull-to-refresh*) untuk memuat ulang data.

### 4.2 Bean Library

Halaman Bean Library digunakan untuk melihat dan mengelola kopi.

Elemen dan interaksi:
- Kolom pencarian berdasarkan nama kopi, roastery, atau origin/region.
- Tombol **Add a bean** untuk membuka formulir.
- Kartu bean yang menampilkan nama kopi, roastery, proses, dan informasi origin/variety.
- Aksi **Archive** dengan dialog konfirmasi.
- Formulir bean berisi nama kopi, roastery, origin/region, dan process.
- Validasi bahwa nama kopi dan roastery harus diisi.

Catatan cakupan: pada implementasi UI saat ini, daftar bean menyediakan pencarian, penambahan, dan pengarsipan. Fungsi update bean tersedia pada API client, tetapi alur edit belum ditampilkan sebagai aksi pada halaman ini.

### 4.3 Brew Log

Brew Log menjadi halaman untuk mencatat hasil penyeduhan.

Alur pencatatan:
1. Pengguna memilih bean.
2. Pengguna memilih metode penyeduhan.
3. Parameter untuk metode yang dipilih dimuat dari API.
4. Pengguna memberikan rating satu sampai lima bintang.
5. Pengguna mengisi parameter yang aktif berdasarkan fase **Before brewing**, **During brewing**, dan **After brewing**.
6. Pengguna menambahkan tasting notes.
7. Pengguna menyimpan catatan brew.

Daftar brew menampilkan nomor catatan, rating, nama bean, metode, waktu penyeduhan, dan catatan. Pengguna juga dapat menghapus catatan melalui dialog konfirmasi.

### 4.4 Recipe Library

Recipe Library menyimpan resep seduh secara lokal pada perangkat.

Data yang dapat disimpan:
- Nama resep dan metode seduh.
- Dosis kopi dan jumlah air.
- Rasio kopi terhadap air.
- Grind size.
- Suhu air.
- Durasi seduh.
- Langkah penyeduhan.
- Catatan tambahan.

Pengguna dapat membuat, mengedit, dan menghapus resep. Data resep disimpan menggunakan SQLite lokal dan tidak memerlukan endpoint resep pada backend saat ini.

### 4.5 Profile dan Preparation Library

Halaman Profile berisi:
- Pengaturan **API base URL** untuk menghubungkan aplikasi ke backend.
- Tombol menuju Preparation Library.
- Informasi singkat tentang Brobean.

Preparation Library berisi daftar metode seduh, label built-in/custom, detail parameter per fase, formulir penambahan metode custom, dan aksi pengarsipan metode custom. Parameter ditampilkan dengan penanda aktif/nonaktif.

## 5. Sistem desain dan komponen UI

Tampilan menggunakan tema warna hangat yang terinspirasi dari kopi agar konsisten dengan identitas Brobean.

| Token | Nilai | Penggunaan |
|---|---|---|
| Background | `#F7F4EF` | Latar utama halaman |
| Surface | `#FFFFFF` | Kartu dan input |
| Ink | `#2F2924` | Teks utama |
| Muted | `#8A8178` | Teks sekunder |
| Coffee | `#6D4935` | Tombol utama dan aksen |
| Coffee Dark | `#4C3327` | Kartu hero |
| Accent | `#C77C52` | Aksen terracotta |
| Accent Soft | `#F4E4D8` | Tombol sekunder dan pilihan aktif |
| Line | `#E9E2D9` | Border dan pemisah |
| Danger | `#B85C50` | Aksi berisiko dan pesan error |

Komponen reusable didefinisikan di `src/components/ui.tsx`:

- **Screen** — container halaman dengan latar dan padding konsisten.
- **Heading** — judul dan subtitle halaman.
- **Card** — wadah konten dengan sudut membulat.
- **Button** — tombol utama/sekunder, termasuk status loading dan disabled.
- **Field** — label dan input teks.
- **Pill** — label status atau kategori.

Token warna dan spacing dipusatkan di `src/theme.ts` agar perubahan visual dapat dilakukan secara konsisten.

## 6. Integrasi API dan penyimpanan lokal

Aplikasi mobile tetap menggunakan backend Brobean yang sudah ada. API client berada di `src/api.ts` dan menggunakan Axios.

Endpoint yang digunakan oleh frontend mobile:
- `/beans`
- `/brews`
- `/preparations`
- `/preparations/:id/parameters`

Konfigurasi alamat backend menggunakan environment variable:

```env
EXPO_PUBLIC_API_URL=http://192.168.1.10:3000/api
```

Ganti alamat contoh tersebut dengan alamat backend yang dapat dijangkau perangkat. Pada perangkat fisik, `localhost` mengarah ke perangkat itu sendiri, bukan komputer yang menjalankan backend.

Penyimpanan lokal menggunakan database `brobean-mobile.db` melalui Expo SQLite:
- Tabel `cache` menyimpan hasil GET API agar data yang pernah dimuat masih dapat ditampilkan ketika API tidak tersedia.
- Tabel `recipes` menyimpan resep pengguna secara lokal.

**Batasan offline:** cache mendukung pembacaan data yang pernah berhasil dimuat. Operasi tulis seperti membuat bean atau brew tetap membutuhkan koneksi ke API. Implementasi ini belum memiliki antrean sinkronisasi perubahan ketika perangkat kembali online.

## 7. Menjalankan aplikasi untuk pengembangan

Dari root repository:

```powershell
npm install
npm run dev:api
```

Pada terminal lain:

```powershell
cd apps/mobile
Copy-Item .env.example .env
```

Atur `EXPO_PUBLIC_API_URL` di file `.env`, lalu jalankan:

```powershell
npx expo start
```

Pindai QR code menggunakan Expo Go. Untuk pemeriksaan tipe TypeScript:

```powershell
npm run typecheck
```

Untuk jaringan berbeda, perangkat dan komputer tidak selalu dapat saling mengakses melalui IP lokal. Gunakan konfigurasi jaringan/tunnel pengembangan yang aman dan pastikan URL API dapat dijangkau dari ponsel.

## 8. Verifikasi dan batasan versi

Pemeriksaan yang telah dilakukan selama proses migrasi:
- Pemeriksaan TypeScript menggunakan `npm run typecheck`.
- Export bundle Android menggunakan Expo.
- Pengujian koneksi endpoint API dari lingkungan pengembangan.

Sebelum rilis publik, lakukan pengujian ulang pada perangkat Android fisik untuk seluruh alur Home, Bean Library, Brew Log, Recipe Library, Profile, dan Preparation Library.

Fitur yang belum boleh dianggap selesai berdasarkan UI versi ini:
- Pemilihan foto bean melalui galeri/kamera belum tersedia pada layar Bean Library.
- Alur edit bean belum tersedia pada UI, walaupun fungsi update tersedia di API client.
- Offline mutation queue dan sinkronisasi otomatis belum tersedia.
- Recipe Library masih menggunakan penyimpanan lokal perangkat, belum tersinkron ke backend.

## 9. Ringkasan perubahan v1.3

Versi 1.3 memperkenalkan fondasi aplikasi mobile native Brobean menggunakan React Native dan Expo. Perubahan utama berada pada navigasi, struktur halaman, komponen UI reusable, tema visual, integrasi API, serta penyimpanan lokal menggunakan Expo SQLite. Backend dan aplikasi web lama tetap dipertahankan sehingga migrasi mobile dapat dikembangkan tanpa menghapus jalur aplikasi web yang sudah ada.
