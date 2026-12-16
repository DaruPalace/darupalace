/*
  DAFTAR POSTINGAN DARUPALACE
  ===========================
  Cara menambah postingan baru:
  1. Buka tambah.html di browser, isi formnya, lalu tekan "Salin kode".
     (Atau salin salah satu blok { ... } di bawah secara manual.)
  2. Tempel di baris paling atas daftar, tepat di bawah tulisan  const POSTS = [
  3. Simpan file ini, lalu jalankan  firebase deploy  (lihat PANDUAN.md).

  Aturan kecil:
  - Setiap blok diakhiri tanda koma  },
  - Teks selalu di dalam tanda kutip "..."
  - id harus unik, huruf kecil, pakai tanda - sebagai spasi. Contoh: "neon-drift-rush"
  - kategori pilih salah satu: "Games", "Apps", "Emulators", "Tutorial"
  - sorotan: true  = tampil di slider atas halaman utama
  - unduhan: angka perkiraan, dipakai untuk urutan "Populer"
  - Gambar taruh di folder images/ (kotak, misalnya 512x512), lalu tulis "images/nama-file.png"

  Postingan di bawah ini CONTOH. Hapus atau ganti dengan milikmu.
*/
const POSTS = [
  {
    id: "neon-drift-rush",
    judul: "Neon Drift Rush",
    kategori: "Games",
    gambar: "images/neon-drift-rush.svg",
    versi: "3.4.1",
    ukuran: "142 MB",
    android: "8.0",
    developer: "Arclight Studio",
    genre: "Racing",
    arsitektur: "arm64-v8a, armeabi-v7a",
    tanggal: "2026-12-14",
    sorotan: true,
    unduhan: 9820,
    fitur: ["Uang tak terbatas", "Semua mobil terbuka", "Tanpa iklan"],
    deskripsi: "Balapan jalanan malam dengan drift presisi, 60 mobil yang bisa dimodifikasi, dan mode multiplayer lokal.",
    download: "https://example.com/neon-drift-rush.apk"
  },
  {
    id: "kingdom-of-ember",
    judul: "Kingdom of Ember",
    kategori: "Games",
    gambar: "images/kingdom-of-ember.svg",
    versi: "2.9.0",
    ukuran: "486 MB",
    android: "9.0",
    developer: "Ironleaf Games",
    genre: "RPG",
    arsitektur: "arm64-v8a",
    tanggal: "2026-12-12",
    sorotan: true,
    unduhan: 7540,
    fitur: ["Damage x10", "Permata tak terbatas", "Skill tanpa cooldown"],
    deskripsi: "RPG fantasi dunia terbuka. Rebut kembali kastil yang terbakar dari para naga bersama tiga rekan.",
    download: "https://example.com/kingdom-of-ember.apk"
  },
  {
    id: "retrobox-emulator",
    judul: "RetroBox Multi Emulator",
    kategori: "Emulators",
    gambar: "images/retrobox-emulator.svg",
    versi: "1.21.3",
    ukuran: "38 MB",
    android: "7.0",
    developer: "RetroBox Team",
    genre: "Emulator",
    arsitektur: "arm64-v8a, armeabi-v7a",
    tanggal: "2026-12-11",
    sorotan: true,
    unduhan: 6880,
    fitur: ["Semua core aktif", "Tanpa iklan", "Save state di cloud"],
    deskripsi: "Satu aplikasi untuk banyak konsol klasik, dengan shader CRT, kontrol layar yang bisa diatur, dan dukungan gamepad.",
    download: "https://example.com/retrobox.apk"
  },
  {
    id: "lumen-photo-editor",
    judul: "Lumen Photo Editor",
    kategori: "Apps",
    gambar: "images/lumen-photo-editor.svg",
    versi: "6.3.0",
    ukuran: "54 MB",
    android: "8.0",
    developer: "Lumen Labs",
    genre: "Fotografi",
    arsitektur: "arm64-v8a",
    tanggal: "2026-12-15",
    sorotan: false,
    unduhan: 5310,
    fitur: ["Premium terbuka", "Tanpa watermark", "Filter pro"],
    deskripsi: "Editor foto dengan kurva, masking otomatis, dan preset film. Ringan untuk HP kelas menengah.",
    download: "https://example.com/lumen.apk"
  },
  {
    id: "shadow-blade",
    judul: "Shadow Blade",
    kategori: "Games",
    gambar: "images/shadow-blade.svg",
    versi: "4.2.0",
    ukuran: "268 MB",
    android: "8.0",
    developer: "Kuro Works",
    genre: "Action",
    arsitektur: "arm64-v8a",
    tanggal: "2026-12-13",
    sorotan: false,
    unduhan: 6120,
    fitur: ["One hit kill", "Semua pedang terbuka", "Tanpa iklan"],
    deskripsi: "Aksi hack-and-slash ninja dengan kombo cepat, parry, dan bos yang brutal.",
    download: "https://example.com/shadow-blade.apk"
  },
  {
    id: "vidcut-video-editor",
    judul: "Vidcut Video Editor",
    kategori: "Apps",
    gambar: "images/vidcut-video-editor.svg",
    versi: "10.4.2",
    ukuran: "97 MB",
    android: "8.0",
    developer: "Vidcut Inc.",
    genre: "Video",
    arsitektur: "arm64-v8a",
    tanggal: "2026-12-10",
    sorotan: false,
    unduhan: 4200,
    fitur: ["Ekspor 4K", "Tanpa watermark", "Semua efek"],
    deskripsi: "Potong, gabung, beri teks dan musik. Ekspor langsung untuk Reels dan Shorts.",
    download: "https://example.com/vidcut.apk"
  },
  {
    id: "psx-lite-emulator",
    judul: "PSX Lite Emulator",
    kategori: "Emulators",
    gambar: "images/psx-lite-emulator.svg",
    versi: "2.4.0",
    ukuran: "12 MB",
    android: "6.0",
    developer: "Lite Emu",
    genre: "Emulator",
    arsitektur: "armeabi-v7a",
    tanggal: "2026-12-03",
    sorotan: false,
    unduhan: 3670,
    fitur: ["Tanpa iklan", "Upscale 2x"],
    deskripsi: "Emulator konsol 32-bit yang ringan, cocok untuk HP dengan RAM 2 GB.",
    download: "https://example.com/psx-lite.apk"
  },
  {
    id: "cara-pasang-xapk",
    judul: "Cara pasang XAPK dan OBB",
    kategori: "Tutorial",
    gambar: "images/cara-pasang-xapk.svg",
    versi: "",
    ukuran: "",
    android: "",
    developer: "Tim darupalace",
    genre: "Panduan",
    arsitektur: "",
    tanggal: "2026-12-09",
    sorotan: false,
    unduhan: 3010,
    fitur: ["Tanpa root", "Langkah bergambar"],
    deskripsi: "Panduan langkah demi langkah memasang file XAPK dan APKS, serta menaruh OBB di folder yang benar.",
    download: ""
  },
];
