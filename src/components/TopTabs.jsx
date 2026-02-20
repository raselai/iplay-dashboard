import {
  Sparkles,
  AlignJustify,
  MessageSquare,
  Settings,
} from 'lucide-react'

export default function TopTabs() {
  return (
    <div className="flex items-center h-[60px] border-b border-dark-border bg-dark-panel/80">
      {/* Left — Logo + Hamburger (w-[240px] matches sidebar width exactly) */}
      <div className="flex items-center gap-3 w-[240px] shrink-0 px-5 border-r border-dark-border h-full">
        <div className="w-8 h-8 rounded-xl gradient-accent flex items-center justify-center neon-glow-sm">
          <Sparkles className="w-[18px] h-[18px] text-white" />
        </div>
        <span className="text-[20px] font-semibold tracking-tight text-[#E5E7EB]">
          iPlay
        </span>
        <button className="ml-auto text-[#9CA3AF] hover:text-white transition-colors duration-200">
          <AlignJustify className="w-[18px] h-[18px]" strokeWidth={1.75} />
        </button>
      </div>

      {/* Center — Page Title */}
      <h2 className="text-[22px] font-semibold text-[#EDE9FE] tracking-tight ml-6">
        A.I. Creations
      </h2>

      {/* Spacer */}
      <div className="flex-1" />

      {/* Right — Avatar + Icons */}
      <div className="flex items-center gap-4 pr-5">
        <div className="w-8 h-8 rounded-full overflow-hidden ring-1 ring-violet-500/20">
          <img
            src="https://i.pravatar.cc/64?img=47"
            alt="User avatar"
            className="w-full h-full object-cover"
          />
        </div>
        <button className="text-[#9CA3AF] hover:text-white transition-colors duration-200">
          <MessageSquare className="w-[18px] h-[18px]" strokeWidth={1.75} />
        </button>
        <button className="text-[#9CA3AF] hover:text-white transition-colors duration-200">
          <Settings className="w-[18px] h-[18px]" strokeWidth={1.75} />
        </button>
      </div>
    </div>
  )
}
