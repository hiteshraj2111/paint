export default function Marquee({ items, className = '', speed = 38 }) {
  const row = [...items, ...items, ...items]
  return (
    <div className={`edge-fade relative overflow-hidden ${className}`}>
      <div
        className="flex w-max items-center gap-10 whitespace-nowrap will-change-transform"
        style={{ animation: `nexa-marquee ${speed}s linear infinite` }}
      >
        {row.map((t, i) => (
          <span key={i} className="flex items-center gap-10">
            <span className="eyebrow">{t}</span>
            <span className="h-1 w-1 rounded-full bg-ember" />
          </span>
        ))}
      </div>
      <style>{`@keyframes nexa-marquee{from{transform:translate3d(0,0,0)}to{transform:translate3d(-33.333%,0,0)}}`}</style>
    </div>
  )
}
