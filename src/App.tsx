import React, { useState } from 'react'
import Heatmap from './components/Heatmap'
import OperatorProfile from './components/OperatorProfile'
import ScoutingReport from './components/ScoutingReport'

const MAPS = ['Ascent', 'Bind', 'Haven', 'Split', 'Icebox', 'Breeze', 'Fracture', 'Pearl', 'Lotus', 'Sunset']

export default function App() {
  const [activeTab, setActiveTab] = useState<'heatmap' | 'operators' | 'report'>('heatmap')
  const [selectedMap, setSelectedMap] = useState('Ascent')

  return (
    <div className="app">
      <h1>VALORANT Coach Assistant</h1>
      <p style={{ color: '#8b978f', marginBottom: '20px' }}>
        Tactical scouting tool for professional VALORANT coaches — utility placement analysis, operator profiling, and pre-match scouting reports.
      </p>

      <div style={{ display: 'flex', gap: '8px', marginBottom: '20px' }}>
        {(['heatmap', 'operators', 'report'] as const).map(tab => (
          <button key={tab} className="btn" onClick={() => setActiveTab(tab)}
            style={{ background: activeTab === tab ? '#ff4655' : '#2a2e33' }}>
            {tab === 'heatmap' ? 'Utility Heatmap' : tab === 'operators' ? 'Operator Profiles' : 'Scouting Report'}
          </button>
        ))}
      </div>

      <div style={{ marginBottom: '16px' }}>
        <label style={{ color: '#8b978f', marginRight: '8px' }}>Map:</label>
        <select value={selectedMap} onChange={e => setSelectedMap(e.target.value)}
          style={{ background: '#1f2326', color: '#ece8e1', border: '1px solid #3a3f45', padding: '6px 12px', borderRadius: '4px' }}>
          {MAPS.map(m => <option key={m} value={m}>{m}</option>)}
        </select>
      </div>

      {activeTab === 'heatmap' && <Heatmap map={selectedMap} />}
      {activeTab === 'operators' && <OperatorProfile />}
      {activeTab === 'report' && <ScoutingReport map={selectedMap} />}
    </div>
  )
}