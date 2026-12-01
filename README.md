# Saku — Money Manager PWA

Aplikasi keuangan mobile berbahasa Indonesia. Buka https://bintangtsharvey-commits.github.io/saku-money-manager/.

Fitur: pemasukan/pengeluaran, edit transaksi, pencarian dan filter bulan/jenis, anggaran bulanan, laporan kategori, sembunyikan nominal, ekspor dan pemulihan cadangan JSON. Penyimpanan memakai kunci saku-v1 yang sama agar data versi sebelumnya tetap tersedia.

## PWA
- Manifest standalone dengan ikon 192, 512, maskable, Apple touch icon, dan shortcut.
- Service worker menyimpan halaman, kode, dan semua ikon untuk penggunaan offline setelah pemuatan pertama berhasil.
- Pembaruan versi ditawarkan melalui banner. Catatan pengguna disimpan terpisah dari cache aplikasi.
- Pasang melalui tombol Pasang app pada browser yang mendukung; Safari iOS melalui Bagikan > Tambahkan ke Layar Utama.
- Seluruh data tetap lokal di browser/perangkat; tidak ada akun, cloud sync, atau koneksi rekening bank. Menghapus data browser dapat menghapus catatan. Ekspor cadangan secara berkala.

## Pengembangan
Tanpa dependensi build. Sajikan direktori ini melalui localhost atau HTTPS. GitHub Pages menggunakan main / root. Ketika memperbarui file aplikasi, naikkan nama CACHE di sw.js agar pengguna lama menerima versi baru. Tidak menggunakan library, font, atau aset eksternal saat runtime.

## Visual
Ikon aplikasi dan delapan ikon utama dibuat dengan ImageGen bawaan. Kontrol kecil dan ikon kategori menggunakan SVG buatan lokal agar jelas pada ukuran kecil. Ikon PNG dioptimalkan untuk penggunaan mobile.
