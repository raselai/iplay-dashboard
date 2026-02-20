const tabs = [
  { label: 'Create', active: true },
  { label: 'Queue', active: false },
  { label: 'Library', active: false },
  { label: 'Templates', active: false },
  { label: 'Export/Resize', active: false },
  { label: 'Usage History', active: false },
  { label: 'Safety Review', active: false },
]

export default function SubTabs() {
  return (
    <div className="flex items-end gap-1 px-5 pt-2.5 pb-0 border-b border-dark-border bg-dark-panel/40">
      {tabs.map((tab) => (
        <button
          key={tab.label}
          className={`px-4 py-1.5 text-[13px] font-medium transition-all duration-200 ${
            tab.active
              ? 'bg-violet-700/40 text-white border border-violet-500/30 rounded-t-lg -mb-px border-b-2 border-b-violet-500 shadow-[0_2px_8px_rgba(139,92,246,0.5)]'
              : 'text-[#9CA3AF] hover:text-white hover:bg-dark-card rounded-lg mb-1'
          }`}
        >
          {tab.label}
        </button>
      ))}
    </div>
  )
}
