export default function GenerateButton() {
  return (
    <button className="w-full rounded-xl py-2.5 text-[14px] font-bold text-white flex items-center justify-center neon-glow hover:scale-[1.02] hover:shadow-[0_0_35px_rgba(139,92,246,0.5)] active:scale-[0.98] transition-all duration-200" style={{ background: 'linear-gradient(90deg, #5B21B6 0%, #7C3AED 45%, #EC4899 100%)' }}>
      Generate
    </button>
  )
}
