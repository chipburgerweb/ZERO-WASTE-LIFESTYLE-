import { Instagram } from 'lucide-react';

export function Footer() {
  return (
    <footer className="border-t border-[#2E5A44]/12 bg-[#FAF8F5] py-12 text-[#4A5D52]">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-12 md:items-start">
          {/* Brand & Campaign Summary */}
          <div className="md:col-span-5">
            <a
              href="#beranda"
              className="inline-flex items-center gap-2.5 text-[#2E5A44]"
            >
              <svg
                width="24"
                height="24"
                viewBox="0 0 32 32"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
              >
                <path
                  d="M26.5 5.5C17.2 5.5 9.2 10.6 7.4 19.6C6.9 22.1 7.6 24.4 8.7 25.8C11.1 26.7 14.5 26.8 18 25.3C24.7 22.5 27.2 14.4 26.5 5.5Z"
                  fill="#2E5A44"
                />
                <path
                  d="M7 27C11.2 21.5 16.5 16.2 23.2 11.4"
                  stroke="#FAF8F5"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </svg>
              <span className="font-display text-lg font-semibold text-[#1B2A22]">
                EcoLangkah
              </span>
            </a>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-[#4A5D52]">
              Kampanye edukasi publik untuk mendorong gaya hidup Zero Waste, pemilahan
              sampah rumah tangga, dan pemanfaatan kreatif barang bekas di Indonesia.
            </p>
          </div>

          {/* Navigation Mirror */}
          <div className="md:col-span-4">
            <p className="text-xs font-semibold text-[#1B2A22]">Navigasi Kampanye</p>
            <ul className="mt-3 grid grid-cols-2 gap-y-2 text-sm">
              <li>
                <a href="#beranda" className="transition-colors hover:text-[#2E5A44]">
                  Beranda
                </a>
              </li>
              <li>
                <a href="#misi" className="transition-colors hover:text-[#2E5A44]">
                  Misi Zero Waste
                </a>
              </li>
              <li>
                <a href="#upcycling" className="transition-colors hover:text-[#2E5A44]">
                  Ide Upcycling
                </a>
              </li>
              <li>
                <a href="#kalkulator" className="transition-colors hover:text-[#2E5A44]">
                  Kalkulator Sampah
                </a>
              </li>
              <li>
                <a href="#konsultasi" className="transition-colors hover:text-[#2E5A44]">
                  Tanya AI
                </a>
              </li>
            </ul>
          </div>

          {/* Social Media */}
          <div className="md:col-span-3">
            <p className="text-xs font-semibold text-[#1B2A22]">Ikuti Kampanye</p>
            <a
              href="https://instagram.com/ecolangkah.id"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-flex items-center gap-2 text-sm font-medium text-[#2E5A44] transition-colors hover:text-[#C86D51]"
            >
              <Instagram className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>@ecolangkah.id</span>
            </a>
            <p className="mt-2 text-xs leading-relaxed text-[#4A5D52]">
              Bagikan proyek upcycling Anda dengan tagar #EcoLangkah dan #MulaiDariRumah.
            </p>
          </div>
        </div>

        <div className="mt-10 flex flex-col justify-between gap-3 border-t border-[#2E5A44]/12 pt-6 text-xs text-[#4A5D52] sm:flex-row sm:items-center">
          <p>© 2026 EcoLangkah. Hak cipta dilindungi.</p>
          <p>Edukasi Zero Waste Lifestyle &amp; Pemanfaatan Barang Bekas.</p>
        </div>
      </div>
    </footer>
  );
}
