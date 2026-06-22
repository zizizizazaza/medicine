import { ACCENT, scoreColor, scoreBg, COMPARE, WATCH, REPORTS } from '../data.js'

function PageHead({ title, sub }) {
  return (
    <div className="mb-5">
      <div className="text-xl font-bold tracking-tight">{title}</div>
      <div className="text-[13px] text-[#666] mt-1">{sub}</div>
    </div>
  )
}

export function Compare() {
  const H = ['Mechanism', 'Genetics', 'Druggability', 'Competition']
  const rows = [...COMPARE].sort((a, b) => b.o - a.o)
  return (
    <div className="px-8 py-6 max-w-5xl mx-auto w-full">
      <PageHead title="Compare targets" sub="Side-by-side credibility across your shortlist, ranked." />
      <div className="bg-white border border-[#e5e5e5] rounded-[8px] overflow-hidden">
        <div className="px-4 py-3 border-b border-[#f0f0f0] text-[13.5px] font-bold flex items-center">Shortlist · autoimmune<span className="ml-auto text-[11.5px] text-[#999] font-normal">{rows.length} targets</span></div>
        <table className="w-full text-[13px]">
          <thead><tr className="text-[11px] text-[#999] uppercase tracking-wide">
            <th className="text-left px-4 py-2 font-medium">Target</th><th className="text-left px-4 py-2 font-medium">Overall</th>
            {H.map((h) => <th key={h} className="text-left px-4 py-2 font-medium">{h}</th>)}
          </tr></thead>
          <tbody>{rows.map((r) => (
            <tr key={r.tk} className="border-t border-[#f4f4f4] hover:bg-[#fafbff]">
              <td className="px-4 py-3"><b style={{ fontFamily: 'var(--font-mono)' }}>{r.tk}</b> <span className="text-[#999]">{r.sub}</span></td>
              <td className="px-4 py-3"><span className="text-[12px] font-bold px-2 py-0.5 rounded-[4px]" style={{ color: scoreColor(r.o), background: scoreBg(r.o) }}>{r.o}</span></td>
              {r.d.map((v, i) => <td key={i} className="px-4 py-3 font-bold" style={{ color: scoreColor(v) }}>{v}</td>)}
            </tr>
          ))}</tbody>
        </table>
      </div>
    </div>
  )
}

export function Watchlist() {
  return (
    <div className="px-8 py-6 max-w-5xl mx-auto w-full">
      <PageHead title="Watchlist" sub="Targets you're monitoring — credibility updates as new evidence appears." />
      <div className="bg-white border border-[#e5e5e5] rounded-[8px] overflow-hidden">
        <div className="px-4 py-3 border-b border-[#f0f0f0] text-[13.5px] font-bold flex items-center">Monitoring<span className="ml-auto text-[11.5px] text-[#999] font-normal">{WATCH.length} targets · updated today</span></div>
        {WATCH.map((w) => (
          <div key={w.tk} className="flex items-center gap-3.5 px-4 py-3 border-t border-[#f4f4f4] hover:bg-[#fafbff] cursor-pointer">
            <div className="w-10 h-10 rounded-[8px] flex items-center justify-center text-[12px] font-bold" style={{ color: scoreColor(w.o), background: scoreBg(w.o) }}>{w.o}</div>
            <div className="w-36"><div className="text-[13.5px] font-bold" style={{ fontFamily: 'var(--font-mono)' }}>{w.tk}</div><div className="text-[11px] text-[#999]">{w.sub}</div></div>
            <span className="text-[11.5px] font-medium px-2.5 py-1 rounded-[6px]" style={{ color: ACCENT, background: '#EFF3FF' }}>{w.a}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

export function Reports() {
  return (
    <div className="px-8 py-6 max-w-5xl mx-auto w-full">
      <PageHead title="Reports" sub="Saved credibility reports, ready to share or export." />
      <div className="bg-white border border-[#e5e5e5] rounded-[8px] overflow-hidden">
        <div className="px-4 py-3 border-b border-[#f0f0f0] text-[13.5px] font-bold flex items-center">Saved reports<span className="ml-auto text-[11.5px] text-[#999] font-normal">{REPORTS.length}</span></div>
        {REPORTS.map((r) => (
          <div key={r.tk} className="flex items-center gap-3 px-4 py-3 border-t border-[#f4f4f4] hover:bg-[#fafbff] cursor-pointer">
            <div className="flex-1"><div className="text-[13.5px] font-bold">{r.tk}</div><div className="text-[11px] text-[#999]">{r.d}</div></div>
            <span className="text-[12px] text-[#999]">Open →</span>
          </div>
        ))}
      </div>
    </div>
  )
}
