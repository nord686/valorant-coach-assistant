import { useState } from 'react'
import { SAMPLE_SCOUTS } from '../data/players'
import { getTeamScout, getPlayersByTeam } from '../services/analytics'

const OP_COLORS: Record<string, string> = {
  Jett: '#4af7a0', Raze: '#f76a4a', Omen: '#9b59b6', Viper: '#2ecc71',
  Sova: '#3498db', Phoenix: '#e74c3c', Sage: '#1abc9c', Killjoy: '#f1c40f',
  Breach: '#e67e22', Chamber: '#95a5a6', Neon: '#00bcd4', Harbor: '#009688',
}

export default function ScoutingReport({ map }: { map: string }) {
  const [team, setTeam] = useState('Sentinels')
  const [opponent, setOpponent] = useState('NRG')
  const r = getTeamScout(team, map)
  const opp = getTeamScout(opponent, map)
  const teamPlayers = getPlayersByTeam(team)

  if (!r) return <div className="card"><p>No data for {team} on {map}</p></div>

  return (
    <div className="card">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px', flexWrap: 'wrap', gap: '8px' }}>
        <h2 style={{ margin: 0 }}>Scouting Report — {r.team} on {r.map}</h2>
        <div style={{ display: 'flex', gap: '6px' }}>
          <select value={team} onChange={e => setTeam(e.target.value)}>
            {[...new Set(SAMPLE_SCOUTS.map(s => s.team))].map(t => <option key={t} value={t}>{t}</option>)}
          </select>
          <span style={{ color: '#8b978f', alignSelf: 'center' }}>vs</span>
          <select value={opponent} onChange={e => setOpponent(e.target.value)}>
            {[...new Set(SAMPLE_SCOUTS.map(s => s.team))].map(t => <option key={t} value={t}>{t}</option>)}
          </select>
        </div>
      </div>
      <p style={{ color: '#8b978f', marginBottom: '16px', fontSize: '0.9rem' }}>
        Based on {r.matches} recent matches. In production, load from GRID esports data.
      </p>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '12px' }}>
        <div className="card" style={{ background: '#25292e' }}>
          <h3 style={{ color: '#ff4655', marginBottom: '8px' }}>Site Preference</h3>
          {Object.entries(r.sitePreference).map(([site, pct]) => (
            <div key={site} style={{ marginBottom: '8px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', marginBottom: '2px' }}>
                <span>Site {site}</span><span style={{ fontWeight: 600 }}>{(pct * 100).toFixed(0)}%</span>
              </div>
              <div style={{ height: '6px', background: '#1a1f26', borderRadius: '3px', overflow: 'hidden' }}>
                <div style={{ width: `${pct * 100}%`, height: '100%', background: site === 'A' ? '#ff4655' : site === 'B' ? '#4a6cf7' : site === 'C' ? '#4af7a0' : '#f7e04a', borderRadius: '3px' }} />
              </div>
            </div>
          ))}
        </div>

        <div className="card" style={{ background: '#25292e' }}>
          <h3 style={{ color: '#ff4655', marginBottom: '8px' }}>Top Operators</h3>
          <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', marginBottom: '8px' }}>
            {r.topOperators.map((op: string) => <span key={op} className="tag" style={{ background: OP_COLORS[op] || '#555' }}>{op}</span>)}
          </div>
          <div style={{ fontSize: '0.8rem', color: '#8b978f', marginTop: '8px' }}>
            <div>Pistol win: {(r.pistolWinRate * 100).toFixed(0)}% · Eco win: {(r.ecoWinRate * 100).toFixed(0)}%</div>
            <div>First blood: {(r.firstBloodRate * 100).toFixed(0)}% · Avg round: {r.avgRoundTime}s</div>
          </div>
        </div>

        <div className="card" style={{ background: '#25292e' }}>
          <h3 style={{ color: '#ff4655', marginBottom: '8px' }}>Key Players</h3>
          {teamPlayers.slice(0, 3).map(p => (
            <div key={p.name} style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', padding: '4px 0', borderBottom: '1px solid #3a3f45' }}>
              <span>{p.name} <span style={{ color: OP_COLORS[p.mainOp] || '#8b978f' }}>({p.mainOp})</span></span>
              <span style={{ color: '#8b978f' }}>{p.kd.toFixed(2)} K/D · {(p.winRate * 100).toFixed(0)}% WR</span>
            </div>
          ))}
        </div>
      </div>

      <div className="card" style={{ background: '#25292e', marginTop: '12px' }}>
        <h3 style={{ color: '#ff4655', marginBottom: '8px' }}>Utility Patterns</h3>
        <ul style={{ paddingLeft: '20px', color: '#ece8e1', fontSize: '0.9rem' }}>
          {r.utilityPatterns.map((p: string, i: number) => <li key={i} style={{ marginBottom: '4px' }}>{p}</li>)}
        </ul>
      </div>

      <div className="card" style={{ background: '#25292e', marginTop: '12px' }}>
        <h3 style={{ color: '#ff4655', marginBottom: '8px' }}>Counter-Strategy Recommendations</h3>
        <ul style={{ paddingLeft: '20px', color: '#ece8e1', fontSize: '0.9rem' }}>
          {r.recommendations.map((rec: string, i: number) => <li key={i} style={{ marginBottom: '4px' }}>{rec}</li>)}
        </ul>
      </div>

      {opp && (
        <div className="card" style={{ background: '#25292e', marginTop: '12px', borderLeft: '4px solid #ff4655' }}>
          <h3 style={{ color: '#ff4655', marginBottom: '8px' }}>Head-to-Head: {team} vs {opponent}</h3>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px', fontSize: '0.85rem' }}>
            <div>
              <div style={{ color: '#8b978f', marginBottom: '4px' }}>{team}</div>
              <div>Pistol: {(r.pistolWinRate * 100).toFixed(0)}% · Eco: {(r.ecoWinRate * 100).toFixed(0)}%</div>
              <div>First blood: {(r.firstBloodRate * 100).toFixed(0)}%</div>
            </div>
            <div>
              <div style={{ color: '#8b978f', marginBottom: '4px' }}>{opponent}</div>
              <div>Pistol: {(opp.pistolWinRate * 100).toFixed(0)}% · Eco: {(opp.ecoWinRate * 100).toFixed(0)}%</div>
              <div>First blood: {(opp.firstBloodRate * 100).toFixed(0)}%</div>
            </div>
          </div>
          <div style={{ marginTop: '8px', fontSize: '0.85rem', color: '#ece8e1' }}>
            {r.pistolWinRate > opp.pistolWinRate
              ? `${team} has pistol advantage — expect early round control.`
              : `${opponent} has pistol advantage — defend early rounds.`}
            {r.firstBloodRate > opp.firstBloodRate
              ? ` ${team} gets first blood more often — hold angles.`
              : ` ${opponent} gets first blood more often — play retake.`}
          </div>
        </div>
      )}

      <div style={{ display: 'flex', gap: '8px', marginTop: '16px' }}>
        <button className="btn" onClick={() => window.print()}>Export Report (Print)</button>
      </div>
    </div>
  )
}
