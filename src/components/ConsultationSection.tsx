import { ArrowUpRight, MessageCircle } from 'lucide-react';
import { CONSULTATION_TOPICS } from '../data/campaignData';

interface ConsultationSectionProps {
  onOpenChat: (initialPrompt?: string) => void;
}

export function ConsultationSection({ onOpenChat }: ConsultationSectionProps) {
  return (
    <section
      id="konsultasi"
      className="bg-[#FAF8F5] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-[#2E5A44]/15 bg-[#2E5A44] px-6 py-10 text-[#FAF8F5] sm:px-10 sm:py-14 lg:px-14">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            {/* Left Copy */}
            <div className="lg:col-span-7">
              <p className="text-sm font-medium text-[#E8F3EE]">
                Konsultasi 1-on-1 · EcoBot AI Assistant
              </p>
              <h2 className="mt-2.5 text-balance font-display text-3xl font-semibold leading-tight tracking-tight text-[#FAF8F5] sm:text-4xl">
                Butuh Panduan Khusus Sesuai Kondisi Rumah Anda?
              </h2>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-[#E8F3EE]/90">
                Setiap rumah punya tantangan sampah yang berbeda—mulai dari keterbatasan
                lahan kompos di kos atau apartemen, tumpukan kardus belanja daring, hingga
                kebiasaan belanja keluarga. Konsultasikan langsung secara intensif dengan{' '}
                <strong className="font-semibold text-[#FAF8F5]">EcoBot</strong> untuk
                mendapatkan langkah praktis yang disesuaikan dengan keseharian Anda.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => onOpenChat()}
                  className="inline-flex shrink-0 cursor-pointer items-center gap-2 whitespace-nowrap rounded-lg bg-[#C86D51] px-6 py-3 text-sm font-semibold text-[#FAF8F5] transition-colors duration-150 hover:bg-[#b55e44]"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>Mulai Konsultasi 1-on-1</span>
                </button>
                <span className="text-xs text-[#E8F3EE]/85">
                  Gratis · Riwayat percakapan tersimpan otomatis di sesi browser Anda
                </span>
              </div>
            </div>

            {/* Right Column: Interactive Quick-Start Topics */}
            <div className="lg:col-span-5">
              <p className="text-xs font-semibold text-[#E8F3EE]">
                Atau langsung pilih topik diskusi bersama EcoBot:
              </p>
              <div className="mt-3.5 space-y-2.5">
                {CONSULTATION_TOPICS.map((topic) => (
                  <button
                    key={topic.label}
                    type="button"
                    onClick={() => onOpenChat(topic.prompt)}
                    className="group flex w-full cursor-pointer items-center justify-between gap-3 rounded-xl border border-[#FAF8F5]/18 bg-[#234735]/70 px-4 py-3.5 text-left text-sm font-medium text-[#FAF8F5] transition-colors duration-150 hover:border-[#FAF8F5]/45 hover:bg-[#234735]"
                  >
                    <span>{topic.label}</span>
                    <ArrowUpRight
                      className="h-4 w-4 shrink-0 text-[#E8F3EE] transition-transform duration-150 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
