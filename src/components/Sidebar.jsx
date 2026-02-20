import {
  House,
  MessageSquareText,
  AppWindow,
  SquarePen,
  Heart,
  Send,
  WandSparkles,
  FolderLock,
  Headphones,
  Settings,
  Plus,
  ChevronDown,
} from 'lucide-react'

const mainMenuItems = [
  { icon: House, label: 'Dashboard' },
  { icon: MessageSquareText, label: 'Messages' },
  { icon: AppWindow, label: 'Rooms' },
  { icon: SquarePen, label: 'Content Studio' },
  { icon: Heart, label: 'Fan Requests' },
  { icon: Send, label: 'Social Posting' },
]

const aiMenuItems = [
  { icon: WandSparkles, label: 'A.I. Model' },
  { icon: FolderLock, label: 'A.I. Creations', active: true },
  { icon: Headphones, label: 'Support' },
  { icon: Settings, label: 'Settings' },
]

export default function Sidebar() {
  return (
    <aside className="w-[240px] shrink-0 h-full bg-dark-panel flex flex-col sidebar-border">
      {/* Main Nav */}
      <nav className="flex-1 px-3 py-2 flex flex-col gap-0.5">
        {mainMenuItems.map((item) => (
          <button
            key={item.label}
            className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-[14px] font-medium text-[#E5E7EB] hover:text-white hover:bg-dark-card transition-all duration-200 w-full text-left"
          >
            <item.icon className="w-[18px] h-[18px]" strokeWidth={1.75} />
            {item.label}
          </button>
        ))}

        {/* AI Section Divider */}
        <div className="mx-1 my-2 h-px" style={{ background: 'rgba(255,255,255,0.08)' }} />

        {/* AI Section */}
        {aiMenuItems.map((item) => (
          <button
            key={item.label}
            className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-[14px] font-medium transition-all duration-200 w-full text-left ${
              item.active
                ? 'text-white sidebar-active-item'
                : 'text-[#E5E7EB] hover:text-white hover:bg-dark-card'
            }`}
          >
            <item.icon className={`w-[18px] h-[18px] ${item.active ? 'text-violet-300 drop-shadow-[0_0_6px_rgba(139,92,246,0.6)]' : ''}`} strokeWidth={1.75} />
            {item.label}
          </button>
        ))}
      </nav>

      {/* Bottom Toolbar */}
      <div className="px-4 py-4 flex items-center justify-center gap-3">
        <button className="w-9 h-9 rounded-xl bg-dark-card border border-dark-border flex items-center justify-center text-[#E5E7EB] hover:text-white hover:border-violet-500/30 transition-all duration-200">
          <Plus className="w-[18px] h-[18px]" strokeWidth={1.75} />
        </button>
        <button className="h-9 px-3 rounded-xl bg-dark-card border border-dark-border flex items-center justify-center gap-2 text-[#E5E7EB] hover:text-white hover:border-violet-500/30 transition-all duration-200">
          <Settings className="w-[18px] h-[18px]" strokeWidth={1.75} />
          <ChevronDown className="w-4 h-4" strokeWidth={1.75} />
        </button>
      </div>
    </aside>
  )
}
