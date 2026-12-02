/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useState } from 'react';
import { ConsultationSection } from './components/ConsultationSection';
import { EcoBotWidget } from './components/EcoBotWidget';
import { FiveRSection } from './components/FiveRSection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { PlasticCalculator } from './components/PlasticCalculator';
import { UpcyclingGallery } from './components/UpcyclingGallery';

export default function App() {
  const [chatOpen, setChatOpen] = useState(false);
  const [queuedPrompt, setQueuedPrompt] = useState<string | null>(null);

  const handleOpenChat = useCallback((initialPrompt?: string) => {
    if (initialPrompt && initialPrompt.trim().length > 0) {
      setQueuedPrompt(initialPrompt);
    }
    setChatOpen(true);
  }, []);

  const handlePromptConsumed = useCallback(() => {
    setQueuedPrompt(null);
  }, []);

  return (
    <div className="min-h-screen bg-[#FAF8F5] text-[#1B2A22]">
      <Navbar onOpenChat={handleOpenChat} />

      <main>
        <HeroSection onOpenChat={handleOpenChat} />
        <FiveRSection onOpenChat={handleOpenChat} />
        <UpcyclingGallery onOpenChat={handleOpenChat} />
        <PlasticCalculator onOpenChat={handleOpenChat} />
        <ConsultationSection onOpenChat={handleOpenChat} />
      </main>

      <Footer />

      <EcoBotWidget
        isOpen={chatOpen}
        onToggle={setChatOpen}
        queuedPrompt={queuedPrompt}
        onPromptConsumed={handlePromptConsumed}
      />
    </div>
  );
}
