import { Check } from 'lucide-react';
import { CHANNEL_BENEFITS } from '../constants/channel';

export function ChannelBenefits() {
  return (
    <div className="glass-box feature-box-responsive mt-[13px] w-full rounded-[14px] border-l-4 border-l-[#22d3ee] px-3.5 py-3 text-left">
      {CHANNEL_BENEFITS.map((benefit) => (
        <p
          key={benefit}
          className="my-[7px] flex items-center gap-2 text-[12px] font-bold leading-snug text-[#34d399]"
        >
          <Check className="h-3.5 w-3.5 shrink-0 stroke-[3] text-[#34d399]" aria-hidden="true" />
          <span className="font-semibold text-[#e2e8f0]">{benefit}</span>
        </p>
      ))}
    </div>
  );
}
