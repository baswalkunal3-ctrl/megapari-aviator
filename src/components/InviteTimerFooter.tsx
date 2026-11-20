import { useEffect, useState } from 'react';
import { Clock, Send, Zap } from 'lucide-react';
import { CHANNEL_INFO, TELEGRAM_JOIN_URL } from '../constants/channel';

const INITIAL_SECONDS = 29;

export function InviteTimerFooter() {
  const [secondsLeft, setSecondsLeft] = useState(INITIAL_SECONDS);

  useEffect(() => {
    const timerId = window.setInterval(() => {
      setSecondsLeft((prev) => (prev <= 1 ? INITIAL_SECONDS : prev - 1));
    }, 1000);

    return () => window.clearInterval(timerId);
  }, []);

  const progressPercentage = Math.max(12, Math.round((secondsLeft / INITIAL_SECONDS) * 100));

  return (
    <footer className="glass-box w-full rounded-[15px] p-3" aria-label="Invite availability">
      <div className="flex items-center justify-between text-[11px] font-semibold text-[#e2e8f0]">
        <span className="flex items-center gap-1.5">
          <Clock className="h-3.5 w-3.5 text-[#22d3ee]" aria-hidden="true" />
          <span>Free Invite Closing In:</span>
        </span>
        <strong className="tabular-nums text-[14px] font-extrabold text-[#fb7185]">
          00:{String(secondsLeft).padStart(2, '0')}s
        </strong>
      </div>

      <div
        className="my-2 h-2 w-full overflow-hidden rounded-full bg-[#1e293b]"
        role="progressbar"
        aria-valuemin={0}
        aria-valuemax={INITIAL_SECONDS}
        aria-valuenow={secondsLeft}
        aria-label="Invite window countdown"
      >
        <div
          className="progress-fill-gradient h-full rounded-full transition-[width] duration-700 ease-out"
          style={{ width: `${progressPercentage}%` }}
        />
      </div>

      <div className="flex items-center justify-between text-[10px] text-[#94a3b8]">
        <span className="flex items-center gap-1 font-medium">
          <Zap className="h-3 w-3 text-[#fbbf24]" aria-hidden="true" />
          <span>Fast Joining Active</span>
        </span>
        <a
          href={TELEGRAM_JOIN_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 font-bold text-[#fbbf24] transition-colors hover:text-[#fde68a] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#fbbf24]"
        >
          <Send className="h-2.5 w-2.5" aria-hidden="true" />
          <span>Tap to Join Now</span>
        </a>
      </div>

      <small className="mt-2 block text-center text-[9px] leading-relaxed text-[#64748b]">
        {CHANNEL_INFO.disclaimer}
      </small>
    </footer>
  );
}
