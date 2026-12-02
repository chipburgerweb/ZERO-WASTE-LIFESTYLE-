import { Check, ChevronRight, MessageCircle } from 'lucide-react';
import { useState } from 'react';
import { FIVE_R_PRINCIPLES } from '../data/campaignData';

interface FiveRSectionProps {
  onOpenChat: (initialPrompt?: string) => void;
}

export function FiveRSection({ onOpenChat }: FiveRSectionProps) {
  const [activeId, setActiveId] = useState<string>(FIVE_R_PRINCIPLES[0].id);
  const [committedIds, setCommittedIds] = useState<string[]>(['refuse']);

  const activePrinciple =
    FIVE_R_PRINCIPLES.find((item) => item.id === activeId) ?? FIVE_R_PRINCIPLES[0];

  const toggleCommitment = (id: string) => {
    setCommittedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  return (
    <section
      id="misi"
      className="border-b border-[#2E5A44]/10 bg-[#E8F3EE]/65 py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#C86D51]">
              Panduan Praktis Pemula · 5R Zero Waste
            </p>
            <h2 className="mt-2 text-balance font-display text-3xl font-semibold tracking-tight text-[#1B2A22] sm:text-4xl">
              Lima Prinsip Sederhana Menuju Hidup Minim Sampah
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#4A5D52]">
              Pilih setiap kartu di bawah untuk melihat contoh penerapan harian yang realistis
              dan tandai kebiasaan yang ingin Anda mulai minggu ini.
            </p>
          </div>

          <div className="shrink-0 text-left md:text-right">
            <p className="text-xs font-medium text-[#4A5D52]">Target komitmen Anda</p>
            <p className="mt-0.5 font-mono text-xl font-semibold text-[#2E5A44] tabular-nums">
              {committedIds.length} / {FIVE_R_PRINCIPLES.length} Prinsip
            </p>
          </div>
        </div>

        {/* 5 Interactive Cards */}
        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {FIVE_R_PRINCIPLES.map((item) => {
            const isActive = item.id === activeId;
            const isCommitted = committedIds.includes(item.id);

            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveId(item.id)}
                aria-pressed={isActive}
                className={`group flex cursor-pointer flex-col justify-between rounded-xl border p-5 text-left transition-all duration-150 ${
                  isActive
                    ? 'border-[#2E5A44] bg-[#2E5A44] text-[#FAF8F5]'
                    : 'border-[#2E5A44]/15 bg-[#FAF8F5] text-[#1B2A22] hover:border-[#2E5A44]/45'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`font-mono text-xs font-semibold tabular-nums ${
                        isActive ? 'text-[#E8F3EE]' : 'text-[#C86D51]'
                      }`}
                    >
                      {item.order}.
                    </span>
                    {isCommitted && (
                      <span
                        className={`inline-flex items-center gap-1 text-xs font-medium ${
                          isActive ? 'text-[#E8F3EE]' : 'text-[#2E5A44]'
                        }`}
                      >
                        <Check className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Dipilih</span>
                      </span>
                    )}
                  </div>

                  <h3 className="mt-3 font-display text-xl font-semibold tracking-tight">
                    {item.english}
                  </h3>
                  <p
                    className={`mt-0.5 text-xs font-medium ${
                      isActive ? 'text-[#E8F3EE]/90' : 'text-[#4A5D52]'
                    }`}
                  >
                    {item.indonesian}
                  </p>
                  <p
                    className={`mt-3 text-sm leading-relaxed ${
                      isActive ? 'text-[#FAF8F5]/90' : 'text-[#4A5D52]'
                    }`}
                  >
                    {item.summary}
                  </p>
                </div>

                <div
                  className={`mt-5 flex items-center gap-1 text-xs font-semibold ${
                    isActive ? 'text-[#FAF8F5]' : 'text-[#2E5A44]'
                  }`}
                >
                  <span>{isActive ? 'Sedang dilihat' : 'Lihat langkah'}</span>
                  <ChevronRight
                    className={`h-3.5 w-3.5 transition-transform duration-150 ${
                      isActive ? 'translate-x-0.5' : 'group-hover:translate-x-0.5'
                    }`}
                    aria-hidden="true"
                  />
                </div>
              </button>
            );
          })}
        </div>

        {/* Interactive Selected Principle Practical Detail Panel */}
        <div className="mt-8 rounded-2xl border border-[#2E5A44]/15 bg-[#FAF8F5] p-6 sm:p-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="text-xs font-medium text-[#C86D51]">
                Prinsip {activePrinciple.order} · Fokus Pemula
              </p>
              <h3 className="mt-2 font-display text-2xl font-semibold text-[#1B2A22]">
                {activePrinciple.order}. {activePrinciple.english} ({activePrinciple.indonesian})
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#4A5D52]">
                <strong className="font-semibold text-[#1B2A22]">Aksi termudah hari ini: </strong>
                {activePrinciple.beginnerAction}
              </p>
              <p className="mt-4 border-t border-[#2E5A44]/12 pt-4 text-sm leading-relaxed text-[#4A5D52]">
                {activePrinciple.impactNote}
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => toggleCommitment(activePrinciple.id)}
                  className={`inline-flex shrink-0 cursor-pointer items-center gap-2 whitespace-nowrap rounded-lg px-4 py-2.5 text-sm font-semibold transition-colors duration-150 ${
                    committedIds.includes(activePrinciple.id)
                      ? 'bg-[#2E5A44] text-[#FAF8F5] hover:bg-[#234735]'
                      : 'border border-[#2E5A44]/30 bg-[#E8F3EE] text-[#2E5A44] hover:border-[#2E5A44]'
                  }`}
                >
                  <Check className="h-4 w-4" aria-hidden="true" />
                  <span>
                    {committedIds.includes(activePrinciple.id)
                      ? 'Sudah Masuk Target Saya'
                      : 'Tandai Siap Dicoba'}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => onOpenChat(activePrinciple.botPrompt)}
                  className="inline-flex shrink-0 cursor-pointer items-center gap-2 whitespace-nowrap rounded-lg border border-[#C86D51]/40 px-4 py-2.5 text-sm font-semibold text-[#A95439] transition-colors duration-150 hover:bg-[#C86D51]/10"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>Tanya EcoBot</span>
                </button>
              </div>
            </div>

            <div className="lg:col-span-7 lg:border-l lg:border-[#2E5A44]/12 lg:pl-8">
              <p className="text-sm font-semibold text-[#1B2A22]">
                Tiga langkah praktis yang bisa langsung Anda terapkan
              </p>
              <ol className="mt-4 space-y-4">
                {activePrinciple.steps.map((step, index) => (
                  <li key={step} className="flex items-start gap-3.5">
                    <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-[#E8F3EE] font-mono text-xs font-semibold text-[#2E5A44] tabular-nums">
                      {index + 1}
                    </span>
                    <span className="text-sm leading-relaxed text-[#4A5D52]">{step}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
