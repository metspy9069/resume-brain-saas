import React from 'react';

interface LogoProps {
  size?: 'sm' | 'md' | 'lg';
  showTagline?: boolean;
  onClick?: () => void;
  className?: string;
}

export const Logo: React.FC<LogoProps> = ({
  size = 'md',
  showTagline = true,
  onClick,
  className = '',
}) => {
  const iconSize = size === 'sm' ? 28 : size === 'lg' ? 44 : 34;

  return (
    <div
      onClick={onClick}
      className={`inline-flex items-center gap-2.5 select-none ${onClick ? 'cursor-pointer hover:opacity-90 transition' : ''} ${className}`}
    >
      {/* High-Tech Vector Icon */}
      <div
        style={{ width: iconSize, height: iconSize }}
        className="relative shrink-0 rounded-xl bg-gradient-to-tr from-indigo-600 via-indigo-500 to-cyan-400 p-[1.5px] shadow-lg shadow-indigo-500/25 group"
      >
        <div className="w-full h-full rounded-[10px] bg-slate-950 flex items-center justify-center overflow-hidden">
          <svg viewBox="0 0 48 48" fill="none" className="w-[85%] h-[85%]">
            <path
              d="M16 11H28L34 17V37C34 38.1 33.1 39 32 39H16C14.9 39 14 38.1 14 37V13C14 11.9 14.9 11 16 11Z"
              fill="#1E293B"
              stroke="#818CF8"
              strokeWidth="2"
              strokeLinejoin="round"
            />
            <path d="M28 11V17H34" stroke="#818CF8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            <circle cx="21" cy="22" r="2.2" fill="#06B6D4" />
            <circle cx="27" cy="22" r="2.2" fill="#818CF8" />
            <circle cx="19" cy="28" r="2.2" fill="#A855F7" />
            <circle cx="26" cy="29" r="2.2" fill="#38BDF8" />
            <circle cx="23" cy="34" r="2.2" fill="#6366F1" />
            <path
              d="M21 22L27 22M21 22L19 28M27 22L26 29M19 28L23 34M26 29L23 34"
              stroke="#E2E8F0"
              strokeWidth="1.4"
              strokeLinecap="round"
              opacity="0.9"
            />
          </svg>
        </div>
      </div>

      {/* Brand Text */}
      <div className="flex flex-col">
        <div className="flex items-center gap-1.5 leading-none">
          <span className={`font-extrabold tracking-tight text-white ${size === 'sm' ? 'text-sm' : size === 'lg' ? 'text-2xl' : 'text-base'}`}>
            Resume<span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-indigo-300 to-cyan-400">Brain</span>
          </span>
          <span className="text-[9px] uppercase tracking-wider font-extrabold px-1.5 py-0.5 rounded bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 leading-none">
            AI SaaS
          </span>
        </div>
        {showTagline && size !== 'sm' && (
          <span className="text-[9.5px] uppercase font-bold tracking-widest text-slate-500 mt-0.5 leading-tight">
            ATS Radar & Engine
          </span>
        )}
      </div>
    </div>
  );
};
