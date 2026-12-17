import React, { useEffect, useState } from 'react';
import { Volume2 } from 'lucide-react';
import { ClosingReflectionRecord } from '../types/game';
import { playApplause, playPop, speakText } from '../utils/sound';

interface ClosingReflectionProps {
  studentName: string;
  onSetInstruction: (text: string) => void;
  onSaveReflection: (record: ClosingReflectionRecord) => void;
  onGoHome: () => void;
}

const EMOTIONS: {
  label: 'Senang' | 'Bangga' | 'Ingin Tahu Lagi';
  emoji: string;
  bgClass: string;
}[] = [
  {
    label: 'Senang',
    emoji: '😊',
    bgClass: 'bg-emerald-100 border-emerald-400 hover:bg-emerald-200',
  },
  {
    label: 'Bangga',
    emoji: '🤩',
    bgClass: 'bg-amber-100 border-amber-400 hover:bg-amber-200',
  },
  {
    label: 'Ingin Tahu Lagi',
    emoji: '🤔',
    bgClass: 'bg-sky-100 border-sky-400 hover:bg-sky-200',
  },
];

const TOPICS = [
  { id: 'Hewan', label: 'Hewan', emoji: '🐾' },
  { id: 'Makanan', label: 'Makanan', emoji: '🥕' },
  { id: 'Kandang', label: 'Kandang', emoji: '🏡' },
];

export const ClosingReflection: React.FC<ClosingReflectionProps> = ({
  studentName,
  onSetInstruction,
  onSaveReflection,
  onGoHome,
}) => {
  const [step, setStep] = useState<'emotion' | 'topic' | 'prayer'>('emotion');
  const [emotion, setEmotion] = useState<
    'Senang' | 'Bangga' | 'Ingin Tahu Lagi' | ''
  >('');
  const [learnedTopics, setLearnedTopics] = useState<string[]>([]);

  useEffect(() => {
    if (step === 'emotion') {
      onSetInstruction(
        `${studentName}, bagaimana perasaanmu setelah bermain hari ini?`
      );
    } else if (step === 'topic') {
      onSetInstruction('Hari ini kamu belajar apa? Pilih gambarnya ya!');
    } else {
      onSetInstruction(
        'Ayo berdoa sesudah belajar bersama! Sayangi hewan di rumah ya!'
      );
    }
  }, [step, studentName, onSetInstruction]);

  const handlePickEmotion = (
    choice: 'Senang' | 'Bangga' | 'Ingin Tahu Lagi'
  ) => {
    playPop();
    setEmotion(choice);
    speakText(`Wah, ${studentName} merasa ${choice}!`);
    setStep('topic');
  };

  const toggleTopic = (topicId: string) => {
    playPop();
    setLearnedTopics((prev) =>
      prev.includes(topicId)
        ? prev.filter((t) => t !== topicId)
        : [...prev, topicId]
    );
    speakText(topicId);
  };

  const handleFinishTopic = () => {
    const finalTopics = learnedTopics.length > 0 ? learnedTopics : ['Hewan'];
    onSaveReflection({
      emotion: emotion || 'Senang',
      learnedTopics: finalTopics,
      updatedAt: new Date().toLocaleDateString('id-ID'),
    });
    playApplause();
    setStep('prayer');
    speakText(
      'Alhamdulillahi rabbil alamin. Terima kasih Tuhan atas ilmu hari ini. Sayangi hewan di rumah ya!'
    );
  };

  const handleReadPrayer = () => {
    speakText(
      'Alhamdulillahi rabbil alamin. Terima kasih Tuhan atas ilmu hari ini. Sayangi hewan di rumah ya!'
    );
  };

  return (
    <div className="w-full max-w-4xl mx-auto px-3 sm:px-6 py-4">
      <div className="bg-white/95 border-4 border-indigo-300 rounded-3xl p-6 sm:p-8 shadow-lg space-y-6 text-center">
        {step === 'emotion' && (
          <>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900">
              Cek Emosi · Perasaanmu Hari Ini?
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 pt-2">
              {EMOTIONS.map((item) => (
                <button
                  key={item.label}
                  type="button"
                  onClick={() => handlePickEmotion(item.label)}
                  className={`min-h-[170px] p-5 rounded-3xl border-4 border-b-8 flex flex-col items-center justify-center gap-3 transition-transform active:scale-95 cursor-pointer ${item.bgClass}`}
                >
                  <span className="text-7xl select-none">{item.emoji}</span>
                  <span className="text-2xl font-extrabold text-slate-900">
                    {item.label}
                  </span>
                </button>
              ))}
            </div>
          </>
        )}

        {step === 'topic' && (
          <>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900">
              Hari Ini Kamu Belajar Apa?
            </h2>
            <p className="text-lg font-bold text-slate-600">
              Boleh pilih lebih dari satu gambar ya!
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
              {TOPICS.map((topic) => {
                const selected = learnedTopics.includes(topic.id);
                return (
                  <button
                    key={topic.id}
                    type="button"
                    onClick={() => toggleTopic(topic.id)}
                    className={`min-h-[160px] p-5 rounded-3xl border-4 border-b-8 flex flex-col items-center justify-center gap-3 transition-transform active:scale-95 cursor-pointer ${
                      selected
                        ? 'bg-emerald-200 border-emerald-500 scale-105'
                        : 'bg-sky-50 border-sky-300 hover:bg-sky-100'
                    }`}
                  >
                    <span className="text-7xl select-none">{topic.emoji}</span>
                    <span className="text-2xl font-extrabold text-slate-900">
                      {topic.label}
                    </span>
                  </button>
                );
              })}
            </div>
            <div className="pt-2">
              <button
                type="button"
                onClick={handleFinishTopic}
                className="min-h-[84px] px-10 rounded-2xl bg-emerald-500 hover:bg-emerald-600 text-white text-2xl font-extrabold border-b-4 border-emerald-700 cursor-pointer"
              >
                Lanjut Doa Pulang 🙏
              </button>
            </div>
          </>
        )}

        {step === 'prayer' && (
          <div className="space-y-6">
            <div className="text-7xl select-none">🌈🙏🐘</div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900">
              Doa Sesudah Belajar
            </h2>
            <div className="bg-amber-50 border-4 border-amber-300 rounded-3xl p-6 space-y-3">
              <p className="text-2xl sm:text-3xl font-extrabold text-slate-900 leading-relaxed">
                “Alhamdulillahi rabbil &apos;alamin. Terima kasih Tuhan atas ilmu dan keceriaan hari ini.”
              </p>
              <p className="text-2xl sm:text-3xl font-extrabold text-emerald-700 pt-2">
                Sayangi hewan di rumah ya! ❤️
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-4">
              <button
                type="button"
                onClick={handleReadPrayer}
                className="min-h-[84px] px-8 rounded-2xl bg-sky-500 hover:bg-sky-600 text-white text-xl font-extrabold border-b-4 border-sky-700 flex items-center gap-3 cursor-pointer"
              >
                <Volume2 className="w-8 h-8" />
                <span>Bacakan Doa & Pesan</span>
              </button>

              <button
                type="button"
                onClick={onGoHome}
                className="min-h-[84px] px-10 rounded-2xl bg-emerald-500 hover:bg-emerald-600 text-white text-xl font-extrabold border-b-4 border-emerald-700 cursor-pointer"
              >
                Kembali ke Beranda 🏠
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
