import { Clock, ChevronDown, Image, Video, Music } from 'lucide-react'

const historyItems = [
  {
    type: 'Image',
    icon: Image,
    prompt: 'Futuristic cityscape with neon lights...',
    time: '2 min ago',
    color: 'text-violet-400',
  },
  {
    type: 'Video',
    icon: Video,
    prompt: 'Ocean waves crashing at sunset...',
    time: '15 min ago',
    color: 'text-pink-400',
  },
  {
    type: 'Image',
    icon: Image,
    prompt: 'Abstract geometric patterns flowing...',
    time: '1 hour ago',
    color: 'text-violet-400',
  },
  {
    type: 'Audio',
    icon: Music,
    prompt: 'Ambient electronic music with soft beats...',
    time: '3 hours ago',
    color: 'text-cyan-400',
  },
]

export default function CreationHistory() {
  return (
    <div className="glass-strong rounded-2xl p-5 flex flex-col gap-3">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Clock className="w-5 h-5 text-violet-500" />
          <h3 className="text-[16px] font-bold">Recent History</h3>
        </div>
        <button className="flex items-center gap-1 text-[12px] text-gray-500 hover:text-violet-400 transition-colors">
          View All
          <ChevronDown className="w-3 h-3" />
        </button>
      </div>

      {/* History Items */}
      <div className="flex flex-col gap-2">
        {historyItems.map((item, i) => (
          <button
            key={i}
            className="flex items-center gap-3 p-3 rounded-xl bg-dark-input/50 border border-transparent hover:border-violet-500/20 hover:bg-dark-card transition-all duration-200 text-left w-full group"
          >
            <div className="w-9 h-9 rounded-lg bg-dark-card flex items-center justify-center shrink-0 group-hover:bg-violet-600/10 transition-colors">
              <item.icon className={`w-4 h-4 ${item.color}`} />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-[13px] font-medium text-white truncate">
                {item.prompt}
              </p>
              <div className="flex items-center gap-2 mt-0.5">
                <span className={`text-[11px] font-medium ${item.color}`}>
                  {item.type}
                </span>
                <span className="text-[11px] text-gray-600">•</span>
                <span className="text-[11px] text-gray-500">{item.time}</span>
              </div>
            </div>
          </button>
        ))}
      </div>
    </div>
  )
}
