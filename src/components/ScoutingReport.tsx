import React, { useState } from 'react'

const SAMPLE_REPORT = {
  team: 'Sentinels',
  map: 'Ascent',
  matches: 5,
  sitePreference: { A: 0.45, B: 0.30, C: 0.25 },
  topOperators: ['Jett', 'Raze', 'Omen'],
  utilityPatterns: [
    'Smoke A-main early (round 1-3) in 80% of rounds',
    'Flash mid before B push in 60% of rounds',
    'Molly default in 45% of rounds',
  ],
  recommendations: [
    'Expect early A-main smoke — counter with Viper wall',
    'Watch for Jett dash to site — hold Operator angles',
    'B-site retake is weak — push B late rounds',
  ],
}

export default function ScoutingReport({ map }: { map: string }) {
  const [team, setTeam] = useState('Sentinels')
  const r = { ...SAMPLE_REPORT, map }

  return (
    <div className="card">
      <h2>Scouting Report — {r.team} on {r.map}</h2>
      <p style={{ color: '#8b978f', marginBottom: '12px' }}>
        Based on {r.matches} recent matches. In production, load from GRID esports data.
      </p>

      <div className="card" style={{ background: '#25292e' }}>
        <h3 style={{ color: '#ff4655' }}>Site Preference</h3>
        {Object.entries(r.sitePreference).map(([site, pct]) => (
          <div key={site} className="stat">
            <span className="stat-label">Site {site}</span>
            <span className="stat-value">{(pct * 100).toFixed(0)}%</span>
          </div>
        ))}
      </div>

      <div className="card" style={{ background: '#25292e' }}>
        <h3 style={{ color: '#ff4655' }}>Top Operators</h3>
        <div>{r.topOperators.map(op => <span key={op} className="tag">{op}</span>)}</div>
      </div>

      <div className="card" style={{ background: '#25292e' }}>
        <h3 style={{ color: '#ff4655' }}>Utility Patterns</h3>
        <ul style={{ paddingLeft: '20px', color: '#ece8e1' }}>
          {r.utilityPatterns.map((p, i) => <li key={i} style={{ marginBottom: '4px' }}>{p}</li>)}
        </ul>
      </div>

      <div className="card" style={{ background: '#25292e' }}>
        <h3 style={{ color: '#ff4655' }}>Counter-Strategy Recommendations</h3>
        <ul style={{ paddingLeft: '20px', color: '#ece8e1' }}>
          {r.recommendations.map((rec, i) => <li key={i} style={{ marginBottom: '4px' }}>{rec}</li>)}
        </ul>
      </div>

      <button className="btn" onClick={() => window.print()} style={{ marginTop: '12px' }}>
        Export Report (Print)
      </button>
    </div>
  )
}