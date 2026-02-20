import { Pencil, Download } from 'lucide-react'

const actionButtons = [
  { label: 'Use', icon: null, primary: true },
  { label: 'Remix', icon: '✏️', primary: false },
  { label: 'Edit', icon: <Pencil className="w-3.5 h-3.5" strokeWidth={1.75} />, primary: false },
  { label: 'Download', icon: <Download className="w-3.5 h-3.5" strokeWidth={1.75} />, primary: false },
]

export default function PreviewPanel() {
  return (
    <div className="flex flex-col gap-3 flex-1 min-h-0">
      {/* Main Preview Container */}
      <div className="overflow-hidden flex-1 min-h-0 flex flex-col">
        {/* Large Preview Image */}
        <div className="flex-1 min-h-0 relative overflow-hidden rounded-xl mx-2 mt-2">
          <img
            src="https://images.unsplash.com/photo-1568252542512-9fe8fe9c87bb?w=800&q=80"
            alt="AI Generated Preview"
            className="w-full h-full object-cover object-[center_30%]"
          />
          {/* Subtle border overlay */}
          <div className="absolute inset-0 rounded-xl border-2 border-violet-500/20 pointer-events-none" />
        </div>

        {/* Action Buttons Row */}
        <div className="flex items-center justify-center gap-3 px-4 py-2">
          {actionButtons.map((btn) => (
            <button
              key={btn.label}
              className={`px-10 py-2 rounded-lg text-[13px] font-medium flex items-center gap-1.5 transition-all duration-200 ${
                btn.primary
                  ? 'text-white neon-glow-sm hover:scale-105'
                  : 'border border-dark-border text-[#E5E7EB] hover:border-violet-500/30 hover:text-white'
              }`}
              style={btn.primary ? { background: 'linear-gradient(90deg, #5B21B6 0%, #7C3AED 45%, #EC4899 100%)' } : {}}
            >
              {btn.icon && <span className="text-[12px]">{btn.icon}</span>}
              {btn.label}
            </button>
          ))}
        </div>

        {/* Divider — touches section edges */}
        <div className="-mx-2 h-[1px]" style={{ background: 'rgba(139, 92, 246, 0.25)' }} />
      </div>
    </div>
  )
}
