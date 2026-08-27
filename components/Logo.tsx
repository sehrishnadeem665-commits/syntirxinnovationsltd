import { cn } from '@/lib/utils';

interface LogoProps {
  className?: string;
  showText?: boolean;
  textClassName?: string;
}

export function Logo({ className, showText = true, textClassName }: LogoProps) {
  return (
    <div className={cn('flex items-center gap-2.5', className)}>
      {/* Creative geometric "S" monogram */}
      <div className="relative">
        <svg
          width="40"
          height="40"
          viewBox="0 0 48 48"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="shrink-0"
        >
          <defs>
            <linearGradient id="logoGradient" x1="0" y1="0" x2="48" y2="48" gradientUnits="userSpaceOnUse">
              <stop stopColor="#2563EB" />
              <stop offset="1" stopColor="#0EA5E9" />
            </linearGradient>
            <linearGradient id="logoAccent" x1="24" y1="0" x2="48" y2="48" gradientUnits="userSpaceOnUse">
              <stop stopColor="#0EA5E9" />
              <stop offset="1" stopColor="#22D3EE" />
            </linearGradient>
          </defs>
          {/* Rounded square background */}
          <rect width="48" height="48" rx="12" fill="url(#logoGradient)" />
          {/* Geometric S shape — two interlocking chevrons */}
          <path
            d="M32 14C32 14 28 14 24 14C20 14 16 15.5 16 19.5C16 23.5 20 24.5 24 24.5C28 24.5 32 26 32 30C32 34 28 34.5 24 34.5C20 34.5 16 34.5 16 34.5"
            stroke="white"
            strokeWidth="3.5"
            strokeLinecap="round"
            fill="none"
          />
          {/* Accent dots — circuit-like nodes */}
          <circle cx="32" cy="14" r="2.5" fill="url(#logoAccent)" />
          <circle cx="16" cy="34.5" r="2.5" fill="url(#logoAccent)" />
        </svg>
      </div>
      {showText && (
        <div className={cn('flex flex-col leading-none', textClassName)}>
          <span className="font-display text-lg font-extrabold tracking-tight text-foreground">
            Syntrix
          </span>
          <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">
            Innovations
          </span>
        </div>
      )}
    </div>
  );
}
