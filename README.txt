MENGENAL KOTA DEPOK — PORTAL EDUKASI & INFORMASI (SPA)
=======================================================

STRUKTUR PROJECT
depok-website/
  app.py
  requirements.txt
  README.txt
  templates/
    index.html
  static/
    css/style.css
    js/script.js
    images/             (aset foto lokal Kota Depok & ilustrasi editorial)

MENU & HALAMAN SPA (8 KATEGORI)
1. Beranda              (/)
2. Sejarah Depok        (/sejarah)
3. Profil Kota          (/profil)
4. Wisata               (/wisata)
5. Kuliner              (/kuliner)
6. Pendidikan & Masyarakat (/pendidikan)
7. Galeri               (/galeri)
8. Jelajahi Peta        (/peta)

CARA MENJALANKAN (Windows / VS Code)
1. Ekstrak folder depok-website.
2. Buka folder tersebut di VS Code.
3. Buka Terminal > New Terminal.
4. Buat virtual environment (opsional tetapi disarankan):
   py -m venv .venv
5. Aktifkan:
   PowerShell: .venv\Scripts\Activate.ps1
   CMD:        .venv\Scripts\activate.bat
6. Instal Flask:
   py -m pip install -r requirements.txt
7. Jalankan:
   py app.py
8. Buka browser ke:
   http://127.0.0.1:5000

FITUR UTAMA
- Navigasi SPA tanpa reload menggunakan History API (pushState & popstate), mendukung tombol Back dan Forward browser.
- Pengelolaan gambar terpusat melalui JavaScript (imageData) dengan lazy loading dan fallback otomatis.
- Halaman Wisata dilengkapi pencarian, filter kategori, dan modal detail destinasi.
- Halaman Galeri dilengkapi filter kategori dan lightbox dengan navigasi foto Sebelumnya & Berikutnya.
- Halaman Jelajahi Peta dilengkapi Google Maps Embed, pencarian lokasi, tombol lokasi populer, dan koordinat Kota Depok.
