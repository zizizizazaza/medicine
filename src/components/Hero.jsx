import { useState } from 'react'
import HelixBackground from './HelixBackground.jsx'

const MODES = ['Evaluate a target', 'Find targets for a disease', 'Compare candidates']
const EXAMPLES = [
  { tag: 'TYK2', desc: '— autoimmune / psoriasis', mono: true },
  { tag: 'LRRK2', desc: "— Parkinson's", mono: true },
  { tag: 'NLRP3', desc: '— inflammation', mono: true },
  { tag: 'Targets for IBD', desc: '— rank', mono: false },
]

export default function Hero({ onRun }) {
  const [mode, setMode] = useState(0)
  const [query, setQuery] = useState('')
  const submit = () => { if (query.trim()) onRun?.(query.trim()) }

  return (
    <div className="flex-1 relative w-full overflow-hidden flex items-center justify-start">
      <HelixBackground />
      <div className="relative z-10 flex flex-col items-start text-left px-[7%] w-full max-w-[680px] -mt-6">
      <div className="animate-fade-up flex items-center gap-2 mb-8">
        <div className="w-2 h-2 bg-[#2563EB] rounded-full animate-pulse" />
        <span className="text-xs font-bold uppercase tracking-[0.15em] text-[#2563EB]">Decision Intelligence for Drug Targets</span>
      </div>

      <h1 className="animate-fade-up delay-100 text-[4rem] leading-[1.05] font-bold tracking-tighter text-left mb-6">
        Which targets can you trust?
      </h1>
      <p className="animate-fade-up delay-200 text-lg text-[#555] text-left max-w-xl mb-12 leading-relaxed">
        A panel of specialist agents weighs the evidence, debates, and returns a{' '}
        <strong className="text-black font-semibold">credibility score with the reasoning shown.</strong>
      </p>

      <div className="animate-fade-up delay-300 flex items-center gap-2 mb-8 p-1 bg-[#f4f4f4] rounded-[6px] border border-[#e5e5e5]">
        {MODES.map((m, i) => (
          <button key={m} onClick={() => setMode(i)}
            className={`px-5 py-2 text-sm font-medium rounded-[4px] transition-all ${
              mode === i ? 'bg-white text-[#2563EB] shadow-sm border border-[#e5e5e5]' : 'text-[#666] hover:text-black'
            }`}>
            {m}
          </button>
        ))}
      </div>

      <div className="animate-fade-up delay-400 w-full max-w-xl relative group">
        <div className="absolute -inset-0.5 bg-gradient-to-r from-[#9db8ff] to-[#dbe5ff] rounded-[12px] blur opacity-40 group-hover:opacity-70 transition duration-500" />
        <div className="relative bg-white rounded-[10px] border border-[#d1d1d1] shadow-sm flex items-center gap-2 pr-3 overflow-hidden transition-colors focus-within:border-[#2563EB]">
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => { if (e.key === 'Enter') submit() }}
            placeholder="Enter a target — e.g. TYK2, LRRK2, NLRP3..."
            className="flex-1 text-base px-5 py-4 outline-none bg-transparent placeholder:text-[#999] text-black font-medium"
            style={{ boxShadow: 'none' }}
          />
          <button onClick={submit} className="w-10 h-10 shrink-0 bg-[#EFF3FF] hover:bg-[#2563EB] hover:text-white text-[#2563EB] rounded-[6px] flex items-center justify-center transition-all border border-[#cdd9ff]">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="square" strokeLinejoin="miter">
              <line x1="5" y1="12" x2="19" y2="12" /><polyline points="12 5 19 12 12 19" />
            </svg>
          </button>
        </div>
      </div>

      <div className="animate-fade-up delay-400 mt-8 flex flex-wrap justify-start gap-3 max-w-xl">
        {EXAMPLES.map((ex) => (
          <button key={ex.tag} onClick={() => onRun?.(ex.tag)}
            className="btn-outline group px-4 py-2 bg-white border border-[#d1d1d1] rounded-[6px] text-sm text-[#333] transition-all flex items-baseline gap-2">
            <span className={`text-[#2563EB] group-hover:text-white ${ex.mono ? 'font-bold font-mono' : 'font-bold'}`}>{ex.tag}</span>
            <span className="text-[#666] group-hover:text-inherit">{ex.desc}</span>
          </button>
        ))}
      </div>
      </div>
    </div>
  )
}
