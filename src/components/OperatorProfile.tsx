import { useState } from 'react'
import { SAMPLE_PLAYERS } from '../data/players'
import { getPlayersByTeam } from '../services/analytics'

const OP_COLORS: Record<string, string> = {
  Jett: '#4af7a0', Raze: '#f76a4a', Omen: '#9b59b6', Viper: '#2ecc71',
  Sova: '#3498db', Phoenix: '#e74c3c', Sage: '#1abc9c', Killjoy: '#f1c40f',
  Breach: '#e67e22', Chamber: '#95a5a6', Neon: '#00bcd4', Harbor: '#009688',
}
const AGG_COLOR: Record<string, string> = { high: '#ff4655', medium: '#f7e04a', low: '#4af7a0' }

export default function OperatorProfile() {
  const [selectedTeam, setSelectedTeam] = useState('Sentinels')
  const [sortBy, setSortBy] = useState<'kd' | 'winRate' | 'acs' | 'clutches'>('kd')
  const teams = [...new Set(SAMPLE_PLAYERS.map(p => p.team))]
  const players = getPlayersByTeam(selectedTeam).sort((a, b) => b[sortBy] - a[sortBy])

  return (
    <div className="card">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px', flexWrap: 'wrap', gap: '8px' }}>
        <h2 style={{ margin: 0 }}>Operator Profiles — {selectedTeam}</h2>
        <div style={{ display: 'flex', gap: '6px' }}>
          <select value={selectedTeam} onChange={e => setSelectedTeam(e.target.value)}>
            {teams.map(t => <option key={t} value={t}>{t}</option>)}
          </select>
          <select value={sortBy} onChange={e => setSortBy(e.target.value as any)}>
            <option value="kd">Sort: K/D</option>
            <option value="winRate">Sort: Win Rate</option>
            <option value="acs">Sort: ACS</option>
            <option value="clutches">Sort: Clutches</option>
          </select>
        </div>
      </div>
      <p style={{ color: '#8b978f', marginBottom: '16px', fontSize: '0.9rem' }}>
        Pro player scouting profiles with operator tendencies, utility usage, and aggression metrics. Sample data — in production, load from GRID esports data.
      </p>

      <div className="grid">
        {players.map(p => (
          <div key={p.name} className="card" style={{ background: '#25292e', borderLeft: `4px solid ${OP_COLORS[p.mainOp] || '#ff4655'}` }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
              <h3 style={{ color: '#ff4655', margin: 0, fontSize: '1.1rem' }}>{p.name}</h3>
              <span className="tag" style={{ background: OP_COLORS[p.mainOp] || '#555' }}>{p.mainOp}</span>
            </div>
            <div style={{ color: '#8b978f', fontSize: '0.8rem', marginBottom: '10px' }}>{p.team} · {p.rounds} rounds</div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4px' }}>
              <div className="stat"><span className="stat-label">Win Rate</span><span className="stat-value" style={{ color: p.winRate >= 0.6 ? '#4af7a0' : '#ece8e1' }}>{(p.winRate * 100).toFixed(1)}%</span></div>
              <div className="stat"><span className="stat-label">K/D Ratio</span><span className="stat-value" style={{ color: p.kd >= 1.3 ? '#4af7a0' : '#ece8e1' }}>{p.kd.toFixed(2)}</span></div>
              <div className="stat"><span className="stat-label">Headshot %</span><span className="stat-value">{(p.hs * 100).toFixed(1)}%</span></div>
              <div className="stat"><span className="stat-label">ACS</span><span className="stat-value">{p.acs}</span></div>
              <div className="stat"><span className="stat-label">First Blood</span><span className="stat-value">{(p.firstBlood * 100).toFixed(1)}%</span></div>
              <div className="stat"><span className="stat-label">KAST</span><span className="stat-value">{(p.kast * 100).toFixed(0)}%</span></div>
              <div className="stat"><span className="stat-label">Utility Freq</span><span className="stat-value">{(p.utilityFreq * 100).toFixed(0)}%</span></div>
              <div className="stat"><span className="stat-label">Clutches</span><span className="stat-value">{p.clutches}</span></div>
            </div>

            <div style={{ marginTop: '8px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontSize: '0.8rem', color: '#8b978f' }}>Aggression</span>
              <span className="tag" style={{ background: AGG_COLOR[p.aggression], color: '#0f1923' }}>{p.aggression.toUpperCase()}</span>
            </div>
            <div style={{ marginTop: '6px', fontSize: '0.8rem', color: '#8b978f' }}>
              Maps: {p.maps.join(', ')}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
