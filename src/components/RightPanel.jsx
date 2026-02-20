import {
  Globe,
  MessageCircle,
  Zap,
  Heart,
  MessageSquare,
  CreditCard,
  Instagram,
  Twitter,
  Music2,
  Sparkles,
  Hash,
  Mail,
  CalendarDays,
  ChevronDown,
  CalendarRange,
} from 'lucide-react'

const playgroundItems = [
  { icon: MessageCircle, label: 'Confessions' },
  { icon: Zap, label: 'FlashDrop' },
  { icon: Heart, label: 'Suga 4U' },
  { icon: MessageSquare, label: 'X Chat' },
  { icon: CreditCard, label: 'Subscriptions' },
]

const socialItems = [
  { icon: Instagram, label: 'Post to Instagram' },
  { icon: Twitter, label: 'Share to X' },
  { icon: Music2, label: 'Upload to TikTok' },
]

export default function RightPanel() {
  return (
    <div className="flex flex-col h-full rounded-2xl p-3 overflow-y-auto right-panel-border">
      {/* Header */}
      <h3 className="text-[15px] font-semibold text-[#E5E7EB] -mx-3 px-3 pb-2">Use A.I. Creation</h3>
      <SectionDivider />

      {/* Section 1 — Use in PlayGroundX */}
      <div className="flex flex-col gap-1.5 py-2">
        <div className="flex items-center gap-2 mb-0.5">
          <Globe className="w-4 h-4 text-violet-400" strokeWidth={1.75} />
          <span className="text-[13px] font-semibold text-[#E5E7EB]">Use in PlayGroundX</span>
        </div>
        {playgroundItems.map((item) => (
          <button
            key={item.label}
            className="flex items-center gap-2.5 w-full px-2.5 py-1.5 rounded-lg bg-dark-input/60 border border-dark-border/60 text-[12px] font-medium text-[#E5E7EB] hover:border-violet-500/30 hover:bg-dark-card transition-all duration-200"
          >
            <item.icon className="w-3.5 h-3.5 text-[#9CA3AF]" strokeWidth={1.75} />
            {item.label}
          </button>
        ))}
      </div>

      <SectionDivider />

      {/* Section 2 — Use for Social Media */}
      <div className="py-2">
        <div className="flex items-center gap-2 mb-1.5">
          <div className="w-4 h-4 rounded-full gradient-accent flex items-center justify-center">
            <Globe className="w-2.5 h-2.5 text-white" />
          </div>
          <span className="text-[13px] font-semibold text-[#E5E7EB]">Use for Social Media</span>
        </div>
        <div className="flex flex-col gap-1.5">
          {socialItems.map((item) => (
            <button
              key={item.label}
              className="flex items-center gap-2.5 w-full px-2.5 py-1.5 rounded-lg bg-dark-input/60 border border-dark-border/60 text-[12px] font-medium text-[#E5E7EB] hover:border-violet-500/30 hover:bg-dark-card transition-all duration-200"
            >
              <item.icon className="w-3.5 h-3.5 text-[#9CA3AF]" strokeWidth={1.75} />
              {item.label}
            </button>
          ))}
        </div>
      </div>

      <SectionDivider />

      {/* Section 3 — Caption & Post Tools */}
      <div className="py-2">
        <div className="flex items-center gap-2 mb-1.5">
          <Sparkles className="w-3.5 h-3.5 text-[#9CA3AF]" strokeWidth={1.75} />
          <span className="text-[13px] font-semibold text-[#E5E7EB]">Caption & Post Tools</span>
        </div>
        <div className="flex flex-wrap gap-1.5">
          <button className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-dark-input/60 border border-dark-border/60 text-[11px] font-medium text-[#E5E7EB] hover:border-violet-500/30 hover:bg-dark-card transition-all duration-200">
            <Sparkles className="w-3 h-3 text-violet-400" strokeWidth={1.75} />
            Generate Caption
          </button>
          <button className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-dark-input/60 border border-dark-border/60 text-[11px] font-medium text-[#E5E7EB] hover:border-violet-500/30 hover:bg-dark-card transition-all duration-200">
            <Hash className="w-3 h-3 text-[#9CA3AF]" strokeWidth={1.75} />
            Add Hashtags
          </button>
          <button className="flex items-center gap-1.5 w-full px-2.5 py-1.5 rounded-lg bg-dark-input/60 border border-dark-border/60 text-[11px] font-medium text-[#E5E7EB] hover:border-violet-500/30 hover:bg-dark-card transition-all duration-200">
            <Mail className="w-3 h-3 text-[#9CA3AF]" strokeWidth={1.75} />
            DM Upsell
          </button>
        </div>
      </div>

      <SectionDivider />

      {/* Section 4 — Schedule Post */}
      <div className="py-2 flex flex-col gap-2">
        <div className="flex items-center gap-2">
          <CalendarDays className="w-3.5 h-3.5 text-[#9CA3AF]" strokeWidth={1.75} />
          <span className="text-[13px] font-semibold text-[#E5E7EB]">Schedule Post</span>
        </div>

        {/* Post Time */}
        <div className="flex items-center gap-2">
          <label className="text-[12px] text-[#9CA3AF] font-medium w-[65px] shrink-0">Post Time:</label>
          <button className="flex-1 flex items-center justify-between bg-dark-input/60 rounded-lg px-2.5 py-1.5 text-[12px] text-[#E5E7EB] border border-dark-border/60 hover:border-violet-500/30 transition-colors duration-200">
            Later
            <ChevronDown className="w-3.5 h-3.5 text-[#9CA3AF]" strokeWidth={1.75} />
          </button>
        </div>

        {/* Date */}
        <div className="flex items-center gap-2">
          <label className="text-[12px] text-[#9CA3AF] font-medium w-[65px] shrink-0">Date:</label>
          <button className="flex-1 flex items-center justify-between bg-dark-input/60 rounded-lg px-2.5 py-1.5 text-[12px] text-[#E5E7EB] border border-dark-border/60 hover:border-violet-500/30 transition-colors duration-200">
            Apr 24, 2024, 4:00 PM
            <CalendarRange className="w-3.5 h-3.5 text-[#9CA3AF]" strokeWidth={1.75} />
          </button>
        </div>

        {/* Schedule CTA */}
        <button
          className="w-full rounded-xl py-2.5 text-[13px] font-semibold text-white flex items-center justify-center neon-glow-sm hover:scale-[1.02] active:scale-[0.98] transition-all duration-200"
          style={{ background: 'linear-gradient(90deg, #5B21B6 0%, #7C3AED 45%, #EC4899 100%)' }}
        >
          Schedule
        </button>
      </div>
    </div>
  )
}

function SectionDivider() {
  return (
    <div
      className="-mx-3 h-px"
      style={{ background: 'linear-gradient(90deg, rgba(124,58,237,0.4), rgba(236,72,153,0.3), rgba(124,58,237,0.1))' }}
    />
  )
}
