export type ServiceCategory =
  | "Semua"
  | "Kependudukan"
  | "Perizinan & UMKM"
  | "Pajak & Parkir"
  | "Kesehatan & Pendidikan"
  | "Darurat & Lingkungan";

export interface PublicService {
  id: string;
  title: string;
  shortDesc: string;
  category: Exclude<ServiceCategory, "Semua">;
  agency: string;
  sla: string;
  fee: string;
  status: "Online 24 Jam" | "Layanan Cepat" | "Terintegrasi QRIS";
  iconName:
    | "FileBadge"
    | "Store"
    | "Car"
    | "Stethoscope"
    | "GraduationCap"
    | "Receipt"
    | "ShieldAlert"
    | "Recycle"
    | "Compass";
  requirements: string[];
  steps: string[];
}

export interface RiverSensor {
  id: string;
  name: string;
  location: string;
  waterLevelCm: number;
  maxThresholdCm: number;
  trend: "Stabil" | "Menurun" | "Naik Ringan";
  status: "Aman" | "Waspada";
  solarBattery: number;
  lastUpdated: string;
}

export interface KecamatanInfo {
  name: string;
  kelurahanCount: number;
  population: string;
  focus: string;
  zone: "Pesisir & Pusat" | "Perbukitan & Permukiman" | "Kepulauan & Wisata" | "Gerbang Bandara";
  smartHub: string;
}

export interface TourismSpot {
  id: string;
  title: string;
  subtitle: string;
  tag: string;
  image: string;
  distance: string;
  highlight: string;
  audioGuide: {
    id: string;
    en: string;
    zh: string;
  };
}

export interface NewsArticle {
  id: string;
  title: string;
  excerpt: string;
  body: string[];
  category: "Pemerintahan" | "Pembangunan" | "Pariwisata" | "Pengumuman";
  date: string;
  readTime: string;
  image: string;
  author: string;
}

export interface CitizenReport {
  ticketId: string;
  category: string;
  kecamatan: string;
  summary: string;
  status: "Selesai" | "Dalam Penanganan" | "Diverifikasi";
  timeAgo: string;
}

export const SERVICE_CATEGORIES: ServiceCategory[] = [
  "Semua",
  "Kependudukan",
  "Perizinan & UMKM",
  "Pajak & Parkir",
  "Kesehatan & Pendidikan",
  "Darurat & Lingkungan",
];

export const PUBLIC_SERVICES: PublicService[] = [
  {
    id: "dukcapil-digital",
    title: "e-Dukcapil & Identitas Digital",
    shortDesc: "Pengurusan KTP-el, Kartu Keluarga, Akta Kelahiran, dan pindah domisili tanpa antre loket.",
    category: "Kependudukan",
    agency: "Disdukcapil Kota Manado",
    sla: "15 Menit – 1 Hari",
    fee: "Gratis (Rp0)",
    status: "Online 24 Jam",
    iconName: "FileBadge",
    requirements: [
      "NIK / Kartu Keluarga terdaftar di Kota Manado",
      "Foto dokumen pendukung (surat keterangan kelurahan/RS bila relevan)",
      "Nomor WhatsApp aktif untuk notifikasi dokumen PDF bertanda tangan elektronik",
    ],
    steps: [
      "Pilih jenis dokumen kependudukan dan unggah berkas digital",
      "Verifikasi otomatis oleh operator Disdukcapil Kota Manado",
      "Unduh file resmi TTE atau ambil fisik di Mal Pelayanan Publik / Kelurahan",
    ],
  },
  {
    id: "oss-umkm",
    title: "Perizinan Usaha & NIB UMKM",
    shortDesc: "Pendaftaran Nomor Induk Berusaha (NIB), sertifikasi halal pendampingan, dan akses lapak kuliner.",
    category: "Perizinan & UMKM",
    agency: "DPMPTSP & Dinas Koperasi UMKM",
    sla: "30 Menit",
    fee: "Gratis (Rp0)",
    status: "Online 24 Jam",
    iconName: "Store",
    requirements: [
      "KTP Pemilik Usaha & NPWP (jika ada)",
      "Alamat lokasi usaha di wilayah 11 Kecamatan Manado",
      "Deskripsi singkat produk/jasa UMKM",
    ],
    steps: [
      "Isi profil usaha & klasifikasi KBLI dengan panduan pintar",
      "Penerbitan NIB terintegrasi OSS RBA secara instan",
      "Akses katalog promosi UMKM resmi Kota Manado & pelatihan QRIS",
    ],
  },
  {
    id: "parkir-retribusi-qris",
    title: "Retribusi & Parkir Digital QRIS",
    shortDesc: "Cek tarif resmi parkir tepi jalan, pembayaran PBB-P2, dan retribusi pasar secara nontunai.",
    category: "Pajak & Parkir",
    agency: "Bapenda & Dinas Perhubungan",
    sla: "Instan",
    fee: "Sesuai Perda",
    status: "Terintegrasi QRIS",
    iconName: "Car",
    requirements: [
      "NOP (untuk PBB-P2) atau Kode Struk QRIS (untuk parkir & retribusi)",
      "Aplikasi perbankan / e-wallet pendukung QRIS",
    ],
    steps: [
      "Masukkan NOP atau pindai QR pada struk resmi petugas Dishub/Pasar",
      "Periksa rincian nominal resmi sesuai Perda Kota Manado",
      "Bayar instan dan simpan bukti lunas elektronik (e-Receipt)",
    ],
  },
  {
    id: "manado-sehat",
    title: "Antrean RSUD & Puskesmas Online",
    shortDesc: "Daftar poli rawat jalan di 16 Puskesmas dan RSUD Kota Manado, cek ketersediaan kamar & UHC.",
    category: "Kesehatan & Pendidikan",
    agency: "Dinas Kesehatan Kota Manado",
    sla: "Instan",
    fee: "Ditanggung UHC / BPJS",
    status: "Layanan Cepat",
    iconName: "Stethoscope",
    requirements: [
      "KTP Kota Manado / Kartu JKN-KIS aktif",
      "Pilih Puskesmas atau Poli tujuan sesuai jadwal praktik",
    ],
    steps: [
      "Pilih fasilitas kesehatan terdekat dan jam kunjungan",
      "Dapatkan nomor antrean digital di HP Anda",
      "Datang 15 menit sebelum giliran tanpa menunggu lama di loket",
    ],
  },
  {
    id: "ppdb-beasiswa",
    title: "SPMB Sekolah & Beasiswa Daerah",
    shortDesc: "Informasi zonasi SD/SMP Negeri, bantuan perlengkapan siswa, dan beasiswa prestasi mahasiswa Manado.",
    category: "Kesehatan & Pendidikan",
    agency: "Dinas Pendidikan & Kebudayaan",
    sla: "Sesuai Jadwal",
    fee: "Gratis (Rp0)",
    status: "Online 24 Jam",
    iconName: "GraduationCap",
    requirements: [
      "Kartu Keluarga Kota Manado & NISN siswa",
      "Rapor atau bukti prestasi akademik/non-akademik (untuk beasiswa)",
    ],
    steps: [
      "Cek radius zonasi otomatis berdasarkan titik koordinat rumah",
      "Unggah berkas pendaftaran sekolah atau pengajuan beasiswa",
      "Pantau hasil seleksi secara transparan & real-time",
    ],
  },
  {
    id: "manado-siaga-112",
    title: "Manado Siaga 112 & Info Banjir",
    shortDesc: "Panggilan darurat bebas pulsa 24 jam (kebakaran, ambulans, pohon tumbang, banjir) + pantauan sensor sungai.",
    category: "Darurat & Lingkungan",
    agency: "BPBD, Damkar & Diskominfo",
    sla: "< 10 Menit Respons",
    fee: "Bebas Pulsa (Rp0)",
    status: "Online 24 Jam",
    iconName: "ShieldAlert",
    requirements: [
      "Lokasi kejadian / titik patokan terdekat",
      "Foto kondisi lapangan (opsional untuk laporan via portal)",
    ],
    steps: [
      "Hubungi 112 atau kirim laporan cepat disertai titik lokasi",
      "Operator Command Center meneruskan langsung ke unit terdekat",
      "Pantau status kedatangan tim reaksi cepat secara langsung",
    ],
  },
  {
    id: "bank-sampah-pesisir",
    title: "Bank Sampah Pintar & Tukar Botol",
    shortDesc: "Tukar botol plastik di mesin Smart Recycling Bin kawasan wisata & kelurahan menjadi saldo digital.",
    category: "Darurat & Lingkungan",
    agency: "Dinas Lingkungan Hidup (DLH)",
    sla: "Instan",
    fee: "Dapat Poin / Saldo",
    status: "Terintegrasi QRIS",
    iconName: "Recycle",
    requirements: [
      "Botol plastik bersih (PET) atau kardus terpilah",
      "Pindai QR di titik mesin Smart Bin (Malalayang, Boulevard, Taman Kota)",
    ],
    steps: [
      "Masukkan botol plastik ke mesin Smart Recycling Bin terdekat",
      "Sistem menghitung otomatis dan menampilkan konversi poin",
      "Cairkan poin ke e-wallet atau tukar voucher belanja UMKM lokal",
    ],
  },
  {
    id: "e-tiket-bunaken",
    title: "Retribusi Wisata & Panduan Bunaken",
    shortDesc: "Pembayaran tiket masuk Taman Nasional Bunaken nontunai, jadwal kapal wisata, dan audio guide 3 bahasa.",
    category: "Perizinan & UMKM",
    agency: "Dinas Pariwisata Kota Manado",
    sla: "Instan",
    fee: "Tarif Resmi Wisata",
    status: "Terintegrasi QRIS",
    iconName: "Compass",
    requirements: [
      "Data jumlah wisatawan (Domestik / Mancanegara)",
      "Jadwal keberangkatan dari Dermaga Marina / Kalimas",
    ],
    steps: [
      "Pilih paket retribusi wisata bahari & jumlah pengunjung",
      "Bayar mudah via QRIS untuk mendapatkan e-Pass dermaga",
      "Akses peta interaktif dan panduan audio Indonesia / English / 中文",
    ],
  },
  {
    id: "pajak-daerah",
    title: "e-Pajak Daerah & Transparansi PAD",
    shortDesc: "Pelaporan dan pembayaran pajak hotel, restoran, reklame, serta pelacakan realisasi PAD secara terbuka.",
    category: "Pajak & Parkir",
    agency: "Bapenda Kota Manado",
    sla: "Instan",
    fee: "Sesuai Ketetapan",
    status: "Terintegrasi QRIS",
    iconName: "Receipt",
    requirements: [
      "NPWPD wajib pajak usaha di Kota Manado",
      "Rekapitulasi omzet bulanan (untuk pajak PBJT restoran/hotel)",
    ],
    steps: [
      "Masuk dengan akun wajib pajak daerah",
      "Input laporan pajak bulanan & terbitkan kode billing / QRIS",
      "Unduh Surat Setoran Pajak Daerah (SSPD) digital resmi",
    ],
  },
];

export const RIVER_SENSORS: RiverSensor[] = [
  {
    id: "das-tondano",
    name: "DAS Tondano (Jembatan Komo)",
    location: "Wenang – Tikala",
    waterLevelCm: 118,
    maxThresholdCm: 280,
    trend: "Stabil",
    status: "Aman",
    solarBattery: 94,
    lastUpdated: "2 menit lalu",
  },
  {
    id: "sungai-sario",
    name: "Sungai Sario (Hilir Boulevard)",
    location: "Sario – Wanea",
    waterLevelCm: 84,
    maxThresholdCm: 220,
    trend: "Menurun",
    status: "Aman",
    solarBattery: 98,
    lastUpdated: "1 menit lalu",
  },
  {
    id: "sungai-tikala",
    name: "Sungai Tikala (Paal Dua)",
    location: "Paal Dua – Tikala",
    waterLevelCm: 152,
    maxThresholdCm: 250,
    trend: "Naik Ringan",
    status: "Waspada",
    solarBattery: 89,
    lastUpdated: "Baru saja",
  },
  {
    id: "sungai-bailang",
    name: "Sungai Bailang – Tuminting",
    location: "Bunaken – Tuminting",
    waterLevelCm: 76,
    maxThresholdCm: 210,
    trend: "Stabil",
    status: "Aman",
    solarBattery: 91,
    lastUpdated: "3 menit lalu",
  },
];

export const KECAMATAN_LIST: KecamatanInfo[] = [
  {
    name: "Wenang",
    kelurahanCount: 12,
    population: "33.400+",
    focus: "Pusat Perdagangan, Pasar 45, Jembatan Soekarno & Kawasan Sejarah",
    zone: "Pesisir & Pusat",
    smartHub: "Command Center Parkir Digital & CCTV Pusat Kota",
  },
  {
    name: "Sario",
    kelurahanCount: 7,
    population: "22.100+",
    focus: "Koridor Bisnis Boulevard, Kuliner Pesisir & Perhotelan",
    zone: "Pesisir & Pusat",
    smartHub: "Zona QRIS Kuliner & Smart Recycling Bin Boulevard",
  },
  {
    name: "Malalayang",
    kelurahanCount: 9,
    population: "63.800+",
    focus: "Malalayang Beach Walk, Kampus Unsrat & Gerbang Selatan",
    zone: "Pesisir & Pusat",
    smartHub: "Smart Waterfront Promenade, Shared Power Bank & Audio Guide",
  },
  {
    name: "Wanea",
    kelurahanCount: 9,
    population: "60.500+",
    focus: "Permukiman Modern, Pendidikan & Sentra UMKM Jasa",
    zone: "Perbukitan & Permukiman",
    smartHub: "Layanan e-Kelurahan & Sensor Drainase Terpadu",
  },
  {
    name: "Tikala",
    kelurahanCount: 5,
    population: "31.200+",
    focus: "Pusat Pemerintahan (Balai Kota Manado) & Layanan Publik",
    zone: "Perbukitan & Permukiman",
    smartHub: "Mal Pelayanan Publik Digital & Call Center 112",
  },
  {
    name: "Paal Dua",
    kelurahanCount: 7,
    population: "45.600+",
    focus: "Kawasan Permukiman Berkembang & Koridor Ring Road",
    zone: "Perbukitan & Permukiman",
    smartHub: "Sensor Peringatan Dini Banjir DAS Tikala",
  },
  {
    name: "Singkil",
    kelurahanCount: 9,
    population: "53.900+",
    focus: "Kawasan Padat Pemukiman, Kuliner Tradisional & Pasar",
    zone: "Pesisir & Pusat",
    smartHub: "Komposter Organik Pasar & Penerangan Jalan Tenaga Surya",
  },
  {
    name: "Tuminting",
    kelurahanCount: 10,
    population: "54.700+",
    focus: "Pelabuhan Perikanan Tumumpa & Sentra Pengolahan Cakalang",
    zone: "Pesisir & Pusat",
    smartHub: "Pengering Tenaga Surya UMKM Ikan & Rantai Dingin Nelayan",
  },
  {
    name: "Mapanget",
    kelurahanCount: 10,
    population: "66.200+",
    focus: "Bandara Internasional Sam Ratulangi & Kawasan Ekonomi Baru",
    zone: "Gerbang Bandara",
    smartHub: "Gerbang Digital Wisatawan & Kiosk Informasi Multi-Bahasa",
  },
  {
    name: "Bunaken",
    kelurahanCount: 5,
    population: "26.400+",
    focus: "Pesisir Utara, Ekowisata Mangrove & Pemukiman Nelayan",
    zone: "Kepulauan & Wisata",
    smartHub: "Pengelolaan Sampah Pesisir & Ekowisata Terpadu",
  },
  {
    name: "Bunaken Kepulauan",
    kelurahanCount: 4,
    population: "6.500+",
    focus: "Taman Nasional Bunaken, Manado Tua & Siladen",
    zone: "Kepulauan & Wisata",
    smartHub: "e-Tiket Bahari QRIS, Audio Guide 3 Bahasa & Panel Surya Pulau",
  },
];

export const TOURISM_SPOTS: TourismSpot[] = [
  {
    id: "bunaken",
    title: "Taman Nasional Bunaken",
    subtitle: "Keajaiban Terumbu Karang Dunia di Jantung Segitiga Karang",
    tag: "Wisata Bahari Ikonik",
    image: "/images/wisata-bunaken.jpg",
    distance: "35 menit perahu dari Dermaga Manado",
    highlight: "390+ spesies karang & visibilitas air hingga 30 meter",
    audioGuide: {
      id: "Selamat datang di Taman Nasional Bunaken, permata bahari Sulawesi Utara yang berdiri sejak 1991. Di bawah perairan sejernih kristal ini terdapat dinding karang vertikal spektakuler dengan ratusan spesies ikan tropis dan penyu hijau.",
      en: "Welcome to Bunaken National Marine Park, the crown jewel of North Sulawesi. Beneath these crystal-clear waters lie dramatic vertical coral walls teeming with over 390 coral species, sea turtles, and reef fish.",
      zh: "欢迎来到布纳肯国家海洋公园——北苏拉威西的海洋明珠。在这片清澈见底的海水之下，隐藏着壮观的垂直珊瑚峭壁、390多种珊瑚与丰富的热带海洋生物。",
    },
  },
  {
    id: "soekarno",
    title: "Jembatan Soekarno & Teluk Manado",
    subtitle: "Ikon Arsitektur Modern Menghubungkan Pesisir Utara & Boulevard",
    tag: "Landmark Kota",
    image: "/images/jembatan-soekarno.jpg",
    distance: "Pusat Kota Manado (Wenang)",
    highlight: "Panorama senja Teluk Manado & latar Pulau Manado Tua",
    audioGuide: {
      id: "Jembatan Soekarno merupakan jembatan cable-stayed kebanggaan Kota Manado sepanjang 1.127 meter yang membelah muara Sungai Tondano, menjadi titik terbaik menikmati cahaya senja dan siluet Gunung Manado Tua.",
      en: "Soekarno Bridge is Manado's iconic 1,127-meter cable-stayed landmark spanning the Tondano estuary, offering sweeping twilight views over Manado Bay and the volcanic silhouette of Manado Tua Island.",
      zh: "苏加诺大桥是美娜多市标志性的斜拉桥，全长1127米，横跨通达诺河口，是欣赏美娜多湾落日余晖与老美娜多火山剪影的最佳地标。",
    },
  },
  {
    id: "kuliner",
    title: "Malalayang Beach Walk & Kuliner Pesisir",
    subtitle: "Ikan Bakar Dabu-Dabu, Tinutuan, dan Semarak UMKM Pesisir",
    tag: "Kuliner & UMKM",
    image: "/images/kuliner-manado.jpg",
    distance: "15 menit dari Pusat Kota",
    highlight: "Promenade tepi laut modern, ramah pejalan kaki & 100% dukung QRIS",
    audioGuide: {
      id: "Nikmati suasana senja di kawasan kuliner pesisir Manado. Cicipi kelezatan ikan bakar segar dengan sambal dabu-dabu, bubur Tinutuan yang hangat, pisang goroho, serta kelapa muda langsung di tepi Laut Sulawesi.",
      en: "Unwind along Manado's revitalized seaside promenade. Savor freshly grilled reef fish topped with zesty dabu-dabu salsa, comforting Tinutuan porridge, fried goroho banana, and chilled young coconut by the Celebes Sea.",
      zh: "漫步在美娜多现代海滨长廊，品尝现烤海鱼配特色达布达布辣椒酱、暖心美娜多蔬菜粥与清甜椰青，感受苏拉威西海畔最地道的烟火气。",
    },
  },
];

export const APBD_ALLOCATIONS = [
  {
    sector: "Infrastruktur, Drainase & Mitigasi Banjir",
    percent: 28,
    amount: "Rp 486,2 M",
    color: "bg-[#0b2545]",
    desc: "Normalisasi DAS, penerangan jalan tenaga surya, penataan pesisir & jalan lingkungan.",
  },
  {
    sector: "Pendidikan & Pengembangan SDM Unggul",
    percent: 24,
    amount: "Rp 416,8 M",
    color: "bg-teal-600",
    desc: "Revitalisasi sekolah negeri, digitalisasi kelas, dan beasiswa siswa/mahasiswa Manado.",
  },
  {
    sector: "Kesehatan Masyarakat & Jaminan UHC",
    percent: 19,
    amount: "Rp 329,9 M",
    color: "bg-sky-600",
    desc: "Layanan kesehatan gratis UHC, penguatan 16 Puskesmas & modernisasi RSUD Manado.",
  },
  {
    sector: "Pariwisata Bahari, UMKM & Ekonomi Kreatif",
    percent: 16,
    amount: "Rp 277,8 M",
    color: "bg-amber-500",
    desc: "Revitalisasi destinasi Bunaken–Malalayang, pasar bersih, dan pendampingan UMKM digital.",
  },
  {
    sector: "Transformasi Smart City & Layanan Publik",
    percent: 13,
    amount: "Rp 225,7 M",
    color: "bg-indigo-600",
    desc: "Integrasi layanan 1 pintu, sensor dini banjir IoT, Call Center 112 & keterbukaan data.",
  },
];

export const NEWS_ARTICLES: NewsArticle[] = [
  {
    id: "revitalisasi-smart-waterfront",
    title: "Pemkot Manado Perluas Koridor Smart Waterfront & Sistem Sensor Dini Banjir di 4 DAS Utama",
    excerpt:
      "Integrasi sensor ultrasonik bertenaga surya pada jembatan strategis kini terhubung langsung ke Command Center 112 untuk mempercepat respons cuaca ekstrem.",
    body: [
      "Pemerintah Kota Manado resmi memperluas jaringan pemantauan tinggi muka air berbasis Internet of Things (IoT) bertenaga surya di empat Daerah Aliran Sungai utama: Tondano, Sario, Tikala, dan Bailang.",
      "Sistem berbiaya efisien ini mengirimkan data ketinggian air setiap 60 detik langsung ke ruang kendali Manado Siaga 112 sekaligus dapat dipantau terbuka oleh masyarakat melalui Portal Resmi Kota Manado.",
      "Selain mitigasi bencana, penataan kawasan pesisir Malalayang hingga Boulevard juga dilengkapi penerangan jalan pintar berbasis sensor gerak dan stasiun daur ulang botol plastik untuk menjaga kebersihan Teluk Manado menuju Bunaken.",
    ],
    category: "Pembangunan",
    date: "16 Desember 2026",
    readTime: "3 menit baca",
    image: "/images/hero-manado.jpg",
    author: "Diskominfo Kota Manado",
  },
  {
    id: "digitalisasi-parkir-qris",
    title: "Uji Coba Parkir Tepi Jalan Digital QRIS Tingkatkan Transparansi PAD & Kesejahteraan Jukir",
    excerpt:
      "Mengadopsi perangkat handheld POS dengan cetak struk resmi, juru parkir di koridor pusat kota kini berstatus mitra resmi dengan pembagian insentif transparan.",
    body: [
      "Melalui kolaborasi Dinas Perhubungan dan Bapenda Kota Manado, sistem pencatatan parkir tepi jalan digital mulai diuji coba pada ruas jalan komersial di Kecamatan Wenang dan Sario.",
      "Juru parkir yang telah terdata tetap diberdayakan di lokasi semula, namun kini dibekali perangkat pencatat plat nomor dan printer struk QRIS. Masyarakat mendapatkan kepastian tarif sesuai Peraturan Daerah tanpa khawatir pungutan liar.",
      "Evaluasi awal menunjukkan transparansi transaksi meningkat signifikan sekaligus memastikan juru parkir memperoleh insentif resmi dan perlindungan sosial ketenagakerjaan.",
    ],
    category: "Pemerintahan",
    date: "14 Desember 2026",
    readTime: "4 menit baca",
    image: "/images/jembatan-soekarno.jpg",
    author: "Humas & Protokol Pemkot",
  },
  {
    id: "festival-bunaken-kuliner",
    title: "Kunjungan Wisatawan Mancanegara ke Bunaken Naik 28%, Audio Guide 3 Bahasa Resmi Diluncurkan",
    excerpt:
      "Wisatawan kini cukup memindai kode QR di dermaga dan titik wisata pesisir untuk mendengarkan panduan sejarah dan konservasi dalam bahasa Indonesia, Inggris, dan Mandarin.",
    body: [
      "Dinas Pariwisata Kota Manado meluncurkan papan informasi wisata berbasis QR Audio Guide di kawasan Malalayang Beach Walk, Dermaga penyeberangan Bunaken, dan sentra kuliner Boulevard.",
      "Inovasi sederhana namun berdampak tinggi ini memudahkan wisatawan lokal maupun mancanegara—termasuk wisatawan asal Tiongkok, Singapura, dan Eropa—mengenal kekayaan budaya Minahasa dan etika menjaga terumbu karang Bunaken.",
      "Seluruh pelaku UMKM kuliner dan suvenir di kawasan pesisir juga telah difasilitasi pembayaran QRIS serta QR Soundbox untuk mempercepat layanan di jam ramai.",
    ],
    category: "Pariwisata",
    date: "11 Desember 2026",
    readTime: "3 menit baca",
    image: "/images/wisata-bunaken.jpg",
    author: "Dinas Pariwisata Manado",
  },
  {
    id: "jadwal-mpp-akhir-tahun",
    title: "Pengumuman: Layanan Mal Pelayanan Publik & e-Dukcapil Tetap Buka di Akhir Pekan",
    excerpt:
      "Untuk mengakomodasi kebutuhan administrasi warga dan perantau yang pulang kampung, layanan cetak KTP-el dan perizinan beroperasi hingga Sabtu pukul 15.00 WITA.",
    body: [
      "Pemerintah Kota Manado memastikan seluruh layanan dasar kependudukan (KTP-el, KK, KIA) dan layanan perizinan UMKM di Mal Pelayanan Publik tetap beroperasi pada hari Sabtu sepanjang bulan Desember.",
      "Warga diimbau memanfaatkan fitur antrean daring melalui Portal Resmi Kota Manado agar tidak perlu menunggu lama di lokasi.",
      "Untuk kondisi kegawatdaruratan selama masa libur, layanan Manado Siaga 112, ambulans kota, dan tim reaksi cepat BPBD tetap bersiaga penuh 24 jam.",
    ],
    category: "Pengumuman",
    date: "9 Desember 2026",
    readTime: "2 menit baca",
    image: "/images/kuliner-manado.jpg",
    author: "Sekretariat Daerah Manado",
  },
];

export const INITIAL_REPORTS: CitizenReport[] = [
  {
    ticketId: "MND-2026-4812",
    category: "Jalan & Lampu PJU",
    kecamatan: "Malalayang",
    summary: "Lampu penerangan jalan tenaga surya padam di ruas akses menuju pantai Bahu.",
    status: "Selesai",
    timeAgo: "2 jam lalu",
  },
  {
    ticketId: "MND-2026-4819",
    category: "Drainase & Banjir",
    kecamatan: "Paal Dua",
    summary: "Sedimen dan ranting menyumbat saluran drainase utama dekat jembatan kecil.",
    status: "Dalam Penanganan",
    timeAgo: "45 menit lalu",
  },
  {
    ticketId: "MND-2026-4824",
    category: "Sampah Pesisir",
    kecamatan: "Sario",
    summary: "Mesin Smart Recycling Bin di kawasan Boulevard penuh, mohon pengosongan.",
    status: "Diverifikasi",
    timeAgo: "18 menit lalu",
  },
];
