# HaloGold FE

Aplikasi web sederhana investasi emas digital, dibuat untuk Technical Test Front End Web Developer berdasarkan BRD Proyek Pengembangan Aplikasi HaloGold.

## Cara Menjalankan

```bash
npm install
npm run dev
```

Buka [http://localhost:3000](http://localhost:3000) di browser. Aplikasi otomatis mengarahkan ke halaman `/login`.

Build production:

```bash
npm run build
npm run start
```

Jalankan unit test:

```bash
npm run test
```

## Halaman

- **`/login`** — Form email & password dengan validasi (format email; password minimal 8 karakter, wajib kombinasi huruf besar+kecil, angka, dan simbol — ada indikator kekuatan password & tombol show/hide). Tombol Login tidak melakukan autentikasi sungguhan, hanya menyimpan sesi lokal lalu mengarahkan ke Dashboard.
- **`/dashboard`** — Menampilkan nama pengguna, saldo emas (gram + estimasi Rupiah), harga emas hari ini (+ sparkline tren 7 hari), tombol "Beli Emas", dan 5 transaksi terakhir dengan link "Lihat semua" ke halaman riwayat.
- **`/beli-emas`** — Toggle input **Rupiah atau Gram**; nilai satunya terhitung otomatis dari harga emas berjalan (nominal → gram atau sebaliknya). Tombol Konfirmasi menampilkan notifikasi toast "Transaksi Berhasil" dan menambah saldo + riwayat transaksi.
- **`/riwayat`** — Halaman tambahan (di luar 3 halaman wajib) menampilkan seluruh riwayat transaksi dengan pagination.

## Tech Stack

- **Next.js 16** (App Router) + TypeScript
- **Tailwind CSS v4** + **shadcn/ui** (Card, Button, Badge, Avatar, Separator, Input, Label, Sonner) — mengikuti referensi desain branding HaloGold, tema warna monokrom (neutral)
- **State management**: React Context API (`src/lib/app-store.tsx`) yang di-persist ke `localStorage` — sengaja tidak pakai Redux/Zustand karena kebutuhan state (sesi login, saldo, riwayat transaksi) masih sederhana
- **Testing**: Vitest, unit test untuk logic murni (kalkulasi Rupiah⇄gram, derivasi saldo, validasi state, password strength, format tampilan) memakai data dummy yang sama dengan aplikasi

## Struktur Project

```
src/
  app/
    (app)/                    # route group berpassword-guard, semua share 1 layout (Navbar + shell)
      layout.tsx               # cek auth (useRequireAuth) + render Navbar sekali buat 3 halaman di bawah
      dashboard/                 # halaman dashboard
      beli-emas/                  # halaman beli emas
      riwayat/                     # halaman riwayat transaksi (pagination)
    login/                    # halaman login (di luar route group, tidak butuh Navbar/guard)
    layout.tsx                # root layout, membungkus AppProvider + Toaster
    icon.svg                  # favicon (mark HaloGold, mono)
  components/
    ui/                       # komponen shadcn/ui
    navbar.tsx                 # navbar dengan avatar & logout
    logo.tsx                    # logo HaloGold
    transaction-list.tsx         # daftar transaksi, dipakai di dashboard & riwayat
    sparkline.tsx                 # grafik tren harga emas (SVG, tanpa library chart)
    password-strength-meter.tsx    # indikator kekuatan password di halaman login
  lib/
    __tests__/                # semua unit test, terpisah dari source
      app-store.test.ts
      gold-calc.test.ts
      password-strength.test.ts
      format.test.ts
    app-store.tsx             # state global (Context API) + persist localStorage
    use-require-auth.ts         # hook redirect ke /login kalau belum login, dipakai (app)/layout.tsx
    gold-calc.ts                  # pure function kalkulasi Rupiah⇄gram, dipakai halaman Beli Emas
    dummy-data.ts                   # data dummy: harga emas, tren harga, transaksi awal
    password-strength.ts              # aturan & scoring kekuatan password
    format.ts                           # helper format Rupiah/gram/tanggal
    types.ts                             # tipe data Transaction
vitest.config.ts             # config Vitest (alias @/ ke src/)
```

Route group `(app)/` tidak mengubah URL — `/dashboard`, `/beli-emas`, `/riwayat` tetap sama, cuma dipakai buat berbagi 1 layout tanpa duplikasi Navbar/auth-guard di tiap halaman.

## Testing

Unit test dengan Vitest di `src/lib/__tests__/`, fokus ke logic murni (bukan render komponen) supaya cepat dan nggak butuh setup DOM:

- `format.test.ts` — format Rupiah, gram, tanggal
- `gold-calc.test.ts` — kalkulasi konversi Rupiah⇄gram (dites pakai `GOLD_PRICE_PER_GRAM` dari dummy data)
- `password-strength.test.ts` — scoring & hint kekuatan password
- `app-store.test.ts` — derivasi saldo dari daftar transaksi (dites pakai `INITIAL_TRANSACTIONS` dummy), sort transaksi berdasarkan tanggal, validasi state (nolak data korup/NaN), derive nama dari email

## Data Dummy

Semua data (saldo emas, harga emas, riwayat transaksi) adalah dummy statis di `src/lib/dummy-data.ts`. Transaksi baru dari halaman Beli Emas ditambahkan ke state dan ikut ter-persist di `localStorage` browser (bukan backend).

## Catatan

- Login tidak memverifikasi kredensial ke server manapun, sesuai ketentuan BRD teknikal test ("tidak perlu autentikasi").
- Harga emas bersifat statis (tidak realtime)
