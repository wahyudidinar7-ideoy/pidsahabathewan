import React from 'react';
import { Home, Lock, Volume2, VolumeX } from 'lucide-react';
import { StudentRecord } from '../types/game';
import { getTotalStars } from '../utils/storage';

interface MascotHeaderProps {
  instruction: string;
  activeStudent: StudentRecord;
  showHomeButton: boolean;
  isMuted: boolean;
  onGoHome: () => void;
  onRepeatInstruction: () => void;
  onToggleMute: () => void;
  onOpenTeacherMode: () => void;
}

export const MascotHeader: React.FC<MascotHeaderProps> = ({
  instruction,
  activeStudent,
  showHomeButton,
  isMuted,
  onGoHome,
  onRepeatInstruction,
  onToggleMute,
  onOpenTeacherMode,
}) => {
  const totalStars = getTotalStars(activeStudent);

  return (
    <header className="no-print w-full max-w-6xl mx-auto px-3 sm:px-6 pt-3 sm:pt-4">
      <div className="bg-white/95 border-4 border-amber-300 rounded-3xl shadow-md px-3 py-3 sm:px-5 sm:py-4 flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-3">
        {/* Left: Home button + Kakak Gajah Gembira Mascot */}
        <div className="flex items-center gap-3 sm:gap-4 flex-1 min-w-0">
          {showHomeButton && (
            <button
              type="button"
              onClick={onGoHome}
              aria-label="Kembali ke Beranda"
              className="min-w-[80px] min-h-[80px] px-4 rounded-2xl bg-sky-500 hover:bg-sky-600 active:scale-95 text-white font-bold flex flex-col items-center justify-center gap-1 shadow-sm border-b-4 border-sky-700 transition-transform shrink-0 cursor-pointer"
            >
              <Home className="w-8 h-8" />
              <span className="text-sm whitespace-nowrap">Beranda</span>
            </button>
          )}

          <div className="flex items-center gap-3 bg-amber-50 border-2 border-amber-200 rounded-2xl px-3 py-2.5 sm:px-4 sm:py-3 flex-1 min-w-0">
            <div
              className="text-4xl sm:text-5xl select-none shrink-0"
              aria-hidden="true"
            >
              🐘
            </div>
            <div className="min-w-0 flex-1">
              <div className="text-xs sm:text-sm font-bold text-amber-800">
                Kakak Gajah Gembira
              </div>
              <p className="text-base sm:text-xl font-bold text-slate-800 leading-snug">
                {instruction}
              </p>
            </div>
          </div>
        </div>

        {/* Right: Audio repeat, mute, active child stars, discreet Teacher lock */}
        <div className="flex items-center justify-between lg:justify-end gap-2.5 sm:gap-3 shrink-0">
          <button
            type="button"
            onClick={onRepeatInstruction}
            aria-label="Dengar Suara Instruksi"
            className="min-w-[84px] min-h-[80px] px-4 rounded-2xl bg-emerald-500 hover:bg-emerald-600 active:scale-95 text-white font-bold flex flex-col items-center justify-center gap-1 shadow-sm border-b-4 border-emerald-700 transition-transform cursor-pointer"
          >
            <Volume2 className="w-8 h-8" />
            <span className="text-sm whitespace-nowrap">Dengar</span>
          </button>

          <button
            type="button"
            onClick={onToggleMute}
            aria-label={isMuted ? 'Nyalakan Suara' : 'Matikan Suara'}
            title={isMuted ? 'Nyalakan Suara' : 'Matikan Suara'}
            className={`min-w-[64px] min-h-[80px] px-3 rounded-2xl font-bold flex flex-col items-center justify-center gap-1 border-b-4 transition-transform active:scale-95 cursor-pointer ${
              isMuted
                ? 'bg-slate-200 text-slate-700 border-slate-400 hover:bg-slate-300'
                : 'bg-yellow-300 text-slate-900 border-yellow-500 hover:bg-yellow-400'
            }`}
          >
            {isMuted ? (
              <VolumeX className="w-7 h-7" />
            ) : (
              <Volume2 className="w-7 h-7" />
            )}
            <span className="text-xs whitespace-nowrap">
              {isMuted ? 'Bisu' : 'Suara'}
            </span>
          </button>

          <div className="min-h-[80px] px-3.5 py-2 rounded-2xl bg-orange-50 border-2 border-orange-200 flex items-center gap-2.5">
            <span className="text-3xl sm:text-4xl" aria-hidden="true">
              {activeStudent.avatarEmoji}
            </span>
            <div className="leading-tight">
              <div className="text-sm sm:text-base font-bold text-slate-800 max-w-[110px] truncate">
                {activeStudent.name}
              </div>
              <div className="text-sm sm:text-base font-bold text-amber-600 tabular-nums whitespace-nowrap">
                ⭐ {totalStars} Bintang
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={onOpenTeacherMode}
            aria-label="Mode Guru"
            title="Mode Guru"
            className="w-12 h-12 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-500 hover:text-slate-800 flex items-center justify-center border border-slate-300 transition-colors cursor-pointer shrink-0"
          >
            <Lock className="w-5 h-5" />
          </button>
        </div>
      </div>
    </header>
  );
};
