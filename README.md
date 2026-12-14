# Portfolio Website — Purwantiningrum

Web portofolio dibuat dengan **React 18 + Vite + Tailwind CSS (JavaScript)**.
Isi dan gambar diambil dari file `porto_arum.pdf`.

## Menjalankan

Butuh Node.js 18 atau lebih baru.

```bash
npm install
npm run dev        # buka http://localhost:5173
npm run build      # hasil build ada di folder dist/
npm run preview    # coba hasil build secara lokal
```

## Mengedit isi

Semua teks ada di satu file: **`src/data/content.js`**

- `profile`   : nama, kontak, foto
- `about`     : paragraf perkenalan
- `education` : riwayat pendidikan
- `skills`    : kartu keahlian
- `tools`     : software yang dipakai
- `projects`  : daftar proyek (tambah objek baru untuk menambah proyek)

Gambar ada di `public/images/`. Untuk proyek baru, simpan gambar di sana lalu tulis
`image: 'images/nama-file.jpg'`.

Warna dan font bisa diubah di `tailwind.config.js` (bagian `brand`).

## Struktur

```
src/
  components/   Navbar, Hero, About, Education, Skills, Projects, Contact, Footer
  data/         content.js
  hooks/        useReveal.jsx (animasi saat scroll)
public/images/  foto dan gambar proyek
```

## Deploy

Isi folder `dist/` setelah `npm run build` bisa diunggah ke Netlify, Vercel,
Cloudflare Pages, atau GitHub Pages (`base` sudah diatur `./`).
