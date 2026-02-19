import {
  Wand2,
  Share2,
  Instagram,
  Twitter,
  Youtube,
  Facebook,
  AlignLeft,
  Hash,
  AtSign,
  CalendarDays,
  Clock,
  Globe,
  Copy,
  Sparkles,
} from 'lucide-react'

const socialPlatforms = [
  { icon: Instagram, label: 'Instagram', connected: true, color: 'text-pink-400' },
  { icon: Twitter, label: 'Twitter / X', connected: true, color: 'text-sky-400' },
  { icon: Youtube, label: 'YouTube', connected: false, color: 'text-red-400' },
  { icon: Facebook, label: 'Facebook', connected: false, color: 'text-blue-400' },
]

export default function RightPanel() {
  return (
    <div className="flex flex-col gap-4 h-full">
      {/* Use A.I. Creation */}
      <div className="glass-strong rounded-2xl p-5 flex flex-col gap-4">
        <div className="flex items-center gap-2">
          <Wand2 className="w-5 h-5 text-violet-500" />
          <h3 className="text-[16px] font-bold">Use A.I. Creation</h3>
        </div>

        <div className="grid grid-cols-2 gap-2">
          {['Post Now', 'Schedule', 'Add to Queue', 'Save Draft'].map((action) => (
            <button
              key={action}
              className="bg-dark-input border border-dark-border rounded-xl py-2.5 text-[12px] font-medium text-gray-300 hover:border-violet-500/40 hover:text-white hover:bg-dark-card transition-all duration-200"
            >
              {action}
            </button>
          ))}
        </div>
      </div>

      {/* Social Media */}
      <div className="glass-strong rounded-2xl p-5 flex flex-col gap-3">
        <div className="flex items-center gap-2">
          <Share2 className="w-5 h-5 text-violet-500" />
          <h3 className="text-[16px] font-bold">Social Media</h3>
        </div>

        <div className="flex flex-col gap-2">
          {socialPlatforms.map((platform) => (
            <div
              key={platform.label}
              className="flex items-center justify-between p-2.5 rounded-xl bg-dark-input/50 border border-dark-border/50"
            >
              <div className="flex items-center gap-2.5">
                <platform.icon className={`w-4 h-4 ${platform.color}`} />
                <span className="text-[13px] font-medium text-gray-300">
                  {platform.label}
                </span>
              </div>
              <span
                className={`text-[11px] font-medium px-2 py-0.5 rounded-full ${
                  platform.connected
                    ? 'bg-green-500/10 text-green-400'
                    : 'bg-gray-500/10 text-gray-500'
                }`}
              >
                {platform.connected ? 'Connected' : 'Connect'}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Caption Tools */}
      <div className="glass-strong rounded-2xl p-5 flex flex-col gap-3">
        <div className="flex items-center gap-2">
          <AlignLeft className="w-5 h-5 text-violet-500" />
          <h3 className="text-[16px] font-bold">Caption</h3>
        </div>

        <textarea
          placeholder="Write your caption or let AI generate one..."
          className="w-full bg-dark-input rounded-xl px-3 py-2.5 text-[13px] text-white placeholder-gray-500 border border-dark-border focus:border-violet-500 focus:outline-none resize-none h-[72px] transition-colors duration-200"
        />

        <div className="flex items-center gap-2">
          <button className="flex-1 flex items-center justify-center gap-1.5 bg-dark-input border border-dark-border rounded-lg py-2 text-[11px] text-gray-400 hover:border-violet-500/40 hover:text-violet-400 transition-all duration-200">
            <Sparkles className="w-3 h-3" />
            AI Generate
          </button>
          <button className="flex-1 flex items-center justify-center gap-1.5 bg-dark-input border border-dark-border rounded-lg py-2 text-[11px] text-gray-400 hover:border-violet-500/40 hover:text-violet-400 transition-all duration-200">
            <Hash className="w-3 h-3" />
            Hashtags
          </button>
          <button className="flex-1 flex items-center justify-center gap-1.5 bg-dark-input border border-dark-border rounded-lg py-2 text-[11px] text-gray-400 hover:border-violet-500/40 hover:text-violet-400 transition-all duration-200">
            <Copy className="w-3 h-3" />
            Copy
          </button>
        </div>
      </div>

      {/* Schedule Post */}
      <div className="glass-strong rounded-2xl p-5 flex flex-col gap-3">
        <div className="flex items-center gap-2">
          <CalendarDays className="w-5 h-5 text-violet-500" />
          <h3 className="text-[16px] font-bold">Schedule Post</h3>
        </div>

        <div className="grid grid-cols-2 gap-2">
          <div className="flex flex-col gap-1">
            <label className="text-[11px] text-gray-500 uppercase tracking-wider font-medium">
              Date
            </label>
            <button className="flex items-center justify-between bg-dark-input rounded-lg px-3 py-2 text-[12px] text-gray-400 border border-dark-border hover:border-violet-500/40 transition-colors">
              <span>Feb 19, 2026</span>
              <CalendarDays className="w-3 h-3" />
            </button>
          </div>
          <div className="flex flex-col gap-1">
            <label className="text-[11px] text-gray-500 uppercase tracking-wider font-medium">
              Time
            </label>
            <button className="flex items-center justify-between bg-dark-input rounded-lg px-3 py-2 text-[12px] text-gray-400 border border-dark-border hover:border-violet-500/40 transition-colors">
              <span>10:00 AM</span>
              <Clock className="w-3 h-3" />
            </button>
          </div>
        </div>

        <div className="flex flex-col gap-1">
          <label className="text-[11px] text-gray-500 uppercase tracking-wider font-medium">
            Timezone
          </label>
          <button className="flex items-center justify-between bg-dark-input rounded-lg px-3 py-2.5 text-[12px] text-gray-400 border border-dark-border hover:border-violet-500/40 transition-colors">
            <div className="flex items-center gap-2">
              <Globe className="w-3 h-3" />
              <span>Eastern Time (ET)</span>
            </div>
          </button>
        </div>

        <button className="w-full gradient-accent rounded-xl py-2.5 text-[13px] font-bold text-white flex items-center justify-center gap-2 neon-glow-sm hover:scale-[1.02] active:scale-[0.98] transition-all duration-200">
          <CalendarDays className="w-4 h-4" />
          Schedule Post
        </button>
      </div>
    </div>
  )
}
