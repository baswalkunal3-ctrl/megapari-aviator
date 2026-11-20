import { Check } from 'lucide-react';
import { CHANNEL_INFO, TELEGRAM_JOIN_URL } from '../constants/channel';

function AviatorCrestAvatar() {
  return (
    <svg
      viewBox="0 0 120 120"
      className="h-full w-full rounded-full border-2 border-[#05070e] bg-[#05070e]"
      role="img"
      aria-label="MEGAPARI AVIATOR channel emblem"
    >
      <defs>
        <radialGradient id="aviatorSky" cx="50%" cy="40%" r="65%">
          <stop offset="0%" stopColor="#0f2942" />
          <stop offset="55%" stopColor="#081226" />
          <stop offset="100%" stopColor="#05070e" />
        </radialGradient>
        <linearGradient id="jetWing" x1="0%" y1="100%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#e11d48" />
          <stop offset="55%" stopColor="#f43f5e" />
          <stop offset="100%" stopColor="#fb7185" />
        </linearGradient>
        <linearGradient id="jetHighlight" x1="0%" y1="100%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#06b6d4" />
          <stop offset="100%" stopColor="#67e8f9" />
        </linearGradient>
        <linearGradient id="flightTrail" x1="0%" y1="100%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#10b981" stopOpacity="0" />
          <stop offset="45%" stopColor="#22d3ee" stopOpacity="0.65" />
          <stop offset="100%" stopColor="#ffffff" stopOpacity="0.95" />
        </linearGradient>
      </defs>

      <circle cx="60" cy="60" r="58" fill="url(#aviatorSky)" />

      {/* Subtle Radar Circles */}
      <circle
        cx="60"
        cy="60"
        r="46"
        fill="none"
        stroke="#22d3ee"
        strokeOpacity="0.16"
        strokeWidth="1"
        strokeDasharray="3 4"
      />
      <circle
        cx="60"
        cy="60"
        r="32"
        fill="none"
        stroke="#34d399"
        strokeOpacity="0.18"
        strokeWidth="1"
      />
      <line x1="16" y1="60" x2="104" y2="60" stroke="#22d3ee" strokeOpacity="0.09" strokeWidth="1" />
      <line x1="60" y1="16" x2="60" y2="104" stroke="#22d3ee" strokeOpacity="0.09" strokeWidth="1" />

      {/* Ascending Multiplier Curve & Contrail */}
      <path
        d="M 18 90 Q 48 82 86 34"
        fill="none"
        stroke="url(#flightTrail)"
        strokeWidth="3.2"
        strokeLinecap="round"
      />
      <path
        d="M 22 96 Q 52 88 83 41"
        fill="none"
        stroke="#f43f5e"
        strokeOpacity="0.55"
        strokeWidth="1.8"
        strokeLinecap="round"
      />

      {/* Sleek Ascending Jet Silhouette */}
      <g transform="translate(62, 54) rotate(-38)">
        {/* Jet fuselage */}
        <path
          d="M -22 0 L 8 -5 L 26 0 L 8 5 Z"
          fill="url(#jetWing)"
        />
        {/* Swept upper & lower wings */}
        <path
          d="M -4 -3 L -15 -20 L -3 -17 L 7 -3 Z"
          fill="url(#jetWing)"
        />
        <path
          d="M -4 3 L -15 20 L -3 17 L 7 3 Z"
          fill="#be123c"
        />
        {/* Tail fin */}
        <path
          d="M -16 -2 L -23 -9 L -18 -9 L -11 -2 Z"
          fill="url(#jetHighlight)"
        />
        {/* Cockpit canopy */}
        <ellipse cx="11" cy="0" rx="6.5" ry="2.2" fill="url(#jetHighlight)" />
        {/* Afterburner glow */}
        <circle cx="-24" cy="0" r="3" fill="#67e8f9" fillOpacity="0.9" />
      </g>

      {/* Crisp Spark Nodes */}
      <circle cx="88" cy="31" r="2.2" fill="#67e8f9" />
      <circle cx="34" cy="36" r="1.4" fill="#34d399" fillOpacity="0.7" />
      <circle cx="87" cy="84" r="1.4" fill="#22d3ee" fillOpacity="0.6" />
    </svg>
  );
}

export function ChannelProfile() {
  return (
    <div className="flex flex-col items-center text-center">
      <a
        href={TELEGRAM_JOIN_URL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Join MEGAPARI AVIATOR Telegram channel"
        className="group relative mb-3 inline-block rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#22d3ee] focus-visible:ring-offset-4 focus-visible:ring-offset-[#05070e]"
      >
        <div className="profile-ring-glow profile-ring-responsive h-[112px] w-[112px] rounded-full p-1 transition-transform duration-200 group-hover:scale-[1.03]">
          <AviatorCrestAvatar />
        </div>
        <span
          aria-label="Verified Official Channel"
          className="absolute right-[2px] bottom-[2px] grid h-[27px] w-[27px] place-items-center rounded-full border-2 border-[#05070e] bg-[#3b82f6] text-white shadow-sm"
        >
          <Check className="h-3.5 w-3.5 stroke-[3]" aria-hidden="true" />
        </span>
      </a>

      <h1 className="headline-gradient font-display max-w-[390px] text-[clamp(23px,7vw,31px)] font-black leading-[1.1] tracking-[0.06em] uppercase [text-wrap:balance]">
        {CHANNEL_INFO.name}
      </h1>

      <div className="mt-1.5 flex items-center justify-center gap-2 text-[11px] font-medium text-[#cbd5e1]">
        <span>{CHANNEL_INFO.sublineLeft}</span>
        <span aria-hidden="true" className="text-[#64748b]">
          •
        </span>
        <strong className="font-bold text-[#34d399]">{CHANNEL_INFO.sublineRight}</strong>
      </div>
    </div>
  );
}
