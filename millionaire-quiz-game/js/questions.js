/* ==========================================
   WHO WANTS TO BE A MILLIONAIRE - QUESTION BANK
   Indonesian Default Questions (Level 1 to 15)
   ========================================== */

const DEFAULT_QUESTIONS = [
    // LEVEL 1 (Mudah)
    {
        level: 1,
        question: "Berapa jumlah warna pada bendera nasional Republik Indonesia?",
        options: ["1 Warna", "2 Warna", "3 Warna", "4 Warna"],
        correct: 1, // B: 2 Warna
        friendHint: "Pasti 2 warna, Merah dan Putih!"
    },
    {
        level: 1,
        question: "Ibu kota dari negara Republik Indonesia saat ini adalah...",
        options: ["Bandung", "Surabaya", "Jakarta", "Medan"],
        correct: 2, // C: Jakarta
        friendHint: "Jawabannya pasti Jakarta."
    },

    // LEVEL 2
    {
        level: 2,
        question: "Alat musik tradisional khas Jawa Barat yang terbuat dari bambu adalah...",
        options: ["Angklung", "Gamelan", "Sasando", "Kolintang"],
        correct: 0, // A: Angklung
        friendHint: "Angklung terbuat dari bambu dan digoyangkan."
    },
    {
        level: 2,
        question: "Hewan khas Indonesia yang dikenal sebagai kadal terbesar di dunia adalah...",
        options: ["Bekantan", "Komodo", "Harimau Sumatra", "Anoa"],
        correct: 1, // B: Komodo
        friendHint: "Komodo berasal dari Nusa Tenggara."
    },

    // LEVEL 3
    {
        level: 3,
        question: "Lagu nasional 'Indonesia Raya' diciptakan oleh...",
        options: ["Ismail Marzuki", "C. Simanjuntak", "W.R. Soepratman", "Ibu Soed"],
        correct: 2, // C: W.R. Soepratman
        friendHint: "W.R. Soepratman pencipta Indonesia Raya."
    },
    {
        level: 3,
        question: "Mata uang resmi yang digunakan di negara Jepang adalah...",
        options: ["Won", "Yen", "Yuan", "Ringgit"],
        correct: 1, // B: Yen
        friendHint: "Di Jepang menggunakan mata uang Yen."
    },

    // LEVEL 4
    {
        level: 4,
        question: "Planet terdekat dari Matahari dalam sistem Tata Surya kita adalah...",
        options: ["Venus", "Merkurius", "Mars", "Jupiter"],
        correct: 1, // B: Merkurius
        friendHint: "Urutan pertama dari matahari adalah Merkurius."
    },
    {
        level: 4,
        question: "Candi Borobudur yang merupakan candi Buddha terbesar terletak di provinsi...",
        options: ["Jawa Timur", "Jawa Tengah", "D.I. Yogyakarta", "Jawa Barat"],
        correct: 1, // B: Jawa Tengah
        friendHint: "Borobudur ada di Magelang, Jawa Tengah."
    },

    // LEVEL 5 (Titik Aman 1)
    {
        level: 5,
        question: "Unsur kimia dengan lambang 'O' dan nomor atom 8 adalah...",
        options: ["Emas (Aurum)", "Hidrogen", "Oksigen", "Osmium"],
        correct: 2, // C: Oksigen
        friendHint: "O berarti Oksigen yang kita hirup."
    },
    {
        level: 5,
        question: "Siapakah wakil presiden Indonesia yang pertama mendampingi Ir. Soekarno?",
        options: ["Mohammad Hatta", "Adam Malik", "Sutan Sjahrir", "Ki Hajar Dewantara"],
        correct: 0, // A: Mohammad Hatta
        friendHint: "Bung Hatta adalah wakil presiden pertama."
    },

    // LEVEL 6
    {
        level: 6,
        question: "Danau vulkanik terbesar di Indonesia dan Asia Tenggara adalah...",
        options: ["Danau Toba", "Danau Maninjau", "Danau Sentani", "Danau Singkarak"],
        correct: 0, // A: Danau Toba
        friendHint: "Danau Toba berada di Sumatera Utara."
    },

    // LEVEL 7
    {
        level: 7,
        question: "Benua terkecil di dunia berdasarkan luas wilayah daratan adalah...",
        options: ["Benua Eropa", "Benua Australia", "Benua Antartika", "Benua Afrika"],
        correct: 1, // B: Benua Australia
        friendHint: "Australia adalah benua terkecil."
    },

    // LEVEL 8
    {
        level: 8,
        question: "Penemu lampu pijar yang terkenal dalam sejarah dunia adalah...",
        options: ["Alexander Graham Bell", "Nikola Tesla", "Thomas Alva Edison", "Albert Einstein"],
        correct: 2, // C: Thomas Alva Edison
        friendHint: "Thomas Alva Edison mengembangkan lampu pijar."
    },

    // LEVEL 9
    {
        level: 9,
        question: "Mamalia laut terbesar di dunia yang masih hidup hingga saat ini adalah...",
        options: ["Hiu Paus", "Paus Biru", "Paus Orca", "Lumba-lumba Botol"],
        correct: 1, // B: Paus Biru
        friendHint: "Paus Biru (Blue Whale) adalah yang terbesar."
    },

    // LEVEL 10 (Titik Aman 2)
    {
        level: 10,
        question: "Di kota manakah naskah Proklamasi Kemerdekaan Indonesia dibacakan pada 17 Agustus 1945?",
        options: ["Surakarta", "Jakarta", "Bandung", "Yogyakarta"],
        correct: 1, // B: Jakarta
        friendHint: "Dibacakan di jalan Pegangsaan Timur No. 56, Jakarta."
    },

    // LEVEL 11
    {
        level: 11,
        question: "Organ tubuh manusia yang berfungsi memfilter darah dan menghasilkan urine adalah...",
        options: ["Hati (Liver)", "Ginjal", "Paru-paru", "Jantung"],
        correct: 1, // B: Ginjal
        friendHint: "Ginjal menyaring darah dan membuang limbah cair."
    },

    // LEVEL 12
    {
        level: 12,
        question: "Negara manakah yang memiliki jumlah penduduk terbanyak di dunia per 2024?",
        options: ["Tiongkok", "Amerika Serikat", "India", "Indonesia"],
        correct: 2, // C: India
        friendHint: "India baru-baru ini menyalip Tiongkok."
    },

    // LEVEL 13
    {
        level: 13,
        question: "Siapakah pengarang novel terkenal 'Laskar Pelangi'?",
        options: ["Pramoedya Ananta Toer", "Andrea Hirata", "Tere Liye", "Dee Lestari"],
        correct: 1, // B: Andrea Hirata
        friendHint: "Andrea Hirata menulis Laskar Pelangi."
    },

    // LEVEL 14
    {
        level: 14,
        question: "Struktur bangunan tertinggi di dunia saat ini adalah...",
        options: ["Shanghai Tower", "Burj Khalifa", "Merdeka 118", "Abraj Al Bait"],
        correct: 1, // B: Burj Khalifa
        friendHint: "Burj Khalifa di Dubai, Uni Emirat Arab."
    },

    // LEVEL 15 (Soal 1 Milyar!)
    {
        level: 15,
        question: "Manakah dari gas berikut yang memberikan kontribusi persentase terbesar dalam komposisi atmosfer bumi?",
        options: ["Oksigen", "Karbondioksida", "Nitrogen", "Argon"],
        correct: 2, // C: Nitrogen (~78%)
        friendHint: "Nitrogen menyusun sekitar 78% atmosfer bumi!"
    }
];

// Switch Backup Questions (Digunakan saat Bantuan Ganti Soal diaktifkan)
const BACKUP_QUESTIONS = [
    {
        level: 1,
        question: "Hewan apa yang dikenal sebagai 'Raja Hutan'?",
        options: ["Singa", "Harimau", "Serigala", "Gajah"],
        correct: 0,
        friendHint: "Jawabannya Singa."
    },
    {
        level: 5,
        question: "Segitiga yang memiliki ketiga sisi sama panjang disebut...",
        options: ["Sama Kaki", "Siku-siku", "Sama Sisi", "Sembarang"],
        correct: 2,
        friendHint: "Sama sisi pastinya."
    },
    {
        level: 10,
        question: "Candi Prambanan dibangun terutama untuk memuja dewa-dewa dalam agama...",
        options: ["Buddha", "Hindu", "Konghucu", "Taoisme"],
        correct: 1,
        friendHint: "Prambanan adalah candi Hindu."
    },
    {
        level: 15,
        question: "Siapakah ilmuwan yang mengemukakan Teori Relativitas Khusus dan Umum?",
        options: ["Isaac Newton", "Galileo Galilei", "Albert Einstein", "Stephen Hawking"],
        correct: 2,
        friendHint: "Albert Einstein sang jenius fisika."
    }
];
