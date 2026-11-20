import { useState } from 'react';
import { Check, Copy, ExternalLink, Send } from 'lucide-react';
import { CHANNEL_INFO, TELEGRAM_JOIN_URL } from '../constants/channel';

export function JoinActions() {
  const [copied, setCopied] = useState(false);

  const handleCopyInvite = async () => {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(TELEGRAM_JOIN_URL);
      } else {
        const textArea = document.createElement('textarea');
        textArea.value = TELEGRAM_JOIN_URL;
        textArea.style.position = 'fixed';
        textArea.style.left = '-9999px';
        document.body.appendChild(textArea);
        textArea.focus();
        textArea.select();
        document.execCommand('copy');
        document.body.removeChild(textArea);
      }
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="flex w-full flex-col items-center">
      <a
        href={TELEGRAM_JOIN_URL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Join free Telegram channel MEGAPARI AVIATOR"
        className="cta-glow-btn cta-btn-responsive mt-[18px] flex w-full items-center justify-center gap-3 rounded-[16px] px-3 py-[15px] text-[17px] font-black tracking-[0.03em] text-white uppercase whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#05070e]"
      >
        <Send className="h-5 w-5 shrink-0 fill-white/15 stroke-[2.4]" aria-hidden="true" />
        <span>{CHANNEL_INFO.ctaLabel}</span>
      </a>

      <div className="secondary-link-responsive mt-[15px] flex flex-wrap items-center justify-center gap-3 text-[11px]">
        <a
          href={TELEGRAM_JOIN_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 font-medium text-[#cbd5e1] underline underline-offset-4 transition-colors hover:text-[#22d3ee] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#22d3ee]"
        >
          <span>{CHANNEL_INFO.secondaryLinkLabel}</span>
          <ExternalLink className="h-3 w-3" aria-hidden="true" />
        </a>

        <span aria-hidden="true" className="text-[#334155]">
          |
        </span>

        <button
          type="button"
          onClick={handleCopyInvite}
          className="inline-flex cursor-pointer items-center gap-1 font-medium text-[#94a3b8] transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#22d3ee]"
        >
          {copied ? (
            <>
              <Check className="h-3 w-3 text-[#34d399]" aria-hidden="true" />
              <span className="text-[#34d399]">Invite Link Copied</span>
            </>
          ) : (
            <>
              <Copy className="h-3 w-3" aria-hidden="true" />
              <span>Copy Invite Link</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
}
