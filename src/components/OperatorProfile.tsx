import React from 'react'

const SAMPLE_PROFILES = [
  { name: 'TenZ', team: 'Sentinels', mainOp: 'Jett', winRate: 0.62, kd: 1.35, hs: 0.28, firstBlood: 0.18, utilityFreq: 0.45, aggression: 'high' },
  { name: 'Zekken', team: 'Sentinels', mainOp: 'Raze', winRate: 0.58, kd: 1.22, hs: 0.24, firstBlood: 0.15, utilityFreq: 0.52, aggression: 'high' },
  { name: 'Boostio', team: 'Sentinels', mainOp: 'Omen', winRate: 0.55, kd: 1.10, hs: 0.20, firstBlood: 0.12, utilityFreq: 0.68, aggression: 'medium' },
  { name: 's0m', team: 'NRG', mainOp: 'Viper', winRate: 0.60, kd: 1.28, hs: 0.26, firstBlood: 0.14, utilityFreq: 0.72, aggression: 'medium' },
  { name: ' yay', team: 'NRG', mainOp: 'Jett', winRate: 0.65, kd: 1.40, hs: 0.30, firstBlood: 0.20, utilityFreq: 0.40, aggression: 'high' },
]

export default function OperatorProfile() {
  return (
    <div className="card">
      <h2>Operator Profiles</h2>
      <p style={{ color: '#8b978f', marginBottom: '12px' }}>
        Sample pro player profiles. In production, load from GRID esports data.
      </p>
      <div className="grid">
        {SAMPLE_PROFILES.map(p => (
          <div key={p.name} className="card" style={{ background: '#25292e' }}>
            <h3 style={{ color: '#ff4655', marginBottom: '8px' }}>{p.name}</h3>
            <div className="stat"><span className="stat-label">Team</span><span className="stat-value">{p.team}</span></div>
            <div className="stat"><span className="stat-label">Main Operator</span><span className="stat-value">{p.mainOp}</span></div>
            <div className="stat"><span className="stat-label">Win Rate</span><span className="stat-value">{(p.winRate * 100).toFixed(1)}%</span></div>
            <div className="stat"><span className="stat-label">K/D</span><span className="stat-value">{p.kd.toFixed(2)}</span></div>
            <div className="stat"><span className="stat-label">Headshot %</span><span className="stat-value">{(p.hs * 100).toFixed(1)}%</span></div>
            <div className="stat"><span className="stat-label">First Blood %</span><span className="stat-value">{(p.firstBlood * 100).toFixed(1)}%</span></div>
            <div className="stat"><span className="stat-label">Utility Freq</span><span className="stat-value">{(p.utilityFreq * 100).toFixed(0)}%</span></div>
            <div className="stat"><span className="stat-label">Aggression</span><span className="stat-value">{p.aggression}</span></div>
          </div>
        ))}
      </div>
    </div>
  )
}