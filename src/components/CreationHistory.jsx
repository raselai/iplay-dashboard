import { ChevronDown, Check } from 'lucide-react'

const historyItems = [
  { label: 'Flirty beach scene' },
  { label: 'VIP nightclub clip' },
  { label: 'Playful gym video' },
  { label: 'Sweet confessional' },
]

export default function CreationHistory() {
  return (
    <div className="glass-strong rounded-2xl p-4 flex flex-col gap-2">
      {/* Header */}
      <div className="flex items-center justify-between pb-2 -mx-4 px-4 border-b border-dark-border">
        <h3 className="text-[14px] font-bold text-white">Creation History</h3>
        <ChevronDown className="w-4 h-4 text-[#9CA3AF]" strokeWidth={1.75} />
      </div>

      {/* History Items */}
      <div className="flex flex-col -mx-4">
        {historyItems.map((item, i) => (
          <button
            key={i}
            className={`flex items-center gap-3 py-2 px-4 hover:bg-dark-card transition-all duration-200 text-left w-full ${
              i < historyItems.length - 1 ? 'border-b border-dark-border' : ''
            }`}
          >
            <Check className="w-4 h-4 text-violet-400 shrink-0" strokeWidth={2} />
            <span className="text-[13px] font-medium text-[#E5E7EB]">
              {item.label}
            </span>
          </button>
        ))}
      </div>
    </div>
  )
}
