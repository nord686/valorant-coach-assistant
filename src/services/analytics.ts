import { SAMPLE_UTILITY, SAMPLE_PLAYERS, SAMPLE_SCOUTS, PlayerStats, TeamScout } from '../data/players'

export interface SiteStats {
  site: string
  count: number
  pct: number
  topType: string
  topPlayer: string
}

export interface UtilitySummary {
  total: number
  byType: Record<string, number>
  bySite: Record<string, number>
  byTeam: Record<string, number>
  byPlayer: Record<string, number>
  byRound: Record<number, number>
  siteStats: SiteStats[]
  mostActivePlayer: string
  mostUsedType: string
}

export function computeUtilitySummary(map: string, team?: string): UtilitySummary {
  const events = SAMPLE_UTILITY.filter(e => e.map === map && (!team || e.team === team))
  const byType: Record<string, number> = {}
  const bySite: Record<string, number> = {}
  const byTeam: Record<string, number> = {}
  const byPlayer: Record<string, number> = {}
  const byRound: Record<number, number> = {}

  for (const e of events) {
    byType[e.type] = (byType[e.type] || 0) + 1
    bySite[e.site] = (bySite[e.site] || 0) + 1
    byTeam[e.team] = (byTeam[e.team] || 0) + 1
    byPlayer[e.player] = (byPlayer[e.player] || 0) + 1
    byRound[e.round] = (byRound[e.round] || 0) + 1
  }

  const total = events.length
  const siteStats: SiteStats[] = Object.entries(bySite).map(([site, count]) => {
    const siteEvents = events.filter(e => e.site === site)
    const typeCounts: Record<string, number> = {}
    const playerCounts: Record<string, number> = {}
    for (const e of siteEvents) {
      typeCounts[e.type] = (typeCounts[e.type] || 0) + 1
      playerCounts[e.player] = (playerCounts[e.player] || 0) + 1
    }
    const topType = Object.entries(typeCounts).sort((a, b) => b[1] - a[1])[0]?.[0] || ''
    const topPlayer = Object.entries(playerCounts).sort((a, b) => b[1] - a[1])[0]?.[0] || ''
    return { site, count, pct: total > 0 ? count / total : 0, topType, topPlayer }
  })

  const mostActivePlayer = Object.entries(byPlayer).sort((a, b) => b[1] - a[1])[0]?.[0] || ''
  const mostUsedType = Object.entries(byType).sort((a, b) => b[1] - a[1])[0]?.[0] || ''

  return { total, byType, bySite, byTeam, byPlayer, byRound, siteStats, mostActivePlayer, mostUsedType }
}

export function getTeamScout(team: string, map: string): TeamScout | undefined {
  return SAMPLE_SCOUTS.find(s => s.team === team && s.map === map)
}

export function getPlayerProfile(name: string): PlayerStats | undefined {
  return SAMPLE_PLAYERS.find(p => p.name === name)
}

export function getPlayersByTeam(team: string): PlayerStats[] {
  return SAMPLE_PLAYERS.filter(p => p.team === team)
}

export function getAvailableMaps(): string[] {
  return [...new Set(SAMPLE_UTILITY.map(e => e.map))]
}

export function getAvailableTeams(): string[] {
  return [...new Set(SAMPLE_UTILITY.map(e => e.team))]
}

export function computePlayerComparison(players: PlayerStats[]): { metric: string; values: Record<string, number> }[] {
  const metrics = ['winRate', 'kd', 'hs', 'firstBlood', 'utilityFreq', 'acs', 'kast', 'clutches'] as const
  return metrics.map(m => ({
    metric: m === 'winRate' ? 'Win Rate' : m === 'kd' ? 'K/D' : m === 'hs' ? 'HS %' : m === 'firstBlood' ? 'First Blood' : m === 'utilityFreq' ? 'Utility Freq' : m === 'acs' ? 'ACS' : m === 'kast' ? 'KAST' : 'Clutches',
    values: Object.fromEntries(players.map(p => [p.name, p[m]]))
  }))
}
