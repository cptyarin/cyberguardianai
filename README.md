# CyberGuardian AI

CyberGuardian AI adalah MVP website responsif untuk membantu pengguna internet mengecek indikator risiko pada tautan, screenshot, dan situasi transaksi online.

Dokumen laporan lengkap tersedia di [LAPORAN_CYBERGUARDIAN_AI.md](LAPORAN_CYBERGUARDIAN_AI.md).

## Fitur

- Analisis URL tanpa membuka tautan berbahaya
- 32 pertanyaan kuesioner keamanan dengan contoh dan ilustrasi unik
- Perhitungan skor risiko dan kategori hasil
- Penjelasan indikator dan rekomendasi tindakan
- Unggah serta pratinjau screenshot JPG/PNG
- OCR screenshot melalui Tesseract.js di browser
- Fallback pemeriksaan apabila OCR tidak tersedia
- Autentikasi demo lokal untuk antarmuka MVP
- Riwayat pemeriksaan melalui `localStorage`
- Tampilan responsif untuk desktop dan perangkat seluler

## Menjalankan Lokal

Website dapat dijalankan dengan server statis:

```powershell
python -m http.server 4173
```

Kemudian buka `http://127.0.0.1:4173/`.

Atau buka [index.html](index.html) langsung di browser. Penggunaan server lokal direkomendasikan agar seluruh fitur berjalan konsisten.

## Struktur File

```text
index.html  - Struktur halaman dan komponen antarmuka
styles.css  - Desain responsif dan gaya komponen
script.js   - Analisis URL, kuesioner, OCR, autentikasi demo, dan riwayat
README.md   - Dokumentasi proyek
.gitignore  - File dan folder yang tidak disertakan ke Git
```

## Deployment GitHub Pages

1. Buat repository baru di GitHub.
2. Jalankan perintah berikut dari folder proyek:

```powershell
git remote add origin https://github.com/NAMA-PENGGUNA/NAMA-REPOSITORY.git
git branch -M main
git push -u origin main
```

3. Buka **Settings > Pages** pada repository.
4. Pada **Build and deployment**, pilih **Deploy from a branch**.
5. Pilih branch `main` dan folder `/ (root)`, lalu simpan.

## Catatan Keamanan

- Hasil merupakan indikasi risiko, bukan jaminan bahwa website aman atau berbahaya.
- Analisis URL tidak membuka atau mengunjungi website.
- OCR diproses oleh Tesseract.js di browser.
- Autentikasi yang tersedia pada MVP bersifat demo lokal dan tidak boleh digunakan untuk password nyata.
- Versi produksi membutuhkan backend, penyimpanan database, autentikasi aman, dan perlindungan API.
