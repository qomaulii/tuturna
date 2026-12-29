# TUTURNA

Website latihan bicara berbahasa Indonesia. User memilih kategori dan durasi, mengocok kartu, bersiap, lalu bicara. Tanpa login, dan rekaman suara tetap di browser user.

Dibuat dengan React, TypeScript, dan Vite.

## Menjalankan di VS Code

1. Pasang [Node.js](https://nodejs.org) versi LTS (minimal 22.12).
2. Ekstrak ZIP, lalu di VS Code pilih **File > Open Folder** dan buka folder `tuturna`.
3. Buka **Terminal > New Terminal**, lalu jalankan:

   ```bash
   npm install
   npm run dev
   ```

4. Buka alamat yang muncul, biasanya `http://localhost:5173`. Tekan `Ctrl + C` di terminal untuk berhenti.

`npm install` cukup sekali. Setelah itu, setiap file yang kamu simpan langsung terlihat di browser.

Kalau PowerShell menolak menjalankan `npm`, pilih **Command Prompt** dari tanda panah di samping `+` pada panel terminal.

## Memperbarui dari ZIP baru

Ekstrak ZIP baru, salin semua isi folder `tuturna` yang baru ke folder `tuturna` yang lama, lalu pilih **Replace the files in the destination**. Jangan hapus folder yang lama, karena `node_modules` (hasil install) dan `.git` (riwayat GitHub) ada di dalamnya. File yang kamu edit sendiri akan ikut tertimpa, jadi simpan dulu salinannya.

## Yang sering diubah

| Mau mengubah | Buka |
|---|---|
| Logo | timpa `src/assets/logo.svg` |
| Ikon tab browser | timpa `public/favicon.svg` |
| Ikon di layar utama HP | timpa `public/apple-touch-icon.png`, `public/icon-192.png`, dan `public/icon-512.png` |
| Maskot | `src/assets/maskot-*.webp` (yang `-diam` untuk user yang mematikan animasi) |
| Topik dan kategori | `src/data/topik.ts` |
| Durasi, ucapan hangat, checklist, pesan izin mikrofon | `src/data/isi.ts` |
| Halaman Tentang | `src/layar/Tentang.tsx` |
| Ajakan di layar pertama | `src/layar/Pilih.tsx` |
| Gelombang header | `src/components/Hiasan.tsx` |
| Warna dan font | bagian `:root` di `src/style.css` |

## Isi folder

- `src/App.tsx`: menyimpan data bersama dan menentukan layar yang tampil
- `src/layar/`: satu file untuk tiap layar
- `src/components/`: bagian yang dipakai ulang, seperti logo, maskot, dan pemutar rekaman
- `src/hooks/`: logika timer dan rekaman
- `src/data/`: isi website

## Menyimpan ke GitHub

Buat repo kosong di GitHub, lalu jalankan di terminal (ganti alamatnya dengan alamat repomu):

```bash
git init
git add .
git commit -m "Versi pertama TUTURNA"
git branch -M main
git remote add origin https://github.com/USERNAME/tuturna.git
git push -u origin main
```

## Perintah lain

- `npm run build`: membuat versi siap online di folder `dist`
- `npm run lint`: memeriksa kesalahan umum di kode
