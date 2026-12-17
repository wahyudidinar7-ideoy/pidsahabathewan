import React, { useEffect, useState } from 'react';
import { Mic, RotateCcw, Trash2 } from 'lucide-react';
import { ANIMALS } from '../data/curriculum';
import { AnimalItem, CoopReflectionRecord, CoopSize } from '../types/game';
import {
  playApplause,
  playGentleTryAgain,
  playPop,
  speakText,
} from '../utils/sound';

interface Game4BuildCoopProps {
  onSetInstruction: (text: string) => void;
  onComplete: (stars: number, reflection: CoopReflectionRecord) => void;
  onGoHome: () => void;
}

type Step = 'pickAnimal' | 'pickSize' | 'buildBlocks' | 'reflect' | 'done';

interface BlockType {
  id: string;
  label: string;
  emoji: string;
  colorClass: string;
}

const BLOCK_PALETTE: BlockType[] = [
  {
    id: 'kayu',
    label: 'Balok Kayu',
    emoji: '🟫',
    colorClass: 'bg-amber-700 border-amber-900 text-white',
  },
  {
    id: 'atap',
    label: 'Atap Kandang',
    emoji: '🔺',
    colorClass: 'bg-rose-500 border-rose-700 text-white',
  },
  {
    id: 'pagar',
    label: 'Pagar Kuning',
    emoji: '🟨',
    colorClass: 'bg-yellow-400 border-yellow-600 text-slate-900',
  },
  {
    id: 'pintu',
    label: 'Pintu Kandang',
    emoji: '🚪',
    colorClass: 'bg-orange-500 border-orange-700 text-white',
  },
  {
    id: 'rumput',
    label: 'Alas Rumput',
    emoji: '🟩',
    colorClass: 'bg-emerald-500 border-emerald-700 text-white',
  },
];

const COOP_SIZE_OPTIONS: {
  size: CoopSize;
  title: string;
  desc: string;
  scaleText: string;
}[] = [
  {
    size: 'kecil',
    title: 'Kandang KECIL',
    desc: 'Pas untuk hewan kecil (Kelinci, Ayam)',
    scaleText: '🏡',
  },
  {
    size: 'sedang',
    title: 'Kandang SEDANG',
    desc: 'Pas untuk hewan sedang (Kucing, Kambing, Bebek, Domba)',
    scaleText: '🏠',
  },
  {
    size: 'besar',
    title: 'Kandang BESAR',
    desc: 'Pas untuk hewan besar (Sapi, Gajah)',
    scaleText: '🏛️',
  },
];

export const Game4BuildCoop: React.FC<Game4BuildCoopProps> = ({
  onSetInstruction,
  onComplete,
  onGoHome,
}) => {
  const [step, setStep] = useState<Step>('pickAnimal');
  const [selectedAnimal, setSelectedAnimal] = useState<AnimalItem | null>(null);
  const [sizeFeedback, setSizeFeedback] = useState<{
    type: 'success' | 'tryagain';
    message: string;
  } | null>(null);
  const [selectedBlock, setSelectedBlock] = useState<BlockType>(
    BLOCK_PALETTE[0]
  );
  // 12 grid slots (4 columns x 3 rows)
  const [gridSlots, setGridSlots] = useState<(BlockType | null)[]>(
    Array(12).fill(null)
  );
  const [whyBuiltAnswer, setWhyBuiltAnswer] = useState('');
  const [dirtyCoopAnswer, setDirtyCoopAnswer] = useState('');
  const [listeningField, setListeningField] = useState<
    'why' | 'dirty' | null
  >(null);

  const placedCount = gridSlots.filter(Boolean).length;

  useEffect(() => {
    if (step === 'pickAnimal') {
      onSetInstruction(
        'Pilih 1 hewan yang mau kamu buatkan kandang nyamannya!'
      );
    } else if (step === 'pickSize' && selectedAnimal) {
      onSetInstruction(
        `Pilih ukuran kandang yang pas untuk ${selectedAnimal.name}!`
      );
    } else if (step === 'buildBlocks' && selectedAnimal) {
      onSetInstruction(
        `Tarik atau ketuk balok warna untuk menyusun kandang ${selectedAnimal.name}!`
      );
    } else if (step === 'reflect') {
      onSetInstruction(
        'Hebat! Sekarang ceritakan tentang kandang buatanmu kepada Ibu Guru!'
      );
    } else {
      onSetInstruction('Kandang buatanmu hebat! Kamu kreatif sekali!');
    }
  }, [step, selectedAnimal, onSetInstruction]);

  const handleSelectAnimal = (animal: AnimalItem) => {
    playPop();
    setSelectedAnimal(animal);
    setSizeFeedback(null);
    setStep('pickSize');
    speakText(`Kamu memilih ${animal.name}. Pilih ukuran kandang yang tepat!`);
  };

  const handleSelectSize = (size: CoopSize) => {
    if (!selectedAnimal) return;
    if (size === selectedAnimal.coopSize) {
      const msg = `Betul! ${selectedAnimal.name} butuh Kandang ${size.toUpperCase()}!`;
      setSizeFeedback({ type: 'success', message: msg });
      playApplause();
      speakText(msg);
    } else {
      const msg = `Yuk coba lagi! Pikirkan ukuran tubuh ${selectedAnimal.name} ya!`;
      setSizeFeedback({ type: 'tryagain', message: msg });
      playGentleTryAgain();
      speakText(msg);
    }
  };

  const placeBlockAt = (slotIdx: number, block: BlockType) => {
    playPop();
    setGridSlots((prev) => {
      const next = [...prev];
      next[slotIdx] = block;
      return next;
    });
  };

  const handleClearGrid = () => {
    playPop();
    setGridSlots(Array(12).fill(null));
  };

  const handleVoiceRecord = (field: 'why' | 'dirty') => {
    const SpeechRec =
      (
        window as unknown as {
          SpeechRecognition?: new () => {
            lang: string;
            interimResults: boolean;
            onresult: (event: {
              results: ArrayLike<ArrayLike<{ transcript: string }>>;
            }) => void;
            onerror: () => void;
            onend: () => void;
            start: () => void;
          };
          webkitSpeechRecognition?: new () => {
            lang: string;
            interimResults: boolean;
            onresult: (event: {
              results: ArrayLike<ArrayLike<{ transcript: string }>>;
            }) => void;
            onerror: () => void;
            onend: () => void;
            start: () => void;
          };
        }
      ).SpeechRecognition ||
      (
        window as unknown as {
          webkitSpeechRecognition?: new () => {
            lang: string;
            interimResults: boolean;
            onresult: (event: {
              results: ArrayLike<ArrayLike<{ transcript: string }>>;
            }) => void;
            onerror: () => void;
            onend: () => void;
            start: () => void;
          };
        }
      ).webkitSpeechRecognition;

    if (!SpeechRec) {
      speakText('Silakan ketik jawaban anak di kotak teks.');
      return;
    }

    try {
      const recognition = new SpeechRec();
      recognition.lang = 'id-ID';
      recognition.interimResults = false;
      setListeningField(field);
      recognition.onresult = (event) => {
        const transcript = event.results[0]?.[0]?.transcript || '';
        if (field === 'why') {
          setWhyBuiltAnswer((prev) =>
            prev ? `${prev} ${transcript}` : transcript
          );
        } else {
          setDirtyCoopAnswer((prev) =>
            prev ? `${prev} ${transcript}` : transcript
          );
        }
      };
      recognition.onerror = () => setListeningField(null);
      recognition.onend = () => setListeningField(null);
      recognition.start();
    } catch {
      setListeningField(null);
    }
  };

  const handleSaveReflection = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedAnimal) return;

    const record: CoopReflectionRecord = {
      animalName: selectedAnimal.name,
      coopSize: selectedAnimal.coopSize.toUpperCase(),
      blockCount: placedCount,
      whyBuiltAnswer:
        whyBuiltAnswer.trim() ||
        `Kandang ${selectedAnimal.coopSize} untuk ${selectedAnimal.name} agar nyaman dan aman.`,
      dirtyCoopAnswer:
        dirtyCoopAnswer.trim() ||
        'Hewan bisa lapar, sakit, dan sedih jika kandangnya kotor.',
      updatedAt: new Date().toLocaleDateString('id-ID'),
    };
    onComplete(3, record);
    playApplause();
    setStep('done');
  };

  const handleRestart = () => {
    setStep('pickAnimal');
    setSelectedAnimal(null);
    setSizeFeedback(null);
    setGridSlots(Array(12).fill(null));
    setWhyBuiltAnswer('');
    setDirtyCoopAnswer('');
  };

  if (step === 'done') {
    return (
      <div className="w-full max-w-4xl mx-auto px-4 py-6">
        <div className="bg-white/95 border-4 border-orange-400 rounded-3xl p-6 sm:p-10 text-center shadow-lg space-y-6">
          <div className="text-6xl sm:text-7xl animate-pop-star">⭐⭐⭐</div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900">
            Arsitek Kandang Hebat!
          </h2>
          <p className="text-xl sm:text-2xl font-bold text-orange-900 bg-orange-50 border-2 border-orange-300 rounded-2xl p-5">
            Kandang {selectedAnimal?.coopSize.toUpperCase()} untuk{' '}
            {selectedAnimal?.name} {selectedAnimal?.emoji} sudah selesai dengan{' '}
            {placedCount} balok dan tersimpan di Catatan Guru!
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <button
              type="button"
              onClick={handleRestart}
              className="min-h-[84px] px-8 rounded-2xl bg-amber-400 hover:bg-amber-500 text-slate-900 text-xl font-extrabold border-b-4 border-amber-600 flex items-center gap-3 cursor-pointer"
            >
              <RotateCcw className="w-7 h-7" />
              <span>Bangun Kandang Lain</span>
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
      <div className="bg-white/95 border-4 border-orange-400 rounded-3xl p-4 sm:p-6 shadow-md space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
            Hari 4 · Bangun Kandangku!
          </h2>
          {selectedAnimal && (
            <div className="text-lg font-extrabold text-orange-900 bg-orange-100 px-4 py-2 rounded-2xl">
              {selectedAnimal.emoji} {selectedAnimal.name}
            </div>
          )}
        </div>

        {/* Step 1: Pick Animal */}
        {step === 'pickAnimal' && (
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {ANIMALS.map((animal) => (
              <button
                key={animal.id}
                type="button"
                onClick={() => handleSelectAnimal(animal)}
                className="min-h-[130px] p-4 rounded-3xl bg-amber-50 hover:bg-amber-100 border-4 border-b-8 border-amber-400 flex flex-col items-center justify-center gap-2 transition-transform active:scale-95 cursor-pointer"
              >
                <span className="text-6xl select-none">{animal.emoji}</span>
                <span className="text-2xl font-extrabold text-slate-900">
                  {animal.name}
                </span>
              </button>
            ))}
          </div>
        )}

        {/* Step 2: Pick Size */}
        {step === 'pickSize' && selectedAnimal && (
          <div className="space-y-5">
            <div className="bg-orange-50 border-4 border-orange-200 rounded-3xl p-5 text-center">
              <div className="text-8xl select-none">{selectedAnimal.emoji}</div>
              <p className="text-2xl font-extrabold text-slate-900 mt-2">
                {selectedAnimal.name} butuh ukuran kandang apa?
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {COOP_SIZE_OPTIONS.map((opt) => (
                <button
                  key={opt.size}
                  type="button"
                  onClick={() => handleSelectSize(opt.size)}
                  className={`min-h-[140px] p-5 rounded-3xl border-4 border-b-8 flex flex-col items-center justify-center gap-2 text-center transition-transform active:scale-95 cursor-pointer ${
                    sizeFeedback?.type === 'success' &&
                    selectedAnimal.coopSize === opt.size
                      ? 'bg-emerald-200 border-emerald-500 scale-105'
                      : 'bg-white border-orange-300 hover:bg-orange-50'
                  }`}
                >
                  <span className="text-5xl">{opt.scaleText}</span>
                  <span className="text-2xl font-extrabold text-slate-900">
                    {opt.title}
                  </span>
                </button>
              ))}
            </div>

            {sizeFeedback && (
              <div
                className={`p-4 rounded-2xl text-center text-xl font-extrabold ${
                  sizeFeedback.type === 'success'
                    ? 'bg-emerald-100 text-emerald-900 border-2 border-emerald-500'
                    : 'bg-amber-100 text-amber-900 border-2 border-amber-400 animate-wobble'
                }`}
              >
                {sizeFeedback.message}
              </div>
            )}

            {sizeFeedback?.type === 'success' && (
              <div className="flex justify-center">
                <button
                  type="button"
                  onClick={() => setStep('buildBlocks')}
                  className="min-h-[84px] px-10 rounded-2xl bg-emerald-500 hover:bg-emerald-600 text-white text-2xl font-extrabold border-b-4 border-emerald-700 cursor-pointer"
                >
                  Susun Balok Kandang ➡️
                </button>
              </div>
            )}
          </div>
        )}

        {/* Step 3: Build Coop with Drag-and-Drop / Tap-to-Place Blocks */}
        {step === 'buildBlocks' && selectedAnimal && (
          <div className="space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3 bg-amber-50 p-4 rounded-2xl border-2 border-amber-200">
              <div className="text-lg sm:text-xl font-extrabold text-slate-900">
                Balok terpasang: <span className="text-orange-700 tabular-nums">{placedCount}</span> balok
              </div>
              <button
                type="button"
                onClick={handleClearGrid}
                className="min-h-[56px] px-4 rounded-xl bg-slate-200 hover:bg-slate-300 text-slate-800 font-bold flex items-center gap-2 cursor-pointer"
              >
                <Trash2 className="w-5 h-5" />
                <span>Ulangi Susunan</span>
              </button>
            </div>

            {/* Block Palette */}
            <div className="flex flex-wrap gap-3 justify-center">
              {BLOCK_PALETTE.map((block) => {
                const isActive = selectedBlock.id === block.id;
                return (
                  <button
                    key={block.id}
                    type="button"
                    draggable
                    onDragStart={(e) => {
                      e.dataTransfer.setData('blockId', block.id);
                      setSelectedBlock(block);
                    }}
                    onClick={() => {
                      playPop();
                      setSelectedBlock(block);
                    }}
                    className={`min-h-[80px] px-4 py-2 rounded-2xl border-4 font-extrabold text-lg flex items-center gap-2 transition-transform active:scale-95 cursor-grab ${
                      block.colorClass
                    } ${isActive ? 'ring-4 ring-sky-500 scale-105' : 'opacity-90'}`}
                  >
                    <span className="text-3xl">{block.emoji}</span>
                    <span>{block.label}</span>
                  </button>
                );
              })}
            </div>

            {/* 4x3 Grid Canvas with Animal inside */}
            <div className="bg-gradient-to-b from-sky-100 via-sky-50 to-emerald-200 border-4 border-amber-400 rounded-3xl p-4 sm:p-6">
              <div className="grid grid-cols-4 gap-3 max-w-xl mx-auto">
                {gridSlots.map((slotBlock, i) => {
                  const isCenterAnimal = i === 9 || i === 10;
                  return (
                    <button
                      key={i}
                      type="button"
                      onDragOver={(e) => e.preventDefault()}
                      onDrop={(e) => {
                        e.preventDefault();
                        const blockId = e.dataTransfer.getData('blockId');
                        const found =
                          BLOCK_PALETTE.find((b) => b.id === blockId) ||
                          selectedBlock;
                        placeBlockAt(i, found);
                      }}
                      onClick={() => placeBlockAt(i, selectedBlock)}
                      className={`min-h-[84px] rounded-2xl border-3 flex flex-col items-center justify-center transition-transform active:scale-95 cursor-pointer ${
                        slotBlock
                          ? `${slotBlock.colorClass} shadow-md`
                          : 'bg-white/70 border-dashed border-amber-400 hover:bg-white'
                      }`}
                    >
                      {slotBlock ? (
                        <span className="text-4xl select-none">
                          {slotBlock.emoji}
                        </span>
                      ) : isCenterAnimal ? (
                        <span className="text-4xl select-none opacity-80">
                          {i === 9 ? selectedAnimal.emoji : '🐾'}
                        </span>
                      ) : (
                        <span className="text-sm font-bold text-slate-400">
                          + Balok
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="flex justify-center">
              <button
                type="button"
                disabled={placedCount < 3}
                onClick={() => setStep('reflect')}
                className={`min-h-[84px] px-10 rounded-2xl text-2xl font-extrabold border-b-4 transition-all ${
                  placedCount >= 3
                    ? 'bg-emerald-500 hover:bg-emerald-600 text-white border-emerald-700 cursor-pointer'
                    : 'bg-slate-200 text-slate-500 border-slate-300 cursor-not-allowed'
                }`}
              >
                {placedCount >= 3
                  ? 'Selesai! Ceritakan Hasilnya ➡️'
                  : 'Pasang minimal 3 balok dulu ya!'}
              </button>
            </div>
          </div>
        )}

        {/* Step 4: Reflection Questions */}
        {step === 'reflect' && selectedAnimal && (
          <form onSubmit={handleSaveReflection} className="space-y-5">
            <div className="bg-sky-50 border-2 border-sky-300 rounded-2xl p-4 flex items-center gap-4">
              <span className="text-5xl">{selectedAnimal.emoji}</span>
              <div className="text-lg font-bold text-slate-800">
                Ibu/Bapak Guru dapat mengetik atau merekam suara jawaban anak di bawah ini.
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between gap-2">
                <label className="text-xl font-extrabold text-slate-900">
                  1. Kandang ini untuk hewan apa? Mengapa dibuat seperti ini?
                </label>
                <button
                  type="button"
                  onClick={() => handleVoiceRecord('why')}
                  className={`min-h-[52px] px-4 rounded-xl font-bold flex items-center gap-2 cursor-pointer ${
                    listeningField === 'why'
                      ? 'bg-rose-500 text-white'
                      : 'bg-sky-100 text-sky-900 hover:bg-sky-200'
                  }`}
                >
                  <Mic className="w-5 h-5" />
                  <span>
                    {listeningField === 'why' ? 'Mendengar...' : 'Rekam Suara'}
                  </span>
                </button>
              </div>
              <textarea
                rows={2}
                value={whyBuiltAnswer}
                onChange={(e) => setWhyBuiltAnswer(e.target.value)}
                placeholder={`Contoh: Kandang ${selectedAnimal.coopSize} untuk ${selectedAnimal.name} supaya aman dan tidak kehujanan.`}
                className="w-full p-4 rounded-2xl border-2 border-slate-300 text-lg font-semibold focus:outline-none focus:border-orange-500"
              />
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between gap-2">
                <label className="text-xl font-extrabold text-slate-900">
                  2. Tantangan Berpikir: Apa yang terjadi jika hewan tidak diberi makan dan kandangnya kotor?
                </label>
                <button
                  type="button"
                  onClick={() => handleVoiceRecord('dirty')}
                  className={`min-h-[52px] px-4 rounded-xl font-bold flex items-center gap-2 cursor-pointer ${
                    listeningField === 'dirty'
                      ? 'bg-rose-500 text-white'
                      : 'bg-sky-100 text-sky-900 hover:bg-sky-200'
                  }`}
                >
                  <Mic className="w-5 h-5" />
                  <span>
                    {listeningField === 'dirty' ? 'Mendengar...' : 'Rekam Suara'}
                  </span>
                </button>
              </div>
              <textarea
                rows={2}
                value={dirtyCoopAnswer}
                onChange={(e) => setDirtyCoopAnswer(e.target.value)}
                placeholder="Contoh: Hewan jadi lapar, bau, sakit, dan sedih."
                className="w-full p-4 rounded-2xl border-2 border-slate-300 text-lg font-semibold focus:outline-none focus:border-orange-500"
              />
            </div>

            <div className="flex justify-center pt-2">
              <button
                type="submit"
                className="min-h-[84px] px-10 rounded-2xl bg-emerald-500 hover:bg-emerald-600 text-white text-2xl font-extrabold border-b-4 border-emerald-700 cursor-pointer"
              >
                Simpan Cerita & Dapat Bintang ⭐
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
