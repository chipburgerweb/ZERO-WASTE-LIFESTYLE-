import { ArrowDownRight, MessageCircle, Sprout } from 'lucide-react';
import { useState } from 'react';
import { HERO_IMAGE, HERO_STATS } from '../data/campaignData';

interface HeroSectionProps {
  onOpenChat: (initialPrompt?: string) => void;
}

export function HeroSection({ onOpenChat }: HeroSectionProps) {
  const [imageError, setImageError] = useState(false);

  return (
    <section
      id="beranda"
      className="border-b border-[#2E5A44]/10 bg-[#FAF8F5] pb-16 pt-10 sm:pb-20 sm:pt-14 lg:pb-24 lg:pt-16"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Main 2-column editorial split */}
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Persuasive AIDA Copy */}
          <div className="flex flex-col justify-center lg:col-span-6">
            <p className="text-sm font-medium text-[#C86D51]">
              Kampanye Zero Waste &amp; Upcycling · Indonesia
            </p>

            <h1 className="mt-4 max-w-xl text-balance font-display text-[clamp(2.25rem,4.1vw,3.55rem)] font-semibold leading-[1.12] tracking-tight text-[#1B2A22]">
              Ubah Kebiasaan Kecil Jadi Dampak Besar untuk Bumi
            </h1>

            <p className="mt-5 max-w-lg text-base leading-relaxed text-[#4A5D52] sm:text-[1.0625rem]">
              Hidup minim sampah tidak harus dimulai dari perubahan drastis. Pelajari
              panduan praktis 5R, ubah barang bekas rumah tangga menjadi benda fungsional,
              dan konsultasikan langkah keberlanjutan Anda bersama EcoLangkah.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href="#misi"
                className="inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-[#2E5A44] px-6 py-3 text-sm font-semibold text-[#FAF8F5] transition-colors duration-150 hover:bg-[#234735]"
              >
                <span>Pelajari Panduan</span>
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <button
                type="button"
                onClick={() => onOpenChat()}
                className="inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-lg border border-[#2E5A44]/30 bg-[#E8F3EE] px-6 py-3 text-sm font-semibold text-[#2E5A44] transition-colors duration-150 hover:border-[#2E5A44] hover:bg-[#dceddf]"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>Chat Konsultan AI</span>
              </button>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs font-medium text-[#4A5D52]">
              <span>Panduan Pemula 5R</span>
              <span aria-hidden="true">·</span>
              <span>Inspirasi Upcycling Harian</span>
              <span aria-hidden="true">·</span>
              <span>Konsultasi EcoBot 24/7</span>
            </div>
          </div>

          {/* Right Column: Full-bleed Editorial Visual */}
          <div className="lg:col-span-6">
            <div className="relative h-full min-h-[300px] overflow-hidden rounded-2xl border border-[#2E5A44]/12 bg-[#E8F3EE] sm:min-h-[380px]">
              {!imageError ? (
                <img
                  src={HERO_IMAGE}
                  alt="Sudut rumah bergaya hidup zero waste dengan stoples kaca isi ulang, keranjang bambu, tas belanja linen, dan tanaman herbal segar"
                  referrerPolicy="no-referrer"
                  onError={() => setImageError(true)}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full min-h-[320px] flex-col items-center justify-center bg-gradient-to-br from-[#E8F3EE] to-[#FAF8F5] p-8 text-center">
                  <Sprout className="h-12 w-12 text-[#2E5A44]" aria-hidden="true" />
                  <p className="mt-4 font-display text-lg font-semibold text-[#1B2A22]">
                    Gaya Hidup Minim Sampah di Rumah
                  </p>
                  <p className="mt-1 max-w-xs text-sm text-[#4A5D52]">
                    Mulai dari wadah kaca pakai ulang, tas kain, dan kompos dapur sederhana.
                  </p>
                </div>
              )}

              {/* Measured scrim caption at bottom */}
              <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#1B2A22]/85 via-[#1B2A22]/45 to-transparent p-6 pt-16 text-[#FAF8F5]">
                <p className="text-xs font-medium text-[#E8F3EE]">
                  Langkah Awal di Dapur &amp; Ruang Harian
                </p>
                <p className="mt-1 max-w-md text-sm leading-snug text-[#FAF8F5]/95">
                  Mengganti kemasan sekali pakai dengan wadah kaca dan tas kain mampu
                  memangkas lebih dari 30% sampah rumah tangga dalam 3 bulan pertama.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Full-width 4-column Impact Statistics Row below hero split */}
        <div className="mt-14 border-t border-[#2E5A44]/14 pt-10">
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {HERO_STATS.map((stat, idx) => (
              <div
                key={stat.label}
                className={
                  idx > 0
                    ? 'lg:border-l lg:border-[#2E5A44]/14 lg:pl-7'
                    : ''
                }
              >
                <p className="font-mono text-2xl font-semibold tracking-tight text-[#2E5A44] tabular-nums sm:text-3xl">
                  {stat.value}
                </p>
                <p className="mt-1.5 text-sm font-semibold text-[#1B2A22]">
                  {stat.label}
                </p>
                <p className="mt-1 text-xs leading-relaxed text-[#4A5D52]">
                  {stat.context}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
