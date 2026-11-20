import { Send, Zap } from 'lucide-react';
import { CHANNEL_INFO, TELEGRAM_JOIN_URL } from '../constants/channel';

export function TopStatusBar() {
  return (
    <header className="glass-box flex w-full items-center justify-between gap-2 rounded-full px-3.5 py-2 text-[10px] font-bold tracking-[0.08em] uppercase">
      <div className="flex items-center gap-2 text-[#34d399] whitespace-nowrap">
        <span
          aria-hidden="true"
          className="inline-block h-[9px] w-[9px] shrink-0 rounded-full bg-[#10b981] shadow-[0_0_0_4px_rgba(16,185,129,0.15)]"
        />
        <span>{CHANNEL_INFO.statusLabel}</span>
      </div>

      <div className="flex items-center gap-2.5 shrink-0">
        <span className="flex items-center gap-1 text-[#fbbf24] whitespace-nowrap">
          <Zap className="h-3 w-3 shrink-0 fill-[#fbbf24] text-[#fbbf24]" aria-hidden="true" />
          <span>{CHANNEL_INFO.entryBadge}</span>
        </span>
        <a
          href={TELEGRAM_JOIN_URL}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Open MEGAPARI AVIATOR on Telegram"
          title="Open Telegram Channel"
          className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#22d3ee]/15 text-[#22d3ee] ring-1 ring-[#22d3ee]/40 transition-colors hover:bg-[#22d3ee]/30 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#22d3ee]"
        >
          <Send className="h-3 w-3 -translate-x-[0.5px]" aria-hidden="true" />
        </a>
      </div>
    </header>
  );
}
