import React, { useEffect, useMemo, useState } from 'react';
import { RotateCcw, Volume2 } from 'lucide-react';
import { ANIMALS } from '../data/curriculum';
import { AnimalItem } from '../types/game';
import {
  playAnimalSound,
  playApplause,
  playGentleTryAgain,
  speakText,
} from '../utils/sound';

interface Game1SoundSilhouetteProps {
  onSetInstruction: (text: string) => void;
  onComplete: (stars: number) => void;
  onGoHome: () => void;
}

interface QuestionRound {
  target: AnimalItem;
  choices: AnimalItem[];
}

function buildRounds(): QuestionRound[] {
  const pool = ANIMALS.filter((a) => a.inGame1);
  const shuffled = [...pool].sort(() => Math.random() - 0.5).slice(0, 5);
  return shuffled.map((target) => {
    const distractors = pool
      .filter((a) => a.id !== target.id)
      .sort(() => Math.random() - 0.5)
      .slice(0, 2);
    const choices = [target, ...distractors].sort(() => Math.random() - 0.5);
    return { target, choices };
  });
}

export const Game1SoundSilhouette: React.FC<Game1SoundSilhouetteProps> = ({
  onSetInstruction,
  onComplete,
  onGoHome,
}) => {
  const [seed, setSeed] = useState(0);
  const rounds = useMemo(() => buildRounds(), [seed]);
  const [roundIdx, setRoundIdx] = useState(0);
  const [isRevealed, setIsRevealed] = useState(false);
  const [feedback, setFeedback] = useState<{
    type: 'success' | 'tryagain';
    message: string;
  } | null>(null);
  const [wrongId, setWrongId] = useState<string | null>(null);
  const [finished, setFinished] = useState(false);

  const currentRound = rounds[roundIdx];

  useEffect(() => {
    if (finished) {
      onSetInstruction(
        'Hebat! Hewan adalah ciptaan Tuhan. Kita harus menyayanginya.'
      );
    } else {
      onSetInstruction(
        'Tekan tombol Putar Suara, lalu tebak hewan siapa ini!'
      );
    }
  }, [finished, roundIdx, onSetInstruction]);

  const handlePlaySound = () => {
    if (!currentRound) return;
    playAnimalSound(currentRound.target.id);
  };

  const handlePickChoice = (choice: AnimalItem) => {
    if (!currentRound || isRevealed) return;

    if (choice.id === currentRound.target.id) {
      setIsRevealed(true);
      setWrongId(null);
      const msg = `MasyaAllah! Betul! Itu suara ${choice.name}! ${choice.emoji}`;
      setFeedback({ type: 'success', message: msg });
      playApplause();
      speakText(`MasyaAllah! Betul! Itu suara ${choice.name}!`);
    } else {
      setWrongId(choice.id);
      const msg = 'Belum tepat, yuk coba lagi! Semangat!';
      setFeedback({ type: 'tryagain', message: msg });
      playGentleTryAgain();
      speakText('Belum tepat, yuk coba lagi! Semangat!');
    }
  };

  const handleNext = () => {
    if (roundIdx + 1 >= rounds.length) {
      setFinished(true);
      onComplete(3);
      playApplause();
      speakText(
        'Hebat sekali! Hewan adalah ciptaan Tuhan. Kita harus menyayanginya.'
      );
    } else {
      setRoundIdx((prev) => prev + 1);
      setIsRevealed(false);
      setFeedback(null);
      setWrongId(null);
    }
  };

  const handleRestart = () => {
    setSeed((s) => s + 1);
    setRoundIdx(0);
    setIsRevealed(false);
    setFeedback(null);
    setWrongId(null);
    setFinished(false);
  };

  if (finished) {
    return (
      <div className="w-full max-w-4xl mx-auto px-4 py-6">
        <div className="bg-white/95 border-4 border-amber-400 rounded-3xl p-6 sm:p-10 text-center shadow-lg space-y-6">
          <div className="text-6xl sm:text-7xl animate-pop-star">⭐⭐⭐</div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900">
            Hore! Kamu Menyelesaikan Hari 1!
          </h2>
          <p className="text-xl sm:text-2xl font-bold text-emerald-700 bg-emerald-50 border-2 border-emerald-300 rounded-2xl p-5">
            “Hewan adalah ciptaan Tuhan. Kita harus menyayanginya.”
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
            <button
              type="button"
              onClick={handleRestart}
              className="min-h-[84px] px-8 rounded-2xl bg-amber-400 hover:bg-amber-500 text-slate-900 text-xl font-extrabold border-b-4 border-amber-600 flex items-center gap-3 cursor-pointer"
            >
              <RotateCcw className="w-7 h-7" />
              <span>Main Lagi</span>
            </button>
            <button
              type="button"
              onClick={onGoHome}
              className="min-h-[84px] px-8 rounded-2xl bg-emerald-500 hover:bg-emerald-600 text-white text-xl font-extrabold border-b-4 border-emerald-700 cursor-pointer"
            >
              Kembali ke Beranda
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full max-w-5xl mx-auto px-3 sm:px-6 py-4 space-y-5">
      {/* Progress & Title */}
      <div className="bg-white/95 border-4 border-amber-300 rounded-3xl p-4 sm:p-6 shadow-md">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
            Hari 1 · Suara Siapa Ya?
          </h2>
          <div className="text-lg sm:text-xl font-extrabold text-amber-800 bg-amber-100 px-4 py-2 rounded-2xl tabular-nums">
            Soal {roundIdx + 1} / {rounds.length}
          </div>
        </div>

        {/* Silhouette Stage */}
        <div className="bg-gradient-to-b from-sky-100 to-emerald-100 border-4 border-sky-200 rounded-3xl p-6 sm:p-8 flex flex-col items-center justify-center gap-5">
          <div className="relative flex items-center justify-center w-44 h-44 sm:w-52 sm:h-52 rounded-full bg-white/85 border-4 border-white shadow-inner">
            <span
              className={`text-8xl sm:text-9xl select-none transition-all duration-300 ${
                isRevealed
                  ? 'brightness-100 scale-110'
                  : 'brightness-0 contrast-200 opacity-85'
              }`}
              aria-label={isRevealed ? currentRound.target.name : 'Siluet hewan'}
            >
              {currentRound.target.emoji}
            </span>
          </div>

          <button
            type="button"
            onClick={handlePlaySound}
            className="min-h-[88px] px-8 sm:px-12 rounded-3xl bg-orange-500 hover:bg-orange-600 active:scale-95 text-white text-2xl font-extrabold border-b-6 border-orange-700 flex items-center gap-3 shadow-md transition-transform cursor-pointer"
          >
            <Volume2 className="w-9 h-9" />
            <span>Putar Suara Hewan</span>
          </button>

          {isRevealed && (
            <div className="text-xl sm:text-2xl font-extrabold text-emerald-800 bg-white/95 px-6 py-3 rounded-2xl border-2 border-emerald-300 animate-pop-star">
              {currentRound.target.name} · {currentRound.target.soundLabel}
            </div>
          )}
        </div>

        {/* Feedback Banner */}
        {feedback && (
          <div
            className={`mt-4 p-4 sm:p-5 rounded-2xl border-3 text-center text-xl sm:text-2xl font-extrabold ${
              feedback.type === 'success'
                ? 'bg-emerald-100 border-emerald-500 text-emerald-900 animate-pop-star'
                : 'bg-amber-100 border-amber-400 text-amber-900 animate-wobble'
            }`}
          >
            {feedback.message}
          </div>
        )}

        {/* 3 Choice Buttons */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-5">
          {currentRound.choices.map((animal) => {
            const isCorrectRevealed =
              isRevealed && animal.id === currentRound.target.id;
            const isWrongNow = wrongId === animal.id;
            return (
              <button
                key={animal.id}
                type="button"
                disabled={isRevealed}
                onClick={() => handlePickChoice(animal)}
                className={`min-h-[130px] p-4 rounded-3xl border-4 border-b-8 flex flex-col items-center justify-center gap-2 transition-transform active:scale-95 cursor-pointer ${
                  isCorrectRevealed
                    ? 'bg-emerald-200 border-emerald-500 scale-105'
                    : isWrongNow
                    ? 'bg-amber-50 border-amber-400 animate-wobble'
                    : 'bg-white border-sky-300 hover:bg-sky-50'
                }`}
              >
                <span className="text-6xl sm:text-7xl select-none">
                  {animal.emoji}
                </span>
                <span className="text-2xl font-extrabold text-slate-900">
                  {animal.name}
                </span>
              </button>
            );
          })}
        </div>

        {isRevealed && (
          <div className="mt-5 flex justify-center">
            <button
              type="button"
              onClick={handleNext}
              className="min-h-[84px] px-10 rounded-2xl bg-emerald-500 hover:bg-emerald-600 active:scale-95 text-white text-2xl font-extrabold border-b-4 border-emerald-700 shadow-md cursor-pointer"
            >
              {roundIdx + 1 >= rounds.length
                ? 'Lihat Bintangku ⭐'
                : 'Soal Berikutnya ➡️'}
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
