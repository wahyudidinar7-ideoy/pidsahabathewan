import React, { useEffect, useMemo, useRef, useState } from 'react';
import { RotateCcw } from 'lucide-react';
import { ANIMALS, FOODS } from '../data/curriculum';
import { AnimalItem, FoodId, FoodItem } from '../types/game';
import {
  playApplause,
  playGentleTryAgain,
  playPop,
  speakText,
} from '../utils/sound';

interface Game3FeedAnimalProps {
  onSetInstruction: (text: string) => void;
  onComplete: (stars: number) => void;
  onGoHome: () => void;
}

interface FeedRound {
  animal: AnimalItem;
  choices: FoodItem[];
}

function buildFeedRounds(): FeedRound[] {
  const ordered = [...ANIMALS].sort(() => Math.random() - 0.5);
  return ordered.map((animal) => {
    const correctFood = FOODS.find((f) => f.id === animal.foodId)!;
    const otherFoods = FOODS.filter((f) => f.id !== animal.foodId)
      .sort(() => Math.random() - 0.5)
      .slice(0, 2);
    return {
      animal,
      choices: [correctFood, ...otherFoods].sort(() => Math.random() - 0.5),
    };
  });
}

export const Game3FeedAnimal: React.FC<Game3FeedAnimalProps> = ({
  onSetInstruction,
  onComplete,
  onGoHome,
}) => {
  const [seed, setSeed] = useState(0);
  const rounds = useMemo(() => buildFeedRounds(), [seed]);
  const [idx, setIdx] = useState(0);
  const [isFed, setIsFed] = useState(false);
  const [feedback, setFeedback] = useState<{
    type: 'success' | 'tryagain';
    message: string;
  } | null>(null);
  const [isDragOver, setIsDragOver] = useState(false);
  const [draggingFoodId, setDraggingFoodId] = useState<FoodId | null>(null);
  const [finished, setFinished] = useState(false);

  const dropZoneRef = useRef<HTMLDivElement | null>(null);

  const current = rounds[idx];

  useEffect(() => {
    if (finished) {
      onSetInstruction(
        'Hebat! Kamu sudah memberi makan semua hewan darat ciptaan Tuhan!'
      );
    } else if (current) {
      onSetInstruction(
        `Ayo beri makan ${current.animal.name}! Tarik atau ketuk makanannya ke mulut ${current.animal.name}.`
      );
    }
  }, [finished, current, onSetInstruction]);

  const tryFeedAnimal = (food: FoodItem) => {
    if (!current || isFed) return;

    if (food.id === current.animal.foodId) {
      setIsFed(true);
      const msg =
        'Terima kasih! Kamu sudah memberi makan hewan ciptaan Tuhan.';
      setFeedback({ type: 'success', message: msg });
      playApplause();
      speakText(
        `Terima kasih! ${current.animal.name} makan ${food.name}, termasuk ${current.animal.diet}.`
      );
    } else {
      const msg =
        'Wah, hewan ini tidak makan itu. Coba makanan lain ya!';
      setFeedback({ type: 'tryagain', message: msg });
      playGentleTryAgain();
      speakText('Wah, hewan ini tidak makan itu. Coba makanan lain ya!');
    }
  };

  const handleDragStart = (
    e: React.DragEvent<HTMLButtonElement>,
    foodId: FoodId
  ) => {
    setDraggingFoodId(foodId);
    e.dataTransfer.setData('text/plain', foodId);
    e.dataTransfer.effectAllowed = 'move';
    playPop();
  };

  const handleDropOnZone = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragOver(false);
    const foodId = (e.dataTransfer.getData('text/plain') ||
      draggingFoodId) as FoodId;
    setDraggingFoodId(null);
    const food = FOODS.find((f) => f.id === foodId);
    if (food) {
      tryFeedAnimal(food);
    }
  };

  const handleNext = () => {
    if (idx + 1 >= rounds.length) {
      setFinished(true);
      onComplete(3);
      playApplause();
    } else {
      setIdx((i) => i + 1);
      setIsFed(false);
      setFeedback(null);
    }
  };

  const handleRestart = () => {
    setSeed((s) => s + 1);
    setIdx(0);
    setIsFed(false);
    setFeedback(null);
    setFinished(false);
  };

  if (finished) {
    return (
      <div className="w-full max-w-4xl mx-auto px-4 py-6">
        <div className="bg-white/95 border-4 border-emerald-400 rounded-3xl p-6 sm:p-10 text-center shadow-lg space-y-6">
          <div className="text-6xl sm:text-7xl animate-pop-star">⭐⭐⭐</div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900">
            Hore! Semua Hewan Sudah Kenyang!
          </h2>
          <p className="text-xl sm:text-2xl font-bold text-emerald-800 bg-emerald-50 border-2 border-emerald-300 rounded-2xl p-5">
            Kamu sudah mengenal Herbivora (pemakan tumbuhan), Karnivora (pemakan daging), dan Omnivora!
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
      <div className="bg-white/95 border-4 border-emerald-400 rounded-3xl p-4 sm:p-6 shadow-md space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
            Hari 3 · Beri Aku Makan!
          </h2>
          <div className="text-lg sm:text-xl font-extrabold text-emerald-800 bg-emerald-100 px-4 py-2 rounded-2xl tabular-nums">
            Hewan {idx + 1} / {rounds.length}
          </div>
        </div>

        {/* Animal Hungry Drop Zone */}
        <div
          ref={dropZoneRef}
          onDragOver={(e) => {
            e.preventDefault();
            setIsDragOver(true);
          }}
          onDragLeave={() => setIsDragOver(false)}
          onDrop={handleDropOnZone}
          className={`rounded-3xl border-4 border-dashed p-6 sm:p-8 text-center transition-colors ${
            isFed
              ? 'bg-emerald-100 border-emerald-500'
              : isDragOver
              ? 'bg-amber-100 border-orange-500 scale-[1.01]'
              : 'bg-gradient-to-b from-amber-50 to-emerald-50 border-amber-400'
          }`}
        >
          <div className="flex flex-col items-center gap-3">
            <div className="relative inline-flex items-center justify-center">
              <span className="text-8xl sm:text-9xl select-none">
                {current.animal.emoji}
              </span>
              {isFed && (
                <span className="absolute -top-3 -right-8 text-5xl animate-pop-star select-none">
                  ❤️
                </span>
              )}
            </div>

            <div className="text-3xl font-extrabold text-slate-900">
              {current.animal.name}
            </div>

            {isFed ? (
              <div className="bg-white/95 border-2 border-emerald-400 rounded-2xl px-6 py-3 space-y-1 animate-pop-star">
                <div className="text-xl font-extrabold text-emerald-800">
                  Kenyang & Senang! ❤️
                </div>
                <div className="text-lg font-bold text-slate-700">
                  Kelompok: {current.animal.diet}
                </div>
              </div>
            ) : (
              <div className="text-xl font-bold text-amber-900 bg-white/90 px-5 py-2.5 rounded-2xl border-2 border-amber-300">
                “Aku lapar... Tarik atau ketuk makananku ke sini!”
              </div>
            )}
          </div>
        </div>

        {/* Feedback */}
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

        {/* 3 Food Choices (Drag & Tap friendly) */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {current.choices.map((food) => {
            const isCorrectFed = isFed && food.id === current.animal.foodId;
            return (
              <button
                key={food.id}
                type="button"
                draggable={!isFed}
                onDragStart={(e) => handleDragStart(e, food.id)}
                onClick={() => tryFeedAnimal(food)}
                disabled={isFed}
                className={`min-h-[132px] p-4 rounded-3xl border-4 border-b-8 flex flex-col items-center justify-center gap-2 transition-transform active:scale-95 cursor-grab active:cursor-grabbing ${
                  isCorrectFed
                    ? 'bg-emerald-200 border-emerald-500 scale-105'
                    : `${food.bgClass} hover:brightness-95`
                }`}
              >
                <span className="text-6xl sm:text-7xl select-none">
                  {food.emoji}
                </span>
                <span className="text-2xl font-extrabold">{food.name}</span>
              </button>
            );
          })}
        </div>

        {isFed && (
          <div className="flex justify-center">
            <button
              type="button"
              onClick={handleNext}
              className="min-h-[84px] px-10 rounded-2xl bg-emerald-500 hover:bg-emerald-600 text-white text-2xl font-extrabold border-b-4 border-emerald-700 cursor-pointer"
            >
              {idx + 1 >= rounds.length
                ? 'Lihat Bintangku ⭐'
                : 'Hewan Berikutnya ➡️'}
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
