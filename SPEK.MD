# Task: Membuat Game Edukasi Angka untuk Anak TK

Buat sebuah **game edukasi sederhana untuk anak usia TK/Pra Sekolah** dengan tujuan melatih kemampuan mengenali dan mengurutkan angka.

## 1. Tech Stack

Gunakan teknologi berikut:

* HTML5
* JavaScript Vanilla
* Tailwind CSS
* Tidak perlu framework frontend seperti React, Vue, atau Next.js.
* Jangan menambahkan dependency yang tidak diperlukan.

Prioritaskan implementasi yang sederhana, ringan, dan mudah dipelihara.

---

## 2. Tujuan Game

Game menampilkan deretan angka yang memiliki beberapa angka kosong.

Pemain harus mengisi angka yang hilang agar deretan angka menjadi urut dengan benar.

Contoh:

```text
1   2   [ ]   4   [ ]   6
```

Jawaban pemain:

```text
3
5
```

Jika semua jawaban benar, game dianggap berhasil dan pemain dapat melanjutkan ke soal berikutnya.

---

## 3. Aturan Soal

Implementasikan generator soal secara dinamis dengan aturan:

### Rentang angka

* Angka minimum: `1`
* Angka maksimum: `20`
* Tidak boleh ada angka di luar rentang tersebut.

### Jumlah angka

Setiap soal menampilkan:

* Minimal: 3 angka
* Maksimal: 8 angka

### Angka yang ditampilkan

Deretan angka harus selalu mengikuti urutan naik:

```text
1, 2, 3, 4, 5
```

atau:

```text
8, 9, 10, 11, 12
```

Angka yang ditampilkan boleh dimulai dari angka berapa pun selama seluruh deretan masih berada dalam rentang `1–20`.

### Angka yang dikosongkan

Beberapa angka dalam deretan diganti dengan input.

Contoh:

```text
5   [ ]   7   [ ]   9
```

Input harus menerima angka yang benar sesuai posisi.

Hindari membuat soal yang tidak memiliki minimal satu angka kosong.

---

## 4. Flow Permainan

Implementasikan flow berikut:

### Step 1 — Mulai

Saat halaman dibuka:

* Tampilkan halaman game.
* Generate soal pertama secara otomatis.
* Fokuskan perhatian pengguna pada soal.

### Step 2 — Menjawab

Pemain mengisi seluruh input angka yang kosong.

Input harus:

* Hanya menerima angka.
* Menggunakan input yang besar dan mudah ditekan anak.
* Mudah digunakan dengan keyboard maupun touchscreen.
* Tidak membutuhkan tombol atau interaksi yang rumit.

### Step 3 — Validasi

Setelah seluruh input terisi:

* Sistem otomatis memeriksa jawaban.
* Jangan meminta pemain menekan tombol "Submit" jika validasi otomatis dapat dilakukan.

Jika jawaban benar:

* Tampilkan feedback positif secara visual.
* Berikan animasi sederhana.
* Setelah jeda singkat, generate soal berikutnya.

Jika jawaban salah:

* Tampilkan feedback yang ramah untuk anak.
* Jangan menggunakan pesan yang membuat anak merasa gagal atau dimarahi.
* Tandai input yang salah secara visual.
* Berikan kesempatan untuk memperbaiki jawaban.

---

## 5. UX Anak TK

Karena target pengguna adalah anak usia TK, prioritaskan:

* Tombol besar.
* Input besar.
* Font besar dan mudah dibaca.
* Kontras warna yang jelas.
* Layout sederhana.
* Sedikit teks.
* Tidak menggunakan istilah teknis.
* Interaksi dapat dilakukan dengan touchscreen.
* Hindari form atau navigasi yang kompleks.

Gunakan feedback visual seperti:

* ✓ untuk jawaban benar.
* Animasi sederhana ketika berhasil.
* Efek bounce/pop pada elemen penting.
* Warna positif untuk jawaban benar.
* Warna peringatan yang lembut untuk jawaban salah.

Jangan membuat animasi terlalu berlebihan sehingga mengganggu permainan.

---

## 6. Desain Visual

Buat tampilan seperti **game edukasi anak modern**, bukan seperti form aplikasi biasa.

Karakteristik desain:

* Ceria.
* Colorful.
* Friendly.
* Rounded corner.
* Elemen besar.
* Banyak whitespace.
* Visual hierarchy yang jelas.
* Cocok untuk anak usia 4–6 tahun.

Gunakan card/container utama untuk area permainan.

Contoh struktur:

```text
+--------------------------------+
|        Ayo Susun Angka!        |
|                                |
|       Lengkapi angka:          |
|                                |
|    3    [ ]    5    [ ]    7  |
|                                |
|        Feedback / Status       |
+--------------------------------+
```

Boleh menambahkan elemen dekoratif seperti:

* Bintang
* Awan
* Bentuk geometris
* Karakter
* Confetti

selama tidak mengganggu fokus pada soal.

---

## 7. Asset

Gunakan asset gambar yang tersedia di folder:

```text
assets/img
```

Sebelum implementasi:

1. Periksa isi folder `assets`.
2. Identifikasi gambar yang relevan dengan tema anak.
3. Gunakan asset tersebut apabila sesuai.
4. Jangan membuat ulang asset yang sudah tersedia.
5. Jika terdapat asset karakter/dekorasi, gunakan sebagai bagian dari UI game.

Jangan mengubah atau menghapus asset existing.

Jika asset tidak tersedia atau tidak relevan, gunakan CSS/Tailwind untuk membuat elemen dekoratif sederhana.

---

## 8. Responsive Design

Game harus nyaman digunakan pada:

* Desktop
* Laptop
* Tablet
* Smartphone

Prioritaskan mobile/tablet karena target pengguna adalah anak yang kemungkinan menggunakan touchscreen.

Pastikan:

* Input tidak terlalu kecil.
* Tombol tidak berdekatan terlalu rapat.
* Soal tetap berada di tengah layar.
* Tidak terjadi horizontal scrolling.
* Layout tetap nyaman pada layar kecil.

---

## 9. Struktur Kode

Pisahkan logic dengan jelas.

Minimal struktur:

```text
/
├── index.html
├── js/
│   └── game.js
├── assets/
└── ...
```

Jika project sudah memiliki struktur tertentu, ikuti struktur existing dan jangan melakukan perubahan besar tanpa alasan.

Pisahkan tanggung jawab:

### HTML

Menangani:

* Struktur halaman.
* Container game.
* Elemen UI.

### JavaScript

Menangani:

* Generator soal.
* Randomisasi soal.
* Pembuatan input.
* Validasi jawaban.
* Feedback.
* Pergantian soal.
* State permainan.

### Tailwind CSS

Menangani:

* Layout.
* Typography.
* Warna.
* Responsive design.
* Animasi sederhana.
* Styling komponen.

---

## 10. Generator Soal

Buat fungsi JavaScript yang bertanggung jawab menghasilkan soal baru.

Contoh konsep:

```javascript
generateQuestion()
```

Fungsi tersebut harus:

1. Menentukan panjang deretan angka antara 3–8.
2. Menentukan angka awal.
3. Memastikan angka akhir tidak lebih dari 20.
4. Membuat deretan angka berurutan.
5. Menentukan angka mana yang akan menjadi input.
6. Render soal ke halaman.

Pastikan soal dapat berubah setiap kali pemain menyelesaikan soal.

Hindari menghasilkan soal yang sama terus-menerus jika memungkinkan.

---

## 11. Validasi Jawaban

Validasi harus membandingkan setiap input dengan angka yang seharusnya berada pada posisi tersebut.

Contoh:

```text
Soal:
8   [ ]   10   [ ]   12

Jawaban:
9
11
```

Maka hasil:

```text
BENAR
```

Jika:

```text
8   [ ]   10   [ ]   12

Jawaban:
8
11
```

Maka:

```text
SALAH
```

Input yang salah harus dapat diidentifikasi dengan jelas.

---

## 12. Feedback

Feedback harus sederhana dan mudah dipahami anak.

### Jawaban benar

Contoh:

```text
Hebat!
```

atau:

```text
Benar!
```

Kemudian lanjut otomatis ke soal berikutnya setelah jeda singkat.

### Jawaban salah

Contoh:

```text
Coba lagi!
```

Jangan langsung mengganti soal.

Biarkan anak memperbaiki jawaban.

---

## 13. Audio

Jika mudah diimplementasikan tanpa dependency tambahan, boleh tambahkan efek suara sederhana menggunakan Web Audio API atau asset audio existing.

Namun:

* Audio bukan requirement wajib.
* Jangan menambahkan dependency besar hanya untuk audio.
* Game tetap harus berfungsi dengan baik tanpa audio.

---

## 14. Accessibility dan Input

Pastikan:

* Input memiliki `type="number"`.
* Gunakan `inputmode="numeric"` untuk mobile.
* Ukuran input cukup besar untuk touchscreen.
* Keyboard navigation tetap berfungsi.
* Jangan bergantung hanya pada warna untuk menunjukkan jawaban benar/salah.
* Fokus input berpindah secara natural.

---

## 15. Performance

Game harus ringan.

Hindari:

* Library besar yang tidak diperlukan.
* Animasi berat.
* Request network yang tidak diperlukan.
* Asset berukuran sangat besar jika tidak dibutuhkan.

Game harus dapat berjalan secara lokal tanpa backend.

---

## 16. Acceptance Criteria

Implementasi dianggap selesai apabila seluruh kondisi berikut terpenuhi:

* [ ] Game berjalan langsung ketika `index.html` dibuka.
* [ ] Menggunakan HTML5 + Vanilla JavaScript + Tailwind CSS.
* [ ] Angka hanya berada pada rentang `1–20`.
* [ ] Setiap soal memiliki maksimal 8 angka.
* [ ] Angka selalu tersusun secara ascending/berurutan.
* [ ] Terdapat minimal satu angka yang harus diisi.
* [ ] Input mudah digunakan anak TK.
* [ ] Validasi dilakukan otomatis setelah seluruh input terisi.
* [ ] Jawaban benar menghasilkan feedback positif.
* [ ] Setelah jawaban benar, soal baru dibuat otomatis.
* [ ] Jawaban salah tidak langsung mengganti soal.
* [ ] Anak dapat memperbaiki jawaban yang salah.
* [ ] Tampilan menarik dan sesuai anak usia TK.
* [ ] Responsive pada desktop, tablet, dan mobile.
* [ ] Asset pada folder `assets/` diperiksa dan digunakan jika relevan.
* [ ] Tidak ada error JavaScript di browser console.
* [ ] Tidak ada horizontal scrolling pada mobile.

---

## 17. Cara Kerja Agent

Sebelum menulis kode:

1. Periksa struktur project existing.
2. Periksa isi folder `assets/`.
3. Identifikasi file HTML, JavaScript, dan konfigurasi Tailwind yang sudah ada.
4. Jangan menghapus functionality existing yang tidak berkaitan dengan game.
5. Buat implementation plan singkat.
6. Implementasikan game.
7. Review seluruh flow permainan.
8. Test generator soal dengan berbagai kondisi.
9. Test jawaban benar dan salah.
10. Test responsive layout.
11. Perbaiki error yang ditemukan.
12. Pastikan acceptance criteria terpenuhi.

Jangan berhenti hanya setelah UI selesai. Pastikan **logic game benar-benar berfungsi end-to-end**.

Pada akhir pekerjaan, berikan ringkasan:

* File yang dibuat/diubah.
* Fitur yang berhasil diimplementasikan.
* Hasil testing.
* Masalah yang masih tersisa jika ada.
