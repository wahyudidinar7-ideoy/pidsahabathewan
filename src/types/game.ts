export type AnimalId =
  | 'kucing'
  | 'ayam'
  | 'bebek'
  | 'kambing'
  | 'sapi'
  | 'kelinci'
  | 'gajah'
  | 'domba';

export type FoodId = 'rumput' | 'wortel' | 'biji' | 'daging';

export type DietCategory =
  | 'Herbivora (Pemakan Tumbuhan)'
  | 'Karnivora (Pemakan Daging)'
  | 'Omnivora';

export type CoopSize = 'kecil' | 'sedang' | 'besar';

export type ScreenId =
  | 'home'
  | 'game1'
  | 'game2'
  | 'game3'
  | 'game4'
  | 'game5'
  | 'closing'
  | 'teacher';

export type IkTpLevel =
  | 'Belum Muncul'
  | 'Mulai Muncul'
  | 'Berkembang Sesuai Harapan';

export type IkTpKey =
  | 'tp1_sayang'
  | 'tp2_giliran'
  | 'tp2_gerak'
  | 'tp3_kaki_makan'
  | 'tp3_membilang'
  | 'tp3_kandang';

export interface AnimalItem {
  id: AnimalId;
  name: string;
  emoji: string;
  legs: 2 | 4;
  foodId: FoodId;
  diet: DietCategory;
  coopSize: CoopSize;
  soundLabel: string;
  soundPhrase: string;
  furOrSkin: string;
  trackClue: string;
  inGame1: boolean;
}

export interface FoodItem {
  id: FoodId;
  name: string;
  emoji: string;
  bgClass: string;
}

export interface CareScenario {
  id: string;
  prompt: string;
  animalEmoji: string;
  options: {
    id: string;
    label: string;
    isCorrect: boolean;
  }[];
}

export interface AnecdotalNote {
  id: string;
  date: string;
  text: string;
}

export interface CoopReflectionRecord {
  animalName: string;
  coopSize: string;
  blockCount: number;
  whyBuiltAnswer: string;
  dirtyCoopAnswer: string;
  updatedAt: string;
}

export interface ClosingReflectionRecord {
  emotion: 'Senang' | 'Bangga' | 'Ingin Tahu Lagi' | '';
  learnedTopics: string[];
  updatedAt: string;
}

export interface StudentRecord {
  id: string;
  name: string;
  avatarEmoji: string;
  presentToday: boolean;
  stars: {
    game1: number;
    game2: number;
    game3: number;
    game4: number;
    game5: number;
  };
  iktp: Record<IkTpKey, IkTpLevel>;
  anecdotes: AnecdotalNote[];
  coopReflection: CoopReflectionRecord | null;
  closingReflection: ClosingReflectionRecord | null;
}
