import {
  LayoutDashboard,
  Wand2,
  Calendar,
  BarChart3,
  Users,
  MessageSquare,
  Settings,
  HelpCircle,
  LogOut,
  Sparkles,
} from 'lucide-react'

const menuItems = [
  { icon: LayoutDashboard, label: 'Dashboard', active: false },
  { icon: Wand2, label: 'A.I. Creations', active: true },
  { icon: Calendar, label: 'Schedule', active: false },
  { icon: BarChart3, label: 'Analytics', active: false },
  { icon: Users, label: 'Audience', active: false },
  { icon: MessageSquare, label: 'Messages', active: false },
]

const bottomItems = [
  { icon: Settings, label: 'Settings' },
  { icon: HelpCircle, label: 'Help & Support' },
  { icon: LogOut, label: 'Log Out' },
]

export default function Sidebar() {
  return (
    <aside className="w-[240px] shrink-0 h-full bg-dark-panel border-r border-dark-border flex flex-col">
      {/* Logo */}
      <div className="flex items-center gap-3 px-6 py-6">
        <div className="w-9 h-9 rounded-xl gradient-accent flex items-center justify-center neon-glow-sm">
          <Sparkles className="w-5 h-5 text-white" />
        </div>
        <div>
          <h1 className="text-lg font-bold tracking-tight">
            <span className="gradient-accent-text">iPlay</span>
          </h1>
          <p className="text-[10px] text-gray-500 -mt-0.5 tracking-widest uppercase">Dashboard</p>
        </div>
      </div>

      {/* Divider */}
      <div className="mx-4 h-px bg-dark-border" />

      {/* Main Nav */}
      <nav className="flex-1 px-3 py-4 flex flex-col gap-1">
        {menuItems.map((item) => (
          <button
            key={item.label}
            className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-[14px] font-medium transition-all duration-200 w-full text-left ${
              item.active
                ? 'gradient-accent text-white neon-glow-sm'
                : 'text-gray-400 hover:text-white hover:bg-dark-card'
            }`}
          >
            <item.icon className="w-[18px] h-[18px]" />
            {item.label}
          </button>
        ))}
      </nav>

      {/* Divider */}
      <div className="mx-4 h-px bg-dark-border" />

      {/* Bottom Nav */}
      <div className="px-3 py-4 flex flex-col gap-1">
        {bottomItems.map((item) => (
          <button
            key={item.label}
            className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-[14px] font-medium text-gray-400 hover:text-white hover:bg-dark-card transition-all duration-200 w-full text-left"
          >
            <item.icon className="w-[18px] h-[18px]" />
            {item.label}
          </button>
        ))}
      </div>

      {/* User */}
      <div className="px-4 py-4 border-t border-dark-border flex items-center gap-3">
        <div className="w-9 h-9 rounded-full gradient-accent flex items-center justify-center text-sm font-bold">
          JD
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-sm font-semibold truncate">John Doe</p>
          <p className="text-[11px] text-gray-500 truncate">Pro Plan</p>
        </div>
      </div>
    </aside>
  )
}
