import { useCallback, useEffect, useState } from 'react';
import { ClosingReflection } from './components/ClosingReflection';
import { Game1SoundSilhouette } from './components/Game1SoundSilhouette';
import { Game2LegsTracks } from './components/Game2LegsTracks';
import { Game3FeedAnimal } from './components/Game3FeedAnimal';
import { Game4BuildCoop } from './components/Game4BuildCoop';
import { Game5MoveAndCare } from './components/Game5MoveAndCare';
import { HomeScreen } from './components/HomeScreen';
import { MascotHeader } from './components/MascotHeader';
import { TeacherMode } from './components/TeacherMode';
import {
  ClosingReflectionRecord,
  CoopReflectionRecord,
  IkTpKey,
  IkTpLevel,
  ScreenId,
  StudentRecord,
} from './types/game';
import { setSoundMuted, speakText } from './utils/sound';
import {
  createNewStudent,
  loadActiveStudentId,
  loadStudents,
  saveActiveStudentId,
  saveStudents,
  updateStudentGameCompletion,
} from './utils/storage';

export default function App() {
  const [students, setStudents] = useState<StudentRecord[]>(() =>
    loadStudents()
  );
  const [activeStudentId, setActiveStudentId] = useState<string>(() =>
    loadActiveStudentId(loadStudents())
  );
  const [screen, setScreen] = useState<ScreenId>('home');
  const [instruction, setInstruction] = useState<string>(
    'Halo sahabat! Ketuk namamu, lalu pilih permainan hewan darat!'
  );
  const [isMuted, setIsMuted] = useState(false);

  const activeStudent =
    students.find((s) => s.id === activeStudentId) ?? students[0];

  useEffect(() => {
    if (screen === 'home') {
      setInstruction(
        `Halo ${activeStudent.name}! Ayo pilih dunia bermain bersama Kakak Gajah!`
      );
    }
  }, [screen, activeStudent.name]);

  const handleSelectStudent = useCallback((studentId: string) => {
    setActiveStudentId(studentId);
    saveActiveStudentId(studentId);
    setStudents((prev) => {
      const next = prev.map((s) =>
        s.id === studentId ? { ...s, presentToday: true } : s
      );
      saveStudents(next);
      return next;
    });
  }, []);

  const handleAddStudent = useCallback((name: string) => {
    setStudents((prev) => {
      const created = createNewStudent(name, prev.length);
      const next = [...prev, created];
      saveStudents(next);
      setActiveStudentId(created.id);
      saveActiveStudentId(created.id);
      return next;
    });
  }, []);

  const handleDeleteStudent = useCallback(
    (id: string) => {
      setStudents((prev) => {
        if (prev.length <= 1) return prev;
        const next = prev.filter((s) => s.id !== id);
        saveStudents(next);
        if (activeStudentId === id && next[0]) {
          setActiveStudentId(next[0].id);
          saveActiveStudentId(next[0].id);
        }
        return next;
      });
    },
    [activeStudentId]
  );

  const handleUpdateIkTp = useCallback(
    (studentId: string, key: IkTpKey, level: IkTpLevel) => {
      setStudents((prev) => {
        const next = prev.map((s) =>
          s.id === studentId
            ? { ...s, iktp: { ...s.iktp, [key]: level } }
            : s
        );
        saveStudents(next);
        return next;
      });
    },
    []
  );

  const handleAddAnecdote = useCallback((studentId: string, text: string) => {
    setStudents((prev) => {
      const next = prev.map((s) => {
        if (s.id !== studentId) return s;
        const newNote = {
          id: `note-${Date.now()}`,
          date: new Date().toLocaleDateString('id-ID'),
          text,
        };
        return { ...s, anecdotes: [newNote, ...s.anecdotes] };
      });
      saveStudents(next);
      return next;
    });
  }, []);

  const handleDeleteAnecdote = useCallback(
    (studentId: string, noteId: string) => {
      setStudents((prev) => {
        const next = prev.map((s) =>
          s.id === studentId
            ? { ...s, anecdotes: s.anecdotes.filter((n) => n.id !== noteId) }
            : s
        );
        saveStudents(next);
        return next;
      });
    },
    []
  );

  const handleResetStudentStars = useCallback((studentId: string) => {
    setStudents((prev) => {
      const next = prev.map((s) =>
        s.id === studentId
          ? {
              ...s,
              stars: { game1: 0, game2: 0, game3: 0, game4: 0, game5: 0 },
            }
          : s
      );
      saveStudents(next);
      return next;
    });
  }, []);

  const handleToggleMute = useCallback(() => {
    setIsMuted((prev) => {
      const next = !prev;
      setSoundMuted(next);
      return next;
    });
  }, []);

  const handleRepeatInstruction = useCallback(() => {
    speakText(instruction);
  }, [instruction]);

  const handleSaveClosingReflection = useCallback(
    (record: ClosingReflectionRecord) => {
      setStudents((prev) => {
        const next = prev.map((s) =>
          s.id === activeStudent.id
            ? { ...s, closingReflection: record }
            : s
        );
        saveStudents(next);
        return next;
      });
    },
    [activeStudent.id]
  );

  return (
    <div className="min-h-screen relative overflow-x-hidden flex flex-col bg-gradient-to-b from-sky-300 via-sky-100 to-emerald-200">
      {/* Cheerful Kindergarten Sky, Rainbow, Clouds & Green Meadow Backdrop */}
      <div
        className="no-print pointer-events-none fixed inset-0 overflow-hidden z-0"
        aria-hidden="true"
      >
        {/* Sun */}
        <div className="absolute -top-10 -left-10 w-44 h-44 rounded-full bg-yellow-300/90 blur-[1px] shadow-2xl" />

        {/* Subtle Rainbow Arc */}
        <svg
          className="absolute top-6 right-[-8%] w-[520px] h-[260px] opacity-40"
          viewBox="0 0 400 200"
          fill="none"
        >
          <path
            d="M20 190 A180 180 0 0 1 380 190"
            stroke="#EF4444"
            strokeWidth="16"
          />
          <path
            d="M36 190 A164 164 0 0 1 364 190"
            stroke="#F97316"
            strokeWidth="16"
          />
          <path
            d="M52 190 A148 148 0 0 1 348 190"
            stroke="#FACC15"
            strokeWidth="16"
          />
          <path
            d="M68 190 A132 132 0 0 1 332 190"
            stroke="#22C55E"
            strokeWidth="16"
          />
          <path
            d="M84 190 A116 116 0 0 1 316 190"
            stroke="#0EA5E9"
            strokeWidth="16"
          />
        </svg>

        {/* Fluffy Clouds */}
        <div className="animate-cloud absolute top-12 left-[18%] w-36 h-12 bg-white/85 rounded-full shadow-sm">
          <div className="absolute -top-5 left-5 w-14 h-14 bg-white/85 rounded-full" />
          <div className="absolute -top-7 left-14 w-16 h-16 bg-white/85 rounded-full" />
        </div>
        <div className="animate-cloud absolute top-20 right-[16%] w-40 h-12 bg-white/80 rounded-full shadow-sm">
          <div className="absolute -top-6 left-6 w-16 h-16 bg-white/80 rounded-full" />
          <div className="absolute -top-4 left-20 w-12 h-12 bg-white/80 rounded-full" />
        </div>

        {/* Rolling Green Grass Meadow */}
        <div className="absolute bottom-0 inset-x-0 h-32 bg-gradient-to-t from-emerald-500 to-green-400/90 rounded-t-[45%]" />
        {/* Wooden Fence Strip */}
        <div className="absolute bottom-0 inset-x-0 h-8 bg-amber-700/20 border-t-4 border-amber-700/25" />
      </div>

      {/* Main Content */}
      <div className="relative z-10 flex-1 flex flex-col">
        {screen !== 'teacher' && (
          <MascotHeader
            instruction={instruction}
            activeStudent={activeStudent}
            showHomeButton={screen !== 'home'}
            isMuted={isMuted}
            onGoHome={() => setScreen('home')}
            onRepeatInstruction={handleRepeatInstruction}
            onToggleMute={handleToggleMute}
            onOpenTeacherMode={() => setScreen('teacher')}
          />
        )}

        <div className="flex-1">
          {screen === 'home' && (
            <HomeScreen
              students={students}
              activeStudentId={activeStudent.id}
              onSelectStudent={handleSelectStudent}
              onAddStudent={handleAddStudent}
              onNavigate={(nextScreen) => setScreen(nextScreen)}
            />
          )}

          {screen === 'game1' && (
            <Game1SoundSilhouette
              onSetInstruction={setInstruction}
              onComplete={(stars) =>
                setStudents((prev) =>
                  updateStudentGameCompletion(prev, activeStudent.id, 'game1', stars, {
                    tp1_sayang: 'Mulai Muncul',
                    tp3_kaki_makan: 'Mulai Muncul',
                  })
                )
              }
              onGoHome={() => setScreen('home')}
            />
          )}

          {screen === 'game2' && (
            <Game2LegsTracks
              onSetInstruction={setInstruction}
              onComplete={(stars) =>
                setStudents((prev) =>
                  updateStudentGameCompletion(prev, activeStudent.id, 'game2', stars, {
                    tp3_kaki_makan: 'Berkembang Sesuai Harapan',
                    tp3_membilang: 'Berkembang Sesuai Harapan',
                  })
                )
              }
              onGoHome={() => setScreen('home')}
            />
          )}

          {screen === 'game3' && (
            <Game3FeedAnimal
              onSetInstruction={setInstruction}
              onComplete={(stars) =>
                setStudents((prev) =>
                  updateStudentGameCompletion(prev, activeStudent.id, 'game3', stars, {
                    tp1_sayang: 'Berkembang Sesuai Harapan',
                    tp3_kaki_makan: 'Berkembang Sesuai Harapan',
                  })
                )
              }
              onGoHome={() => setScreen('home')}
            />
          )}

          {screen === 'game4' && (
            <Game4BuildCoop
              onSetInstruction={setInstruction}
              onComplete={(stars, reflection: CoopReflectionRecord) =>
                setStudents((prev) =>
                  updateStudentGameCompletion(
                    prev,
                    activeStudent.id,
                    'game4',
                    stars,
                    { tp3_kandang: 'Berkembang Sesuai Harapan' },
                    { coopReflection: reflection }
                  )
                )
              }
              onGoHome={() => setScreen('home')}
            />
          )}

          {screen === 'game5' && (
            <Game5MoveAndCare
              onSetInstruction={setInstruction}
              onComplete={(stars) =>
                setStudents((prev) =>
                  updateStudentGameCompletion(prev, activeStudent.id, 'game5', stars, {
                    tp1_sayang: 'Berkembang Sesuai Harapan',
                    tp2_gerak: 'Berkembang Sesuai Harapan',
                    tp2_giliran: 'Berkembang Sesuai Harapan',
                  })
                )
              }
              onOpenClosing={() => setScreen('closing')}
              onGoHome={() => setScreen('home')}
            />
          )}

          {screen === 'closing' && (
            <ClosingReflection
              studentName={activeStudent.name}
              onSetInstruction={setInstruction}
              onSaveReflection={handleSaveClosingReflection}
              onGoHome={() => setScreen('home')}
            />
          )}

          {screen === 'teacher' && (
            <TeacherMode
              students={students}
              activeStudentId={activeStudent.id}
              onSelectActiveStudent={handleSelectStudent}
              onAddStudent={handleAddStudent}
              onDeleteStudent={handleDeleteStudent}
              onUpdateIkTp={handleUpdateIkTp}
              onAddAnecdote={handleAddAnecdote}
              onDeleteAnecdote={handleDeleteAnecdote}
              onResetStudentStars={handleResetStudentStars}
              onClose={() => setScreen('home')}
            />
          )}
        </div>
      </div>
    </div>
  );
}
