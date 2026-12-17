import React, { useState } from 'react';
import { Check, Plus, Sparkles } from 'lucide-react';
import { WORLD_GAMES } from '../data/curriculum';
import { ScreenId, StudentRecord } from '../types/game';
import { playPop, speakText } from '../utils/sound';
import { getTotalStars } from '../utils/storage';

interface HomeScreenProps {
  students: StudentRecord[];
  activeStudentId: string;
  onSelectStudent: (studentId: string) => void;
  onAddStudent: (name: string) => void;
  onNavigate: (screen: ScreenId) => void;
}

export const HomeScreen: React.FC<HomeScreenProps> = ({
  students,
  activeStudentId,
  onSelectStudent,
  onAddStudent,
  onNavigate,
}) => {
  const [showAddForm, setShowAddForm] = useState(false);
  const [newName, setNewName] = useState('');

  const handlePickStudent = (student: StudentRecord) => {
    playPop();
    onSelectStudent(student.id);
    speakText(
      `Halo ${student.name}! Ayo kita bermain dan mengenal binatang darat ciptaan Tuhan!`
    );
  };

  const handleSubmitNewStudent = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = newName.trim();
    if (!trimmed) return;
    onAddStudent(trimmed);
    setNewName('');
    setShowAddForm(false);
    playPop();
    speakText(`Selamat datang ${trimmed}!`);
  };

  const activeStudent =
    students.find((s) => s.id === activeStudentId) ?? students[0];

  return (
    <main className="w-full max-w-6xl mx-auto px-3 sm:px-6 pb-10 pt-4 space-y-6">
      {/* School Title Banner */}
      <section className="bg-white/95 border-4 border-emerald-400 rounded-3xl p-5 sm:p-7 shadow-md text-center relative overflow-hidden">
        <div className="flex flex-col items-center gap-2">
          <p className="text-sm sm:text-base font-semibold text-emerald-700">
            TK PGRI Putra Harapan · Semester 1 Minggu ke-11 · Topik: Binatang Darat
          </p>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight">
            SAHABAT HEWAN DI DARATAN - TK B
          </h1>
          <div className="flex items-center justify-center gap-3 sm:gap-5 text-3xl sm:text-4xl pt-1 select-none">
            <span>🐱</span>
            <span>🐔</span>
            <span>🦆</span>
            <span>🐐</span>
            <span>🐄</span>
            <span>🐰</span>
            <span>🐘</span>
            <span>🐑</span>
          </div>
        </div>
      </section>

      {/* Presensi Interaktif */}
      <section className="bg-white/95 border-4 border-sky-300 rounded-3xl p-5 sm:p-6 shadow-md space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
              1. Presensi Interaktif · Ketuk Namamu!
            </h2>
            <p className="text-base text-slate-600">
              Pilih foto dan namamu sebelum bermain.
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              playPop();
              setShowAddForm((prev) => !prev);
            }}
            className="min-h-[80px] px-6 rounded-2xl bg-sky-500 hover:bg-sky-600 active:scale-95 text-white text-lg font-bold flex items-center gap-2 border-b-4 border-sky-700 transition-transform cursor-pointer whitespace-nowrap"
          >
            <Plus className="w-6 h-6" />
            <span>Tambah Nama Anak</span>
          </button>
        </div>

        {showAddForm && (
          <form
            onSubmit={handleSubmitNewStudent}
            className="bg-sky-50 border-2 border-sky-300 rounded-2xl p-4 flex flex-col sm:flex-row gap-3 items-stretch sm:items-center"
          >
            <input
              type="text"
              value={newName}
              onChange={(e) => setNewName(e.target.value)}
              placeholder="Ketik nama anak di sini..."
              maxLength={24}
              autoFocus
              className="flex-1 min-h-[64px] px-4 rounded-xl bg-white border-2 border-sky-300 text-xl font-bold text-slate-800 focus:outline-none focus:border-sky-600"
            />
            <button
              type="submit"
              className="min-h-[80px] px-7 rounded-2xl bg-emerald-500 hover:bg-emerald-600 text-white text-xl font-bold border-b-4 border-emerald-700 cursor-pointer whitespace-nowrap"
            >
              Simpan Nama
            </button>
          </form>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
          {students.map((student) => {
            const isSelected = student.id === activeStudentId;
            const stars = getTotalStars(student);
            return (
              <button
                key={student.id}
                type="button"
                onClick={() => handlePickStudent(student)}
                className={`min-h-[104px] p-4 rounded-2xl border-4 text-left flex items-center gap-4 transition-transform active:scale-95 cursor-pointer ${
                  isSelected
                    ? 'bg-amber-100 border-amber-500 shadow-md scale-[1.01]'
                    : 'bg-slate-50 border-slate-200 hover:bg-sky-50 hover:border-sky-300'
                }`}
              >
                <div className="w-16 h-16 rounded-2xl bg-white border-2 border-amber-200 flex items-center justify-center text-4xl shrink-0">
                  {student.avatarEmoji}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-xl sm:text-2xl font-extrabold text-slate-900 truncate">
                    {student.name}
                  </div>
                  <div className="text-base font-bold text-amber-700 tabular-nums">
                    ⭐ {stars} Bintang · {student.presentToday ? 'Hadir' : 'Ketuk Hadir'}
                  </div>
                </div>
                {isSelected && (
                  <div className="w-10 h-10 rounded-full bg-emerald-500 text-white flex items-center justify-center shrink-0">
                    <Check className="w-6 h-6 stroke-[3]" />
                  </div>
                )}
              </button>
            );
          })}
        </div>
      </section>

      {/* 5 Dunia Permainan */}
      <section className="space-y-4">
        <div className="bg-white/90 rounded-2xl px-5 py-3 border-2 border-amber-200 inline-block">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
            2. Pilih Dunia Bermain ({activeStudent.name})
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {WORLD_GAMES.map((world) => {
            const earned = activeStudent.stars[world.id];
            return (
              <button
                key={world.id}
                type="button"
                onClick={() => {
                  playPop();
                  onNavigate(world.id);
                }}
                className={`min-h-[168px] p-5 rounded-3xl border-4 border-b-8 text-left flex flex-col justify-between gap-4 transition-transform active:scale-95 shadow-md cursor-pointer ${world.cardClass}`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="text-base font-extrabold text-slate-700">
                      {world.day}
                    </div>
                    <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 leading-tight mt-0.5">
                      {world.title}
                    </h3>
                    <p className="text-base font-semibold text-slate-700 mt-1">
                      {world.subtitle}
                    </p>
                  </div>
                  <div
                    className="w-20 h-20 rounded-2xl bg-white/90 border-2 border-white flex items-center justify-center text-5xl shrink-0 shadow-sm"
                    aria-hidden="true"
                  >
                    {world.emoji}
                  </div>
                </div>

                <div className="flex items-center justify-between gap-3 pt-2 border-t-2 border-black/10">
                  <div className="text-xl font-extrabold text-amber-700">
                    {earned > 0
                      ? '⭐'.repeat(Math.min(earned, 5))
                      : 'Belum ada ⭐'}
                  </div>
                  <span
                    className={`min-h-[48px] px-5 py-2 rounded-xl font-extrabold text-lg flex items-center justify-center whitespace-nowrap ${world.accentClass}`}
                  >
                    Mainkan!
                  </span>
                </div>
              </button>
            );
          })}

          {/* Penutup & Refleksi Card */}
          <button
            type="button"
            onClick={() => {
              playPop();
              onNavigate('closing');
            }}
            className="min-h-[168px] p-5 rounded-3xl border-4 border-b-8 border-indigo-400 bg-gradient-to-br from-pink-100 via-amber-100 to-sky-100 hover:brightness-95 text-left flex flex-col justify-between gap-4 transition-transform active:scale-95 shadow-md cursor-pointer"
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <div className="text-base font-extrabold text-indigo-800">
                  Penutup Kelas
                </div>
                <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 leading-tight mt-0.5">
                  Refleksi & Doa Pulang
                </h3>
                <p className="text-base font-semibold text-slate-700 mt-1">
                  Cek Emosi & Cerita Belajar
                </p>
              </div>
              <div
                className="w-20 h-20 rounded-2xl bg-white/90 flex items-center justify-center text-5xl shrink-0 shadow-sm"
                aria-hidden="true"
              >
                🌈
              </div>
            </div>

            <div className="flex items-center justify-between gap-3 pt-2 border-t-2 border-black/10">
              <div className="text-base font-bold text-indigo-900 flex items-center gap-1">
                <Sparkles className="w-5 h-5" />
                <span>
                  {activeStudent.closingReflection?.emotion
                    ? `Perasaan: ${activeStudent.closingReflection.emotion}`
                    : 'Ayo isi refleksi!'}
                </span>
              </div>
              <span className="min-h-[48px] px-5 py-2 rounded-xl font-extrabold text-lg bg-indigo-600 text-white flex items-center justify-center whitespace-nowrap">
                Buka 🌈
              </span>
            </div>
          </button>
        </div>
      </section>
    </main>
  );
};
