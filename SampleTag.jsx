export default function SampleTag({ children = 'Sample data', className = '' }) {
  return (
    <span className={`sample-tag ${className}`} title="Placeholder content — replace before publishing">
      <span className="h-1 w-1 rounded-full bg-current" />
      {children}
    </span>
  )
}
