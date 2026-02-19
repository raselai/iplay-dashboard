import { useState } from 'react'
import { ChevronDown, Sparkles, Zap, Shuffle } from 'lucide-react'
import GenerateButton from './GenerateButton'

const dropdowns = [
  { label: 'Type', value: 'Image', options: ['Image', 'Video', 'Audio', 'Text'] },
  { label: 'Duration', value: '15s', options: ['5s', '15s', '30s', '60s'] },
  { label: 'Ratio', value: '16:9', options: ['16:9', '9:16', '1:1', '4:5'] },
  { label: 'Style', value: 'Cinematic', options: ['Cinematic', 'Anime', 'Photorealistic', 'Abstract'] },
]

export default function CreateContent() {
  const [prompt, setPrompt] = useState('')
  const [enhancePrompt, setEnhancePrompt] = useState(true)
  const [autoCaption, setAutoCaption] = useState(false)

  return (
    <div className="glass-strong rounded-2xl p-5 flex flex-col gap-4">
      {/* Section Title */}
      <div className="flex items-center gap-2">
        <Sparkles className="w-5 h-5 text-violet-500" />
        <h3 className="text-[18px] font-bold">Create Content</h3>
      </div>

      {/* Prompt Input */}
      <div className="relative">
        <textarea
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          placeholder="Describe what you want to create..."
          className="w-full bg-dark-input rounded-xl px-4 py-3 text-[14px] text-white placeholder-gray-500 border border-dark-border focus:border-violet-500 focus:outline-none resize-none h-[88px] transition-colors duration-200"
        />
        <button className="absolute bottom-3 right-3 text-gray-500 hover:text-violet-400 transition-colors">
          <Shuffle className="w-4 h-4" />
        </button>
      </div>

      {/* Dropdowns Row */}
      <div className="grid grid-cols-2 gap-3">
        {dropdowns.map((dd) => (
          <div key={dd.label} className="flex flex-col gap-1.5">
            <label className="text-[11px] text-gray-500 uppercase tracking-wider font-medium">
              {dd.label}
            </label>
            <button className="flex items-center justify-between bg-dark-input rounded-xl px-3 py-2.5 text-[13px] text-white border border-dark-border hover:border-violet-500/50 transition-colors duration-200">
              {dd.value}
              <ChevronDown className="w-3.5 h-3.5 text-gray-500" />
            </button>
          </div>
        ))}
      </div>

      {/* Toggles */}
      <div className="flex flex-col gap-3">
        <Toggle
          label="Enhance Prompt"
          sublabel="AI improves your prompt"
          icon={<Zap className="w-4 h-4 text-violet-400" />}
          enabled={enhancePrompt}
          onChange={setEnhancePrompt}
        />
        <Toggle
          label="Auto Caption"
          sublabel="Generate captions"
          icon={<Sparkles className="w-4 h-4 text-pink-400" />}
          enabled={autoCaption}
          onChange={setAutoCaption}
        />
      </div>

      {/* Generate Button */}
      <GenerateButton />
    </div>
  )
}

function Toggle({ label, sublabel, icon, enabled, onChange }) {
  return (
    <div className="flex items-center justify-between">
      <div className="flex items-center gap-2">
        {icon}
        <div>
          <p className="text-[13px] font-medium text-white">{label}</p>
          <p className="text-[11px] text-gray-500">{sublabel}</p>
        </div>
      </div>
      <button
        onClick={() => onChange(!enabled)}
        className={`w-10 h-[22px] rounded-full relative transition-colors duration-200 ${
          enabled ? 'bg-violet-600' : 'bg-dark-border'
        }`}
      >
        <span
          className={`absolute top-[3px] w-4 h-4 rounded-full bg-white shadow transition-transform duration-200 ${
            enabled ? 'translate-x-[22px]' : 'translate-x-[3px]'
          }`}
        />
      </button>
    </div>
  )
}
