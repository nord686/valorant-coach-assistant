import { useState, useMemo } from 'react'
import { SAMPLE_UTILITY } from '../data/players'
import { computeUtilitySummary } from '../services/analytics'

const TYPE_COLORS: Record<string, string> = {
  smoke: '#4a6cf7', flash: '#f7e04a', molly: '#f76a4a', dash: '#4af7a0',
  recon: '#3498db', wall: '#2ecc71',
}
const TYPE_LABELS: Record<string, string> = {
  smoke: 'Smoke', flash: 'Flash', molly: 'Molly', dash: 'Dash', recon: 'Recon', wall: 'Wall',
}
const SITE_COLORS: Record<string, string> = { A: '#ff4655', B: '#4a6cf7', C: '#4af7a0', Mid: '#f7e04a' }

interface Props { map: string; team?: string }

export default function Heatmap({ map, team }: Props) {
  const [filterType, setFilterType] = useState<string>('all')
  const [filterTeam, setFilterTeam] = useState<string>(team || 'all')

  const events = useMemo(() => {
    return SAMPLE_UTILITY.filter(e =>
      e.map === map &&
      (filterType === 'all' || e.type === filterType) &&
      (filterTeam === 'all' || e.team === filterTeam)
    )
  }, [map, filterType, filterTeam])

  const summary = useMemo(() => computeUtilitySummary(map, filterTeam === 'all' ? undefined : filterTeam), [map, filterTeam])
  const teams = [...new Set(SAMPLE_UTILITY.filter(e => e.map === map).map(e => e.team))]

  return (
    <div className="card">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px', flexWrap: 'wrap', gap: '8px' }}>
        <h2 style={{ margin: 0 }}>Utility Placement Heatmap — {map}</h2>
        <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
          <select value={filterType} onChange={e => setFilterType(e.target.value)}>
            <option value="all">All Types</option>
            {Object.entries(TYPE_LABELS).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
          </select>
          <select value={filterTeam} onChange={e => setFilterTeam(e.target.value)}>
            <option value="all">All Teams</option>
            {teams.map(t => <option key={t} value={t}>{t}</option>)}
          </select>
        </div>
      </div>

      <p style={{ color: '#8b978f', marginBottom: '12px', fontSize: '0.9rem' }}>
        {events.length} utility events{filterTeam !== 'all' ? ` from ${filterTeam}` : ''}{filterType !== 'all' ? ` (${TYPE_LABELS[filterType]})` : ''}. Density overlays show concentration zones.
      </p>

      <div style={{ display: 'flex', gap: '10px', marginBottom: '12px', flexWrap: 'wrap' }}>
        {Object.entries(summary.byType).map(([type, count]) => (
          <div key={type} style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
            <div style={{ width: '10px', height: '10px', borderRadius: '50%', background: TYPE_COLORS[type] }} />
            <span style={{ fontSize: '0.8rem', color: '#ece8e1' }}>{TYPE_LABELS[type]}: {count}</span>
          </div>
        ))}
        <div style={{ marginLeft: 'auto', display: 'flex', gap: '6px' }}>
          {summary.siteStats.map(s => (
            <span key={s.site} className="tag" style={{ background: SITE_COLORS[s.site] || '#555', color: '#0f1923', fontWeight: 700 }}>
              {s.site}: {s.count} ({(s.pct * 100).toFixed(0)}%)
            </span>
          ))}
        </div>
      </div>

      <div className="heatmap-container" style={{ background: '#1a1f26', borderRadius: '8px', padding: '8px', position: 'relative' }}>
        <div style={{ width: '100%', aspectRatio: '4/3', background: '#0f1419', borderRadius: '6px', position: 'relative', overflow: 'hidden' }}>
          <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#3a3f45', fontSize: '0.9rem', pointerEvents: 'none' }}>
            {map} Map
          </div>
          <svg viewBox="0 0 100 75" style={{ width: '100%', height: '100%', position: 'absolute', top: 0, left: 0 }} preserveAspectRatio="none">
            {events.map((e, i) => (
              <g key={i}>
                <circle cx={e.x} cy={e.y * 0.75} r={14} fill={TYPE_COLORS[e.type]} opacity={0.08} />
                <circle cx={e.x} cy={e.y * 0.75} r={7} fill={TYPE_COLORS[e.type]} opacity={0.25} />
                <circle cx={e.x} cy={e.y * 0.75} r={3} fill={TYPE_COLORS[e.type]} opacity={0.9} />
              </g>
            ))}
            {events.map((e, i) => (
              <text key={`l${i}`} x={e.x} y={e.y * 0.75 - 5} textAnchor="middle" fill="#ece8e1" fontSize="2.5" opacity={0.6}>
                {e.player.substring(0, 4)}
              </text>
            ))}
          </svg>
        </div>
      </div>

      <div style={{ marginTop: '12px', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '8px' }}>
        {summary.siteStats.map(s => (
          <div key={s.site} className="card" style={{ background: '#25292e', padding: '10px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
              <span style={{ fontWeight: 600, color: SITE_COLORS[s.site] }}>Site {s.site}</span>
              <span className="tag" style={{ background: SITE_COLORS[s.site], color: '#0f1923' }}>{s.count}</span>
            </div>
            <div style={{ fontSize: '0.8rem', color: '#8b978f' }}>
              Top: {TYPE_LABELS[s.topType] || s.topType} · {s.topPlayer}
            </div>
            <div style={{ height: '4px', background: '#1a1f26', borderRadius: '2px', overflow: 'hidden', marginTop: '6px' }}>
              <div style={{ width: `${s.pct * 100}%`, height: '100%', background: SITE_COLORS[s.site], borderRadius: '2px' }} />
            </div>
          </div>
        ))}
      </div>

      <div style={{ marginTop: '16px' }}>
        <h3 style={{ fontSize: '1rem', color: '#8b978f', marginBottom: '8px' }}>Event Log ({events.length})</h3>
        <div style={{ overflowX: 'auto', maxHeight: '200px', overflowY: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.8rem' }}>
            <thead style={{ position: 'sticky', top: 0, background: '#1f2326' }}>
              <tr style={{ borderBottom: '1px solid #3a3f45', color: '#8b978f' }}>
                <th style={{ textAlign: 'left', padding: '6px 4px' }}>Rnd</th>
                <th style={{ textAlign: 'left', padding: '6px 4px' }}>Team</th>
                <th style={{ textAlign: 'left', padding: '6px 4px' }}>Player</th>
                <th style={{ textAlign: 'left', padding: '6px 4px' }}>Type</th>
                <th style={{ textAlign: 'left', padding: '6px 4px' }}>Site</th>
                <th style={{ textAlign: 'left', padding: '6px 4px' }}>Pos</th>
              </tr>
            </thead>
            <tbody>
              {events.map((e, i) => (
                <tr key={i} style={{ borderBottom: '1px solid #2a2e33' }}>
                  <td style={{ padding: '6px 4px' }}>{e.round}</td>
                  <td style={{ padding: '6px 4px', color: '#8b978f' }}>{e.team}</td>
                  <td style={{ padding: '6px 4px' }}>{e.player}</td>
                  <td style={{ padding: '6px 4px' }}><span className="tag" style={{ background: TYPE_COLORS[e.type] }}>{TYPE_LABELS[e.type]}</span></td>
                  <td style={{ padding: '6px 4px' }}>{e.site}</td>
                  <td style={{ padding: '6px 4px', color: '#8b978f' }}>({e.x}, {e.y})</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
