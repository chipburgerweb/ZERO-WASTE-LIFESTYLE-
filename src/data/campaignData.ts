export interface HeroStat {
  value: string;
  label: string;
  context: string;
}

export interface FiveRPrinciple {
  id: string;
  order: string;
  english: string;
  indonesian: string;
  summary: string;
  beginnerAction: string;
  steps: string[];
  impactNote: string;
  botPrompt: string;
}

export type UpcyclingCategory = 'Semua' | 'Pemula' | 'Dekorasi' | 'Fungsional';

export interface UpcyclingIdea {
  id: string;
  sourceMaterial: string;
  title: string;
  difficulty: 'Pemula' | 'Menengah';
  category: 'Dekorasi' | 'Fungsional';
  duration: string;
  image: string;
  imageAlt: string;
  description: string;
  materials: string[];
  steps: string[];
  botPrompt: string;
}

export interface ConsultationTopic {
  label: string;
  prompt: string;
}

export const HERO_IMAGE = '/src/assets/images/hero_zero_waste_1796189074056.jpg';

export const HERO_STATS: HeroStat[] = [
  {
    value: '18,5%',
    label: 'Komposisi sampah plastik',
    context: 'Proporsi rata-rata sampah plastik dari total timbulan sampah nasional per tahun.',
  },
  {
    value: '156+ botol',
    label: 'Plastik dihindari per tahun',
    context: 'Estimasi penghematan satu orang yang konsisten membawa tumbler 3 kali seminggu.',
  },
  {
    value: '40%',
    label: 'Sisa organik bisa dikompos',
    context: 'Porsi sampah dapur rumah tangga yang dapat kembali menjadi pupuk tanaman.',
  },
  {
    value: '5 prinsip',
    label: 'Langkah bertahap 5R',
    context: 'Kerangka praktis dari menolak barang sekali pakai hingga mengompos sisa organik.',
  },
];

export const FIVE_R_PRINCIPLES: FiveRPrinciple[] = [
  {
    id: 'refuse',
    order: '01',
    english: 'Refuse',
    indonesian: 'Tolak',
    summary:
      'Menolak barang sekali pakai yang sebenarnya tidak dibutuhkan sejak awal agar tidak masuk ke rumah.',
    beginnerAction: 'Ucapkan "tanpa kantong plastik dan sedotan, ya" setiap kali membeli makanan atau minuman.',
    steps: [
      'Tolak kantong kresek saat hanya membeli 1–2 barang kecil.',
      'Minta tanpa sendok plastik dan tisu berlebih saat pesan makanan daring.',
      'Hindari brosur kertas atau suvenir promosi yang jarang dipakai.',
    ],
    impactNote: 'Mencegah sampah paling efektif karena menghentikan produksi limbah dari sumbernya.',
    botPrompt: 'Bagaimana cara sopan dan praktis menerapkan prinsip Refuse (Tolak) untuk pemula saat belanja harian?',
  },
  {
    id: 'reduce',
    order: '02',
    english: 'Reduce',
    indonesian: 'Kurangi',
    summary:
      'Mengurangi konsumsi berlebihan dengan membeli sesuai kebutuhan, memilih kemasan isi ulang, dan merawat barang yang sudah ada.',
    beginnerAction: 'Buat daftar belanja mingguan sebelum ke pasar agar tidak membeli bahan makanan berlebih.',
    steps: [
      'Pilih produk kemasan besar atau isi ulang (refill) untuk sabun dan kebutuhan dapur.',
      'Terapkan jeda 48 jam sebelum membeli barang non-esensial secara impulsif.',
      'Rencanakan menu makan mingguan untuk menekan sisa makanan terbuang.',
    ],
    impactNote: 'Mengurangi pengeluaran rumah tangga sekaligus memangkas volume kemasan harian.',
    botPrompt: 'Berikan tips praktis menerapkan prinsip Reduce (Kurangi) di dapur dan saat belanja bulanan.',
  },
  {
    id: 'reuse',
    order: '03',
    english: 'Reuse',
    indonesian: 'Gunakan Kembali',
    summary:
      'Memperpanjang usia pakai barang sehari-hari dengan memilih wadah pakai ulang atau memodifikasi barang bekas (upcycling).',
    beginnerAction: 'Siapkan satu paket tas belanja kain, tumbler, dan kotak makan di tas harian Anda.',
    steps: [
      'Gunakan stoples kaca bekas selai atau kopi untuk menyimpan bumbu dan biji-bijian.',
      'Ubah kaus katun lama yang sudah tidak terpakai menjadi kain lap dapur atau tas jinjing.',
      'Perbaiki pakaian atau perabot ringan sebelum memutuskan membeli yang baru.',
    ],
    impactNote: 'Satu tas kain yang dipakai rutin dapat menggantikan ratusan kantong plastik per tahun.',
    botPrompt: 'Apa saja ide Reuse dan pemanfaatan barang bekas rumah tangga yang paling mudah dimulai minggu ini?',
  },
  {
    id: 'recycle',
    order: '04',
    english: 'Recycle',
    indonesian: 'Daur Ulang',
    summary:
      'Memilah sampah anorganik bersih yang tidak lagi bisa dipakai ulang agar dapat disetor ke bank sampah atau fasilitas daur ulang.',
    beginnerAction: 'Bilas dan keringkan botol plastik, kardus, serta kaleng sebelum dipisahkan di rumah.',
    steps: [
      'Sediakan minimal dua wadah terpisah di rumah: organik dan anorganik terpilah.',
      'Pastikan kemasan bebas sisa makanan atau cairan agar tidak mencemari kertas dan kardus.',
      'Setorkan sampah anorganik terpilah ke bank sampah terdekat atau layanan penjemputan daur ulang.',
    ],
    impactNote: 'Pemilahan bersih meningkatkan peluang material benar-benar terdaur ulang secara layak.',
    botPrompt: 'Bagaimana cara memilah sampah anorganik yang benar di rumah sebelum disetor ke bank sampah?',
  },
  {
    id: 'rot',
    order: '05',
    english: 'Rot',
    indonesian: 'Komposkan',
    summary:
      'Mengolah sisa sayur, kulit buah, ampas kopi, dan daun kering menjadi kompos alami penyubur tanah alih-alih menumpuk di TPA.',
    beginnerAction: 'Mulai dengan wadah komposter sederhana atau metode biopori untuk kulit buah dan sisa sayur.',
    steps: [
      'Kumpulkan potongan sayur, kulit buah, cangkang telur, dan ampas teh/kopi di wadah tertutup.',
      'Seimbangkan bahan basah (sisa dapur) dengan bahan kering (daun kering atau sobekan kardus cokelat).',
      'Aduk berkala agar aerasi terjaga, bebas bau, dan panen kompos matang dalam 4–8 minggu.',
    ],
    impactNote: 'Mengompos mencegah gas metana dari sampah organik yang terperangkap di tempat pembuangan akhir.',
    botPrompt: 'Bagaimana cara membuat kompos rumahan yang tidak berbau untuk rumah atau kamar kos dengan lahan terbatas?',
  },
];

export const UPCYCLING_IDEAS: UpcyclingIdea[] = [
  {
    id: 'glass-bottle',
    sourceMaterial: 'Botol Kaca Bekas',
    title: 'Lampu Meja Hangat & Vas Hidroponik Mini',
    difficulty: 'Pemula',
    category: 'Dekorasi',
    duration: '20 menit',
    image: '/src/assets/images/upcycle_glass_bottle_1796189075570.jpg',
    imageAlt: 'Botol kaca bekas diubah menjadi lampu hias hangat dan vas tanaman hidroponik di rak kayu',
    description:
      'Botol kaca bekas sirup, kecap, atau minuman dingin punya kilau bening yang elegan saat dijadikan lampu tidur berdaya rendah maupun wadah propagasi tanaman sirih gading dan kemangi.',
    materials: ['Botol kaca bersih', 'Lampu LED kawat bertutup gabus atau air bersih', 'Stek tanaman herbal/hias'],
    steps: [
      'Rendam botol dalam air hangat bersabun selama 15 menit agar label dan lem terlepas bersih tanpa goresan.',
      'Keringkan bagian dalam botol hingga benar-benar bebas embun jika akan dipakai sebagai lampu hias.',
      'Untuk lampu meja, masukkan untaian lampu LED kawat hangat perlahan dan tutup mulut botol dengan penutup gabus.',
      'Untuk vas hidroponik, isi 3/4 botol dengan air bersih, letakkan stek tanaman, dan ganti air setiap 4–5 hari.',
    ],
    botPrompt: 'Berikan inspirasi variasi upcycling botol kaca bekas lainnya selain lampu hias dan vas tanaman.',
  },
  {
    id: 'cardboard-box',
    sourceMaterial: 'Kardus Bekas Paket',
    title: 'Organizer Meja Kerja & Sekat Laci Modular',
    difficulty: 'Pemula',
    category: 'Fungsional',
    duration: '30 menit',
    image: '/src/assets/images/upcycle_cardboard_1796189076558.jpg',
    imageAlt: 'Kardus bekas paket diubah menjadi kotak organizer meja kerja dan sekat laci rapi berlapis kertas kraft',
    description:
      'Alih-alih menumpuk di gudang, kardus bekas kiriman belanja daring berstruktur kuat untuk disulap menjadi rak buku mini, tempat alat tulis, dan sekat laci custom sesuai ukuran meja.',
    materials: ['Kardus bekas tebal', 'Cutter & penggaris', 'Lem kertas ramah lingkungan', 'Kertas kraft atau kain perca'],
    steps: [
      'Ukur dimensi laci atau area meja kerja, lalu gambar pola potongan kotak dengan tinggi bertingkat.',
      'Potong kardus secara presisi dan rekatkan sisi-sisinya menggunakan lem putih atau selotip kertas.',
      'Lapisi permukaan luar dengan kertas kraft polos atau sisa kain linen agar tampak rapi dan tahan lama.',
      'Susun beberapa modul kotak berdampingan untuk memisahkan buku catatan, pena, dan klip kertas.',
    ],
    botPrompt: 'Saya punya banyak kardus bekas paket di rumah. Bagaimana cara membuat organizer yang kokoh dan tahan lembap?',
  },
  {
    id: 'old-clothes',
    sourceMaterial: 'Pakaian Lama',
    title: 'Tote Bag Tanpa Jahit & Tatakan Gelas Anyam',
    difficulty: 'Menengah',
    category: 'Fungsional',
    duration: '35 menit',
    image: '/src/assets/images/upcycle_old_clothes_1796189077496.jpg',
    imageAlt: 'Kaus katun dan denim lama diubah menjadi tas belanja anyam serta tatakan gelas melingkar buatan tangan',
    description:
      'Kaus katun melar atau celana denim usang masih menyimpan serat kain yang kuat. Potong menjadi helaian tali kain (t-shirt yarn) untuk tas belanja pakai ulang dan tatakan gelas tahan panas.',
    materials: ['Kaus katun atau denim lama', 'Gunting kain tajam', 'Penggaris atau kapur penanda'],
    steps: [
      'Cuci bersih pakaian lama, lalu potong bagian lengan dan kerah kaus membentuk pola pegangan tas belanja.',
      'Gunting bagian bawah kaus menjadi rumbai berjarak 2 cm, kemudian ikat simpul mati antar sisi depan dan belakang dengan rapat.',
      'Untuk tatakan gelas, potong sisa kain menjadi 3 strip panjang, kepang memanjang, lalu gulung melingkar.',
      'Kunci ujung kepangan dengan simpul kuat atau jahitan jelujur sederhana agar tatakan rata dan tidak mudah terurai.',
    ],
    botPrompt: 'Pakaian katun dan jeans lama di lemari saya menumpuk. Apa ide upcycling paling berguna tanpa mesin jahit?',
  },
  {
    id: 'tin-can',
    sourceMaterial: 'Kaleng Bekas Makanan',
    title: 'Pot Tanaman Herbal Dapur (Kemangi & Mint)',
    difficulty: 'Pemula',
    category: 'Dekorasi',
    duration: '25 menit',
    image: '/src/assets/images/upcycle_tin_can_1796189079414.jpg',
    imageAlt: 'Kaleng bekas makanan dicat warna hijau sage, krem, dan terakota sebagai pot tanaman herbal di jendela dapur',
    description:
      'Kaleng bekas susu, kornet, atau buah kalengan mudah diubah menjadi deretan pot herbal dapur di ambang jendela—membantu Anda memetik daun mint, kemangi, atau rosemary segar setiap hari.',
    materials: ['Kaleng bekas bersih', 'Paku & palu kecil', 'Cat akrilik matte earth-tone', 'Media tanam & bibit herbal'],
    steps: [
      'Cuci bersih kaleng, pastikan tepi atas tidak tajam (ratakan dengan tang atau amplas halus).',
      'Buat 4–5 lubang drainase di bagian dasar kaleng menggunakan paku agar air siraman tidak menggenang.',
      'Lapisi bagian luar dengan cat akrilik matte bernuansa hijau sage, krem, atau terakota dan biarkan kering sempurna.',
      'Isi dasar pot dengan kerikil kecil, masukkan media tanam gembur, lalu tanam bibit herbal favorit Anda.',
    ],
    botPrompt: 'Tips merawat tanaman herbal dapur di pot kaleng bekas agar tidak cepat berkarat dan tumbuh subur?',
  },
];

export const CONSULTATION_TOPICS: ConsultationTopic[] = [
  {
    label: 'Rencana Zero Waste 7 hari untuk pemula',
    prompt: 'Buatkan rencana langkah kecil Zero Waste selama 7 hari yang realistis untuk pemula.',
  },
  {
    label: 'Ide upcycling barang bekas di rumah saya',
    prompt: 'Saya ingin memanfaatkan botol plastik, kardus, dan kaleng bekas di rumah. Rekomendasikan proyek upcycling paling praktis.',
  },
  {
    label: 'Cara mulai kompos tanpa bau di lahan sempit',
    prompt: 'Bagaimana cara memulai kompos sisa sayur dapur di rumah lahan sempit agar tidak berbau dan bebas lalat?',
  },
  {
    label: 'Tips belanja pasar & minimarket minim plastik',
    prompt: 'Apa saja tips belanja mingguan di pasar tradisional maupun minimarket agar hampir tanpa sampah plastik?',
  },
];
