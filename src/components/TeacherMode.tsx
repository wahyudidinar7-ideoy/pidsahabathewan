import React, { useState } from 'react';
import {
  ArrowLeft,
  Plus,
  Printer,
  RotateCcw,
  Trash2,
  UserCheck,
} from 'lucide-react';
import { IKTP_DEFINITIONS, WORLD_GAMES } from '../data/curriculum';
import { IkTpKey, IkTpLevel, StudentRecord } from '../types/game';

interface TeacherModeProps {
  students: StudentRecord[];
  activeStudentId: string;
  onSelectActiveStudent: (id: string) => void;
  onAddStudent: (name: string) => void;
  onDeleteStudent: (id: string) => void;
  onUpdateIkTp: (studentId: string, key: IkTpKey, level: IkTpLevel) => void;
  onAddAnecdote: (studentId: string, text: string) => void;
  onDeleteAnecdote: (studentId: string, noteId: string) => void;
  onResetStudentStars: (studentId: string) => void;
  onClose: () => void;
}

const IKTP_LEVELS: IkTpLevel[] = [
  'Belum Muncul',
  'Mulai Muncul',
  'Berkembang Sesuai Harapan',
];

export const TeacherMode: React.FC<TeacherModeProps> = ({
  students,
  activeStudentId,
  onSelectActiveStudent,
  onAddStudent,
  onDeleteStudent,
  onUpdateIkTp,
  onAddAnecdote,
  onDeleteAnecdote,
  onResetStudentStars,
  onClose,
}) => {
  const [unlocked, setUnlocked] = useState(false);
  const [gateFeedback, setGateFeedback] = useState('');
  const [selectedViewId, setSelectedViewId] = useState(activeStudentId);
  const [newStudentName, setNewStudentName] = useState('');
  const [noteInput, setNoteInput] = useState('');

  const viewedStudent =
    students.find((s) => s.id === selectedViewId) ?? students[0];

  const handleGateAnswer = (num: number) => {
    if (num === 5) {
      setUnlocked(true);
      setGateFeedback('');
    } else {
      setGateFeedback('Khusus Guru: coba hitung 2 + 3 dengan benar.');
    }
  };

  const handleCreateStudent = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newStudentName.trim()) return;
    onAddStudent(newStudentName.trim());
    setNewStudentName('');
  };

  const handleSubmitNote = (e: React.FormEvent) => {
    e.preventDefault();
    if (!noteInput.trim() || !viewedStudent) return;
    onAddAnecdote(viewedStudent.id, noteInput.trim());
    setNoteInput('');
  };

  const handlePrint = () => {
    window.print();
  };

  if (!unlocked) {
    return (
      <div className="w-full max-w-xl mx-auto px-4 py-10">
        <div className="bg-white border-4 border-slate-300 rounded-3xl p-6 sm:p-8 shadow-xl text-center space-y-5">
          <div className="text-5xl">🔒</div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
            Mode Guru · TK PGRI Putra Harapan
          </h2>
          <p className="text-lg text-slate-600 font-semibold">
            Untuk membuka asesmen anak, jawab pertanyaan singkat ini:
          </p>
          <div className="text-3xl font-extrabold text-sky-700 bg-sky-50 py-4 rounded-2xl border-2 border-sky-200">
            2 + 3 = ?
          </div>
          {gateFeedback && (
            <p className="text-base font-bold text-amber-700">{gateFeedback}</p>
          )}
          <div className="grid grid-cols-3 gap-4">
            {[4, 5, 6].map((ans) => (
              <button
                key={ans}
                type="button"
                onClick={() => handleGateAnswer(ans)}
                className="min-h-[80px] rounded-2xl bg-sky-100 hover:bg-sky-200 border-3 border-sky-400 text-3xl font-extrabold text-slate-900 cursor-pointer"
              >
                {ans}
              </button>
            ))}
          </div>
          <button
            type="button"
            onClick={onClose}
            className="min-h-[56px] px-6 rounded-xl bg-slate-200 hover:bg-slate-300 text-slate-800 font-bold cursor-pointer"
          >
            Kembali ke Permainan
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full max-w-6xl mx-auto px-3 sm:px-6 py-4 space-y-6">
      {/* Top Toolbar (Hidden on Print) */}
      <div className="no-print bg-white border-2 border-slate-300 rounded-3xl p-4 sm:p-5 shadow-sm flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onClose}
            className="min-h-[56px] px-5 rounded-2xl bg-slate-800 hover:bg-slate-900 text-white font-bold flex items-center gap-2 cursor-pointer"
          >
            <ArrowLeft className="w-5 h-5" />
            <span>Tutup Mode Guru</span>
          </button>
          <div>
            <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900">
              Dashboard Asesmen Guru
            </h2>
            <p className="text-sm text-slate-600">
              TK PGRI Putra Harapan · Semester 1 Minggu ke-11 · Binatang Darat
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={handlePrint}
          className="min-h-[56px] px-6 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold flex items-center gap-2 cursor-pointer"
        >
          <Printer className="w-5 h-5" />
          <span>Print Rekap Sederhana</span>
        </button>
      </div>

      {/* Student Selector & Add Student (Hidden on Print) */}
      <div className="no-print bg-white border-2 border-slate-200 rounded-3xl p-5 shadow-sm space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h3 className="text-lg font-extrabold text-slate-900">
            Pilih Nama Anak untuk Asesmen
          </h3>
          <form onSubmit={handleCreateStudent} className="flex gap-2">
            <input
              type="text"
              value={newStudentName}
              onChange={(e) => setNewStudentName(e.target.value)}
              placeholder="Tambah nama anak..."
              className="min-h-[48px] px-4 rounded-xl border border-slate-300 font-semibold"
            />
            <button
              type="submit"
              className="min-h-[48px] px-4 rounded-xl bg-sky-600 hover:bg-sky-700 text-white font-bold flex items-center gap-1 cursor-pointer"
            >
              <Plus className="w-5 h-5" />
              <span>Tambah</span>
            </button>
          </form>
        </div>

        <div className="flex flex-wrap gap-3">
          {students.map((s) => {
            const isViewing = s.id === viewedStudent?.id;
            const isActivePlayer = s.id === activeStudentId;
            return (
              <button
                key={s.id}
                type="button"
                onClick={() => setSelectedViewId(s.id)}
                className={`min-h-[56px] px-4 py-2 rounded-2xl border-2 font-bold flex items-center gap-2 cursor-pointer ${
                  isViewing
                    ? 'bg-sky-100 border-sky-600 text-sky-950'
                    : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                }`}
              >
                <span className="text-2xl">{s.avatarEmoji}</span>
                <span>{s.name}</span>
                {isActivePlayer && (
                  <span className="text-xs font-extrabold text-emerald-700">
                    (Sedang Main)
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Printable Assessment Sheet */}
      {viewedStudent && (
        <div className="print-area bg-white border-2 border-slate-300 rounded-3xl p-5 sm:p-8 shadow-sm space-y-6">
          {/* Header Rekap */}
          <div className="flex flex-wrap items-start justify-between gap-4 pb-4 border-b border-slate-200">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-2xl bg-amber-50 border border-amber-200 flex items-center justify-center text-4xl">
                {viewedStudent.avatarEmoji}
              </div>
              <div>
                <p className="text-sm font-bold text-slate-500">
                  TK PGRI Putra Harapan · Semester 1 Minggu ke-11 · Topik: Binatang Darat
                </p>
                <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
                  Rekap Asesmen: {viewedStudent.name}
                </h3>
              </div>
            </div>

            <div className="no-print flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => onSelectActiveStudent(viewedStudent.id)}
                className="min-h-[48px] px-4 rounded-xl bg-sky-600 hover:bg-sky-700 text-white font-bold flex items-center gap-2 cursor-pointer"
              >
                <UserCheck className="w-5 h-5" />
                <span>Ganti Pemain ke {viewedStudent.name}</span>
              </button>
              <button
                type="button"
                onClick={() => onResetStudentStars(viewedStudent.id)}
                className="min-h-[48px] px-4 rounded-xl bg-amber-100 hover:bg-amber-200 text-amber-900 border border-amber-400 font-bold flex items-center gap-2 cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
                <span>Reset Bintang</span>
              </button>
              {students.length > 1 && (
                <button
                  type="button"
                  onClick={() => {
                    onDeleteStudent(viewedStudent.id);
                    const next = students.find((s) => s.id !== viewedStudent.id);
                    if (next) setSelectedViewId(next.id);
                  }}
                  className="min-h-[48px] px-4 rounded-xl bg-rose-100 hover:bg-rose-200 text-rose-800 border border-rose-300 font-bold flex items-center gap-1 cursor-pointer"
                >
                  <Trash2 className="w-4 h-4" />
                  <span>Hapus</span>
                </button>
              )}
            </div>
          </div>

          {/* Perolehan Bintang Tiap Game */}
          <div>
            <h4 className="text-lg font-extrabold text-slate-900 mb-3">
              Perolehan Bintang Permainan (Hari 1 – Hari 5)
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-5 gap-3">
              {WORLD_GAMES.map((g) => {
                const count = viewedStudent.stars[g.id];
                return (
                  <div
                    key={g.id}
                    className="p-3 rounded-2xl border border-slate-200 bg-slate-50"
                  >
                    <div className="text-xs font-bold text-slate-500">
                      {g.day}
                    </div>
                    <div className="font-extrabold text-slate-900 text-sm">
                      {g.title}
                    </div>
                    <div className="text-xl mt-1">
                      {count > 0 ? '⭐'.repeat(count) : '—'}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Ceklis IKTP Sesuai Modul */}
          <div>
            <h4 className="text-lg font-extrabold text-slate-900 mb-3">
              Ceklis Capaian IKTP (Kurikulum Merdeka TK B)
            </h4>
            <div className="space-y-3">
              {IKTP_DEFINITIONS.map((item) => {
                const currentLevel = viewedStudent.iktp[item.key];
                return (
                  <div
                    key={item.key}
                    className="p-4 rounded-2xl border border-slate-200 bg-slate-50/70 flex flex-col lg:flex-row lg:items-center justify-between gap-3"
                  >
                    <div className="space-y-0.5 flex-1">
                      <div className="text-sm font-extrabold text-sky-800">
                        {item.tpCode} · {item.tpTitle}
                      </div>
                      <p className="text-base font-semibold text-slate-800">
                        {item.indicator}
                      </p>
                    </div>

                    <div className="flex flex-wrap gap-2 shrink-0">
                      {IKTP_LEVELS.map((lvl) => {
                        const active = currentLevel === lvl;
                        let style =
                          'bg-white border-slate-300 text-slate-700 hover:bg-slate-100';
                        if (active && lvl === 'Belum Muncul') {
                          style = 'bg-slate-700 border-slate-800 text-white';
                        } else if (active && lvl === 'Mulai Muncul') {
                          style =
                            'bg-amber-400 border-amber-600 text-slate-900';
                        } else if (
                          active &&
                          lvl === 'Berkembang Sesuai Harapan'
                        ) {
                          style =
                            'bg-emerald-600 border-emerald-700 text-white';
                        }
                        return (
                          <button
                            key={lvl}
                            type="button"
                            onClick={() =>
                              onUpdateIkTp(viewedStudent.id, item.key, lvl)
                            }
                            className={`px-3 py-2 rounded-xl border text-xs sm:text-sm font-bold cursor-pointer transition-colors ${style}`}
                          >
                            {lvl}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Hasil Refleksi Kandang & Penutup */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-4 rounded-2xl border border-slate-200 bg-orange-50/60 space-y-2">
              <h4 className="text-base font-extrabold text-slate-900">
                Refleksi Game 4 (Bangun Kandangku)
              </h4>
              {viewedStudent.coopReflection ? (
                <div className="text-sm text-slate-800 space-y-1">
                  <p>
                    <strong>Hewan & Ukuran:</strong>{' '}
                    {viewedStudent.coopReflection.animalName} (Kandang{' '}
                    {viewedStudent.coopReflection.coopSize},{' '}
                    {viewedStudent.coopReflection.blockCount} balok)
                  </p>
                  <p>
                    <strong>Cerita Anak:</strong>{' '}
                    {viewedStudent.coopReflection.whyBuiltAnswer}
                  </p>
                  <p>
                    <strong>Tantangan Berpikir:</strong>{' '}
                    {viewedStudent.coopReflection.dirtyCoopAnswer}
                  </p>
                </div>
              ) : (
                <p className="text-sm text-slate-500">
                  Belum ada catatan refleksi kandang.
                </p>
              )}
            </div>

            <div className="p-4 rounded-2xl border border-slate-200 bg-indigo-50/60 space-y-2">
              <h4 className="text-base font-extrabold text-slate-900">
                Refleksi Penutup & Cek Emosi
              </h4>
              {viewedStudent.closingReflection ? (
                <div className="text-sm text-slate-800 space-y-1">
                  <p>
                    <strong>Perasaan Anak:</strong>{' '}
                    {viewedStudent.closingReflection.emotion}
                  </p>
                  <p>
                    <strong>Materi yang Dipilih:</strong>{' '}
                    {viewedStudent.closingReflection.learnedTopics.join(', ')}
                  </p>
                </div>
              ) : (
                <p className="text-sm text-slate-500">
                  Belum mengisi cek emosi penutup.
                </p>
              )}
            </div>
          </div>

          {/* Catatan Anekdot Guru */}
          <div className="space-y-3">
            <h4 className="text-lg font-extrabold text-slate-900">
              Catatan Anekdot Guru
            </h4>
            <form
              onSubmit={handleSubmitNote}
              className="no-print flex flex-col sm:flex-row gap-2"
            >
              <input
                type="text"
                value={noteInput}
                onChange={(e) => setNoteInput(e.target.value)}
                placeholder="Contoh: Anak mau bergantian saat main Game 3."
                className="flex-1 min-h-[48px] px-4 rounded-xl border border-slate-300 font-semibold"
              />
              <button
                type="submit"
                className="min-h-[48px] px-6 rounded-xl bg-sky-600 hover:bg-sky-700 text-white font-bold cursor-pointer whitespace-nowrap"
              >
                Simpan Catatan
              </button>
            </form>

            {viewedStudent.anecdotes.length === 0 ? (
              <p className="text-sm text-slate-500">
                Belum ada catatan anekdot untuk anak ini.
              </p>
            ) : (
              <ul className="space-y-2">
                {viewedStudent.anecdotes.map((note) => (
                  <li
                    key={note.id}
                    className="p-3 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between gap-3"
                  >
                    <div className="text-sm sm:text-base font-medium text-slate-800">
                      <span className="font-bold text-slate-600 mr-2">
                        [{note.date}]
                      </span>
                      {note.text}
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        onDeleteAnecdote(viewedStudent.id, note.id)
                      }
                      aria-label="Hapus catatan"
                      className="no-print text-slate-400 hover:text-rose-600 p-1 cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
