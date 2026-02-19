import { Play, Repeat, Pencil, Download, Maximize2 } from 'lucide-react'

const overlayButtons = [
  { icon: Play, label: 'Use' },
  { icon: Repeat, label: 'Remix' },
  { icon: Pencil, label: 'Edit' },
  { icon: Download, label: 'Download' },
]

export default function PreviewPanel() {
  return (
    <div className="glass-strong rounded-2xl overflow-hidden flex-1 min-h-[300px] relative group">
      {/* Placeholder Image - gradient background simulating AI-generated content */}
      <div className="w-full h-full bg-gradient-to-br from-violet-900/40 via-dark-panel to-pink-900/30 flex items-center justify-center relative">
        {/* Decorative circles for visual interest */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-[20%] left-[15%] w-40 h-40 rounded-full bg-violet-600/10 blur-3xl" />
          <div className="absolute bottom-[20%] right-[20%] w-56 h-56 rounded-full bg-pink-600/10 blur-3xl" />
          <div className="absolute top-[40%] left-[50%] w-32 h-32 rounded-full bg-violet-500/5 blur-2xl" />
        </div>

        {/* Center content */}
        <div className="text-center z-10">
          <div className="w-20 h-20 rounded-2xl gradient-accent mx-auto mb-4 flex items-center justify-center neon-glow opacity-60">
            <Play className="w-8 h-8 text-white ml-1" />
          </div>
          <p className="text-gray-400 text-[14px]">Your creation will appear here</p>
          <p className="text-gray-600 text-[12px] mt-1">Enter a prompt and click Generate</p>
        </div>

        {/* Fullscreen button */}
        <button className="absolute top-4 right-4 glass rounded-lg p-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200 hover:bg-violet-600/20">
          <Maximize2 className="w-4 h-4 text-gray-300" />
        </button>

        {/* Resolution badge */}
        <div className="absolute top-4 left-4 glass rounded-lg px-3 py-1.5 text-[11px] text-gray-400 font-medium">
          1920 × 1080
        </div>
      </div>

      {/* Bottom overlay buttons */}
      <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-dark-bg/90 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
        <div className="flex items-center justify-center gap-3">
          {overlayButtons.map((btn) => (
            <button
              key={btn.label}
              className="glass rounded-xl px-4 py-2.5 flex items-center gap-2 text-[13px] font-medium text-gray-300 hover:text-white hover:bg-violet-600/30 hover:border-violet-500/30 transition-all duration-200"
            >
              <btn.icon className="w-4 h-4" />
              {btn.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
