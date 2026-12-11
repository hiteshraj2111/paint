export default function Logo({ className = '', tone = 'light', compact = false }) {
  const ink = tone === 'light' ? 'text-ink' : 'text-chalk'
  return (
    <span className={`inline-flex items-center gap-2.5 ${ink} ${className}`} aria-label="NEXA PAINT">
      <svg viewBox="0 0 32 32" className="h-[26px] w-[26px] shrink-0" aria-hidden="true">
        <rect width="32" height="32" fill="currentColor" />
        <path d="M7.5 24.5 24.5 7.5" stroke="#FF5A1F" strokeWidth="5" />
        <path d="M7.5 7.5h6.5" stroke="#FF5A1F" strokeWidth="2.2" />
      </svg>
      <span className="flex flex-col leading-none">
        <span className="font-display text-[1.05rem] tracking-[0.04em]">NEXA</span>
        {!compact && (
          <span className="mt-[3px] font-sans text-[0.44rem] font-semibold tracking-[0.46em]">
            PAINT
          </span>
        )}
      </span>
    </span>
  )
}
