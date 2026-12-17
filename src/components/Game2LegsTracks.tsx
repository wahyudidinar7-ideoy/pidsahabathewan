import React, { useEffect, useMemo, useState } from 'react';
import { RotateCcw } from 'lucide-react';
import { ANIMALS } from '../data/curriculum';
import { AnimalItem } from '../types/game';
import {
  playApplause,
  playGentleTryAgain,
  playPop,
  speakText,
} from '../utils/sound';

interface Game2LegsTracksProps {
  onSetInstruction: (text: string) => void;
  onComplete: (stars: number) => void;
  onGoHome: () => void;
}

type StageType = 'legs' | 'tracks' | 'counting' | 'done';

interface TrackRound {
  target: AnimalItem;
  choices: AnimalItem[];
}

interface CountRound {
  animal: AnimalItem;
  count: number;
}

export const Game2LegsTracks: React.FC<Game2LegsTracksProps> = ({
  onSetInstruction,
  onComplete,
  onGoHome,
}) => {
  const [seed, setSeed] = useState(0);

  const legRounds = useMemo(() => {
    const twoLeg = ANIMALS.filter((a) => a.legs === 2);
    const fourLeg = ANIMALS.filter((a) => a.legs === 4)
      .sort(() => Math.random() - 0.5)
      .slice(0, 2);
    return [...twoLeg, ...fourLeg].sort(() => Math.random() - 0.5);
  }, [seed]);

  const trackRounds: TrackRound[] = useMemo(() => {
    const targets = [...ANIMALS].sort(() => Math.random() - 0.5).slice(0, 3);
    return targets.map((target) => {
      const distractors = ANIMALS.filter((a) => a.id !== target.id)
        .sort(() => Math.random() - 0.5)
        .slice(0, 2);
      return {
        target,
        choices: [target, ...distractors].sort(() => Math.random() - 0.5),
      };
    });
  }, [seed]);

  const countRounds: CountRound[] = useMemo(() => {
    const counts = [4, 7, 10];
    const picked = [...ANIMALS].sort(() => Math.random() - 0.5).slice(0, 3);
    return counts.map((count, i) => ({ animal: picked[i], count }));
  }, [seed]);

  const [stage, setStage] = useState<StageType>('legs');
  const [idx, setIdx] = useState(0);
  const [solved, setSolved] = useState(false);
  const [countedIndices, setCountedIndices] = useState<number[]>([]);
  const [feedback, setFeedback] = useState<{
    type: 'success' | 'tryagain';
    message: string;
  } | null>(null);

  useEffect(() => {
    if (stage === 'legs') {
      const a = legRounds[idx];
      if (a) {
        onSetInstruction(`${a.name} kakinya berapa? Pilih angka 2 atau 4!`);
      }
    } else if (stage === 'tracks') {
      onSetInstruction('Lihat petunjuk jejak kaki ini! Hewan mana pemiliknya?');
    } else if (stage === 'counting') {
      const c = countRounds[idx];
      if (c) {
        onSetInstruction(
          `Ayo hitung ada berapa ${c.animal.name}, lalu tekan angkanya!`
        );
      }
    } else {
      onSetInstruction(
        'Hebat sekali! Kamu pintar menghitung kaki dan membilang 1 sampai 10!'
      );
    }
  }, [stage, idx, legRounds, countRounds, onSetInstruction]);

  const handleLegGuess = (legs: 2 | 4) => {
    if (solved) return;
    const current = legRounds[idx];
    if (!current) return;

    if (current.legs === legs) {
      setSolved(true);
      const msg = `Betul! ${current.name} punya ${current.legs} kaki!`;
      setFeedback({ type: 'success', message: msg });
      playApplause();
      speakText(msg);
    } else {
      const msg = 'Belum tepat, yuk coba lagi! Hitung kaki hewannya ya!';
      setFeedback({ type: 'tryagain', message: msg });
      playGentleTryAgain();
      speakText('Belum tepat, yuk coba lagi!');
    }
  };

  const handleTrackGuess = (animal: AnimalItem) => {
    if (solved) return;
    const current = trackRounds[idx];
    if (!current) return;

    if (animal.id === current.target.id) {
      setSolved(true);
      const msg = `Hebat! Itu jejak kaki ${animal.name} ${animal.emoji}!`;
      setFeedback({ type: 'success', message: msg });
      playApplause();
      speakText(`Hebat! Itu jejak kaki ${animal.name}!`);
    } else {
      const msg = 'Yuk coba lagi! Perhatikan petunjuk jejak kakinya!';
      setFeedback({ type: 'tryagain', message: msg });
      playGentleTryAgain();
      speakText('Yuk coba lagi!');
    }
  };

  const handleTapAnimalToCount = (itemIndex: number) => {
    playPop();
    if (!countedIndices.includes(itemIndex)) {
      const next = [...countedIndices, itemIndex];
      setCountedIndices(next);
      speakText(String(next.length), 1.0, 1.15);
    } else {
      const pos = countedIndices.indexOf(itemIndex) + 1;
      speakText(String(pos), 1.0, 1.15);
    }
  };

  const handleCountGuess = (num: number) => {
    if (solved) return;
    const current = countRounds[idx];
    if (!current) return;

    if (num === current.count) {
      setSolved(true);
      const msg = `Pintar! Jumlah ${current.animal.name} ada ${current.count}!`;
      setFeedback({ type: 'success', message: msg });
      playApplause();
      speakText(`Pintar! Jumlahnya ada ${current.count}!`);
    } else {
      const msg = 'Belum tepat, yuk hitung satu-satu bersama!';
      setFeedback({ type: 'tryagain', message: msg });
      playGentleTryAgain();
      speakText('Belum tepat, yuk hitung satu-satu lagi!');
    }
  };

  const handleNext = () => {
    setSolved(false);
    setFeedback(null);
    setCountedIndices([]);

    if (stage === 'legs') {
      if (idx + 1 < legRounds.length) {
        setIdx((i) => i + 1);
      } else {
        setStage('tracks');
        setIdx(0);
      }
    } else if (stage === 'tracks') {
      if (idx + 1 < trackRounds.length) {
        setIdx((i) => i + 1);
      } else {
        setStage('counting');
        setIdx(0);
      }
    } else if (stage === 'counting') {
      if (idx + 1 < countRounds.length) {
        setIdx((i) => i + 1);
      } else {
        setStage('done');
        onComplete(3);
        playApplause();
      }
    }
  };

  const handleRestart = () => {
    setSeed((s) => s + 1);
    setStage('legs');
    setIdx(0);
    setSolved(false);
    setCountedIndices([]);
    setFeedback(null);
  };

  if (stage === 'done') {
    return (
      <div className="w-full max-w-4xl mx-auto px-4 py-6">
        <div className="bg-white/95 border-4 border-sky-400 rounded-3xl p-6 sm:p-10 text-center shadow-lg space-y-6">
          <div className="text-6xl sm:text-7xl animate-pop-star">⭐⭐⭐</div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900">
            Hore! Kamu Pintar Berhitung!
          </h2>
          <p className="text-xl sm:text-2xl font-bold text-sky-800 bg-sky-50 border-2 border-sky-300 rounded-2xl p-5">
            Kamu sudah bisa membedakan hewan berkaki 2, berkaki 4, jejak kaki 🐾, dan membilang 1–10!
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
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
      <div className="bg-white/95 border-4 border-sky-300 rounded-3xl p-4 sm:p-6 shadow-md space-y-5">
        {/* Top stage indicator */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
            Hari 2 · Berapa Kakinya?
          </h2>
          <div className="flex items-center gap-2 text-sm sm:text-base font-extrabold">
            <span
              className={`px-3 py-1.5 rounded-xl ${
                stage === 'legs'
                  ? 'bg-sky-600 text-white'
                  : 'bg-slate-100 text-slate-600'
              }`}
            >
              1. Hitung Kaki
            </span>
            <span
              className={`px-3 py-1.5 rounded-xl ${
                stage === 'tracks'
                  ? 'bg-sky-600 text-white'
                  : 'bg-slate-100 text-slate-600'
              }`}
            >
              2. Jejak Kaki
            </span>
            <span
              className={`px-3 py-1.5 rounded-xl ${
                stage === 'counting'
                  ? 'bg-sky-600 text-white'
                  : 'bg-slate-100 text-slate-600'
              }`}
            >
              3. Membilang 1-10
            </span>
          </div>
        </div>

        {/* Stage 1: Legs */}
        {stage === 'legs' && legRounds[idx] && (
          <div className="space-y-5">
            <div className="bg-gradient-to-b from-sky-50 to-emerald-100 border-4 border-emerald-200 rounded-3xl p-6 text-center space-y-3">
              <div className="text-8xl sm:text-9xl select-none">
                {legRounds[idx].emoji}
              </div>
              <div className="text-3xl font-extrabold text-slate-900">
                {legRounds[idx].name} kakinya berapa?
              </div>
              <p className="text-lg font-semibold text-slate-700">
                {legRounds[idx].furOrSkin}
              </p>
            </div>

            <div className="grid grid-cols-2 gap-5">
              {[2, 4].map((num) => (
                <button
                  key={num}
                  type="button"
                  disabled={solved}
                  onClick={() => handleLegGuess(num as 2 | 4)}
                  className={`min-h-[120px] rounded-3xl border-4 border-b-8 flex flex-col items-center justify-center gap-2 transition-transform active:scale-95 cursor-pointer ${
                    solved && legRounds[idx].legs === num
                      ? 'bg-emerald-200 border-emerald-500 scale-105'
                      : 'bg-amber-100 border-amber-400 hover:bg-amber-200'
                  }`}
                >
                  <span className="text-5xl sm:text-6xl font-extrabold text-slate-900 tabular-nums">
                    {num}
                  </span>
                  <span className="text-xl font-bold text-slate-700">
                    {'🐾'.repeat(num / 2)} {num} Kaki
                  </span>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Stage 2: Footprint Guessing */}
        {stage === 'tracks' && trackRounds[idx] && (
          <div className="space-y-5">
            <div className="bg-amber-50 border-4 border-amber-300 rounded-3xl p-6 text-center space-y-3">
              <div className="text-7xl sm:text-8xl select-none">🐾 🐾</div>
              <div className="text-2xl sm:text-3xl font-extrabold text-slate-900">
                Tebak Jejak Kaki Siapa Ini?
              </div>
              <p className="text-xl font-bold text-amber-900 bg-white/90 inline-block px-5 py-3 rounded-2xl border-2 border-amber-200">
                {trackRounds[idx].target.trackClue}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {trackRounds[idx].choices.map((animal) => (
                <button
                  key={animal.id}
                  type="button"
                  disabled={solved}
                  onClick={() => handleTrackGuess(animal)}
                  className={`min-h-[128px] p-4 rounded-3xl border-4 border-b-8 flex flex-col items-center justify-center gap-2 transition-transform active:scale-95 cursor-pointer ${
                    solved && animal.id === trackRounds[idx].target.id
                      ? 'bg-emerald-200 border-emerald-500 scale-105'
                      : 'bg-white border-sky-300 hover:bg-sky-50'
                  }`}
                >
                  <span className="text-6xl select-none">{animal.emoji}</span>
                  <span className="text-2xl font-extrabold text-slate-900">
                    {animal.name}
                  </span>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Stage 3: Counting 1-10 */}
        {stage === 'counting' && countRounds[idx] && (
          <div className="space-y-5">
            <div className="bg-emerald-50 border-4 border-emerald-300 rounded-3xl p-5 text-center space-y-3">
              <p className="text-xl sm:text-2xl font-extrabold text-slate-900">
                Ketuk satu-satu untuk membilang {countRounds[idx].animal.name}, lalu tekan angka jumlahnya!
              </p>
              <div className="flex flex-wrap items-center justify-center gap-3 py-3">
                {Array.from({ length: countRounds[idx].count }).map((_, i) => {
                  const countPos = countedIndices.indexOf(i);
                  const isCounted = countPos !== -1;
                  return (
                    <button
                      key={i}
                      type="button"
                      onClick={() => handleTapAnimalToCount(i)}
                      className={`w-20 h-20 sm:w-24 sm:h-24 rounded-2xl border-4 flex flex-col items-center justify-center transition-transform active:scale-95 cursor-pointer ${
                        isCounted
                          ? 'bg-yellow-200 border-amber-500 scale-105'
                          : 'bg-white border-emerald-300 hover:bg-emerald-100'
                      }`}
                    >
                      <span className="text-4xl sm:text-5xl select-none">
                        {countRounds[idx].animal.emoji}
                      </span>
                      {isCounted && (
                        <span className="text-sm font-extrabold text-amber-900 tabular-nums">
                          {countPos + 1}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid grid-cols-5 gap-3">
              {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((num) => (
                <button
                  key={num}
                  type="button"
                  disabled={solved}
                  onClick={() => handleCountGuess(num)}
                  className={`min-h-[84px] rounded-2xl border-4 border-b-6 text-3xl sm:text-4xl font-extrabold tabular-nums transition-transform active:scale-95 cursor-pointer ${
                    solved && countRounds[idx].count === num
                      ? 'bg-emerald-400 border-emerald-700 text-white'
                      : 'bg-sky-100 border-sky-400 text-slate-900 hover:bg-sky-200'
                  }`}
                >
                  {num}
                </button>
              ))}
            </div>
          </div>
        )}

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

        {solved && (
          <div className="flex justify-center">
            <button
              type="button"
              onClick={handleNext}
              className="min-h-[84px] px-10 rounded-2xl bg-emerald-500 hover:bg-emerald-600 text-white text-2xl font-extrabold border-b-4 border-emerald-700 cursor-pointer"
            >
              Lanjut ➡️
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
