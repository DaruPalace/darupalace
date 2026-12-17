/*
  DAFTAR POSTINGAN DARUPALACE
  ===========================
  Cara menambah postingan baru:
  1. Buka tambah.html di browser, isi formnya, lalu tekan "Salin kode".
     (Atau salin salah satu blok { ... } di bawah secara manual.)
  2. Tempel di baris paling atas daftar, tepat di bawah tulisan  const POSTS = [
  3. Klik "Commit changes" di GitHub. Website ter-update sendiri dalam 1-2 menit.

  Aturan kecil:
  - Setiap blok diakhiri tanda koma  },
  - Teks selalu di dalam tanda kutip "..."
  - id harus unik, huruf kecil, pakai tanda - sebagai spasi. Contoh: "neon-drift-rush"
  - kategori pilih salah satu: "Games", "Apps", "Emulators", "Tutorial"
  - sorotan: true  = tampil di slider atas halaman utama
  - unduhan: angka perkiraan, dipakai untuk urutan "Populer"
  - Gambar taruh di folder images/ (kotak, misalnya 512x512), lalu tulis "images/nama-file.png"

*/
const POSTS = [
  {
    id: "tabs-pocket-edition",
    judul: "TABS Pocket Edition",
    kategori: "Games",
    gambar: "images/tabs-pocket-edition.webp",
    versi: "1.1.05",
    ukuran: "1 GB",
    android: "7.1",
    developer: "Landfall Games",
    genre: "Strategi, Simulasi",
    arsitektur: "",
    tanggal: "2026-12-16",
    sorotan: true,
    unduhan: 0,
    fitur: ["Lebih dari 100 unit", "Unit Creator", "Mode kampanye dan sandbox", "Multiplayer online"],
    deskripsi: "Pimpin pasukan wobbler merah dan biru yang goyang-goyang dalam simulasi perang berbasis fisika. Atur posisi pasukan, tekan mulai, lalu lihat pertempurannya berjalan dengan kacau dan lucu.\n\nAda lebih dari 100 jenis unit dari berbagai zaman. Kamu juga bisa membuat unit sendiri di Unit Creator, mencoba mode kampanye dan sandbox, atau bertanding melawan teman lewat multiplayer online.",
    screenshot: ["images/tabs-1.jpg", "images/tabs-2.jpg", "images/tabs-3.jpg"],
    download: "https://play.google.com/store/apps/details?id=com.xd.tabs.google"
  },
];
