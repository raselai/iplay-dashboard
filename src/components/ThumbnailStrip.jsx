const thumbnails = [
  { id: 1, active: true, color: 'from-violet-700 to-purple-900' },
  { id: 2, active: false, color: 'from-pink-700 to-rose-900' },
  { id: 3, active: false, color: 'from-blue-700 to-indigo-900' },
  { id: 4, active: false, color: 'from-emerald-700 to-teal-900' },
  { id: 5, active: false, color: 'from-amber-700 to-orange-900' },
  { id: 6, active: false, color: 'from-cyan-700 to-sky-900' },
  { id: 7, active: false, color: 'from-fuchsia-700 to-purple-900' },
  { id: 8, active: false, color: 'from-rose-700 to-pink-900' },
]

export default function ThumbnailStrip() {
  return (
    <div className="flex gap-3 overflow-x-auto pb-1 scrollbar-thin">
      {thumbnails.map((thumb) => (
        <button
          key={thumb.id}
          className={`w-[88px] h-[88px] shrink-0 rounded-xl bg-gradient-to-br ${thumb.color} transition-all duration-200 hover:scale-105 ${
            thumb.active
              ? 'ring-2 ring-violet-500 shadow-[0_0_12px_rgba(139,92,246,0.5)]'
              : 'ring-1 ring-dark-border hover:ring-violet-500/40'
          }`}
        >
          <div className="w-full h-full rounded-xl flex items-center justify-center text-[11px] text-white/40 font-medium">
            #{thumb.id}
          </div>
        </button>
      ))}
    </div>
  )
}
