import { MessageCircle, Minus, Plus, RotateCcw } from 'lucide-react';
import { useState } from 'react';

interface PlasticCalculatorProps {
  onOpenChat: (initialPrompt?: string) => void;
}

// Estimated average plastic weights in grams per single-use item
const GRAM_PER_BOTTLE = 20; // 600ml PET bottle + cap
const GRAM_PER_BAG = 7; // Standard HDPE grocery bag
const GRAM_PER_STRAW = 1; // Standard single-use plastic straw
const WEEKS_PER_YEAR = 52;
const CO2_KG_PER_KG_PLASTIC = 6; // Lifecycle estimate (production + disposal)

const PRESETS = [
  { label: 'Mulai Pelan', bottles: 3, bags: 5, straws: 4 },
  { label: 'Rutin Belanja', bottles: 7, bags: 12, straws: 7 },
  { label: 'Satu Keluarga', bottles: 16, bags: 22, straws: 14 },
];

export function PlasticCalculator({ onOpenChat }: PlasticCalculatorProps) {
  const [bottlesPerWeek, setBottlesPerWeek] = useState(5);
  const [bagsPerWeek, setBagsPerWeek] = useState(8);
  const [strawsPerWeek, setStrawsPerWeek] = useState(5);

  const bottlesKgYear = (bottlesPerWeek * GRAM_PER_BOTTLE * WEEKS_PER_YEAR) / 1000;
  const bagsKgYear = (bagsPerWeek * GRAM_PER_BAG * WEEKS_PER_YEAR) / 1000;
  const strawsKgYear = (strawsPerWeek * GRAM_PER_STRAW * WEEKS_PER_YEAR) / 1000;

  const totalKgYear = bottlesKgYear + bagsKgYear + strawsKgYear;
  const totalItemsYear = (bottlesPerWeek + bagsPerWeek + strawsPerWeek) * WEEKS_PER_YEAR;
  const co2SavedKg = totalKgYear * CO2_KG_PER_KG_PLASTIC;

  const bottleShare = totalKgYear > 0 ? (bottlesKgYear / totalKgYear) * 100 : 0;
  const bagShare = totalKgYear > 0 ? (bagsKgYear / totalKgYear) * 100 : 0;
  const strawShare = totalKgYear > 0 ? (strawsKgYear / totalKgYear) * 100 : 0;

  const formatNumber = (val: number, decimals = 1) =>
    new Intl.NumberFormat('id-ID', {
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals,
    }).format(val);

  const formatInteger = (val: number) =>
    new Intl.NumberFormat('id-ID').format(Math.round(val));

  const handleDiscussResult = () => {
    const prompt = `Saya menghitung di kalkulator EcoLangkah: jika saya menghindari ${bottlesPerWeek} botol plastik, ${bagsPerWeek} kantong kresek, dan ${strawsPerWeek} sedotan per minggu, saya bisa mengurangi sekitar ${formatNumber(totalKgYear, 2)} kg sampah plastik per tahun (${formatInteger(totalItemsYear)} item). Berikan saran kebiasaan lanjutan yang paling berdampak untuk saya!`;
    onOpenChat(prompt);
  };

  const resetInputs = () => {
    setBottlesPerWeek(5);
    setBagsPerWeek(8);
    setStrawsPerWeek(5);
  };

  const controls = [
    {
      id: 'calc-bottles',
      label: 'Botol plastik sekali pakai',
      unitHint: '±20 gram per botol',
      value: bottlesPerWeek,
      max: 40,
      setValue: setBottlesPerWeek,
      annualKg: bottlesKgYear,
    },
    {
      id: 'calc-bags',
      label: 'Kantong plastik / kresek',
      unitHint: '±7 gram per kantong',
      value: bagsPerWeek,
      max: 50,
      setValue: setBagsPerWeek,
      annualKg: bagsKgYear,
    },
    {
      id: 'calc-straws',
      label: 'Sedotan plastik',
      unitHint: '±1 gram per sedotan',
      value: strawsPerWeek,
      max: 40,
      setValue: setStrawsPerWeek,
      annualKg: strawsKgYear,
    },
  ];

  return (
    <section
      id="kalkulator"
      className="border-b border-[#2E5A44]/10 bg-[#E8F3EE]/65 py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-[#C86D51]">
            Simulasi Dampak · Kalkulator Jejak Plastik Mingguan
          </p>
          <h2 className="mt-2 text-balance font-display text-3xl font-semibold tracking-tight text-[#1B2A22] sm:text-4xl">
            Hitung Berapa Kilogram Plastik yang Bisa Anda Cegah Setahun
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#4A5D52]">
            Masukkan perkiraan jumlah botol minuman, kantong kresek, dan sedotan sekali pakai
            yang mulai Anda hindari setiap minggu untuk melihat estimasi pengurangan sampah
            selama satu tahun penuh.
          </p>
        </div>

        {/* Calculator Split Container */}
        <div className="mt-10 grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
          {/* Left Panel: Inputs */}
          <div className="flex flex-col justify-between rounded-2xl border border-[#2E5A44]/14 bg-[#FAF8F5] p-6 sm:p-8 lg:col-span-7">
            <div>
              {/* Quick Presets */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#2E5A44]/12 pb-5">
                <span className="text-xs font-semibold text-[#1B2A22]">
                  Pilih skenario cepat:
                </span>
                <div className="flex flex-wrap items-center gap-2">
                  {PRESETS.map((preset) => {
                    const isSelected =
                      bottlesPerWeek === preset.bottles &&
                      bagsPerWeek === preset.bags &&
                      strawsPerWeek === preset.straws;
                    return (
                      <button
                        key={preset.label}
                        type="button"
                        onClick={() => {
                          setBottlesPerWeek(preset.bottles);
                          setBagsPerWeek(preset.bags);
                          setStrawsPerWeek(preset.straws);
                        }}
                        className={`cursor-pointer whitespace-nowrap rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors duration-150 ${
                          isSelected
                            ? 'bg-[#2E5A44] text-[#FAF8F5]'
                            : 'bg-[#E8F3EE] text-[#2E5A44] hover:bg-[#d6e9df]'
                        }`}
                      >
                        {preset.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* 3 Interactive Input Rows */}
              <div className="mt-6 space-y-7">
                {controls.map((item) => (
                  <div key={item.id}>
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <label
                        htmlFor={item.id}
                        className="text-sm font-semibold text-[#1B2A22]"
                      >
                        {item.label}
                      </label>
                      <span className="text-xs text-[#4A5D52]">
                        {item.unitHint} ·{' '}
                        <span className="font-mono font-medium text-[#2E5A44] tabular-nums">
                          {formatNumber(item.annualKg, 2)} kg/thn
                        </span>
                      </span>
                    </div>

                    <div className="mt-3 flex items-center gap-4">
                      <button
                        type="button"
                        onClick={() => item.setValue((v) => Math.max(0, v - 1))}
                        aria-label={`Kurangi ${item.label}`}
                        className="inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-[#2E5A44]/20 bg-[#FAF8F5] text-[#2E5A44] transition-colors hover:bg-[#E8F3EE]"
                      >
                        <Minus className="h-4 w-4" aria-hidden="true" />
                      </button>

                      <input
                        id={item.id}
                        type="range"
                        min={0}
                        max={item.max}
                        value={item.value}
                        onChange={(e) => item.setValue(Number(e.target.value))}
                        className="eco-range flex-1"
                      />

                      <button
                        type="button"
                        onClick={() => item.setValue((v) => Math.min(item.max, v + 1))}
                        aria-label={`Tambah ${item.label}`}
                        className="inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-[#2E5A44]/20 bg-[#FAF8F5] text-[#2E5A44] transition-colors hover:bg-[#E8F3EE]"
                      >
                        <Plus className="h-4 w-4" aria-hidden="true" />
                      </button>

                      <div className="w-20 shrink-0 text-right">
                        <span className="font-mono text-lg font-semibold text-[#1B2A22] tabular-nums">
                          {item.value}
                        </span>
                        <span className="ml-1 text-xs text-[#4A5D52]">/mgg</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-8 flex items-center justify-between border-t border-[#2E5A44]/12 pt-4 text-xs text-[#4A5D52]">
              <span>Perhitungan memakai 52 minggu/tahun berdasarkan bobot rata-rata plastik.</span>
              <button
                type="button"
                onClick={resetInputs}
                className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 whitespace-nowrap font-semibold text-[#2E5A44] transition-colors hover:text-[#C86D51]"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Reset</span>
              </button>
            </div>
          </div>

          {/* Right Panel: Live Results Summary */}
          <div className="flex flex-col justify-between rounded-2xl bg-[#2E5A44] p-6 text-[#FAF8F5] sm:p-8 lg:col-span-5">
            <div>
              <p className="text-xs font-medium tracking-wide text-[#E8F3EE]">
                Estimasi Pengurangan Sampah Anda
              </p>

              <div className="mt-4 flex items-baseline gap-2.5">
                <span className="font-mono text-5xl font-semibold tracking-tight text-[#FAF8F5] tabular-nums sm:text-[3.25rem]">
                  {formatNumber(totalKgYear, 2)}
                </span>
                <span className="text-base font-medium text-[#E8F3EE]">kg / tahun</span>
              </div>

              <p className="mt-2 text-sm leading-relaxed text-[#E8F3EE]/90">
                {totalKgYear > 0
                  ? 'Plastik sekali pakai yang berhasil dicegah masuk ke tempat pembuangan akhir maupun aliran sungai.'
                  : 'Geser salah satu pengatur di samping untuk mulai menghitung estimasi pengurangan sampah tahunan Anda.'}
              </p>

              {/* Secondary Quantified Metrics */}
              <div className="mt-6 grid grid-cols-2 gap-4 border-y border-[#FAF8F5]/16 py-5">
                <div>
                  <p className="text-xs text-[#E8F3EE]/80">Total item dihindari</p>
                  <p className="mt-1 font-mono text-2xl font-semibold text-[#FAF8F5] tabular-nums">
                    {formatInteger(totalItemsYear)}
                  </p>
                  <p className="text-xs text-[#E8F3EE]/80">buah / tahun</p>
                </div>
                <div className="border-l border-[#FAF8F5]/16 pl-4">
                  <p className="text-xs text-[#E8F3EE]/80">Emisi karbon dicegah</p>
                  <p className="mt-1 font-mono text-2xl font-semibold text-[#FAF8F5] tabular-nums">
                    {formatNumber(co2SavedKg, 1)}
                  </p>
                  <p className="text-xs text-[#E8F3EE]/80">kg CO₂e / tahun</p>
                </div>
              </div>

              {/* Composition Breakdown Bar */}
              <div className="mt-6">
                <div className="flex items-center justify-between text-xs text-[#E8F3EE]/90">
                  <span>Proporsi penghematan berat</span>
                  <span className="font-mono tabular-nums">100%</span>
                </div>
                <div className="mt-2.5 flex h-2.5 w-full overflow-hidden rounded-full bg-[#1B2A22]/40">
                  <div
                    style={{ width: `${bottleShare}%` }}
                    className="bg-[#FAF8F5] transition-all duration-200"
                    title={`Botol plastik: ${formatNumber(bottleShare, 0)}%`}
                  />
                  <div
                    style={{ width: `${bagShare}%` }}
                    className="bg-[#C86D51] transition-all duration-200"
                    title={`Kantong kresek: ${formatNumber(bagShare, 0)}%`}
                  />
                  <div
                    style={{ width: `${strawShare}%` }}
                    className="bg-[#9AC7B1] transition-all duration-200"
                    title={`Sedotan plastik: ${formatNumber(strawShare, 0)}%`}
                  />
                </div>
                <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-[#E8F3EE]/90">
                  <span>Botol {formatNumber(bottleShare, 0)}%</span>
                  <span aria-hidden="true">·</span>
                  <span>Kresek {formatNumber(bagShare, 0)}%</span>
                  <span aria-hidden="true">·</span>
                  <span>Sedotan {formatNumber(strawShare, 0)}%</span>
                </div>
              </div>
            </div>

            <div className="mt-8">
              <button
                type="button"
                onClick={handleDiscussResult}
                className="inline-flex w-full cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-[#C86D51] px-5 py-3 text-sm font-semibold text-[#FAF8F5] transition-colors duration-150 hover:bg-[#b55e44]"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>Diskusikan Hasil Saya di EcoBot</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
