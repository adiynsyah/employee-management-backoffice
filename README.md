# Employee Backoffice

Aplikasi Angular untuk mengelola data karyawan: login, melihat daftar, mencari, menambah, dan melihat detail karyawan, semuanya berjalan di browser tanpa backend.

## Tampilan

| Login                                               | Employee List                                              |
| --------------------------------------------------- | ---------------------------------------------------------- |
| ![Halaman Login di desktop](docs/login-desktop.png) | ![Halaman Employee List di desktop](docs/list-desktop.png) |

| Add Employee                                             | Employee Detail                                                |
| -------------------------------------------------------- | -------------------------------------------------------------- |
| ![Halaman Add Employee di desktop](docs/add-desktop.png) | ![Halaman Employee Detail di desktop](docs/detail-desktop.png) |

Tampilan ponsel (lebar 375 px):

<p>
  <img src="docs/list-phone.png" alt="Halaman Employee List di ponsel" width="280" />
  <img src="docs/detail-phone.png" alt="Halaman Employee Detail di ponsel" width="280" />
</p>

## Environment

| Alat       | Versi   |
| ---------- | ------- |
| Node.js    | 24.21.0 |
| npm        | 11.19.0 |
| Angular    | 22.3    |
| TypeScript | 6.0     |

Angular 22.3 membutuhkan Node.js 22.22.3, 24.15, atau 26 ke atas.

## Cara menjalankan

```bash
npm install
npm start
```

Lalu buka `http://localhost:4200`.

### Akun demo

| Username | Password   |
| -------- | ---------- |
| `admin`  | `admin123` |

### Perintah lain

```bash
npm run build   # build production ke folder dist/
npm test        # unit test dengan Vitest, tekan q untuk keluar
```

## Fitur

### Login

- Form username dan password dengan pesan validasi untuk field kosong dan akun yang salah.
- Setelah login, pengguna diarahkan ke Employee List. Halaman lain tidak bisa dibuka sebelum login.
- Sesi disimpan di `sessionStorage`, jadi tetap login saat halaman di-refresh dan keluar saat tab ditutup.

### Employee List

- 120 data karyawan contoh.
- Search dengan aturan AND: nama, group (dropdown dengan search), dan status.
- Sorting per kolom: name, email, group, status, dan basic salary. Di ponsel lewat pilihan "Sort by".
- Paging dengan pilihan 10, 25, 50, atau 100 data per halaman.
- Search, sort, dan halaman tersimpan di URL, jadi tidak hilang setelah membuka Detail atau Add.
- Tombol edit memunculkan notifikasi kuning, dan tombol delete memunculkan notifikasi merah.
- Di desktop dan tablet tampil sebagai tabel, di ponsel sebagai daftar kartu.

### Add Employee

- Semua field wajib diisi: username, email, first name, last name, birth date, group, status, basic salary, dan description.
- Username tidak boleh sama dengan karyawan lain, dan email harus berformat `nama@domain.com`.
- Birth date memakai date picker, dengan format `dd/mm/yyyy`, dan tidak boleh melebihi hari ini.
- Group memakai dropdown dengan kolom search di atas dan 10 pilihan.
- Basic salary hanya menerima angka.
- Kartu ID di samping form ikut berubah saat form diisi.
- Save menyimpan data dan kembali ke List. Cancel kembali ke List tanpa menghapus search sebelumnya.

### Employee Detail

- Menampilkan semua atribut karyawan dalam bentuk kartu ID dan tabel data.
- Gaji tampil dengan format `Rp. 12.500.000,00`, dan tanggal dengan format Indonesia.
- Tombol OK kembali ke List dengan search yang sama seperti sebelumnya.

## Struktur folder

```text
src/
  app/
    core/            login dan guard, layout header, format tanggal, transisi halaman
    features/
      login/         halaman Login
      employees/
        data/        model, data contoh, store, dan fungsi search/sort/paging
        list/        halaman Employee List, tabel, kartu ponsel, dan filter
        add/         halaman Add Employee dan aturan validasi form
        detail/      halaman Employee Detail
    shared/
      pipes/         format rupiah
      ui/            komponen tampilan: kartu ID, paginator, dropdown, notifikasi, dll.
  styles/            token warna, style dasar, input, dan tombol
docs/                screenshot untuk README
```

## Tambahan

- `description` dibuat sebagai teks, walau soal menulis tipenya datetime.
- `birthDate` diisi tanggal saja tanpa jam, dan `basicSalary` diisi rupiah bulat tanpa sen.
- `status` berisi Permanent, Contract, Probation, dan Inactive.
- Employee baru disimpan di `localStorage`, jadi tetap ada setelah halaman di-refresh.
- Edit dan delete hanya menampilkan notifikasi, sesuai soal.
