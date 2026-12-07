# Toko Silent Majority

Aplikasi katalog produk berbasis React dan Fake Store API. Pengunjung dapat melihat produk dan kategori, sementara pengguna yang berhasil login dapat membuka halaman Kelola Produk.

## Fitur

- Beranda menampilkan hero dan section **Produk Favorit** berisi tiga produk dengan rating tertinggi.
- Halaman Produk menampilkan kartu kategori sebagai filter langsung; pilihan **Semua kategori** mengembalikan seluruh produk tanpa membuka halaman baru.
- Daftar produk memiliki pagination berdasarkan hasil filter. Rating dan jumlah ulasan tampil pada kartu produk.
- Halaman detail produk; ID produk yang tidak ditemukan diarahkan ke halaman Not Found.
- Produk dapat dilihat menurut kategori tanpa login.
- Form login memverifikasi username dan password melalui Fake Store API.
- Halaman Kelola Produk menyediakan simulasi tambah, ubah, dan hapus produk, serta fallback gambar jika URL gambar gagal dimuat.
- Layout responsif dengan Tailwind CSS.

## Teknologi

- React 19 dan React DOM 19
- React Router DOM 7
- Tailwind CSS 4 dengan Vite
- Vite 8
- Oxlint

## Menjalankan aplikasi

Dari folder `deployment-frontend`, jalankan:

```bash
npm install
npm run dev
```

Buka URL lokal yang ditampilkan Vite. Perintah tambahan:

```bash
npm run build
npm run preview
npm run lint
```

## Deployment ke Netlify

Gunakan konfigurasi berikut pada pengaturan build Netlify:

| Pengaturan | Nilai |
| --- | --- |
| App name | `fian-dibimbing-day35.netlify.app` |
| Branch to publish | `main` |
| Base directory | `deployment-frontend` |
| Build command | `npm run build` |
| Publish directory | `dist` |

Catatan: konfigurasi di atas mengasumsikan file proyek berada di direktori root repository. Saat ini `package.json` dan aplikasi berada di `deployment-frontend`, jadi sesuaikan base directory ke `deployment-frontend` jika deployment dijalankan langsung dari struktur repository ini.

## Halaman dan akses

| Halaman | Path | Akses |
| --- | --- | --- |
| Beranda dan Produk Favorit | `/` | Publik |
| Daftar produk dan filter kategori | `/products` | Publik |
| Detail produk | `/products/:id` | Publik |
| Produk berdasarkan kategori | `/categories/:category` | Publik |
| Login | `/login` | Publik |
| Kelola Produk | `/manage-products` | Perlu login |

Pada halaman `/products`, memilih kartu kategori langsung memfilter daftar produk di bawahnya. Pilihan **Semua kategori** menampilkan kembali seluruh produk. Tidak ada navigasi ke halaman baru saat filter dipilih. Path `/categories` lama mengarahkan pengunjung ke Beranda, sedangkan `/categories/:category` tetap tersedia untuk akses langsung. Jika pengunjung belum login dan membuka `/manage-products`, aplikasi mengarahkannya ke halaman login, lalu kembali ke halaman asal setelah login berhasil.

## Login dengan Fake Store API

Login mengirim kredensial yang dimasukkan pengguna ke endpoint `POST https://fakestoreapi.com/auth/login`. Aplikasi tidak menyimpan username atau password di source code dan tidak menyimpan password setelah login. Saat login berhasil, API mengembalikan token; aplikasi menyimpan token dan username di `localStorage` agar sesi tetap tersedia setelah refresh. Logout menghapus data sesi tersebut.

Gunakan pasangan `username` dan `password` milik salah satu user contoh yang disediakan API. Daftar user dapat dilihat di [Fake Store API Users](https://fakestoreapi.com/users); gunakan nilai `username` dan `password` dari record user yang sama. Jangan menaruh kredensial tersebut di source code atau commit ke repository.

Fake Store API hanya mengembalikan token dan tidak memberikan role admin/buyer. Karena itu, aplikasi memperlakukan setiap login yang berhasil sebagai pengguna terautentikasi dan mengizinkannya membuka Kelola Produk. Pembatasan route ini hanya di sisi frontend, bukan sistem otorisasi yang aman untuk produksi.

## Endpoint yang digunakan

| Method | Endpoint | Kegunaan |
| --- | --- | --- |
| `GET` | `/products` | Mengambil daftar produk awal |
| `GET` | `/products/:id` | Mengambil detail produk |
| `GET` | `/products/categories` | Mengambil daftar kategori |
| `GET` | `/products/category/:category` | Mengambil produk dalam kategori |
| `POST` | `/auth/login` | Memverifikasi kredensial dan memperoleh token |
| `POST` | `/products` | Simulasi menambah produk |
| `PATCH` | `/products/:id` | Simulasi mengubah produk |
| `DELETE` | `/products/:id` | Simulasi menghapus produk |

Halaman Produk mengambil daftar produk dan kategori dari API, lalu memfilter kategori dan membagi hasilnya ke beberapa halaman di browser. Pagination menggunakan seluruh data yang sudah dimuat; perpindahan halaman tidak membuat request API baru. Fake Store API menyediakan parameter `limit`, tetapi tidak menyediakan parameter `page` atau `offset` untuk mengambil satu halaman tertentu.

Operasi tambah, ubah, dan hapus pada Fake Store API bersifat simulasi dan tidak tersimpan permanen di server. Perubahan dapat terlihat di aplikasi sampai data dimuat ulang, lalu kembali ke data API. Untuk penyimpanan permanen dibutuhkan backend atau layanan data yang mendukung perubahan persisten.

## Repository

[GitHub: fianzala/assignment_day35](https://github.com/fianzala/assignment_day35.git)
