const tabs = [
  { label: 'Create', active: true },
  { label: 'Queue', active: false },
  { label: 'Library', active: false },
  { label: 'Templates', active: false },
  { label: 'Brand Kit', active: false },
]

export default function TopTabs() {
  return (
    <div className="flex items-center gap-1 px-6 py-3 border-b border-dark-border bg-dark-panel/50">
      {/* Page Title */}
      <h2 className="text-[24px] font-bold mr-8">
        <span className="gradient-accent-text">A.I.</span>{' '}
        <span className="text-white">Creations</span>
      </h2>

      {/* Tab Pills */}
      <div className="flex items-center gap-1 glass rounded-2xl p-1">
        {tabs.map((tab) => (
          <button
            key={tab.label}
            className={`px-5 py-2 rounded-xl text-[13px] font-semibold transition-all duration-200 ${
              tab.active
                ? 'gradient-accent text-white neon-glow-sm'
                : 'text-gray-400 hover:text-white hover:bg-dark-card'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Spacer */}
      <div className="flex-1" />

      {/* Credits */}
      <div className="glass rounded-xl px-4 py-2 flex items-center gap-2">
        <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
        <span className="text-[13px] text-gray-300">
          <span className="font-semibold text-white">2,450</span> credits remaining
        </span>
      </div>
    </div>
  )
}
