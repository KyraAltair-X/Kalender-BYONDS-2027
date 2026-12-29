# TUGAS: REVISI KALENDER BYONDS 2027

Prompt ini menggantikan `AI_STUDIO_ART_PROMPT.md`. Abaikan file lama itu.

Kerjakan tiga bagian: **A** teks, **B** kutipan, **C** lima ilustrasi. Desain tiap bulan di `src/worlds.css` sudah disetujui: jangan didesain ulang, jangan ganti font, warna, atau tata letak. Ubah tata letak hanya jika teks baru tidak muat, dan laporkan.

---

## A. TEKS

### A1. Ganti kata "tenggat"
Komunitas pajak memakai "deadline" atau "jatuh tempo". Kata "tenggat" tidak boleh tersisa di halaman mana pun.

| Tempat | Teks baru |
| --- | --- |
| Judul panel Januari, Februari, Juli | Deadline Pajak |
| Maret | PR: Deadline Pajak |
| April | Jadwal Deadline Pajak |
| Mei | Nota Deadline Pajak |
| Juni | Acara: Deadline Pajak |
| Agustus | Lomba Deadline Pajak |
| September | Hasil Lab: Deadline Pajak |
| Oktober | Resep Deadline Pajak |
| November | Berkas: Deadline Pajak |
| Desember | Menu Deadline Pajak |
| Sampul, baris kecil | Tanggal merah, deadline pajak, dan sedikit kenakalan |
| Halaman akhir, judul | Peta Deadline Pajak 2027 |
| Halaman akhir, catatan | Untuk tahun buku Januari-Desember. Jika jatuh tempo pajak masa bertepatan dengan hari libur, batasnya mundur ke hari kerja berikutnya. Informasi umum, bukan nasihat pajak. Ilustrasi adalah karikatur satire dan tidak mewakili lembaga mana pun. |

### A2. Kredit komunitas
- **Hapus** baris "Dirancang oleh Komunitas BYONDS" dari panel di **semua 12 halaman tanggal**. Jangan ganti dengan apa pun.
- **Sampul:** "Didesain dari buah pemikiran Founder Komunitas BYONDS"
- **Halaman akhir:** kalimat yang sama sebagai judul di samping logo, lalu di bawahnya: "Dari komunitas, untuk komunitas."
- Kalimat ini lebih panjang dari yang lama. Pecah menjadi 2 atau 3 baris yang enak dibaca. Jarak ke garis tepi kotak minimal 3 mm.
- Jangan menulis kata "AI" di halaman mana pun.

### A3. Data
Di `data/calendar.json` hanya field `quote` dan `source` yang boleh berubah, dan hanya untuk bulan di bagian B. Jangan sentuh tanggal, hari libur, cuti bersama, deadline, atau hari penting.

---

## B. KUTIPAN

Salin persis, huruf demi huruf. Bulan lain tidak berubah.

| Bulan | `quote` | `source` |
| --- | --- | --- |
| Juni | ...pelan-pelan netes ke bawah. Ndasmu! Eh, sorry. | Prabowo Subianto menyindir teori ekonomi tetesan, PENAS XVII, Gorontalo, 24 Juni 2026 |
| Juli | Presiden boleh ngomong bajingan? Boleh enggak? | Prabowo Subianto, Hari Koperasi ke-79, Jakarta, 12 Juli 2026 |
| Oktober | Terima kasih atas kokopan... | Prabowo Subianto, Sidang Kabinet Paripurna, 21 Oktober 2026. Maksudnya: kekompakan |
| Desember | Untuk apa Saudara jadi sarjana? ...kalau enggak ada makan? | Prabowo Subianto, wisuda UKRI, Bandung, 6 Desember 2026 |

---

## C. ILUSTRASI

### Cara berpikir
Acuannya adalah **cara berpikir** sampul majalah berita politik seperti Tempo: satu metafora yang langsung terbaca, kritik yang jelas, wajah tokoh yang tetap serius. Jangan meniru sampul, komposisi, logo, atau gambar mana pun yang sudah ada. Semua ide dan gambar harus asli.

Setiap gambar harus lolos empat pertanyaan:
1. **Apa yang ia katakan?** Harus terlihat di gambar.
2. **Apa kenyataan yang bertabrakan dengan ucapan itu?** Harus terlihat di gambar yang sama.
3. **Siapa yang disindir?** Selalu kekuasaan, tidak pernah rakyat, pekerja, atau mahasiswa.
4. **Kalau kartu kutipan ditutup, apakah sindirannya masih terasa?** Kalau tidak, ulangi.

### Gambar yang dipertahankan, jangan disentuh
`01`, `03`, `05`, `08`, `09`, `11`, `12`, `cover.png`, `character-sheet.png`, dan semua isi `public/mini/`.

### Aturan untuk semua gambar baru
- Gaya sama persis dengan `03.png` dan `11.png`: krayon lilin dan guas, garis luar gelap tebal, warna datar, latar satu warna yang tenang.
- Lampirkan `public/art/character-sheet.png` di setiap permintaan supaya wajah dan bajunya konsisten. Jangan mengejek tubuh, umur, kesehatan, keluarga, atau agamanya.
- Lanskap 3:2. **48% bagian kiri, dari atas sampai 70% tinggi gambar, hanya latar polos** untuk kartu kutipan. Tokoh dan ide utama di sisi kanan.
- Tanpa huruf, angka, logo, bendera, lambang negara, atribut partai, merek, senjata, atau simbol agama. Tidak ada tokoh nyata lain yang bisa dikenali, dan tidak ada tokoh kartun, mainan, atau film yang sudah dikenal.
- Dua tangan, lima jari, tidak ada benda yang tembus pandang.

### 02 Februari: "Yang nyinyir-nyinyir, biar aja. Nyenyenye."
- **Konteks:** di Munas HIPMI ia meminta pengusaha muda mengabaikan pengkritik, dengan pepatah anjing menggonggong kafilah berlalu.
- **Masalah gambar sekarang:** lokomotif berwajah terlalu mirip tokoh kereta anak yang sudah terkenal, jadi harus diganti. Pembawa peringatan juga kecil dan berdiri di belakang, sehingga sindirannya lemah.
- **Gambar baru:** ia berjalan paling depan memimpin karavan kecil: seekor unta kayu mainan beroda yang ditarik dengan tali. Jempol di telinga, jari melambai, lidah keluar, mata terpejam bahagia. Tepat di depannya, tiga warga rekaan yang sopan dan cemas mengangkat papan segitiga kuning kosong tanda bahaya, **sebesar badan mereka**. Satu langkah di belakang papan itu, tanah berakhir di jurang.
- **Detail kedua:** unta kayunya sudah mengerem dengan keempat kaki dan menarik talinya ke belakang.
- **Sindiran:** peringatan dianggap nyinyir. Pengkritik digambar sebagai warga yang peduli, bukan sebagai anjing. Tidak ada kereta dan tidak ada kendaraan berwajah. Latar: merah muda.

### 04 April: "Mungkin ada yang mau kabur ke Yaman ya? Silakan."
- **Konteks:** jawabannya untuk protes "Indonesia Gelap" dan tagar #KaburAjaDulu.
- **Ide sekarang sudah benar, pertahankan komposisinya.** Perbaiki tiga hal: (1) yang antre harus jelas **orang dewasa muda** umur 25-an dengan toga di lengan, map lamaran, dan koper, bukan anak sekolah; (2) sakelar lampu di dinding dibuat lebih besar, jelas dalam posisi mati, persis di dekat punggungnya; (3) lampu gantung besar yang padam terlihat di atas kepalanya.
- **Sindiran:** ia bilang terang karena senternya hanya menyinari wajahnya sendiri, padahal sakelarnya di belakangnya.

### 06 Juni: "...pelan-pelan netes ke bawah. Ndasmu! Eh, sorry."
- **Konteks yang selama ini terlewat:** kata itu keluar saat ia mengejek teori ekonomi tetesan, yaitu janji bahwa kekayaan segelintir orang akan menetes pelan-pelan ke rakyat. Jadi ini bukan sekadar keseleo lidah.
- **Gambar baru:** menara gelas teh manis bertingkat lima. Gelas paling atas sebesar bak mandi. Di dalamnya, seorang konglomerat rekaan bersetelan jas berendam santai, dan bibir gelasnya terus ditinggikan oleh pelayannya dengan batu bata. Di tingkat paling bawah, seorang petani dan seorang nelayan memegang cangkir kosong dan menatap satu tetes yang menggantung dan tidak kunjung jatuh. Ia berdiri di samping menara, menunjuk ke puncak dengan kesal, dan tangan satunya baru saja menutup mulut dengan mata terbelalak.
- **Detail kedua:** teko raksasa yang terus mengisi gelas paling atas ternyata diikatkan ke siku tangan yang menunjuk itu, sehingga tiap kali ia menunjuk, tekonya menuang lagi.
- **Sindiran:** ia memaki tetesan yang tidak pernah sampai, tetapi kekuasaan untuk memindahkan tekonya ada padanya. Latar: ungu.

### 07 Juli: "Presiden boleh ngomong bajingan? Boleh enggak?"
- **Konteks:** ia baru saja berkata semua partai punya banyak patriot dan banyak bajingannya juga, lalu meminta izin kepada menteri pendidikan untuk memakai kata yang sudah terlanjur ia ucapkan.
- **Masalah gambar sekarang:** lucu, tetapi politiknya hilang.
- **Gambar baru:** ruang kelas. Ia duduk manis di bangku sekolah, tangan terangkat tinggi minta izin, senyum malaikat. Di belakangnya, noda tinta hitam raksasa berbentuk balon ucapan sudah telanjur muncrat ke seluruh dinding, dan tetesannya masih jatuh dari botol tinta di mejanya sendiri. Di sampingnya, empat politisi rekaan berjas dengan selempang warna polos (bukan warna atau lambang partai nyata) saling menunjuk satu sama lain. Semua terkena cipratan tinta yang sama.
- **Detail kedua:** seorang guru rekaan memegang penghapus papan tulis yang sangat kecil dan memandangi noda itu.
- **Sindiran:** izin diminta sesudah kejadian, dan semua yang disindir merasa bukan dirinya. Latar: merah.

### 10 Oktober: "Terima kasih atas kokopan..."
- **Konteks:** di sidang kabinet dua tahun pemerintahan ia memuji kekompakan, tetapi yang keluar "kokopan". Dalam bahasa Jawa, "kokop" berarti minum langsung dari wadahnya.
- **Masalah gambar sekarang:** hanya lucu, belum menyindir.
- **Gambar baru:** satu mangkuk sup raksasa sebesar kolam. Enam pejabat rekaan berjas mengelilinginya, membungkuk serempak, dan mengokop langsung dari bibir mangkuk dengan gerakan yang benar-benar kompak, dasi disampirkan ke bahu. Ia berdiri di ujung, bertepuk tangan dengan mata berkaca-kaca karena bangga. Di depan, dekat tepi bawah, satu tangan warga mengulurkan mangkuk kecil yang kosong.
- **Detail kedua:** permukaan supnya sudah turun jauh, dan garis bekas batas atas masih terlihat di dinding mangkuk.
- **Sindiran:** memang kompak, tetapi kompak mengokopnya. Tidak ada tokoh nyata selain dia. Latar: kuning.

### Ukuran gambar
Semua gambar lama hanya 1264 x 848 px, sekitar 150 dpi, dan akan tampak agak lembut saat dicetak. Halaman butuh lebar minimal 2551 px. Minta ukuran **4K**, atau minimal 2K, lewat pengaturan ukuran di alat gambarmu. Kalau alat bawaan tidak punya pengaturan itu, katakan terus terang. Jangan memperbesar gambar kecil lalu melaporkannya sebagai resolusi tinggi.

Kalau kamu menolak menggambar tokoh publik nyata, katakan dan berhenti. Jangan mengakalinya.

---

## D. URUTAN DAN PEMERIKSAAN

1. Kerjakan bagian A dan B.
2. Gambar Juni dan Oktober dulu, lalu **berhenti** dan tunjukkan kepada saya. Setelah saya bilang "lanjut", kerjakan Februari, April, dan Juli.
3. Sebelum selesai, buka semua 26 halaman dan pastikan:
   - kata "tenggat", "Dirancang", dan "AI" tidak muncul di halaman mana pun;
   - kredit founder hanya ada di sampul dan halaman akhir;
   - tidak ada teks yang keluar, menempel ke garis tepi, atau terpotong, terutama kutipan Juni dan Desember yang lebih panjang;
   - kartu kutipan tidak menutupi wajah atau detail penting;
   - tetap 26 halaman, 216 x 154 mm.
4. Laporkan: file yang berubah, ukuran piksel asli tiap gambar baru, dan apa pun yang tidak bisa dikerjakan. Jangan isi kekurangan dengan placeholder.
