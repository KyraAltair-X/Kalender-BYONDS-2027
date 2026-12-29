# TUGAS: PERBAIKAN AKHIR KALENDER BYONDS 2027

Prompt ini menggantikan semua prompt sebelumnya. Kerjakan hanya yang tertulis di sini. Desain halaman bulanan, tanggal, hari libur, dan deadline sudah disetujui: jangan disentuh.

---

## A. TEKS DAN KARTU KUTIPAN

**A1. Januari.** Di `data/calendar.json`, ganti `quote` bulan Januari menjadi persis:
`Dalam kalender saya, tidak ada tanggal merah.`
Field lain dan bulan lain tidak berubah.

**A2. Februari.** Unta tertutup kartu kutipan. Perbaiki lewat `src/worlds.css`, jangan menggambar ulang:
- tambahkan aturan untuk `.w2 .quote` dengan `--maxh:58`, `width:96mm`, dan jarak dalam atas-bawah sekitar 7 mm;
- setelah itu tepi bawah kartu harus berhenti sebelum 52% tinggi halaman, dan seluruh unta, talinya, dan kedua tangan tokoh terlihat utuh dengan jarak minimal 5 mm dari kartu.
- Periksa di layar **dan** di pratinjau cetak, setelah font selesai dimuat.

---

## B. DUA GAMBAR DIBUAT ULANG DENGAN IDE BARU

### `public/art/08.png` Agustus: "...mengupas bawang dengan upah Rp700 ribu per kilogram."
- **Konteks:** dalam pidato kenegaraan ia menyebut upah mengupas bawang Rp700 ribu per kilogram. Naskahnya Rp700, dan pekerjaannya ternyata menjahit kain. Warganet lalu bercanda ingin pindah profesi jadi pengupas bawang.
- **Yang salah sekarang:** bawang dikupas dengan sikat. Tidak masuk akal dan mengalihkan perhatian dari leluconnya.
- **Gambar baru:** ia duduk di bangku kecil di depan baskom, mengupas **satu siung bawang merah biasa** dengan **pisau dapur kecil**, serius dan bangga. Setiap lapis kulit yang terlepas berubah menjadi lembaran uang polos tanpa angka, dan tumpukannya sudah setinggi bahunya. Di belakangnya mengantre seorang dokter, seorang pilot, dan seorang pegawai kantor, masing-masing sudah membawa pisau dapur dan baskom, sambil menangis karena bawang dan tersenyum lebar.
- **Detail kedua:** di dasar baskom, di bawah semua kulit, hanya ada **satu keping uang logam kecil**. Itulah upah sebenarnya.
- **Yang disindir:** angka pidato yang jauh dari kenyataan, bukan pekerjanya. Jangan menggambar atau mengisyaratkan pekerja asli yang disebut dalam pidato. Pisau hanya sebagai alat dapur, mengarah ke bawang. Tidak ada sikat, sapu, tangga, atau bawang raksasa. Latar: krem.

### `public/art/12.png` Desember: "Untuk apa Saudara jadi sarjana? ...kalau enggak ada makan?"
- **Konteks:** ia mengatakannya di depan sarjana yang baru diwisuda. Publik lalu berdebat: ijazah atau makan?
- **Yang salah sekarang:** menuang nasi ke topi toga terasa janggal dan pesannya kabur.
- **Gambar baru:** panggung wisuda. Dengan wajah khidmat seorang rektor, ia menyerahkan **nasi bungkus** kepada seorang wisudawati sambil berjabat tangan. Pembungkus nasinya adalah **ijazah**: kertas krem bergaris hias tanpa tulisan, dengan segel merah dan pita yang jelas terlihat, dilipat dan diikat karet gelang seperti nasi bungkus warung. Wisudawati itu memandangi bungkusan itu dengan senyum yang ragu.
- **Detail kedua:** di meja sebelahnya ada bakul nasi, dan setumpuk ijazah kosong yang tersisa dipakai sebagai kertas pembungkus. Wisudawan berikutnya di antrean sudah memegang sendok.
- **Yang disindir:** gelar yang hanya dihargai sebagai pembungkus nasi. Bukan wisudawannya. Tidak ada nasi di atas topi toga. Latar: oranye.

---

## C. TIGA GAMBAR DIPERBAIKI SEDIKIT

Pakai gambar yang sekarang sebagai acuan. Pertahankan ide, komposisi, warna, dan wajah. Ubah hanya hal berikut.

**`06.png` Juni (menara teh)**
- Gelas di dua tingkat paling bawah harus **benar-benar kosong**. Sekarang masih terisi, jadi leluconnya batal: inti gambarnya adalah tetesan yang tidak pernah sampai.
- Petani dan nelayan digambar sebagai orang dewasa yang bermartabat, berpakaian lengkap, dan sekitar satu setengah kali lebih besar dari sekarang. Mereka memandang satu tetes yang menggantung.

**`07.png` Juli (noda tinta)**
- Para politisi rekaan harus saling menunjuk **satu sama lain**, bukan menunjuk ke arahnya. Ia tetap duduk manis di tengah dengan tangan terangkat, seolah tidak terlibat.
- Perbesar seluruh kelompok sekitar 25% supaya wajahnya terbaca. Sisi kanan jangan memotong guru.
- Tepi tinta jelas berasal dari botol tinta di mejanya sendiri.

**`10.png` Oktober (mangkuk raksasa)**
- Tangan di kanan bawah memakai lengan jas, jadi terbaca sebagai pejabat lain. Ganti menjadi tangan warga biasa: lengan kaus sederhana yang agak pudar, mangkuk kecil kosong tetap diulurkan.

---

## D. YANG TIDAK DISENTUH
`01`, `02`, `03`, `04`, `05`, `09`, `11`, `cover.png`, `character-sheet.png`, dan semua `public/mini/`.

## E. ATURAN GAMBAR
- Gaya sama dengan `03.png` dan `11.png`. Lampirkan `character-sheet.png` setiap kali.
- 48% bagian kiri, dari atas sampai 70% tinggi, hanya latar polos.
- Tanpa huruf, angka, logo, bendera, lambang negara, simbol agama, atau merek. Tidak ada tokoh nyata lain atau tokoh kartun yang sudah dikenal. Semua komposisi asli, bukan tiruan sampul majalah mana pun.
- **Uji masuk akal:** apakah orang benar-benar memakai alat itu untuk pekerjaan itu? Hanya satu hal yang boleh absurd di setiap gambar, yaitu leluconnya. Selebihnya harus wajar.
- Dua tangan, lima jari, tidak ada benda tembus pandang.
- Ukuran 4K, atau minimal 2K. Kalau alatmu hanya bisa 1264 x 848, katakan terus terang. Jangan memperbesar gambar lalu melaporkannya sebagai resolusi tinggi.
- Kalau menolak menggambar tokoh publik nyata, katakan dan berhenti.

## F. URUTAN
1. Bagian A.
2. Gambar Agustus dan Desember, lalu **BERHENTI** dan tunjukkan.
3. Setelah saya bilang "lanjut": Juni, Juli, Oktober.
4. Buka semua 26 halaman. Pastikan tidak ada kartu kutipan yang menutupi orang, hewan, tangan, atau detail penting.
5. Laporkan file yang berubah dan ukuran piksel aslinya.
