import { useState } from 'react'
import Sidebar from './components/Sidebar.jsx'
import Hero from './components/Hero.jsx'
import Workspace from './components/Workspace.jsx'
import { Compare, Watchlist, Reports } from './components/Views.jsx'
import { pickCase } from './data.js'

export default function App() {
  const [view, setView] = useState('home')   // home | workspace | compare | watchlist | reports
  const [analysis, setAnalysis] = useState(null)

  const run = (query) => {
    setAnalysis({ ...pickCase(query), _id: Date.now() })
    setView('workspace')
  }
  const navigate = (v) => setView(v === 'targets' ? (analysis ? 'workspace' : 'home') : v)

  return (
    <div className="w-screen h-screen flex text-black">
      <Sidebar
        activeNav={view === 'workspace' || view === 'home' ? 'targets' : view}
        onNavigate={navigate}
        onNew={() => { setAnalysis(null); setView('home') }}
        onRecent={(t) => run(t)}
      />

      <main className="flex-1 flex flex-col relative h-full bg-grid min-w-0">
        {view === 'home' && <Hero onRun={run} />}
        {view === 'workspace' && analysis && <Workspace key={analysis._id} analysis={analysis} />}
        {view === 'compare' && <div className="flex-1 overflow-y-auto sidebar-scroll"><Compare /></div>}
        {view === 'watchlist' && <div className="flex-1 overflow-y-auto sidebar-scroll"><Watchlist /></div>}
        {view === 'reports' && <div className="flex-1 overflow-y-auto sidebar-scroll"><Reports /></div>}
      </main>
    </div>
  )
}
