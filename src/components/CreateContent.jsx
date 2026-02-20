import { useState } from 'react'
import { ChevronDown, CircleCheck, ShieldCheck } from 'lucide-react'
import GenerateButton from './GenerateButton'

const durations = ['5s', '10s', '1:5', '30s']
const ratios = ['4:5', '1:1', '9:16', '16:9']

export default function CreateContent() {
  const [prompt, setPrompt] = useState('Seductive selfie in a luxurious bedroom, wearing a red dress.')
  const [activeType, setActiveType] = useState('Image')
  const [activeDuration, setActiveDuration] = useState('10s')
  const [activeRatio, setActiveRatio] = useState('4:5')
  const [useModelIdentity, setUseModelIdentity] = useState(true)
  const [safeMode, setSafeMode] = useState(true)

  return (
    <div className="glass-strong rounded-2xl p-4 flex flex-col gap-3">
      {/* Section Title */}
      <h3 className="-mx-4 px-4 pb-3 text-[16px] font-bold text-white border-b border-dark-border">Create A.I. Content</h3>

      {/* Prompt Input */}
      <textarea
        value={prompt}
        onChange={(e) => setPrompt(e.target.value)}
        placeholder="Describe what you want to create..."
        className="w-full bg-dark-input rounded-xl px-4 py-2.5 text-[13px] text-[#E5E7EB] placeholder-gray-500 border border-dark-border focus:border-violet-500 focus:outline-none resize-none h-[64px] transition-colors duration-200 leading-relaxed"
      />

      {/* Type */}
      <div className="flex items-center gap-3">
        <label className="text-[13px] text-[#9CA3AF] font-medium w-[65px] shrink-0">Type:</label>
        <div className="flex items-center bg-dark-input rounded-lg border border-dark-border overflow-hidden">
          {['Image', 'Video'].map((type, i) => (
            <button
              key={type}
              onClick={() => setActiveType(type)}
              className={`px-4 py-2 text-[13px] font-medium transition-all duration-200 ${
                activeType === type
                  ? 'text-white'
                  : 'text-[#9CA3AF] hover:text-white'
              }`}
            >
              {i === 0 ? type + ' /' : type}
            </button>
          ))}
          <ChevronDown className="w-4 h-4 text-[#9CA3AF] mr-3" />
        </div>
      </div>

      {/* Duration */}
      <div className="flex items-center gap-3">
        <label className="text-[13px] text-[#9CA3AF] font-medium w-[65px] shrink-0">Duration:</label>
        <div className="flex items-center bg-dark-input rounded-lg border border-dark-border overflow-hidden">
          {durations.map((d, i) => (
            <div key={d} className="flex items-center">
              {i > 0 && <div className="w-px h-3.5 bg-dark-border" />}
              <button
                onClick={() => setActiveDuration(d)}
                className={`px-3.5 py-2 text-[13px] font-medium transition-all duration-200 ${
                  activeDuration === d
                    ? 'text-white'
                    : 'text-[#9CA3AF] hover:text-white'
                }`}
              >
                {d}
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Ratio */}
      <div className="flex items-center gap-3">
        <label className="text-[13px] text-[#9CA3AF] font-medium w-[65px] shrink-0">Ratio:</label>
        <div className="flex items-center bg-dark-input rounded-lg border border-dark-border overflow-hidden">
          {ratios.map((r, i) => (
            <div key={r} className="flex items-center">
              {i > 0 && <div className="w-px h-3.5 bg-dark-border" />}
              <button
                onClick={() => setActiveRatio(r)}
                className={`px-3.5 py-2 text-[13px] font-medium transition-all duration-200 ${
                  activeRatio === r
                    ? 'text-white'
                    : 'text-[#9CA3AF] hover:text-white'
                }`}
              >
                {r}
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Style */}
      <div className="flex items-center gap-3">
        <label className="text-[13px] text-[#9CA3AF] font-medium w-[65px] shrink-0">Style:</label>
        <button className="flex items-center justify-between bg-dark-input rounded-lg px-4 py-2 text-[13px] text-white border border-dark-border hover:border-violet-500/30 transition-colors duration-200">
          <span>🔥 Luxury 🔥</span>
          <ChevronDown className="w-4 h-4 text-[#9CA3AF]" />
        </button>
      </div>

      {/* Toggles */}
      <div className="flex flex-col gap-3">
        <Toggle
          label="Use Model Identity:"
          icon={<CircleCheck className="w-4 h-4 text-[#9CA3AF]" strokeWidth={1.5} />}
          enabled={useModelIdentity}
          onChange={setUseModelIdentity}
        />
        <Toggle
          label="Safe Mode:"
          icon={<ShieldCheck className="w-4 h-4 text-[#9CA3AF]" strokeWidth={1.5} />}
          enabled={safeMode}
          onChange={setSafeMode}
        />
      </div>

      {/* Generate Button */}
      <GenerateButton />

      {/* Generate Variations */}
      <button className="w-full rounded-xl py-2.5 text-[13px] font-semibold text-[#E5E7EB] border border-dark-border hover:border-violet-500/30 hover:text-white transition-all duration-200">
        Generate Variations
      </button>
    </div>
  )
}

function Toggle({ label, icon, enabled, onChange }) {
  return (
    <div className="flex items-center justify-between">
      <div className="flex items-center gap-2">
        {icon}
        <p className="text-[13px] font-medium text-[#E5E7EB]">{label}</p>
      </div>
      <button
        onClick={() => onChange(!enabled)}
        className="w-12 h-[26px] rounded-full relative transition-all duration-200"
        style={{ background: enabled ? 'linear-gradient(90deg, #4C1D95 0%, #6D28D9 40%, #7C3AED 70%, #8B5CF6 100%)' : 'rgba(255,255,255,0.08)' }}
      >
        {/* Two-tone knob: purple left half + pink right half */}
        <span
          className={`absolute top-[3px] flex transition-all duration-200 ${
            enabled
              ? 'translate-x-[22px]'
              : 'translate-x-[3px]'
          }`}
        >
          {enabled ? (
            <>
              <span className="w-[10px] h-[20px] rounded-l-full" style={{ background: '#C4B5FD', boxShadow: '0 0 6px rgba(196,181,253,0.5)' }} />
              <span className="w-[10px] h-[20px] rounded-r-full" style={{ background: '#C4B5FD', boxShadow: '0 0 6px rgba(196,181,253,0.5)' }} />
            </>
          ) : (
            <span className="w-[20px] h-[20px] rounded-full bg-gray-600" />
          )}
        </span>
      </button>
    </div>
  )
}
