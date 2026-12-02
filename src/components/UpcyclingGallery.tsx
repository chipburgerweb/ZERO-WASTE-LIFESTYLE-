import { ChevronDown, ChevronUp, MessageCircle, Recycle } from 'lucide-react';
import { useState } from 'react';
import {
  UPCYCLING_IDEAS,
  type UpcyclingCategory,
  type UpcyclingIdea,
} from '../data/campaignData';

interface UpcyclingGalleryProps {
  onOpenChat: (initialPrompt?: string) => void;
}

const FILTER_TABS: UpcyclingCategory[] = ['Semua', 'Pemula', 'Dekorasi', 'Fungsional'];

function UpcyclingCard({
  idea,
  onOpenChat,
}: {
  idea: UpcyclingIdea;
  onOpenChat: (initialPrompt?: string) => void;
}) {
  const [imgFailed, setImgFailed] = useState(false);
  const [expanded, setExpanded] = useState(false);

  return (
    <article className="flex flex-col overflow-hidden rounded-2xl border border-[#2E5A44]/14 bg-[#FAF8F5]">
      {/* 4:3 Editorial Photograph with resilient fallback */}
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#E8F3EE]">
        {!imgFailed ? (
          <img
            src={idea.image}
            alt={idea.imageAlt}
            referrerPolicy="no-referrer"
            onError={() => setImgFailed(true)}
            className="h-full w-full object-cover transition-transform duration-300 hover:scale-[1.03]"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#E8F3EE] to-[#FAF8F5] p-6 text-center">
            <Recycle className="h-10 w-10 text-[#2E5A44]" aria-hidden="true" />
            <p className="mt-3 font-display text-base font-semibold text-[#1B2A22]">
              {idea.sourceMaterial}
            </p>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col p-6">
        {/* Clean unboxed metadata */}
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-medium text-[#4A5D52]">
          <span className="text-[#C86D51]">{idea.sourceMaterial}</span>
          <span aria-hidden="true">·</span>
          <span>{idea.category}</span>
          <span aria-hidden="true">·</span>
          <span>{idea.difficulty}</span>
          <span aria-hidden="true">·</span>
          <span>{idea.duration}</span>
        </div>

        <h3 className="mt-2.5 font-display text-xl font-semibold leading-snug text-[#1B2A22]">
          {idea.title}
        </h3>

        <p className="mt-2.5 text-sm leading-relaxed text-[#4A5D52]">
          {idea.description}
        </p>

        {/* Short Steps Preview + Expandable Full Guide */}
        <div className="mt-5 border-t border-[#2E5A44]/12 pt-4">
          <div className="flex items-center justify-between gap-2">
            <p className="text-xs font-semibold text-[#1B2A22]">
              Langkah Singkat Pembuatan
            </p>
            <button
              type="button"
              onClick={() => setExpanded((prev) => !prev)}
              aria-expanded={expanded}
              className="inline-flex shrink-0 cursor-pointer items-center gap-1 whitespace-nowrap text-xs font-semibold text-[#2E5A44] transition-colors hover:text-[#C86D51]"
            >
              <span>{expanded ? 'Ringkas langkah' : 'Lihat bahan & 4 langkah'}</span>
              {expanded ? (
                <ChevronUp className="h-3.5 w-3.5" aria-hidden="true" />
              ) : (
                <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
              )}
            </button>
          </div>

          {expanded && (
            <p className="mt-2.5 text-xs leading-relaxed text-[#4A5D52]">
              <strong className="font-semibold text-[#1B2A22]">Bahan utama: </strong>
              {idea.materials.join(' · ')}
            </p>
          )}

          <ol className="mt-3 space-y-2">
            {(expanded ? idea.steps : idea.steps.slice(0, 2)).map((step, index) => (
              <li key={step} className="flex items-start gap-2.5 text-xs leading-relaxed text-[#4A5D52]">
                <span className="mt-0.5 font-mono text-[11px] font-semibold text-[#C86D51] tabular-nums">
                  {index + 1}.
                </span>
                <span>{step}</span>
              </li>
            ))}
          </ol>
        </div>

        {/* Action */}
        <div className="mt-6 flex items-center justify-between gap-3 pt-1">
          <button
            type="button"
            onClick={() => onOpenChat(idea.botPrompt)}
            className="inline-flex shrink-0 cursor-pointer items-center gap-2 whitespace-nowrap rounded-lg border border-[#2E5A44]/25 px-3.5 py-2 text-xs font-semibold text-[#2E5A44] transition-colors duration-150 hover:border-[#2E5A44] hover:bg-[#E8F3EE]"
          >
            <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Minta Variasi ke EcoBot</span>
          </button>
        </div>
      </div>
    </article>
  );
}

export function UpcyclingGallery({ onOpenChat }: UpcyclingGalleryProps) {
  const [filter, setFilter] = useState<UpcyclingCategory>('Semua');

  const filteredIdeas = UPCYCLING_IDEAS.filter((idea) => {
    if (filter === 'Semua') return true;
    if (filter === 'Pemula') return idea.difficulty === 'Pemula';
    return idea.category === filter;
  });

  return (
    <section
      id="upcycling"
      className="border-b border-[#2E5A44]/10 bg-[#FAF8F5] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Header + Interactive Filter Bar */}
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#C86D51]">
              Galeri Inspirasi · Pemanfaatan Barang Bekas
            </p>
            <h2 className="mt-2 text-balance font-display text-3xl font-semibold tracking-tight text-[#1B2A22] sm:text-4xl">
              Sulap Barang Bekas Rumah Tangga Jadi Benda Berguna
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#4A5D52]">
              Empat ide upcycling hemat biaya dari material yang paling sering menumpuk
              di rumah—botol kaca, kardus paket, pakaian lama, hingga kaleng makanan.
            </p>
          </div>

          {/* Functional Segmented Filter Controls */}
          <div
            role="tablist"
            aria-label="Filter ide upcycling"
            className="inline-flex shrink-0 items-center gap-1 self-start rounded-xl bg-[#E8F3EE] p-1 md:self-auto"
          >
            {FILTER_TABS.map((tab) => {
              const active = filter === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(tab)}
                  className={`cursor-pointer whitespace-nowrap rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors duration-150 ${
                    active
                      ? 'bg-[#2E5A44] text-[#FAF8F5]'
                      : 'text-[#4A5D52] hover:text-[#1B2A22]'
                  }`}
                >
                  {tab}
                </button>
              );
            })}
          </div>
        </div>

        {/* 2x2 Upcycling Cards Grid */}
        <div className="mt-10 grid grid-cols-1 gap-7 md:grid-cols-2">
          {filteredIdeas.map((idea) => (
            <UpcyclingCard key={idea.id} idea={idea} onOpenChat={onOpenChat} />
          ))}
        </div>
      </div>
    </section>
  );
}
