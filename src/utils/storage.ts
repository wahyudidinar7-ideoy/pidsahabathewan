import { SAMPLE_STUDENTS, STUDENT_AVATAR_CHOICES } from '../data/curriculum';
import {
  ClosingReflectionRecord,
  CoopReflectionRecord,
  IkTpKey,
  IkTpLevel,
  StudentRecord,
} from '../types/game';

const STUDENTS_KEY = 'sahabat_hewan_students_v1';
const ACTIVE_STUDENT_KEY = 'sahabat_hewan_active_student_v1';

export function loadStudents(): StudentRecord[] {
  try {
    const raw = localStorage.getItem(STUDENTS_KEY);
    if (!raw) {
      localStorage.setItem(STUDENTS_KEY, JSON.stringify(SAMPLE_STUDENTS));
      return SAMPLE_STUDENTS;
    }
    const parsed = JSON.parse(raw) as StudentRecord[];
    if (!Array.isArray(parsed) || parsed.length === 0) {
      localStorage.setItem(STUDENTS_KEY, JSON.stringify(SAMPLE_STUDENTS));
      return SAMPLE_STUDENTS;
    }
    return parsed;
  } catch {
    return SAMPLE_STUDENTS;
  }
}

export function saveStudents(students: StudentRecord[]): void {
  try {
    localStorage.setItem(STUDENTS_KEY, JSON.stringify(students));
  } catch {
    // Ignore storage quota issues
  }
}

export function loadActiveStudentId(students: StudentRecord[]): string {
  try {
    const saved = localStorage.getItem(ACTIVE_STUDENT_KEY);
    if (saved && students.some((s) => s.id === saved)) {
      return saved;
    }
  } catch {
    // Ignore
  }
  return students[0]?.id ?? 'aisyah';
}

export function saveActiveStudentId(studentId: string): void {
  try {
    localStorage.setItem(ACTIVE_STUDENT_KEY, studentId);
  } catch {
    // Ignore
  }
}

export function createNewStudent(name: string, indexOffset: number): StudentRecord {
  const cleanName = name.trim();
  const avatar =
    STUDENT_AVATAR_CHOICES[indexOffset % STUDENT_AVATAR_CHOICES.length];
  return {
    id: `anak-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
    name: cleanName,
    avatarEmoji: avatar,
    presentToday: true,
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
  };
}

export function getTotalStars(student: StudentRecord): number {
  return (
    student.stars.game1 +
    student.stars.game2 +
    student.stars.game3 +
    student.stars.game4 +
    student.stars.game5
  );
}

export function promoteIkTp(
  current: IkTpLevel,
  target: IkTpLevel
): IkTpLevel {
  const rank: Record<IkTpLevel, number> = {
    'Belum Muncul': 0,
    'Mulai Muncul': 1,
    'Berkembang Sesuai Harapan': 2,
  };
  return rank[target] > rank[current] ? target : current;
}

export function updateStudentGameCompletion(
  students: StudentRecord[],
  studentId: string,
  gameKey: keyof StudentRecord['stars'],
  earnedStars: number,
  iktpUpdates: Partial<Record<IkTpKey, IkTpLevel>>,
  extra?: {
    coopReflection?: CoopReflectionRecord;
    closingReflection?: ClosingReflectionRecord;
  }
): StudentRecord[] {
  const next = students.map((student) => {
    if (student.id !== studentId) return student;
    const updatedIkTp = { ...student.iktp };
    (Object.keys(iktpUpdates) as IkTpKey[]).forEach((key) => {
      const targetLevel = iktpUpdates[key];
      if (targetLevel) {
        updatedIkTp[key] = promoteIkTp(updatedIkTp[key], targetLevel);
      }
    });

    return {
      ...student,
      presentToday: true,
      stars: {
        ...student.stars,
        [gameKey]: Math.max(student.stars[gameKey], earnedStars),
      },
      iktp: updatedIkTp,
      coopReflection: extra?.coopReflection ?? student.coopReflection,
      closingReflection: extra?.closingReflection ?? student.closingReflection,
    };
  });
  saveStudents(next);
  return next;
}
