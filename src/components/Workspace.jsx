import { useEffect, useRef, useState } from 'react'
import { AGENTS, ACCENT, DIM_WEIGHTS, scoreColor, scoreBg, strColor, strBg } from '../data.js'

const TABS = ['overview', 'evidence', 'competition', 'discussion']
const TAB_LABEL = { overview: 'Overview', evidence: 'Evidence', competition: 'Competition', discussion: 'Discussion' }

function Avatar({ k, size = 32, onClick }) {
  return (
    <div onClick={onClick}
      className={`shrink-0 bg-black text-white flex items-center justify-center font-bold rounded-[4px] ${onClick ? 'cursor-pointer hover:bg-[#2563EB] transition-colors' : ''}`}
      style={{ width: size, height: size, fontSize: size * 0.3, fontFamily: 'var(--font-mono)' }}>
      {AGENTS[k].ic}
    </div>
  )
}

export default function Workspace({ analysis }) {
  const c = analysis
  const flat = c.rounds.flatMap((r, ri) => r.msgs.map((m) => ({ ...m, ri, roundLabel: r.label })))

  const [tab, setTab] = useState('discussion')
  const [revealed, setRevealed] = useState(0)
  const [extra, setExtra] = useState([])
  const [reply, setReply] = useState('')
  const [profile, setProfile] = useState(null)
  const [whyOpen, setWhyOpen] = useState(false)
  const threadRef = useRef(null)

  useEffect(() => {
    setTab('discussion'); setRevealed(0); setExtra([]); setReply(''); setWhyOpen(false)
    const timers = []
    let i = 0
    const step = () => {
      i += 1; setRevealed(i)
      if (i < flat.length) timers.push(setTimeout(step, 800))
      else timers.push(setTimeout(() => setTab('overview'), 650))
    }
    timers.push(setTimeout(step, 1000))
    return () => timers.forEach(clearTimeout)
  }, [analysis])

  useEffect(() => {
    if (tab === 'discussion' && threadRef.current) threadRef.current.scrollTop = threadRef.current.scrollHeight
  }, [revealed, extra, tab])

  const C = 2 * Math.PI * 42
  const off = C * (1 - c.cred / 100)
  const done = revealed >= flat.length
  const why = c.dims.map((d, i) => ({ ...d, w: DIM_WEIGHTS[i], contrib: d.v * DIM_WEIGHTS[i] }))

  const sendFollow = () => {
    const t = reply.trim(); if (!t) return
    setReply(''); setTab('discussion')
    setExtra((e) => [...e, { role: 'user', txt: t }])
    setTimeout(() => setExtra((e) => [...e, { role: 'agent', k: 'evid', s: 0, txt: "Good question — based on the panel's assessment this stays within the consensus above. Bring competitor specifics or new data and we'll re-score.", cite: 'Consensus held' }]), 500)
  }

  const ScorePill = ({ s }) =>
    s > 0
      ? <span className="ml-auto text-[11px] font-bold px-2 py-0.5 rounded-[3px]" style={{ color: scoreColor(s), background: scoreBg(s) }}>{s}/100</span>
      : <span className="ml-auto text-[11px] font-bold px-2 py-0.5 rounded-[3px]" style={{ color: ACCENT, background: '#EFF3FF' }}>synthesis</span>

  const AgentMsg = ({ m }) => (
    <div className="flex gap-3 animate-fade-up" style={{ animationDuration: '0.5s' }}>
      <Avatar k={m.k} onClick={() => setProfile(m.k)} />
      <div className="bg-white border border-[#e5e5e5] rounded-[6px] p-4 max-w-[560px]">
        <div className="flex items-center gap-2 mb-1">
          <span className="text-[13px] font-bold cursor-pointer hover:text-[#2563EB]" onClick={() => setProfile(m.k)}>{AGENTS[m.k].n}</span>
          <span className="text-[11px] text-[#999]">{AGENTS[m.k].ro}</span>
          <ScorePill s={m.s} />
        </div>
        <p className="text-[13.5px] text-[#333] leading-relaxed">{m.txt}</p>
        {m.cite && (
          <div className="mt-2 pt-2 border-t border-dashed border-[#eee] text-[11.5px] text-[#666] flex gap-1.5">
            <span style={{ color: ACCENT }}>↳</span><span>Source · <span style={{ color: ACCENT }} className="font-medium">{m.cite}</span></span>
          </div>
        )}
      </div>
    </div>
  )

  return (
    <div className="flex-1 flex flex-col min-h-0">
      {/* sub-header */}
      <div className="px-8 pt-5 pb-3 flex items-center gap-4 max-w-5xl mx-auto w-full">
        <div>
          <div className="text-xl font-bold tracking-tight" style={{ fontFamily: 'var(--font-mono)' }}>{c.title}</div>
          <div className="text-xs text-[#999] tracking-wide">{c.sub}</div>
        </div>
        <span className="ml-auto text-[12px] font-bold px-3 py-1.5 rounded-[4px]" style={{ color: scoreColor(c.cred), background: scoreBg(c.cred) }}>Credibility {c.cred}/100</span>
        <button className="btn-outline text-[12px] font-medium border border-[#d1d1d1] rounded-[6px] px-3 py-1.5 transition-all">★ Watch</button>
        <button className="btn-outline text-[12px] font-medium border border-[#d1d1d1] rounded-[6px] px-3 py-1.5 transition-all">↓ Export</button>
      </div>

      {/* tabs */}
      <div className="px-8 max-w-5xl mx-auto w-full flex gap-1 border-b border-[#e5e5e5]">
        {TABS.map((t) => (
          <button key={t} onClick={() => setTab(t)} className="text-[13px] font-medium px-3.5 py-2.5 -mb-px border-b-2 transition-colors"
            style={tab === t ? { color: ACCENT, borderColor: ACCENT } : { color: '#666', borderColor: 'transparent' }}>
            {TAB_LABEL[t]}
          </button>
        ))}
      </div>

      <div ref={threadRef} className="flex-1 overflow-y-auto sidebar-scroll">
        <div className={`px-8 py-6 mx-auto w-full ${tab === 'discussion' ? 'max-w-6xl' : 'max-w-5xl'}`}>

          {tab === 'overview' && (
            <>
              {/* target summary */}
              <div className="bg-white border border-[#e5e5e5] rounded-[8px] overflow-hidden mb-4">
                <div className="px-4 py-3 border-b border-[#f0f0f0] text-[13.5px] font-bold">Target — {c.meta.fullName}</div>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-px bg-[#f0f0f0]">
                  {[['Family', c.meta.family], ['Locus', c.meta.locus], ['Modality', c.meta.modality], ['Disease area', c.meta.diseaseArea]].map(([k2, v]) => (
                    <div key={k2} className="bg-white px-4 py-2.5"><div className="text-[10px] text-[#999] uppercase tracking-wide">{k2}</div><div className="text-[12.5px] font-medium mt-0.5">{v}</div></div>
                  ))}
                </div>
                <div className="px-4 py-3 flex flex-wrap gap-2">
                  {c.meta.facts.map((f, i) => <span key={i} className="text-[11.5px] px-2.5 py-1 rounded-[6px] border" style={{ color: ACCENT, background: '#EFF3FF', borderColor: '#cdd9ff' }}>{f}</span>)}
                </div>
              </div>

              {/* credibility */}
              <div className="bg-white border border-[#e5e5e5] rounded-[8px] overflow-hidden">
                <div className="flex gap-5 items-center p-6 border-b border-[#f0f0f0]">
                  <div className="relative w-24 h-24 shrink-0">
                    <svg viewBox="0 0 96 96" className="w-24 h-24 -rotate-90">
                      <circle cx="48" cy="48" r="42" fill="none" stroke="#eee" strokeWidth="9" />
                      <circle cx="48" cy="48" r="42" fill="none" stroke={scoreColor(c.cred)} strokeWidth="9" strokeLinecap="round" strokeDasharray={C.toFixed(1)} strokeDashoffset={off.toFixed(1)} />
                    </svg>
                    <div className="absolute inset-0 flex flex-col items-center justify-center"><b className="text-2xl font-bold leading-none">{c.cred}</b><span className="text-[10px] text-[#999]">/100</span></div>
                  </div>
                  <div>
                    <div className="text-[15px] font-bold">{c.verdict.t}</div>
                    <div className="text-[13px] text-[#555] mt-1 leading-relaxed">{c.verdict.d}</div>
                  </div>
                </div>
                <div className="px-6 py-4 flex flex-col gap-3 border-b border-[#f0f0f0]">
                  {c.dims.map((d) => (
                    <div key={d.n} className="grid items-center gap-3" style={{ gridTemplateColumns: '170px 1fr 34px' }}>
                      <div className="text-[12.5px] text-[#444]">{d.n}</div>
                      <div className="h-2 rounded-full bg-[#eef0f3] overflow-hidden"><div className="h-full rounded-full" style={{ width: `${d.v}%`, background: scoreColor(d.v) }} /></div>
                      <div className="text-[12px] font-bold text-right" style={{ color: scoreColor(d.v) }}>{d.v}</div>
                    </div>
                  ))}
                  <button onClick={() => setWhyOpen((o) => !o)} className="self-start text-[12px] font-semibold mt-1" style={{ color: ACCENT }}>{whyOpen ? '▾ Why this score' : '▸ Why this score'}</button>
                  {whyOpen && (
                    <div className="bg-[#FAFBFF] border border-[#e9edff] rounded-[6px] p-3 text-[12px]">
                      <div className="text-[#666] mb-2">The score is a weighted sum of the evidence dimensions — not an opinion:</div>
                      {why.map((d) => (
                        <div key={d.n} className="flex items-center gap-2 py-0.5"><span className="w-40 text-[#444]">{d.n}</span><span className="text-[#999]">{d.v} × {d.w}</span><span className="ml-auto font-semibold">= {d.contrib.toFixed(1)}</span></div>
                      ))}
                      <div className="flex items-center gap-2 pt-2 mt-1 border-t border-[#e9edff] font-bold"><span className="w-40">Weighted total</span><span className="ml-auto" style={{ color: scoreColor(c.cred) }}>{c.cred}/100</span></div>
                    </div>
                  )}
                </div>
                <div className="px-6 py-4 border-b border-[#f0f0f0]" style={{ background: '#FAFCFA' }}>
                  <div className="text-[12.5px] font-bold mb-2" style={{ color: '#15803D' }}>✓ What the panel agrees on</div>
                  <ul className="flex flex-col gap-2">{c.agree.map((x, i) => <li key={i} className="text-[13px] text-[#333] pl-5 relative before:content-['✓'] before:absolute before:left-0 before:text-[#15803D] before:font-bold">{x}</li>)}</ul>
                </div>
                <div className="px-6 py-4 border-b border-[#f0f0f0]" style={{ background: '#FFFCF5' }}>
                  <div className="text-[12.5px] font-bold mb-2" style={{ color: '#B45309' }}>! Open questions / risks</div>
                  <ul className="flex flex-col gap-2">{c.open.map((x, i) => <li key={i} className="text-[13px] text-[#333] pl-5 relative before:content-['!'] before:absolute before:left-[3px] before:text-[#B45309] before:font-bold">{x}</li>)}</ul>
                </div>
                <div className="px-6 py-4" style={{ background: '#FDF6F6' }}>
                  <div className="text-[12.5px] font-bold mb-2" style={{ color: '#B91C1C' }}>⚑ Conflicting / limiting evidence</div>
                  <ul className="flex flex-col gap-2">{c.conflict.map((x, i) => <li key={i} className="text-[13px] text-[#333]"><span className="font-medium">{x.t}</span> <span className="text-[#888]">— {x.impact}</span></li>)}</ul>
                </div>
              </div>
            </>
          )}

          {tab === 'evidence' && (
            <div className="bg-white border border-[#e5e5e5] rounded-[8px] overflow-hidden">
              <div className="px-4 py-3 border-b border-[#f0f0f0] text-[13.5px] font-bold flex items-center">Evidence chain<span className="ml-auto text-[11.5px] text-[#999] font-normal">{c.ev.length} sources · {c.ev.filter((e) => e.verified).length} verified</span></div>
              {c.ev.map((e, i) => (
                <div key={i} className="flex gap-3 px-4 py-3 border-b border-[#f4f4f4] last:border-0 hover:bg-[#fafbff] cursor-pointer">
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-[4px] h-fit mt-0.5" style={{ color: ACCENT, background: '#EFF3FF' }}>{e.tag}</span>
                  <div className="flex-1">
                    <div className="text-[13px] text-[#333] flex items-center gap-2">{e.t}{e.verified && <span className="text-[10px] font-bold" style={{ color: '#15803D' }}>✓ verified</span>}</div>
                    <div className="text-[11px] text-[#999] mt-0.5">{e.m} · <span style={{ color: ACCENT }}>view source ↗</span></div>
                  </div>
                  <span className="text-[10.5px] font-bold px-2 py-0.5 rounded-[4px] h-fit mt-0.5" style={{ color: strColor(e.str), background: strBg(e.str) }}>{e.str}</span>
                </div>
              ))}
            </div>
          )}

          {tab === 'competition' && (
            <div className="bg-white border border-[#e5e5e5] rounded-[8px] overflow-hidden">
              <div className="px-4 py-3 border-b border-[#f0f0f0] text-[13.5px] font-bold">Competitive landscape</div>
              <div className="flex items-center gap-3 px-4 py-3 border-b border-[#f4f4f4]">
                <span className="text-[12px] text-[#999]">Crowding</span>
                <div className="flex-1 h-2 rounded-full bg-[#eef0f3] overflow-hidden"><div className="h-full rounded-full" style={{ width: `${c.crowd}%`, background: c.crowd >= 70 ? '#B91C1C' : c.crowd >= 40 ? '#B45309' : '#15803D' }} /></div>
                <span className="text-[12px] font-bold" style={{ color: c.crowd >= 70 ? '#B91C1C' : c.crowd >= 40 ? '#B45309' : '#15803D' }}>{c.crowdLbl}</span>
              </div>
              <table className="w-full text-[13px]">
                <thead><tr className="text-[11px] text-[#999] uppercase tracking-wide"><th className="text-left px-4 py-2 font-medium">Program</th><th className="text-left px-4 py-2 font-medium">Company</th><th className="text-left px-4 py-2 font-medium">Stage</th></tr></thead>
                <tbody>{c.pipeline.map((p, i) => <tr key={i} className="border-t border-[#f4f4f4]"><td className="px-4 py-2.5 font-semibold">{p.d}</td><td className="px-4 py-2.5 text-[#888]">{p.co}</td><td className="px-4 py-2.5"><span className="text-[11px] font-bold px-2 py-0.5 rounded-[4px] bg-[#f4f4f4] text-[#555]">{p.p}</span></td></tr>)}</tbody>
              </table>
            </div>
          )}

          {tab === 'discussion' && (
            <div className="flex gap-6 items-start">
              {/* thread */}
              <div className="flex-1 min-w-0 flex flex-col gap-3.5">
                {(() => {
                  let prevRi = -1
                  return flat.slice(0, revealed).map((m, i) => {
                    const showDivider = m.ri !== prevRi
                    prevRi = m.ri
                    return (
                      <div key={i} className="flex flex-col gap-3.5">
                        {showDivider && <div className="flex items-center gap-3 text-[11px] text-[#999] tracking-wide my-1 before:content-[''] before:h-px before:bg-[#e5e5e5] before:flex-1 after:content-[''] after:h-px after:bg-[#e5e5e5] after:flex-1">{m.roundLabel}</div>}
                        <AgentMsg m={m} />
                      </div>
                    )
                  })
                })()}
                {!done && (
                  <div className="flex items-center gap-2 justify-center text-[12.5px] text-[#666] py-2">
                    <span className="inline-block w-3.5 h-3.5 border-2 border-[#dbe2ff] rounded-full animate-spin" style={{ borderTopColor: ACCENT }} />
                    The panel is deliberating…
                  </div>
                )}
                {extra.map((m, i) => m.role === 'user' ? (
                  <div key={'x' + i} className="flex gap-3 flex-row-reverse animate-fade-up" style={{ animationDuration: '0.4s' }}>
                    <div className="w-8 h-8 shrink-0 text-white flex items-center justify-center text-[10px] font-bold rounded-[4px]" style={{ background: ACCENT, fontFamily: 'var(--font-mono)' }}>You</div>
                    <div className="rounded-[6px] p-3 max-w-[560px] text-white text-[13.5px]" style={{ background: ACCENT }}>{m.txt}</div>
                  </div>
                ) : <AgentMsg key={'x' + i} m={m} />)}
              </div>

              {/* panel — one card holding the specialist roster */}
              <aside className="w-[300px] shrink-0 hidden lg:block self-start sticky top-0">
                <div className="flex flex-col max-h-[calc(100vh-200px)] bg-white border border-[#ebebef] rounded-[14px] overflow-hidden shadow-[0_1px_3px_rgba(16,24,40,0.04)]">
                  <div className="px-4 pt-4 pb-3 border-b border-[#f1f1f4] shrink-0">
                    <div className="flex items-baseline justify-between">
                      <h3 className="text-[13.5px] font-semibold tracking-tight">Expert panel</h3>
                      <span className="text-[11px] text-[#9a9aa2]">{Object.keys(AGENTS).length} specialists</span>
                    </div>
                    <p className="text-[11px] text-[#9a9aa2] mt-1 leading-snug">Independent agents · cross-examine each other · cite their sources</p>
                  </div>
                  <div className="flex flex-col overflow-y-auto sidebar-scroll">
                    {Object.keys(AGENTS).map((k) => {
                      const a = AGENTS[k]
                      return (
                        <button key={k} onClick={() => setProfile(k)}
                          className="group text-left px-4 py-3.5 border-b border-[#f4f4f6] last:border-b-0 transition-colors hover:bg-[#f8faff]">
                          <div className="flex items-center gap-3">
                            <Avatar k={k} size={36} />
                            <div className="min-w-0 flex-1">
                              <div className="text-[13px] font-semibold leading-tight truncate">{a.n}</div>
                              <div className="text-[11px] text-[#8a8a93] mt-0.5 truncate">{a.ro}</div>
                            </div>
                            <span className="text-[14px] text-[#cfcfd6] group-hover:text-[#2563EB] transition-colors">→</span>
                          </div>
                          <p className="text-[11.5px] text-[#6b6b73] leading-[1.45] mt-2.5">{a.bio}</p>
                          <div className="flex flex-wrap gap-1.5 mt-2.5">
                            {a.sources.slice(0, 3).map((s) => (
                              <span key={s} className="text-[10px] tracking-wide px-2 py-0.5 rounded-full bg-[#f4f5f7] text-[#7a7a82]">{s}</span>
                            ))}
                          </div>
                        </button>
                      )
                    })}
                  </div>
                </div>
              </aside>
            </div>
          )}
        </div>
      </div>

      {done && (
        <div className="border-t border-[#e5e5e5] bg-white px-8 py-3">
          <div className="max-w-5xl mx-auto flex gap-2 items-center border border-[#d1d1d1] rounded-[8px] px-4 py-1.5 focus-within:border-[#2563EB]">
            <input value={reply} onChange={(e) => setReply(e.target.value)} onKeyDown={(e) => { if (e.key === 'Enter') sendFollow() }}
              placeholder="Ask the panel a follow-up — “compare with JAK1”, “how crowded is the field?”…"
              className="flex-1 py-2 text-[14px] outline-none bg-transparent" style={{ boxShadow: 'none' }} />
            <button onClick={sendFollow} className="w-9 h-9 rounded-[6px] flex items-center justify-center text-white" style={{ background: ACCENT }}>→</button>
          </div>
        </div>
      )}

      {/* agent profile modal */}
      {profile && (
        <div onClick={() => setProfile(null)} className="fixed inset-0 z-50 flex items-center justify-center p-6" style={{ background: 'rgba(15,20,35,.42)' }}>
          <div onClick={(e) => e.stopPropagation()} className="bg-white rounded-[10px] w-[420px] max-w-full p-6 relative" style={{ boxShadow: '0 24px 60px rgba(0,0,0,.3)' }}>
            <button onClick={() => setProfile(null)} className="absolute top-3 right-3 w-7 h-7 rounded-full bg-[#f3f4f6] text-[#666] hover:bg-[#e5e7eb]">×</button>
            <div className="flex items-center gap-3 mb-3"><Avatar k={profile} size={44} /><div><div className="text-[16px] font-bold">{AGENTS[profile].n}</div><div className="text-[12px] text-[#999]">{AGENTS[profile].ro}</div></div></div>
            <p className="text-[13px] text-[#444] leading-relaxed mb-4">{AGENTS[profile].bio}</p>
            <div className="text-[11px] text-[#999] uppercase tracking-wide mb-1">Assesses</div>
            <div className="text-[13px] mb-4">{AGENTS[profile].checks}</div>
            <div className="text-[11px] text-[#999] uppercase tracking-wide mb-1.5">Data sources</div>
            <div className="flex flex-wrap gap-2">{AGENTS[profile].sources.map((s) => <span key={s} className="text-[11.5px] px-2.5 py-1 rounded-[6px]" style={{ color: ACCENT, background: '#EFF3FF' }}>{s}</span>)}</div>
          </div>
        </div>
      )}
    </div>
  )
}
