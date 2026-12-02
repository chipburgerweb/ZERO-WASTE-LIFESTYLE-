import { MessageCircle, RotateCcw, Send, X } from 'lucide-react';
import { type FormEvent, useCallback, useEffect, useRef, useState } from 'react';

const N8N_WEBHOOK_URL = 'https://otomasi-n8n.a8dekd.easypanel.host/webhook/ecobot-zerowaste';
const SESSION_STORAGE_KEY = 'ecolangkah_ecobot_session_id';

interface ChatMessage {
  id: string;
  sender: 'user' | 'bot';
  text: string;
  timestamp: string;
  isFallback?: boolean;
  retryPrompt?: string;
}

interface EcoBotWidgetProps {
  isOpen: boolean;
  onToggle: (open: boolean) => void;
  queuedPrompt: string | null;
  onPromptConsumed: () => void;
}

function generateSessionId(): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return `ecolangkah-${crypto.randomUUID()}`;
  }
  return `ecolangkah-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
}

function getOrCreateSessionId(): string {
  try {
    const existing = window.localStorage.getItem(SESSION_STORAGE_KEY);
    if (existing && existing.trim().length > 0) {
      return existing;
    }
    const created = generateSessionId();
    window.localStorage.setItem(SESSION_STORAGE_KEY, created);
    return created;
  } catch {
    return generateSessionId();
  }
}

function formatTime(): string {
  return new Date().toLocaleTimeString('id-ID', {
    hour: '2-digit',
    minute: '2-digit',
  });
}

function createWelcomeMessage(): ChatMessage {
  return {
    id: `welcome-${Date.now()}`,
    sender: 'bot',
    text: 'Halo! Saya EcoBot, konsultan Zero Waste & Sustainability Anda. Ada barang bekas di rumah yang ingin diolah, atau ingin mulai kebiasaan minim sampah hari ini? Ceritakan saja, saya siap membantu!',
    timestamp: formatTime(),
  };
}

function extractBotReply(payload: unknown): string | null {
  if (typeof payload === 'string') {
    const trimmed = payload.trim();
    return trimmed.length > 0 ? trimmed : null;
  }

  if (Array.isArray(payload) && payload.length > 0) {
    return extractBotReply(payload[0]);
  }

  if (payload && typeof payload === 'object') {
    const record = payload as Record<string, unknown>;
    const candidateKeys = ['output', 'text', 'reply', 'message', 'response', 'answer', 'content'];

    for (const key of candidateKeys) {
      const value = record[key];
      if (typeof value === 'string' && value.trim().length > 0) {
        return value.trim();
      }
    }

    if (record.json && typeof record.json === 'object') {
      const nested = extractBotReply(record.json);
      if (nested) return nested;
    }

    if (record.data && typeof record.data === 'object') {
      const nested = extractBotReply(record.data);
      if (nested) return nested;
    }

    if (Array.isArray(record.choices) && record.choices.length > 0) {
      const firstChoice = record.choices[0] as Record<string, unknown>;
      if (firstChoice?.message && typeof firstChoice.message === 'object') {
        const nested = extractBotReply(firstChoice.message);
        if (nested) return nested;
      }
    }
  }

  return null;
}

const QUICK_SUGGESTIONS = [
  'Ide olah botol kaca bekas',
  'Tips mulai Zero Waste di rumah',
  'Cara buat kompos tanpa bau',
];

export function EcoBotWidget({
  isOpen,
  onToggle,
  queuedPrompt,
  onPromptConsumed,
}: EcoBotWidgetProps) {
  const [sessionId, setSessionId] = useState<string>(() => getOrCreateSessionId());
  const [messages, setMessages] = useState<ChatMessage[]>(() => [createWelcomeMessage()]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);

  const messagesEndRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const inFlightRef = useRef(false);

  const sendMessage = useCallback(
    async (rawText: string, options?: { isRetry?: boolean }) => {
      const userMessage = rawText.trim();
      if (!userMessage || inFlightRef.current) return;

      inFlightRef.current = true;
      setInputValue('');

      if (!options?.isRetry) {
        const userEntry: ChatMessage = {
          id: `user-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
          sender: 'user',
          text: userMessage,
          timestamp: formatTime(),
        };
        setMessages((prev) => [...prev, userEntry]);
      }

      setIsTyping(true);

      const isWebhookConfigured =
        typeof N8N_WEBHOOK_URL === 'string' &&
        N8N_WEBHOOK_URL.startsWith('http') &&
        !N8N_WEBHOOK_URL.includes('YOUR_N8N_WEBHOOK');

      if (!isWebhookConfigured) {
        setMessages((prev) => [
          ...prev,
          {
            id: `bot-${Date.now()}`,
            sender: 'bot',
            text: 'Maaf, URL webhook produksi EcoBot belum dikonfigurasi. Silakan periksa pengaturan webhook atau jelajahi panduan 5R di halaman ini.',
            timestamp: formatTime(),
            isFallback: true,
          },
        ]);
        setIsTyping(false);
        inFlightRef.current = false;
        return;
      }

      const controller = new AbortController();
      const timeoutId = window.setTimeout(() => controller.abort(), 35000);

      try {
        const response = await fetch(N8N_WEBHOOK_URL, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            chatInput: userMessage,
            sessionId,
          }),
          signal: controller.signal,
        });

        window.clearTimeout(timeoutId);

        const rawBody = await response.text();
        let parsedBody: unknown = rawBody;
        if (rawBody.trim().length > 0) {
          try {
            parsedBody = JSON.parse(rawBody);
          } catch {
            parsedBody = rawBody;
          }
        }

        if (!response.ok) {
          const detail = extractBotReply(parsedBody);
          let fallbackText =
            'Mohon maaf, server EcoBot sedang mengalami kendala sementara. Silakan klik tombol coba lagi di bawah ini.';

          if (response.status >= 500) {
            fallbackText =
              'Maaf, workflow n8n EcoBot sedang mengembalikan error internal (HTTP 500' +
              (detail ? `: ${detail}` : '') +
              '). Pastikan kredensial model AI dan mapping input ({{ $json.body.chatInput }}) di workflow n8n sudah aktif tanpa error, lalu coba kirim ulang.';
          } else if (response.status === 404) {
            fallbackText =
              'Maaf, webhook produksi n8n belum aktif (HTTP 404). Pastikan tombol Active pada workflow n8n sudah dinyalakan, lalu coba kirim ulang.';
          }

          setMessages((prev) => [
            ...prev,
            {
              id: `bot-http-err-${Date.now()}`,
              sender: 'bot',
              text: fallbackText,
              timestamp: formatTime(),
              isFallback: true,
              retryPrompt: userMessage,
            },
          ]);
          return;
        }

        const replyText = extractBotReply(parsedBody);
        if (!replyText) {
          setMessages((prev) => [
            ...prev,
            {
              id: `bot-empty-${Date.now()}`,
              sender: 'bot',
              text: 'EcoBot menerima pesan Anda, namun respons dari workflow n8n kosong. Pastikan node "Respond to Webhook" mengembalikan properti output, text, reply, atau message.',
              timestamp: formatTime(),
              isFallback: true,
              retryPrompt: userMessage,
            },
          ]);
          return;
        }

        setMessages((prev) => [
          ...prev,
          {
            id: `bot-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
            sender: 'bot',
            text: replyText,
            timestamp: formatTime(),
          },
        ]);
      } catch (err) {
        window.clearTimeout(timeoutId);
        const isTimeout = err instanceof DOMException && err.name === 'AbortError';
        setMessages((prev) => [
          ...prev,
          {
            id: `bot-fallback-${Date.now()}`,
            sender: 'bot',
            text: isTimeout
              ? 'Waktu tunggu respons EcoBot habis. Server mungkin sedang memproses cukup lama—silakan coba kirim ulang pertanyaan Anda.'
              : 'Mohon maaf, terjadi gangguan koneksi saat menghubungi server EcoBot. Periksa koneksi internet Anda lalu coba kirim ulang.',
            timestamp: formatTime(),
            isFallback: true,
            retryPrompt: userMessage,
          },
        ]);
      } finally {
        setIsTyping(false);
        inFlightRef.current = false;
      }
    },
    [sessionId],
  );

  // Auto-scroll to latest message
  useEffect(() => {
    if (isOpen) {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isTyping, isOpen]);

  // Focus input when opened
  useEffect(() => {
    if (isOpen) {
      const timer = window.setTimeout(() => {
        inputRef.current?.focus();
      }, 120);
      return () => window.clearTimeout(timer);
    }
  }, [isOpen]);

  // Send prompt triggered from landing page CTAs without dropping if already busy
  useEffect(() => {
    if (isOpen && queuedPrompt && !isTyping) {
      const promptToSend = queuedPrompt;
      onPromptConsumed();
      void sendMessage(promptToSend);
    }
  }, [isOpen, queuedPrompt, isTyping, onPromptConsumed, sendMessage]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    void sendMessage(inputValue);
  };

  const handleResetSession = () => {
    if (isTyping) return;
    const freshSessionId = generateSessionId();
    try {
      window.localStorage.setItem(SESSION_STORAGE_KEY, freshSessionId);
    } catch {
      // Ignore storage restrictions
    }
    setSessionId(freshSessionId);
    setMessages([createWelcomeMessage()]);
  };

  return (
    <>
      {/* Pop-up Chat Window */}
      {isOpen && (
        <aside
          aria-label="Jendela obrolan EcoBot"
          className="fixed bottom-20 right-4 z-50 flex h-[min(560px,calc(100vh-7rem))] w-[min(390px,calc(100vw-2rem))] flex-col overflow-hidden rounded-2xl border border-[#2E5A44]/20 bg-[#FAF8F5] shadow-[0_20px_50px_rgba(27,42,34,0.2)] sm:right-5"
        >
          {/* Chat Header */}
          <div className="flex items-center justify-between gap-3 bg-[#2E5A44] px-4 py-3.5 text-[#FAF8F5]">
            <div className="min-w-0">
              <h2 className="truncate font-display text-base font-semibold leading-tight text-[#FAF8F5]">
                EcoBot - Konsultan Zero Waste AI
              </h2>
              <p className="mt-0.5 truncate text-xs text-[#E8F3EE]/85">
                Panduan 5R, kompos &amp; upcycling rumah tangga
              </p>
            </div>

            <div className="flex shrink-0 items-center gap-1">
              <button
                type="button"
                onClick={handleResetSession}
                title="Mulai sesi obrolan baru"
                aria-label="Mulai sesi obrolan baru"
                className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg text-[#E8F3EE] transition-colors hover:bg-[#FAF8F5]/15 hover:text-[#FAF8F5]"
              >
                <RotateCcw className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => onToggle(false)}
                title="Tutup EcoBot"
                aria-label="Tutup jendela EcoBot"
                className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg text-[#E8F3EE] transition-colors hover:bg-[#FAF8F5]/15 hover:text-[#FAF8F5]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Message History */}
          <div
            role="log"
            aria-live="polite"
            className="flex-1 space-y-3.5 overflow-y-auto px-4 py-4"
          >
            {messages.map((msg) => {
              const isUser = msg.sender === 'user';
              return (
                <div
                  key={msg.id}
                  className={`flex flex-col ${isUser ? 'items-end' : 'items-start'}`}
                >
                  <div
                    className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed whitespace-pre-wrap break-words ${
                      isUser
                        ? 'rounded-br-sm bg-[#2E5A44] text-[#FAF8F5]'
                        : msg.isFallback
                          ? 'rounded-bl-sm border border-[#C86D51]/35 bg-[#C86D51]/10 text-[#1B2A22]'
                          : 'rounded-bl-sm bg-[#E8F3EE] text-[#1B2A22]'
                    }`}
                  >
                    <p>{msg.text}</p>
                    {msg.retryPrompt && !isTyping && (
                      <button
                        type="button"
                        onClick={() => void sendMessage(msg.retryPrompt!, { isRetry: true })}
                        className="mt-2.5 inline-flex cursor-pointer items-center gap-1.5 rounded-md bg-[#2E5A44] px-3 py-1.5 text-xs font-semibold text-[#FAF8F5] transition-colors hover:bg-[#234735]"
                      >
                        <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Coba Kirim Ulang</span>
                      </button>
                    )}
                  </div>
                  <span className="mt-1 px-1 text-[11px] text-[#4A5D52]">
                    {isUser ? 'Anda' : 'EcoBot'} · {msg.timestamp}
                  </span>
                </div>
              );
            })}

            {/* Quick Suggestion Buttons when only welcome message is shown */}
            {messages.length === 1 && !isTyping && (
              <div className="pt-1">
                <p className="mb-2 text-xs font-medium text-[#4A5D52]">
                  Coba tanyakan cepat:
                </p>
                <div className="flex flex-wrap gap-2">
                  {QUICK_SUGGESTIONS.map((suggestion) => (
                    <button
                      key={suggestion}
                      type="button"
                      onClick={() => void sendMessage(suggestion)}
                      className="cursor-pointer rounded-lg border border-[#2E5A44]/20 bg-white px-3 py-1.5 text-left text-xs font-medium text-[#2E5A44] transition-colors hover:border-[#2E5A44] hover:bg-[#E8F3EE]"
                    >
                      {suggestion}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Typing Indicator */}
            {isTyping && (
              <div className="flex items-start">
                <div className="rounded-2xl rounded-bl-sm bg-[#E8F3EE] px-3.5 py-2.5 text-xs font-medium text-[#2E5A44]">
                  EcoBot sedang mengetik...
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Input Form */}
          <form
            onSubmit={handleSubmit}
            className="flex items-center gap-2 border-t border-[#2E5A44]/14 bg-white px-3 py-3"
          >
            <input
              ref={inputRef}
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              disabled={isTyping}
              placeholder="Tulis pertanyaan Zero Waste Anda..."
              aria-label="Pesan untuk EcoBot"
              className="h-10 flex-1 rounded-lg border border-[#2E5A44]/20 bg-[#FAF8F5] px-3.5 text-sm text-[#1B2A22] placeholder:text-[#4A5D52]/75 focus:border-[#2E5A44] focus:bg-white focus:outline-none disabled:opacity-60"
            />
            <button
              type="submit"
              disabled={isTyping || inputValue.trim().length === 0}
              aria-label="Kirim pesan"
              className="inline-flex h-10 shrink-0 cursor-pointer items-center justify-center gap-1.5 whitespace-nowrap rounded-lg bg-[#2E5A44] px-3.5 text-sm font-semibold text-[#FAF8F5] transition-colors duration-150 hover:bg-[#234735] disabled:cursor-not-allowed disabled:opacity-50"
            >
              <Send className="h-4 w-4" aria-hidden="true" />
              <span className="hidden sm:inline">Kirim</span>
            </button>
          </form>
        </aside>
      )}

      {/* Mandatory Floating Chat Bubble (fixed bottom-5 right-5 z-50) */}
      <button
        type="button"
        onClick={() => onToggle(!isOpen)}
        aria-expanded={isOpen}
        aria-label={isOpen ? 'Tutup obrolan Tanya EcoBot' : 'Buka obrolan Tanya EcoBot'}
        className="fixed bottom-5 right-5 z-50 inline-flex h-12 cursor-pointer items-center gap-2.5 whitespace-nowrap rounded-full bg-[#2E5A44] px-5 text-sm font-semibold text-[#FAF8F5] shadow-[0_10px_28px_rgba(27,42,34,0.24)] transition-transform duration-150 hover:-translate-y-0.5 hover:bg-[#234735]"
      >
        {isOpen ? (
          <>
            <X className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Tutup EcoBot</span>
          </>
        ) : (
          <>
            <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Tanya EcoBot</span>
          </>
        )}
      </button>
    </>
  );
}
