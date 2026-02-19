import { Sparkles } from 'lucide-react'

export default function GenerateButton() {
  return (
    <button className="w-full gradient-accent rounded-xl py-3.5 text-[15px] font-bold text-white flex items-center justify-center gap-2 neon-glow hover:scale-[1.02] hover:shadow-[0_0_35px_rgba(139,92,246,0.5)] active:scale-[0.98] transition-all duration-200">
      <Sparkles className="w-5 h-5" />
      Generate Creation
    </button>
  )
}
