# GARASI Ready Deploy V8

Prototype static front-end GARASI untuk presentasi Management dan uji flow end-to-end marketplace mobil bekas.

## Pembaruan V8

- Menambahkan menu **Mobil Diajukan** di area akun/profil.
- Pengajuan kredit yang sudah dikirim dari order form otomatis tercatat ke `localStorage` dan muncul di menu **Mobil Diajukan**.
- Setiap pengajuan memiliki nomor referensi, status masuk ke Sinarmas Multifinance, ringkasan TDP, angsuran, tenor, dealer, dan timeline status.
- Modal sukses setelah kirim pengajuan kini menyediakan CTA **Lihat Mobil Diajukan** dan **Lanjut di SIMETRIS**.
- Detail pengajuan dapat dibuka dari list Mobil Diajukan.

## Cara menjalankan

1. Extract ZIP.
2. Buka `index.html` langsung di browser atau lewat Live Server VS Code.
3. Login/daftar terlebih dahulu.
4. Buka detail mobil → lanjut pengajuan → submit pengajuan.
5. Masuk ke Akun Saya → **Mobil Diajukan**.

## Deploy

Folder ini bisa langsung di-upload ke Vercel, Netlify, GitHub Pages, atau static hosting lain.


## Update V8
- Modal akhir setelah submit pengajuan tetap menampilkan informasi bahwa user harus lanjut ke aplikasi SIMETRIS untuk verifikasi data.
- CTA Lanjut di SIMETRIS kini membuka panduan lengkap berisi langkah download, login, dan lengkapi dokumen.
- Informasi yang sama juga muncul dari menu Mobil Diajukan dan Detail Pengajuan.
