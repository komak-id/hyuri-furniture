// GANTI DATA TOKO DI SINI
const TOKO = {
  nama: "Hyuri Furnitur",
  whatsapp: "", // isi dengan format 628xxxxxxxxxx. Kosong = tombol belum aktif
  alamat: "Alamat toko (contoh)",
  jam: "Senin–Sabtu, 08.00–17.00 (contoh)"
};

// GANTI DATA PRODUK DI SINI. Ukuran dalam cm.
const PRODUK = [
  { id: "nakas", nama: "Nakas Satu Laci", harga: 350000, l: 45, d: 40, t: 55, model: "assets/models/nakas.glb",
    deskripsi: "Nakas ringkas untuk samping tempat tidur." },
  { id: "meja", nama: "Meja Kopi", harga: 550000, l: 90, d: 50, t: 45, model: "assets/models/meja.glb",
    deskripsi: "Meja rendah dengan papan bawah untuk majalah atau remote." },
  { id: "rak", nama: "Rak Buku Empat Tingkat", harga: 650000, l: 80, d: 30, t: 150, model: "assets/models/rak.glb",
    deskripsi: "Rak terbuka untuk buku dan pajangan." }
];
