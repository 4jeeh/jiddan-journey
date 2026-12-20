<div align="center">

<img src="favicon.svg" width="64" alt="Monogram Jiddan Journey" />

<h1>Jiddan Journey</h1>

<p>
  Situs profil personal, portofolio proyek pilihan (Satlab dan Inkflow), serta jurnal cerita, kuliner, dan destinasi Bekasi karya Jiddan Ibnu Ali.
</p>

<p>
  <a href="index.html"><img src="https://img.shields.io/badge/HTML5-4_Halaman-244C40?style=flat-square&logo=html5&logoColor=white" alt="HTML5 4 Halaman" /></a>
  <a href="css/site.css"><img src="https://img.shields.io/badge/CSS3-Editorial_Layout-1572B6?style=flat-square&logo=css3&logoColor=white" alt="CSS3 Editorial Layout" /></a>
  <a href="site.js"><img src="https://img.shields.io/badge/JavaScript-Vanilla-F7DF1E?style=flat-square&logo=javascript&logoColor=141414" alt="Vanilla JavaScript" /></a>
  <a href="#pemeriksaan-lokal"><img src="https://img.shields.io/badge/Tes-Lint_%2B_Node_%2B_Axe-16A34A?style=flat-square" alt="Lint, tes struktur, dan browser axe lulus" /></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/Lisensi-MIT-15803D?style=flat-square" alt="Lisensi MIT" /></a>
</p>

<p>
  <a href="#isi-situs">Isi Situs</a> &middot;
  <a href="#menjalankan-situs">Instalasi</a> &middot;
  <a href="#pemeriksaan-lokal">Pemeriksaan</a> &middot;
  <a href="#hosting-statis">Hosting</a> &middot;
  <a href="#sumber-dan-lisensi">Lisensi</a>
</p>

</div>

![Beranda dengan potret Jiddan dan tautan ke proyek serta cerita Bekasi](docs/beranda.jpg)

[Lihat tampilan ponsel](docs/ponsel.jpg)

## Isi situs

| Halaman | Isi |
| --- | --- |
| [Beranda](index.html) | Perjalanan sekolah, moto, Satlab, Inkflow, dan kontak. |
| [Cerita Bekasi](profile.html) | Cerita di balik julukan “Planet Bekasi”, sejarah Kota Patriot, dan letak kota. |
| [Kuliner](food.html) | Sayur gabus pucung, kue dongkal, kue rangi, dan sop janda. |
| [Destinasi](destination.html) | Summarecon, Harapan Indah, Galaxy, dan Kranji dalam empat foto. |

## Menjalankan situs

Buka `index.html` langsung atau jalankan server lokal dari direktori proyek.

```sh
python -m http.server 8090 --bind 127.0.0.1
```

Buka [beranda lokal](http://127.0.0.1:8090/). Situs memakai empat berkas HTML statis. Semua gambar, huruf, CSS, dan JavaScript tersedia secara lokal. Tidak ada tahap kompilasi.

- `css/site.css` mengatur warna, tipografi, navigasi, fokus, dan gerak. Tata letak beranda ada di `css/home.css`, sedangkan ketiga tulisan Bekasi berbagi `css/journal.css`.
- `site.js` menangani menu ringkas dan dialog pratinjau proyek. Saat JavaScript mati, tautan navigasi tetap terlihat dan tangkapan layar bisa dibuka langsung. Tekan Esc untuk menutup menu atau dialog.
- `images/` berisi turunan WebP, pratinjau sosial 1200 × 630, dan lisensi tangkapan layar. Saat menambah foto, pertahankan berkas asal, orientasi, dan rasio. Sertakan dimensi, teks alternatif, dan ukuran sumber responsif.
- Tautan ke `#biodata`, `#bekasi`, `#socialmedia`, serta ketiga fragmen lama di `profile.html` tetap berlaku. Ubah navigasi bersama di keempat berkas bila tujuan berubah.

## Pemeriksaan lokal

Alat uji memakai Node.js 22.22.2+, 24.15+ atau 26+ dan Chrome terpasang. Hanya pengujian yang memerlukan paket npm. Di PowerShell, gunakan perintah berikut.

```powershell
npm.cmd ci
npm.cmd run lint
npm.cmd test
npm.cmd run test:browser
```

Pada Linux atau macOS gunakan `npm`. Untuk pengujian Edge di PowerShell, atur `$env:BROWSER_CHANNEL = 'msedge'` sebelum menjalankan `npm.cmd run test:browser`.

Lint memeriksa HTML, CSS, dan JavaScript. Tes struktur memeriksa nama berkas, fragmen, metadata, dan aset gambar. Tes browser menjalankan server sementara di bawah jalur `/jiddan-journey/`, lalu menguji enam lebar layar dari 320 sampai 1440 piksel, navigasi tanpa JavaScript, menu, tautan, dialog, keyboard, preferensi gerak, dan aturan aksesibilitas axe. Pemeriksaan otomatis tetap perlu dilengkapi peninjauan visual dan uji pembaca layar.

## Hosting statis

Struktur relatif mendukung situs di subdirektori seperti GitHub Pages. Untuk menyajikan situs, gunakan keempat berkas HTML, `site.js`, `favicon.svg`, `css/`, `fonts/`, dan `images/`. Folder `node_modules/` tidak diperlukan.

Alamat publik belum ditetapkan. Setelah alamat final diketahui, gunakan URL absolut untuk `og:image`, `og:url` dan canonical tiap halaman, lalu buat sitemap dengan alamat yang sama. Untuk situs di subdirektori, aturan `robots.txt` dikelola di akar domain. Uji pratinjau sosial di alamat publik sebelum membagikan tautan.

## Sumber dan lisensi

Kode situs menggunakan [lisensi MIT](LICENSE). Young Serif dan Source Serif 4 menggunakan SIL Open Font License. Salinan lisensi ada di [Young Serif](fonts/young-serif-OFL.txt) dan [Source Serif 4](fonts/source-serif-4-OFL.txt).

- [Satlab](https://github.com/4jeeh/satlab) dan [Inkflow](https://github.com/4jeeh/inkflow) memakai tangkapan layar dokumentasi publik yang dikonversi ke WebP. [Sumber Satlab](https://github.com/4jeeh/satlab/blob/1b0d8a4e4be160213c330851235356494c1989fe/docs/preview-desktop.jpg) dan [lisensinya](images/satlab-LICENSE.txt). [Sumber Inkflow](https://github.com/4jeeh/inkflow/blob/30d22802ee1c94b50e3196d454f711383dc30aea/docs/preview-dashboard.jpg) dan [lisensinya](images/inkflow-LICENSE.txt). Angka pada tampilan Inkflow adalah data demo.
- [Halte Pasar Modern Harapan Indah](https://commons.wikimedia.org/wiki/File:Full_Perspective_of_Pasar_Modern_Harapan_Indah_Transjakarta_stop,_2023.jpg) oleh Fikri RA dan [Stasiun Kranji](https://commons.wikimedia.org/wiki/File:Stasiun_Kranji_2024.jpg) oleh FikriAkbar10. Keduanya disajikan dengan penyesuaian ukuran dan format di bawah [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/).
- Foto lain berasal dari arsip situs. Informasi pembuat dan lisensi sebagian foto belum tercantum di arsip. Periksa asal dan izin foto sebelum menggunakannya di luar proyek ini.
- Riwayat nama Bekasi merujuk pada [Dinas Pendidikan Kota Bekasi](https://disdik.bekasikota.go.id/halaman/detail/sejarah-pembentukan). Penjelasan “Planet Bekasi” ditulis dari sudut pandang pribadi.
