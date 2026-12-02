import { Menu, X } from 'lucide-react';
import { useState } from 'react';

interface NavbarProps {
  onOpenChat: (initialPrompt?: string) => void;
}

const NAV_LINKS = [
  { label: 'Beranda', href: '#beranda' },
  { label: 'Misi Zero Waste', href: '#misi' },
  { label: 'Ide Upcycling', href: '#upcycling' },
  { label: 'Kalkulator Sampah', href: '#kalkulator' },
  { label: 'Tanya AI', href: '#konsultasi' },
];

export function Navbar({ onOpenChat }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-[#2E5A44]/12 bg-[#FAF8F5]/95 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Brand Wordmark with Leaf SVG */}
        <a
          href="#beranda"
          className="flex shrink-0 items-center gap-2.5 whitespace-nowrap text-[#2E5A44] transition-opacity hover:opacity-85"
        >
          <svg
            width="28"
            height="28"
            viewBox="0 0 32 32"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
            className="shrink-0"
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
            <path
              d="M14.2 19.3C14.8 16.7 15.8 14.8 17.5 13.4"
              stroke="#E8F3EE"
              strokeWidth="1.6"
              strokeLinecap="round"
            />
          </svg>
          <span className="font-display text-xl font-semibold tracking-tight text-[#1B2A22]">
            EcoLangkah
          </span>
        </a>

        {/* Zone 2: Clean single-line navigation links */}
        <nav
          aria-label="Navigasi utama"
          className="hidden items-center gap-7 md:flex"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="shrink-0 whitespace-nowrap text-sm font-medium text-[#4A5D52] transition-colors duration-150 hover:text-[#2E5A44] hover:underline hover:decoration-[#C86D51] hover:underline-offset-4"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single primary action + Mobile Menu Toggle */}
        <div className="flex shrink-0 items-center gap-3">
          <button
            type="button"
            onClick={() => onOpenChat()}
            className="hidden shrink-0 cursor-pointer whitespace-nowrap rounded-lg bg-[#2E5A44] px-4 py-2 text-sm font-semibold text-[#FAF8F5] transition-colors duration-150 hover:bg-[#234735] md:inline-flex"
          >
            Mulai Konsultasi
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
            className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg border border-[#2E5A44]/20 text-[#2E5A44] transition-colors hover:bg-[#E8F3EE] md:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="border-t border-[#2E5A44]/12 bg-[#FAF8F5] px-4 pb-5 pt-3 md:hidden">
          <nav className="flex flex-col gap-1" aria-label="Navigasi mobile">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-2.5 text-sm font-medium text-[#1B2A22] transition-colors hover:bg-[#E8F3EE] hover:text-[#2E5A44]"
              >
                {link.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenChat();
              }}
              className="mt-2 w-full cursor-pointer rounded-lg bg-[#2E5A44] px-4 py-2.5 text-center text-sm font-semibold text-[#FAF8F5] transition-colors hover:bg-[#234735]"
            >
              Mulai Konsultasi
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
