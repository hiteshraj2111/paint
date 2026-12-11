/**
 * A matched before/after pair with a left-to-right roller wipe.
 *
 * Both frames are cropped with the same object-fit and object-position, so they
 * align exactly — no stretch, no scale drift. The wipe is a clip-path on the
 * "after" frame plus a thin edge marker that travels with it. Nothing is painted
 * on top of either photograph.
 */
export default function RevealPair({ before, after, posClass = '', afterRef, edgeRef }) {
  return (
    <div className="absolute inset-0 overflow-hidden bg-ink">
      <img
        src={before.src}
        alt={before.alt}
        className={`h-full w-full object-cover ${posClass}`}
        fetchPriority="high"
        decoding="async"
      />
      <div
        ref={afterRef}
        className="absolute inset-0 will-change-[clip-path]"
        style={{ clipPath: 'inset(0% 100% 0% 0%)' }}
      >
        <img
          src={after.src}
          alt={after.alt}
          className={`h-full w-full object-cover ${posClass}`}
          loading="lazy"
          decoding="async"
        />
      </div>

      {/* wipe edge */}
      <div
        ref={edgeRef}
        className="pointer-events-none absolute inset-y-0 z-[2] w-0 will-change-[left]"
        style={{ left: '0%' }}
        aria-hidden="true"
      >
        <span className="absolute inset-y-0 -left-[1px] w-[2px] bg-ember/90" />
        <span className="absolute inset-y-0 -left-[8px] w-[17px] bg-gradient-to-r from-transparent via-ember/20 to-transparent" />
      </div>
    </div>
  )
}
