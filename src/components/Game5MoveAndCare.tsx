import React, { useEffect, useState } from 'react';
import { CheckCircle2, RotateCcw, Volume2 } from 'lucide-react';
import { CARE_SCENARIOS, MOVEMENTS_DAY5 } from '../data/curriculum';
import {
  playAnimalSound,
  playApplause,
  playFootstep,
  playGentleTryAgain,
  speakText,
} from '../utils/sound';

interface Game5MoveAndCareProps {
  onSetInstruction: (text: string) => void;
  onComplete: (stars: number) => void;
  onOpenClosing: () => void;
  onGoHome: () => void;
}

type Phase = 'move' | 'care' | 'done';

export const Game5MoveAndCare: React.FC<Game5MoveAndCareProps> = ({
  onSetInstruction,
  onComplete,
  onOpenClosing,
  onGoHome,
}) => {
  const [phase, setPhase] = useState<Phase>('move');
  const [moveIdx, setMoveIdx] = useState(0);
  const [careIdx, setCareIdx] = useState(0);
  const [careSolved, setCareSolved] = useState(false);
  const [feedback, setFeedback] = useState<{
    type: 'success' | 'tryagain';
    message: string;
  } | null>(null);

  const currentMove = MOVEMENTS_DAY5[moveIdx];
  const currentCare = CARE_SCENARIOS[careIdx];

  useEffect(() => {
    if (phase === 'move' && currentMove) {
      onSetInstruction(currentMove.instruction);
    } else if (phase === 'care' && currentCare) {
      onSetInstruction(currentCare.prompt);
    } else {
      onSetInstruction('Kamu anak hebat yang sayang kepada ciptaan Tuhan!');
    }
  }, [phase, currentMove, currentCare, onSetInstruction]);

  const handlePlayMovementDemo = () => {
    if (!currentMove) return;
    if (currentMove.id === 'gajah') {
      playFootstep();
    } else {
      playAnimalSound(currentMove.soundAnimalId);
    }
    speakText(currentMove.instruction);
  };

  const handleConfirmImitated = () => {
    playApplause();
    speakText(`Hebat! Kamu sudah menirukan gerakan ${currentMove.animalName}!`);
    if (moveIdx + 1 < MOVEMENTS_DAY5.length) {
      setMoveIdx((i) => i + 1);
    } else {
      setPhase('care');
      setCareIdx(0);
      setCareSolved(false);
      setFeedback(null);
    }
  };

  const handlePickCareOption = (option: {
    id: string;
    label: string;
    isCorrect: boolean;
  }) => {
    if (careSolved) return;
    if (option.isCorrect) {
      setCareSolved(true);
      const msg = 'Kamu sayang ciptaan Tuhan! Hebat!';
      setFeedback({ type: 'success', message: msg });
      playApplause();
      speakText(msg);
    } else {
      const msg =
        'Yuk coba lagi! Kita harus menyayangi hewan ciptaan Tuhan.';
      setFeedback({ type: 'tryagain', message: msg });
      playGentleTryAgain();
      speakText(msg);
    }
  };

  const handleNextCare = () => {
    setCareSolved(false);
    setFeedback(null);
    if (careIdx + 1 < CARE_SCENARIOS.length) {
      setCareIdx((i) => i + 1);
    } else {
      setPhase('done');
      onComplete(3);
      playApplause();
    }
  };

  const handleRestart = () => {
    setPhase('move');
    setMoveIdx(0);
    setCareIdx(0);
    setCareSolved(false);
    setFeedback(null);
  };

  if (phase === 'done') {
    return (
      <div className="w-full max-w-4xl mx-auto px-4 py-6">
        <div className="bg-white/95 border-4 border-yellow-400 rounded-3xl p-6 sm:p-10 text-center shadow-lg space-y-6">
          <div className="text-6xl sm:text-7xl animate-pop-star">⭐⭐⭐</div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900">
            Hore! Kamu Sahabat Hewan Sejati!
          </h2>
          <p className="text-xl sm:text-2xl font-bold text-emerald-800 bg-emerald-50 border-2 border-emerald-300 rounded-2xl p-5">
            Kamu sudah menirukan gerakan kelinci melompat, gajah melangkah berat, kucing merangkak, dan bersikap sayang kepada hewan!
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <button
              type="button"
              onClick={onOpenClosing}
              className="min-h-[84px] px-8 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white text-xl font-extrabold border-b-4 border-indigo-800 cursor-pointer"
            >
              Lanjut Penutup & Refleksi 🌈
            </button>
            <button
              type="button"
              onClick={handleRestart}
              className="min-h-[84px] px-8 rounded-2xl bg-amber-400 hover:bg-amber-500 text-slate-900 text-xl font-extrabold border-b-4 border-amber-600 flex items-center gap-2 cursor-pointer"
            >
              <RotateCcw className="w-6 h-6" />
              <span>Main Lagi</span>
            </button>
            <button
              type="button"
              onClick={onGoHome}
              className="min-h-[84px] px-8 rounded-2xl bg-emerald-500 hover:bg-emerald-600 text-white text-xl font-extrabold border-b-4 border-emerald-700 cursor-pointer"
            >
              Beranda
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full max-w-5xl mx-auto px-3 sm:px-6 py-4 space-y-5">
      <div className="bg-white/95 border-4 border-yellow-400 rounded-3xl p-4 sm:p-6 shadow-md space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
            Hari 5 · Tiru Gerakanku & Sayangi Aku!
          </h2>
          <div className="flex items-center gap-2 text-base font-extrabold">
            <span
              className={`px-4 py-1.5 rounded-xl ${
                phase === 'move'
                  ? 'bg-yellow-400 text-slate-900'
                  : 'bg-slate-100 text-slate-600'
              }`}
            >
              A. Tiru Gerak ({moveIdx + 1}/{MOVEMENTS_DAY5.length})
            </span>
            <span
              className={`px-4 py-1.5 rounded-xl ${
                phase === 'care'
                  ? 'bg-yellow-400 text-slate-900'
                  : 'bg-slate-100 text-slate-600'
              }`}
            >
              B. Sayang Hewan ({careIdx + 1}/{CARE_SCENARIOS.length})
            </span>
          </div>
        </div>

        {/* Part A: Imitate Movement */}
        {phase === 'move' && currentMove && (
          <div className="space-y-6 text-center">
            <div className="bg-gradient-to-b from-sky-100 to-emerald-100 border-4 border-emerald-300 rounded-3xl p-8 flex flex-col items-center justify-center gap-4 min-h-[280px]">
              <div
                className={`text-9xl select-none inline-block ${currentMove.animClass}`}
              >
                {currentMove.emoji}
              </div>
              <div className="text-3xl sm:text-4xl font-extrabold text-slate-900">
                {currentMove.animalName} · {currentMove.actionName}
              </div>
              <p className="text-xl font-bold text-emerald-900 bg-white/90 px-5 py-2.5 rounded-2xl border border-emerald-300">
                {currentMove.instruction}
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-4">
              <button
                type="button"
                onClick={handlePlayMovementDemo}
                className="min-h-[84px] px-8 rounded-2xl bg-sky-500 hover:bg-sky-600 text-white text-xl font-extrabold border-b-4 border-sky-700 flex items-center gap-3 cursor-pointer"
              >
                <Volume2 className="w-8 h-8" />
                <span>Contoh Suara & Gerak</span>
              </button>

              <button
                type="button"
                onClick={handleConfirmImitated}
                className="min-h-[84px] px-8 rounded-2xl bg-emerald-500 hover:bg-emerald-600 active:scale-95 text-white text-xl font-extrabold border-b-4 border-emerald-700 flex items-center gap-3 transition-transform cursor-pointer"
              >
                <CheckCircle2 className="w-8 h-8" />
                <span>Sudah Menirukan! Beri Bintang ⭐</span>
              </button>
            </div>
          </div>
        )}

        {/* Part B: Care Scenarios */}
        {phase === 'care' && currentCare && (
          <div className="space-y-5">
            <div className="bg-amber-50 border-4 border-amber-300 rounded-3xl p-6 text-center space-y-3">
              <div className="text-8xl select-none">
                {currentCare.animalEmoji}
              </div>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
                {currentCare.prompt}
              </h3>
            </div>

            {feedback && (
              <div
                className={`p-4 sm:p-5 rounded-2xl border-3 text-center text-xl sm:text-2xl font-extrabold ${
                  feedback.type === 'success'
                    ? 'bg-emerald-100 border-emerald-500 text-emerald-900 animate-pop-star'
                    : 'bg-amber-100 border-amber-400 text-amber-900 animate-wobble'
                }`}
              >
                {feedback.message}
              </div>
            )}

            <div className="grid grid-cols-1 gap-4">
              {currentCare.options.map((opt, i) => {
                const letter = ['A', 'B', 'C'][i];
                const isWinner = careSolved && opt.isCorrect;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    disabled={careSolved}
                    onClick={() => handlePickCareOption(opt)}
                    className={`min-h-[88px] px-6 py-4 rounded-2xl border-4 border-b-8 text-left flex items-center gap-4 transition-transform active:scale-98 cursor-pointer ${
                      isWinner
                        ? 'bg-emerald-200 border-emerald-500'
                        : 'bg-white border-sky-300 hover:bg-sky-50'
                    }`}
                  >
                    <span className="w-12 h-12 rounded-xl bg-amber-300 text-slate-900 font-extrabold text-2xl flex items-center justify-center shrink-0">
                      {letter}
                    </span>
                    <span className="text-xl sm:text-2xl font-extrabold text-slate-900">
                      {opt.label}
                    </span>
                  </button>
                );
              })}
            </div>

            {careSolved && (
              <div className="flex justify-center">
                <button
                  type="button"
                  onClick={handleNextCare}
                  className="min-h-[84px] px-10 rounded-2xl bg-emerald-500 hover:bg-emerald-600 text-white text-2xl font-extrabold border-b-4 border-emerald-700 cursor-pointer"
                >
                  {careIdx + 1 >= CARE_SCENARIOS.length
                    ? 'Lihat Bintangku ⭐'
                    : 'Pertanyaan Berikutnya ➡️'}
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
