# P12 – 01. Identifikasi Risiko

## Risiko: Penyimpanan Data Sensitif yang Tidak Terlindungi

**Kategori risiko:** Penyimpanan sensitif (Sensitive Data Storage).

### 1. Fitur yang Berisiko

Fitur penyimpanan dan pengelolaan data Bean serta Brew Log pada aplikasi Brobean.

Aplikasi menyimpan beberapa informasi pengguna, seperti:
- Nama dan informasi roastery kopi.
- Asal kopi (negara, wilayah, dan farm).
- Variety, process, roast level, dan roast date.
- Harga dan berat kopi.
- Foto kopi yang disimpan dalam bentuk Base64.
- Catatan aktivitas penyeduhan kopi (Brew Log).

Data tersebut disimpan melalui database SQLite pada aplikasi.

### 2. Pemicu Risiko

Risiko dapat muncul ketika:
- Perangkat Android hilang atau dipinjamkan kepada orang lain.
- Database aplikasi dapat diakses oleh pihak yang tidak berwenang.
- File database atau salinan database tersebar tanpa perlindungan.
- Foto Base64 atau data pengguna ikut masuk ke dalam log, backup, atau file yang dibagikan.
- Perangkat telah di-root sehingga perlindungan sandbox aplikasi berpotensi dilewati.

### 3. Data atau Akses yang Terpapar

Apabila penyimpanan tidak memiliki perlindungan yang memadai, data berikut berpotensi terpapar:

| Data | Potensi Paparan |
|---|---|
| Informasi Bean | Nama kopi, roastery, dan asal kopi. |
| Informasi pembelian | Harga dan berat kopi. |
| Foto Bean | Gambar yang disimpan dalam bentuk Base64. |
| Brew Log | Riwayat penyeduhan, metode, parameter, dan rating. |
| Database SQLite | Seluruh data yang tersimpan di dalam database. |

### 4. Dampak Risiko

Pihak yang tidak berwenang dapat membaca atau menyalin data aplikasi. Hal ini dapat mengakibatkan kebocoran informasi pribadi maupun informasi aktivitas pengguna.

### 5. Kesimpulan

Risiko yang diidentifikasi pada aplikasi Brobean adalah penyimpanan data sensitif yang tidak terlindungi dengan baik. Risiko ini berpusat pada database SQLite dan foto Bean yang disimpan oleh aplikasi. Perlindungan akses penyimpanan, pengelolaan backup, dan keamanan data lokal perlu diperhatikan agar informasi pengguna tidak dapat diakses oleh pihak yang tidak berwenang.