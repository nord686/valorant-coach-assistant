import React from 'react'

interface Props { map: string }

// Sample utility events for demo (in production, loaded from GRID data or manual input)
const SAMPLE_EVENTS: Record<string, { x: number; y: number; type: string; player: string; round: number }[]> = {
  Ascent: [
    { x: 25, y: 30, type: 'smoke', player: 'TenZ', round: 3 },
    { x: 28, y: 32, type: 'smoke', player: 'TenZ', round: 5 },
    { x: 70, y: 25, type: 'flash', player: 'Zekken', round: 3 },
    { x: 72, y: 28, type: 'flash', player: 'Zekken', round: 7 },
    { x: 45, y: 50, type: 'molly', player: 'Boostio', round: 4 },
    { x: 48, y: 52, type: 'molly', player: 'Boostio', round: 6 },
    { x: 30, y: 60, type: 'smoke', player: 'TenZ', round: 8 },
    { x: 32, y: 62, type: 'smoke', player: 'TenZ', round: 10 },
    { x: 65, y: 40, type: 'flash', player: 'Zekken', round: 9 },
    { x: 50, y: 45, type: 'dash', player: 'Boostio', round: 11 },
  ],
  Bind: [
    { x: 35, y: 40, type: 'smoke', player: 's0m', round: 2 },
    { x: 38, y: 42, type: 'smoke', player: 's0m', round: 4 },
    { x: 60, y: 30, type: 'flash', player: ' yay', round: 2 },
    { x: 55, y: 55, type: 'molly', player: ' yay', round: 5 },
  ],
}

const TYPE_COLORS: Record<string, string> = {
  smoke: 'rgba(100, 100, 255, 0.6)',
  flash: 'rgba(255, 255, 100, 0.7)',
  molly: 'rgba(255, 100, 50, 0.6)',
  dash: 'rgba(50, 255, 150, 0.5)',
}

export default function Heatmap({ map }: Props) {
  const events = SAMPLE_EVENTS[map] || SAMPLE_EVENTS['Ascent']

  return (
    <div className="card">
      <h2>Utility Placement Heatmap — {map}</h2>
      <p style={{ color: '#8b978f', marginBottom: '12px' }}>
        Showing {events.length} utility events from sample data. In production, load from GRID esports data.
      </p>
      <div className="heatmap-container">
        <div style={{ width: '100%', height: '400px', background: '#1a1f26', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#8b978f' }}>
          <div style={{ textAlign: 'center' }}>
            <p style={{ fontSize: '1.2rem', marginBottom: '8px' }}>Map: {map}</p>
            <p>Heatmap overlay would render here with actual map image.</p>
            <p style={{ fontSize: '0.85rem', marginTop: '12px' }}>
              {Object.entries(
                events.reduce((acc, e) => { acc[e.type] = (acc[e.type] || 0) + 1; return acc }, {} as Record<string, number>)
              ).map(([type, count]) => (
                <span key={type} className="tag" style={{ background: TYPE_COLORS[type] || '#555' }}>
                  {type}: {count}
                </span>
              ))}
            </p>
          </div>
        </div>
        <svg className="heatmap-overlay" viewBox="0 0 100 100" preserveAspectRatio="none">
          {events.map((e, i) => (
            <circle key={i} cx={e.x} cy={e.y} r={6} fill={TYPE_COLORS[e.type] || 'rgba(255,255,255,0.5)'} opacity={0.7} />
          ))}
        </svg>
      </div>
      <div style={{ marginTop: '12px' }}>
        <h3 style={{ fontSize: '1rem', color: '#8b978f' }}>Event Log</h3>
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.85rem' }}>
          <thead>
            <tr style={{ borderBottom: '1px solid #3a3f45' }}>
              <th style={{ textAlign: 'left', padding: '4px' }}>Round</th>
              <th style={{ textAlign: 'left', padding: '4px' }}>Player</th>
              <th style={{ textAlign: 'left', padding: '4px' }}>Type</th>
              <th style={{ textAlign: 'left', padding: '4px' }}>Position</th>
            </tr>
          </thead>
          <tbody>
            {events.map((e, i) => (
              <tr key={i} style={{ borderBottom: '1px solid #2a2e33' }}>
                <td style={{ padding: '4px' }}>{e.round}</td>
                <td style={{ padding: '4px' }}>{e.player}</td>
                <td style={{ padding: '4px' }}><span className="tag" style={{ background: TYPE_COLORS[e.type] }}>{e.type}</span></td>
                <td style={{ padding: '4px' }}>({e.x}, {e.y})</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}