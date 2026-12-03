/**
 * DATA ALBUM & FOTO KENANGAN
 * ---------------------------------------------------------
 * Cara menambah foto baru:
 * 1. Simpan foto kamu (disarankan format .webp atau .jpg) ke folder assets/images/
 * 2. Tambahkan objek baru di dalam array `photos` pada album yang sesuai.
 * 3. Simpan file (Ctrl + S), lalu lihat hasilnya di browser.
 */

const ALBUMS = [
  {
    id: "sekolah",
    title: "Panasea",
    description: "Kalau aku membiru, aku tetap panaseamu kan?",
    theme: "pink", // Pilihan: "pink" atau "mint"
    cover: "assets/images/pict-1.jpg",
    photos: [
      {
        src: "assets/images/panasea-1.jpeg",
        caption: "Jam kosong paling ditunggu!",
        date: "20 November",
      },
      {
        src: "assets/images/panasea-2.jpeg",
        caption: "Foto bareng habis ujian terakhir",
        date: "23 Februari",
      },
    ],
  },
  {
    id: "hangout",
    title: "Ini Abadi",
    description: "Lomba Sihir really said: Ribuan Memori.",
    theme: "mint",
    cover: "assets/images/pict-2.jpg",
    photos: [
      {
        src: "assets/images/shs-1.jpeg",
        caption: "Ngopi sore sampai lupa waktu",
        date: "5 Juli",
      },
      {
        src: "assets/images/university-1.jpeg",
        caption: "Muter kota cari makan malam",
        date: "5 Oktober",
      },
      {
        src: "assets/images/bertiga-1.jpeg",
        caption: "Ngopi sore sampai lupa waktu",
        date: "2026",
      },
      {
        src: "assets/images/shs-2.jpeg",
        caption: "Ngopi sore sampai lupa waktu",
        date: "2026",
      },
    ],
  },
  {
    id: "random",
    title: "Forgot Password",
    description: "Aku tak nyaman dengan diriku, kau juga kabari jika begitu.",
    theme: "pink",
    cover: "assets/images/pict-3.jpg",
    photos: [
      {
        src: "assets/images/myself-1.jpeg",
        caption: "Langit sore sepulang kegiatan",
        date: "",
      },
      {
        src: "assets/images/myself-2.jpeg",
        caption: "Ketawa gara-gara hal sepele",
        date: "",
      },
    ],
  },
];