import { Flame, Plane, ShieldCheck } from 'lucide-react';
import { CHANNEL_HIGHLIGHTS, ChannelHighlight } from '../constants/channel';

function HighlightIcon({ icon }: { icon: ChannelHighlight['icon'] }) {
  if (icon === 'plane') {
    return <Plane className="h-[18px] w-[18px] text-[#22d3ee]" aria-hidden="true" />;
  }
  if (icon === 'flame') {
    return <Flame className="h-[18px] w-[18px] text-[#fbbf24]" aria-hidden="true" />;
  }
  return <ShieldCheck className="h-[18px] w-[18px] text-[#34d399]" aria-hidden="true" />;
}

export function HighlightsGrid() {
  return (
    <div className="stats-grid-responsive mt-4 grid w-full grid-cols-3 gap-[9px]">
      {CHANNEL_HIGHLIGHTS.map((item) => (
        <div
          key={item.id}
          className={`glass-box flex flex-col items-center gap-[3px] rounded-[12px] px-1 py-2.5 text-center transition-colors duration-200 hover:bg-[#1e293b]/75 ${
            item.accent ? 'border-[#06b6d4]/50 shadow-[0_0_16px_rgba(6,182,212,0.14)]' : ''
          }`}
        >
          <span className="mb-0.5 flex items-center justify-center">
            <HighlightIcon icon={item.icon} />
          </span>
          <b className="text-[10px] font-extrabold tracking-[0.02em] text-white uppercase">
            {item.title}
          </b>
          <small className="text-[9px] font-medium text-[#94a3b8]">{item.detail}</small>
        </div>
      ))}
    </div>
  );
}
