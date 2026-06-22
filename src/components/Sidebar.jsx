const NAV = [
  {
    view: 'targets', label: 'Targets',
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="square" strokeLinejoin="miter">
        <circle cx="12" cy="12" r="10" /><circle cx="12" cy="12" r="6" /><circle cx="12" cy="12" r="2" />
      </svg>
    ),
  },
  {
    view: 'compare', label: 'Compare',
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="square" strokeLinejoin="miter">
        <line x1="18" y1="20" x2="18" y2="10" /><line x1="12" y1="20" x2="12" y2="4" /><line x1="6" y1="20" x2="6" y2="14" />
      </svg>
    ),
  },
  {
    view: 'watchlist', label: 'Watchlist', badge: '3',
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="square" strokeLinejoin="miter">
        <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
      </svg>
    ),
  },
  {
    view: 'reports', label: 'Reports', badge: '8',
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="square" strokeLinejoin="miter">
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" /><polyline points="14 2 14 8 20 8" />
        <line x1="16" y1="13" x2="8" y2="13" /><line x1="16" y1="17" x2="8" y2="17" /><polyline points="10 9 9 9 8 9" />
      </svg>
    ),
  },
]

const RECENTS = [
  { tag: 'TYK2', desc: 'autoimmune — 78' },
  { tag: 'LRRK2', desc: "Parkinson's" },
  { tag: 'GLP-1R', desc: 'metabolic — crowded' },
  { tag: 'NLRP3', desc: 'inflammation' },
  { tag: 'KRAS', desc: 'G12D oncology' },
]

export default function Sidebar({ activeNav = 'targets', onNavigate, onNew, onRecent }) {
  return (
    <aside className="w-[280px] h-full flex flex-col border-r border-[#e5e5e5] bg-white z-20 shrink-0 relative">
      <div className="px-6 py-6 flex flex-col gap-1">
        <div className="flex items-center gap-3 mb-1">
          <div className="w-8 h-8 bg-[#2563EB] flex items-center justify-center rounded-[4px]">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="square" strokeLinejoin="miter">
              <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /><polyline points="9 12 11 14 15 10" />
            </svg>
          </div>
          <h1 className="text-xl font-bold tracking-tight text-[#2563EB]">Verity</h1>
        </div>
        <p className="text-xs text-[#666] ml-11 uppercase tracking-wide">Target credibility</p>
      </div>

      <div className="px-4 pb-6">
        <button onClick={onNew} className="w-full bg-[#2563EB] text-white hover:bg-[#1D4ED8] transition-colors py-3 px-4 flex items-center justify-center gap-2 rounded-[4px] text-sm font-medium tracking-wide">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="square" strokeLinejoin="miter">
            <line x1="12" y1="5" x2="12" y2="19" /><line x1="5" y1="12" x2="19" y2="12" />
          </svg>
          NEW ANALYSIS
        </button>
      </div>

      <div className="flex-1 overflow-y-auto sidebar-scroll pb-6">
        <div className="mb-8">
          <h2 className="px-6 text-[0.65rem] font-bold text-[#999] uppercase tracking-widest mb-3">Workspace</h2>
          <nav className="flex flex-col gap-0.5">
            {NAV.map((item) => {
              const active = activeNav === item.view
              return (
                <button key={item.view} onClick={() => onNavigate?.(item.view)}
                  className={`w-full flex items-center justify-between px-6 py-2 text-left transition-colors ${active ? 'bg-[#EFF3FF] text-[#2563EB] border-l-2 border-[#2563EB] pl-[22px]' : 'text-[#666] hover:bg-[#fafafa] hover:text-black'}`}>
                  <span className="flex items-center gap-3">{item.icon}<span className={`text-sm ${active ? 'font-medium' : ''}`}>{item.label}</span></span>
                  {item.badge && <span className="mono-tag bg-[#EFF3FF] px-2 py-0.5 rounded-[2px] text-[#2563EB]">{item.badge}</span>}
                </button>
              )
            })}
          </nav>
        </div>

        <div>
          <h2 className="px-6 text-[0.65rem] font-bold text-[#999] uppercase tracking-widest mb-3">Recents</h2>
          <ul className="flex flex-col gap-1">
            {RECENTS.map((r) => (
              <li key={r.tag}>
                <button onClick={() => onRecent?.(r.tag)} className="group w-full text-left px-6 py-2 flex items-baseline gap-2 hover:bg-[#fafafa] transition-colors">
                  <span className="text-xs font-bold font-mono group-hover:text-black transition-colors">{r.tag}</span>
                  <span className="text-[13px] text-[#666] truncate group-hover:text-black">{r.desc}</span>
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="mt-auto border-t border-[#e5e5e5] p-4">
        <div className="flex items-center gap-3 hover:bg-[#fafafa] p-2 cursor-pointer transition-colors rounded-[4px]">
          <div className="w-8 h-8 rounded-full bg-[#eee] flex items-center justify-center text-xs font-bold tracking-wider">AL</div>
          <div className="flex flex-col">
            <span className="text-sm font-bold">A. Lin</span>
            <span className="text-xs text-[#666]">Biotech · early R&amp;D</span>
          </div>
        </div>
      </div>
    </aside>
  )
}
