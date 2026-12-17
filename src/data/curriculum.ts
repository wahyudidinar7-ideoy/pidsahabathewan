import {
  AnimalItem,
  CareScenario,
  FoodItem,
  IkTpKey,
  StudentRecord,
} from '../types/game';

export const ANIMALS: AnimalItem[] = [
  {
    id: 'kucing',
    name: 'Kucing',
    emoji: '🐱',
    legs: 4,
    foodId: 'daging',
    diet: 'Karnivora (Pemakan Daging)',
    coopSize: 'sedang',
    soundLabel: 'Meong! Meong!',
    soundPhrase: 'Meong, meong, meong!',
    furOrSkin: 'Berbulu halus',
    trackClue: 'Jejak kaki kecil dan empuk dengan 4 kaki',
    inGame1: true,
  },
  {
    id: 'ayam',
    name: 'Ayam',
    emoji: '🐔',
    legs: 2,
    foodId: 'biji',
    diet: 'Omnivora',
    coopSize: 'kecil',
    soundLabel: 'Kukuruyuk! Petok!',
    soundPhrase: 'Kukuruyuk, petok petok!',
    furOrSkin: 'Berbulu ringan',
    trackClue: 'Jejak kaki ramping bercabang dengan 2 kaki',
    inGame1: true,
  },
  {
    id: 'bebek',
    name: 'Bebek',
    emoji: '🦆',
    legs: 2,
    foodId: 'biji',
    diet: 'Omnivora',
    coopSize: 'sedang',
    soundLabel: 'Kwek! Kwek!',
    soundPhrase: 'Kwek, kwek, kwek!',
    furOrSkin: 'Berbulu rapi',
    trackClue: 'Jejak kaki lebar berselaput dengan 2 kaki',
    inGame1: true,
  },
  {
    id: 'kambing',
    name: 'Kambing',
    emoji: '🐐',
    legs: 4,
    foodId: 'rumput',
    diet: 'Herbivora (Pemakan Tumbuhan)',
    coopSize: 'sedang',
    soundLabel: 'Mbeee! Mbeee!',
    soundPhrase: 'Mbeee, mbeee!',
    furOrSkin: 'Berbulu dan bertanduk',
    trackClue: 'Jejak kaki berkuku belah dua dengan 4 kaki',
    inGame1: true,
  },
  {
    id: 'sapi',
    name: 'Sapi',
    emoji: '🐄',
    legs: 4,
    foodId: 'rumput',
    diet: 'Herbivora (Pemakan Tumbuhan)',
    coopSize: 'besar',
    soundLabel: 'Moooo! Moooo!',
    soundPhrase: 'Moooo, moooo!',
    furOrSkin: 'Tubuh besar berbulu pendek',
    trackClue: 'Jejak kaki besar berkuku empat yang kuat',
    inGame1: true,
  },
  {
    id: 'kelinci',
    name: 'Kelinci',
    emoji: '🐰',
    legs: 4,
    foodId: 'wortel',
    diet: 'Herbivora (Pemakan Tumbuhan)',
    coopSize: 'kecil',
    soundLabel: 'Cit cit! Lompat!',
    soundPhrase: 'Cit cit, aku melompat!',
    furOrSkin: 'Berbulu lembut dan bertelinga panjang',
    trackClue: 'Jejak kaki belakang panjang untuk melompat, 4 kaki',
    inGame1: true,
  },
  {
    id: 'gajah',
    name: 'Gajah',
    emoji: '🐘',
    legs: 4,
    foodId: 'rumput',
    diet: 'Herbivora (Pemakan Tumbuhan)',
    coopSize: 'besar',
    soundLabel: 'Preeeet!',
    soundPhrase: 'Preeeet! Suara belalai gajah!',
    furOrSkin: 'Tubuh sangat besar dengan belalai',
    trackClue: 'Jejak kaki bulat sangat besar dengan 4 kaki',
    inGame1: true,
  },
  {
    id: 'domba',
    name: 'Domba',
    emoji: '🐑',
    legs: 4,
    foodId: 'rumput',
    diet: 'Herbivora (Pemakan Tumbuhan)',
    coopSize: 'sedang',
    soundLabel: 'Mbeee! Bulu tebal!',
    soundPhrase: 'Mbeee, aku berbulu tebal!',
    furOrSkin: 'Berbulu tebal dan keriting',
    trackClue: 'Jejak kaki empat dari hewan berbulu tebal',
    inGame1: false,
  },
];

export const FOODS: FoodItem[] = [
  {
    id: 'rumput',
    name: 'Rumput',
    emoji: '🌿',
    bgClass: 'bg-emerald-100 border-emerald-400 text-emerald-900',
  },
  {
    id: 'wortel',
    name: 'Wortel',
    emoji: '🥕',
    bgClass: 'bg-orange-100 border-orange-400 text-orange-900',
  },
  {
    id: 'biji',
    name: 'Biji-bijian',
    emoji: '🌾',
    bgClass: 'bg-amber-100 border-amber-400 text-amber-900',
  },
  {
    id: 'daging',
    name: 'Daging',
    emoji: '🥩',
    bgClass: 'bg-rose-100 border-rose-400 text-rose-900',
  },
];

export const WORLD_GAMES = [
  {
    id: 'game1' as const,
    day: 'Hari 1',
    title: 'Suara Siapa Ya?',
    subtitle: 'Tebak Suara & Siluet',
    emoji: '🔊',
    cardClass: 'bg-amber-100 border-amber-400 hover:bg-amber-200',
    accentClass: 'bg-amber-500 text-white',
  },
  {
    id: 'game2' as const,
    day: 'Hari 2',
    title: 'Berapa Kakinya?',
    subtitle: 'Hitung Kaki, Jejak & 1-10',
    emoji: '🐾',
    cardClass: 'bg-sky-100 border-sky-400 hover:bg-sky-200',
    accentClass: 'bg-sky-600 text-white',
  },
  {
    id: 'game3' as const,
    day: 'Hari 3',
    title: 'Beri Aku Makan!',
    subtitle: 'Tarik Makanan ke Hewan',
    emoji: '🥕',
    cardClass: 'bg-emerald-100 border-emerald-400 hover:bg-emerald-200',
    accentClass: 'bg-emerald-600 text-white',
  },
  {
    id: 'game4' as const,
    day: 'Hari 4',
    title: 'Bangun Kandangku!',
    subtitle: 'Pilih Ukuran & Susun Balok',
    emoji: '🏡',
    cardClass: 'bg-orange-100 border-orange-400 hover:bg-orange-200',
    accentClass: 'bg-orange-500 text-white',
  },
  {
    id: 'game5' as const,
    day: 'Hari 5',
    title: 'Tiru Gerak & Sayang Hewan',
    subtitle: 'Bergerak & Berbuat Baik',
    emoji: '❤️',
    cardClass: 'bg-yellow-100 border-yellow-400 hover:bg-yellow-200',
    accentClass: 'bg-yellow-500 text-slate-900',
  },
];

export const MOVEMENTS_DAY5 = [
  {
    id: 'kelinci',
    animalName: 'Kelinci',
    emoji: '🐰',
    actionName: 'Melompat',
    instruction: 'Ayo melompat seperti kelinci! Hap, hap, hap!',
    animClass: 'animate-hop',
    soundAnimalId: 'kelinci' as const,
  },
  {
    id: 'gajah',
    animalName: 'Gajah',
    emoji: '🐘',
    actionName: 'Melangkah Berat',
    instruction: 'Ayo melangkah berat seperti gajah! Bum, bum, bum!',
    animClass: 'animate-stomp',
    soundAnimalId: 'gajah' as const,
  },
  {
    id: 'kucing',
    animalName: 'Kucing',
    emoji: '🐱',
    actionName: 'Merangkak',
    instruction: 'Ayo merangkak pelan seperti kucing! Meong!',
    animClass: 'animate-crawl',
    soundAnimalId: 'kucing' as const,
  },
];

export const CARE_SCENARIOS: CareScenario[] = [
  {
    id: 'lapar',
    prompt: 'Jika hewan terlihat lapar, apa yang harus kita lakukan?',
    animalEmoji: '🐄',
    options: [
      { id: 'a', label: 'Diberi makan dengan baik', isCorrect: true },
      { id: 'b', label: 'Dilempar batu', isCorrect: false },
      { id: 'c', label: 'Dibiarkan saja', isCorrect: false },
    ],
  },
  {
    id: 'kandang',
    prompt: 'Jika kandang hewan terlihat kotor, apa yang harus kita lakukan?',
    animalEmoji: '🐔',
    options: [
      { id: 'a', label: 'Dibersihkan supaya sehat', isCorrect: true },
      { id: 'b', label: 'Dibiarkan kotor terus', isCorrect: false },
      { id: 'c', label: 'Ditutup pintunya saja', isCorrect: false },
    ],
  },
  {
    id: 'sayang',
    prompt: 'Saat bertemu kucing di halaman rumah, sikap yang baik adalah...',
    animalEmoji: '🐱',
    options: [
      { id: 'a', label: 'Menyayangi dan tidak menyakiti', isCorrect: true },
      { id: 'b', label: 'Menarik ekornya', isCorrect: false },
      { id: 'c', label: 'Mengusir dengan kasar', isCorrect: false },
    ],
  },
  {
    id: 'giliran',
    prompt: 'Saat bermain bersama teman di kelas, kita harus...',
    animalEmoji: '🐰',
    options: [
      { id: 'a', label: 'Mau bergantian dan sabar menunggu giliran', isCorrect: true },
      { id: 'b', label: 'Merebut mainan teman', isCorrect: false },
      { id: 'c', label: 'Tidak mau antre', isCorrect: false },
    ],
  },
];

export const IKTP_DEFINITIONS: {
  key: IkTpKey;
  tpCode: string;
  tpTitle: string;
  indicator: string;
}[] = [
  {
    key: 'tp1_sayang',
    tpCode: 'TP 1',
    tpTitle: 'Nilai Agama & Budi Pekerti',
    indicator:
      'Menyebutkan binatang adalah ciptaan Tuhan & menunjukkan perilaku menyayangi hewan (tidak menyakiti, memberi makan, membersihkan kandang).',
  },
  {
    key: 'tp2_giliran',
    tpCode: 'TP 2',
    tpTitle: 'Jati Diri (Aturan Main)',
    indicator: 'Mau bergantian dan sabar menunggu giliran saat bermain.',
  },
  {
    key: 'tp2_gerak',
    tpCode: 'TP 2',
    tpTitle: 'Jati Diri (Motorik Kasar)',
    indicator:
      'Menirukan minimal 3 gerakan binatang darat secara terkoordinasi: melompat (kelinci), merangkak (kucing), melangkah berat (gajah).',
  },
  {
    key: 'tp3_kaki_makan',
    tpCode: 'TP 3',
    tpTitle: 'Literasi & STEAM (Klasifikasi)',
    indicator:
      'Mengelompokkan binatang darat berdasarkan jumlah kaki dan jenis makanannya lewat drag-and-drop.',
  },
  {
    key: 'tp3_membilang',
    tpCode: 'TP 3',
    tpTitle: 'Literasi & STEAM (Numerasi)',
    indicator: 'Membilang jumlah kaki / benda 1 sampai 10.',
  },
  {
    key: 'tp3_kandang',
    tpCode: 'TP 3',
    tpTitle: 'Literasi, STEAM & Teknologi',
    indicator:
      'Merancang miniatur kandang sesuai ukuran hewan dan menceritakan hasilnya.',
  },
];

export const SAMPLE_STUDENTS: StudentRecord[] = [
  {
    id: 'aisyah',
    name: 'Aisyah',
    avatarEmoji: '👧',
    presentToday: true,
    stars: { game1: 3, game2: 2, game3: 3, game4: 0, game5: 0 },
    iktp: {
      tp1_sayang: 'Berkembang Sesuai Harapan',
      tp2_giliran: 'Berkembang Sesuai Harapan',
      tp2_gerak: 'Mulai Muncul',
      tp3_kaki_makan: 'Berkembang Sesuai Harapan',
      tp3_membilang: 'Mulai Muncul',
      tp3_kandang: 'Belum Muncul',
    },
    anecdotes: [
      {
        id: 'note-1',
        date: 'Minggu 11',
        text: 'Aisyah mau bergantian dengan teman saat bermain Game 3 Beri Aku Makan.',
      },
    ],
    coopReflection: null,
    closingReflection: null,
  },
  {
    id: 'budi',
    name: 'Budi',
    avatarEmoji: '👦',
    presentToday: true,
    stars: { game1: 2, game2: 3, game3: 0, game4: 0, game5: 0 },
    iktp: {
      tp1_sayang: 'Mulai Muncul',
      tp2_giliran: 'Mulai Muncul',
      tp2_gerak: 'Belum Muncul',
      tp3_kaki_makan: 'Mulai Muncul',
      tp3_membilang: 'Berkembang Sesuai Harapan',
      tp3_kandang: 'Belum Muncul',
    },
    anecdotes: [
      {
        id: 'note-2',
        date: 'Minggu 11',
        text: 'Budi cepat menghitung jumlah kaki ayam (2) dan sapi (4) sampai 10.',
      },
    ],
    coopReflection: null,
    closingReflection: null,
  },
  {
    id: 'siti',
    name: 'Siti',
    avatarEmoji: '👧🏽',
    presentToday: false,
    stars: { game1: 0, game2: 0, game3: 0, game4: 0, game5: 0 },
    iktp: {
      tp1_sayang: 'Belum Muncul',
      tp2_giliran: 'Belum Muncul',
      tp2_gerak: 'Belum Muncul',
      tp3_kaki_makan: 'Belum Muncul',
      tp3_membilang: 'Belum Muncul',
      tp3_kandang: 'Belum Muncul',
    },
    anecdotes: [],
    coopReflection: null,
    closingReflection: null,
  },
];

export const STUDENT_AVATAR_CHOICES = ['👧', '👦', '👧🏽', '👦🏽', '👧🏻', '👦🏻'];
