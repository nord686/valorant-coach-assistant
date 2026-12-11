import { useState } from 'react'
import Heatmap from './components/Heatmap'
import OperatorProfile from './components/OperatorProfile'
import ScoutingReport from './components/ScoutingReport'
import { useTeamData } from './hooks/useTeamData'

const MAPS = ['Ascent', 'Bind', 'Haven', 'Split', 'Icebox', 'Breeze', 'Fracture', 'Pearl', 'Lotus', 'Sunset']

export default function App() {
  const [activeTab, setActiveTab] = useState<'heatmap' | 'operators' | 'report'>('heatmap')
  const { selectedMap, setSelectedMap, selectedTeam, setSelectedTeam, availableTeams } = useTeamData()

  return (
    <div className="app">
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '4px', flexWrap: 'wrap' }}>
        <h1 style={{ margin: 0 }}>VALORANT Coach Assistant</h1>
        <span className="tag" style={{ background: '#2a2e33', color: '#8b978f' }}>v0.3</span>
        <span className="tag" style={{ background: '#ff4655' }}>Cloud9 x JetBrains Hackathon</span>
      </div>
      <p style={{ color: '#8b978f', marginBottom: '16px', fontSize: '0.9rem' }}>
        Tactical scouting tool for professional VALORANT coaches — utility placement analysis, operator profiling, and pre-match scouting reports. Powered by GRID esports data.
      </p>

      <div style={{ display: 'flex', gap: '8px', marginBottom: '16px', flexWrap: 'wrap' }}>
        {(['heatmap', 'operators', 'report'] as const).map(tab => (
          <button key={tab} className="btn" onClick={() => setActiveTab(tab)}
            style={{ background: activeTab === tab ? '#ff4655' : '#2a2e33', fontSize: '0.9rem' }}>
            {tab === 'heatmap' ? '🎯 Utility Heatmap' : tab === 'operators' ? '👤 Operator Profiles' : '📋 Scouting Report'}
          </button>
        ))}
      </div>

      <div style={{ marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
        <label style={{ color: '#8b978f' }}>Map:</label>
        <select value={selectedMap} onChange={e => setSelectedMap(e.target.value)}>
          {MAPS.map(m => <option key={m} value={m}>{m}</option>)}
        </select>
        <label style={{ color: '#8b978f', marginLeft: '8px' }}>Team:</label>
        <select value={selectedTeam} onChange={e => setSelectedTeam(e.target.value)}>
          {availableTeams.map(t => <option key={t} value={t}>{t}</option>)}
        </select>
      </div>

      {activeTab === 'heatmap' && <Heatmap map={selectedMap} team={selectedTeam} />}
      {activeTab === 'operators' && <OperatorProfile />}
      {activeTab === 'report' && <ScoutingReport map={selectedMap} />}
    </div>
  )
}
