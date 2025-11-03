Program ini merupakan aplikasi manajemen kehadiran yang dibuat menggunakan Node.js, Express.js, dan Prisma ORM dengan MySQL sebagai database.
Tujuan utama program ini adalah untuk mencatat kehadiran dan melakukan analisis terhadap data kehadiran, baik secara individu maupun kelompok.

Aplikasi ini terdiri dari dua bagian utama:

1. Attendance (Presensi)

Bagian ini digunakan untuk mencatat dan menampilkan data kehadiran siswa.
Beberapa fitur utamanya:

Menambahkan data kehadiran siswa (/api/attendance/add)
Pengguna dapat mengirim data seperti userId, tanggal, jam, dan status (hadir, izin, sakit, atau alpa).

Melihat riwayat kehadiran siswa (/api/attendance/history/:userId)
Menampilkan daftar kehadiran berdasarkan ID pengguna.

2. Analysis (Analisis Kehadiran)

Bagian ini berfungsi untuk melakukan rekapitulasi dan analisis tingkat kehadiran siswa:

Rekap bulanan (/api/analysis/summary/:userId)
Menghitung total kehadiran, izin, sakit, dan alpa per bulan untuk setiap siswa.

Analisis berdasarkan parameter tertentu (/api/analysis/lihat)
Menghitung persentase kehadiran dalam rentang tanggal tertentu, dan bisa dikelompokkan berdasarkan kategori seperti kelas atau jabatan.

Semua data kehadiran tersimpan di database menggunakan Prisma ORM, yang mempermudah pengelolaan relasi antar tabel (misalnya relasi antara User dan Attendance).
Program ini juga telah diujikan menggunakan Postman, di mana setiap endpoint dapat menerima data dalam format JSON dan mengembalikan hasil dengan struktur yang rapi dan mudah dibaca.

Screenshot output
1. login
![Teks alternatif](./Screenshot%20output/login.png)

2. menambah pengguna
![Teks alternatif](./Screenshot%20output/menambah%20user.png)

3. mengubah data pengguna
![Teks alternatif](./Screenshot%20output/mengubah%20data%20user.png)

4. mengambil data pengguna
![Teks alternatif](./Screenshot%20output/menampilkan%20user.png)

5. melakukan presensi
![Teks alternatif](./Screenshot%20output/melakukan%20presensi.png)

6. Melihat riwayat presensi pengguna
![Teks alternatif](./Screenshot%20output/melihat%20riwayat%20presensi.png)

7. melihat rekap kehadiran bulanan
![Teks alternatif](./Screenshot%20output/rekap%20kehadiran%20bulanan.png)

8. Analisis Tingkat Kehadiran Berdasarkan Parameter Tertentu
![Teks alternatif](./Screenshot%20output/analisis.png)