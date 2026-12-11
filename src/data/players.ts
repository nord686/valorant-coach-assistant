export interface PlayerStats {
  name: string
  team: string
  mainOp: string
  winRate: number
  kd: number
  hs: number
  firstBlood: number
  utilityFreq: number
  aggression: 'high' | 'medium' | 'low'
  maps: string[]
  rounds: number
  acs: number
  kast: number
  clutches: number
}

export interface UtilityEvent {
  map: string
  player: string
  round: number
  type: 'smoke' | 'flash' | 'molly' | 'dash' | 'recon' | 'wall'
  site: 'A' | 'B' | 'C' | 'Mid'
  x: number
  y: number
  timestamp: number
  team: string
}

export interface TeamScout {
  team: string
  map: string
  matches: number
  sitePreference: Record<string, number>
  topOperators: string[]
  utilityPatterns: string[]
  recommendations: string[]
  pistolWinRate: number
  ecoWinRate: number
  firstBloodRate: number
  avgRoundTime: number
}

export const SAMPLE_PLAYERS: PlayerStats[] = [
  { name: 'TenZ', team: 'Sentinels', mainOp: 'Jett', winRate: 0.62, kd: 1.35, hs: 0.28, firstBlood: 0.18, utilityFreq: 0.45, aggression: 'high', maps: ['Ascent', 'Bind', 'Haven'], rounds: 312, acs: 248, kast: 0.74, clutches: 14 },
  { name: 'Zekken', team: 'Sentinels', mainOp: 'Raze', winRate: 0.58, kd: 1.22, hs: 0.24, firstBlood: 0.15, utilityFreq: 0.52, aggression: 'high', maps: ['Ascent', 'Split', 'Icebox'], rounds: 298, acs: 231, kast: 0.71, clutches: 11 },
  { name: 'Boostio', team: 'Sentinels', mainOp: 'Omen', winRate: 0.55, kd: 1.10, hs: 0.20, firstBlood: 0.12, utilityFreq: 0.68, aggression: 'medium', maps: ['Haven', 'Bind', 'Lotus'], rounds: 305, acs: 215, kast: 0.76, clutches: 9 },
  { name: 's0m', team: 'NRG', mainOp: 'Viper', winRate: 0.60, kd: 1.28, hs: 0.26, firstBlood: 0.14, utilityFreq: 0.72, aggression: 'medium', maps: ['Bind', 'Breeze', 'Ascent'], rounds: 320, acs: 228, kast: 0.75, clutches: 12 },
  { name: 'yay', team: 'NRG', mainOp: 'Jett', winRate: 0.65, kd: 1.40, hs: 0.30, firstBlood: 0.20, utilityFreq: 0.40, aggression: 'high', maps: ['Ascent', 'Split', 'Icebox'], rounds: 340, acs: 265, kast: 0.78, clutches: 16 },
  { name: 'FNS', team: 'NRG', mainOp: 'Sova', winRate: 0.57, kd: 1.15, hs: 0.22, firstBlood: 0.10, utilityFreq: 0.75, aggression: 'low', maps: ['Haven', 'Pearl', 'Lotus'], rounds: 288, acs: 205, kast: 0.72, clutches: 7 },
  { name: 'something', team: 'Paper Rex', mainOp: 'Jett', winRate: 0.68, kd: 1.45, hs: 0.32, firstBlood: 0.22, utilityFreq: 0.38, aggression: 'high', maps: ['Ascent', 'Split', 'Icebox'], rounds: 350, acs: 272, kast: 0.79, clutches: 18 },
  { name: 'f0rsaken', team: 'Paper Rex', mainOp: 'Breach', winRate: 0.63, kd: 1.25, hs: 0.25, firstBlood: 0.16, utilityFreq: 0.80, aggression: 'medium', maps: ['Bind', 'Haven', 'Lotus'], rounds: 330, acs: 235, kast: 0.77, clutches: 13 },
]

export const SAMPLE_UTILITY: UtilityEvent[] = [
  { map: 'Ascent', player: 'TenZ', round: 3, type: 'smoke', site: 'A', x: 22, y: 28, timestamp: 1700000000, team: 'Sentinels' },
  { map: 'Ascent', player: 'TenZ', round: 5, type: 'smoke', site: 'A', x: 26, y: 30, timestamp: 1700000100, team: 'Sentinels' },
  { map: 'Ascent', player: 'Zekken', round: 3, type: 'flash', site: 'B', x: 70, y: 24, timestamp: 1700000200, team: 'Sentinels' },
  { map: 'Ascent', player: 'Zekken', round: 7, type: 'flash', site: 'B', x: 73, y: 27, timestamp: 1700000300, team: 'Sentinels' },
  { map: 'Ascent', player: 'Boostio', round: 4, type: 'molly', site: 'Mid', x: 45, y: 48, timestamp: 1700000400, team: 'Sentinels' },
  { map: 'Ascent', player: 'Boostio', round: 6, type: 'molly', site: 'Mid', x: 48, y: 51, timestamp: 1700000500, team: 'Sentinels' },
  { map: 'Ascent', player: 'TenZ', round: 8, type: 'smoke', site: 'A', x: 30, y: 58, timestamp: 1700000600, team: 'Sentinels' },
  { map: 'Ascent', player: 'TenZ', round: 12, type: 'smoke', site: 'A', x: 20, y: 35, timestamp: 1700000700, team: 'Sentinels' },
  { map: 'Ascent', player: 'Zekken', round: 9, type: 'flash', site: 'B', x: 66, y: 38, timestamp: 1700000800, team: 'Sentinels' },
  { map: 'Ascent', player: 'Boostio', round: 11, type: 'dash', site: 'Mid', x: 50, y: 44, timestamp: 1700000900, team: 'Sentinels' },
  { map: 'Ascent', player: 'Zekken', round: 13, type: 'flash', site: 'B', x: 68, y: 32, timestamp: 1700001000, team: 'Sentinels' },
  { map: 'Ascent', player: 'yay', round: 2, type: 'smoke', site: 'B', x: 60, y: 30, timestamp: 1700001100, team: 'NRG' },
  { map: 'Ascent', player: 's0m', round: 2, type: 'wall', site: 'Mid', x: 45, y: 40, timestamp: 1700001200, team: 'NRG' },
  { map: 'Ascent', player: 'yay', round: 5, type: 'flash', site: 'A', x: 25, y: 35, timestamp: 1700001300, team: 'NRG' },
  { map: 'Ascent', player: 'FNS', round: 6, type: 'recon', site: 'B', x: 65, y: 35, timestamp: 1700001400, team: 'NRG' },
  { map: 'Ascent', player: 'something', round: 4, type: 'smoke', site: 'A', x: 24, y: 32, timestamp: 1700001500, team: 'Paper Rex' },
  { map: 'Ascent', player: 'f0rsaken', round: 4, type: 'flash', site: 'B', x: 72, y: 28, timestamp: 1700001600, team: 'Paper Rex' },
  { map: 'Bind', player: 's0m', round: 2, type: 'smoke', site: 'A', x: 35, y: 40, timestamp: 1700001700, team: 'NRG' },
  { map: 'Bind', player: 'yay', round: 2, type: 'flash', site: 'B', x: 60, y: 30, timestamp: 1700001800, team: 'NRG' },
  { map: 'Bind', player: 'f0rsaken', round: 3, type: 'flash', site: 'A', x: 30, y: 45, timestamp: 1700001900, team: 'Paper Rex' },
  { map: 'Haven', player: 'TenZ', round: 1, type: 'smoke', site: 'C', x: 80, y: 20, timestamp: 1700002000, team: 'Sentinels' },
  { map: 'Haven', player: 'Boostio', round: 2, type: 'molly', site: 'A', x: 20, y: 30, timestamp: 1700002100, team: 'Sentinels' },
  { map: 'Haven', player: 'something', round: 3, type: 'smoke', site: 'B', x: 50, y: 40, timestamp: 1700002200, team: 'Paper Rex' },
]

export const SAMPLE_SCOUTS: TeamScout[] = [
  { team: 'Sentinels', map: 'Ascent', matches: 5, sitePreference: { A: 0.45, B: 0.30, C: 0.25 }, topOperators: ['Jett', 'Raze', 'Omen'], utilityPatterns: ['Smoke A-main early (round 1-3) in 80% of rounds', 'Flash mid before B push in 60% of rounds', 'Molly default in 45% of rounds'], recommendations: ['Expect early A-main smoke — counter with Viper wall', 'Watch for Jett dash to site — hold Operator angles', 'B-site retake is weak — push B late rounds'], pistolWinRate: 0.60, ecoWinRate: 0.35, firstBloodRate: 0.55, avgRoundTime: 92 },
  { team: 'NRG', map: 'Ascent', matches: 6, sitePreference: { A: 0.35, B: 0.40, C: 0.25 }, topOperators: ['Viper', 'Jett', 'Sova'], utilityPatterns: ['Viper wall splits mid in 70% of rounds', 'Sova recon bolt B-site in 55% of rounds', 'Jett dash entry on B in 65% of rounds'], recommendations: ['Mid control is contested — deny with smoke', 'Watch for Viper wall — push through before setup', 'Sova recon reveals B — fake A then rotate'], pistolWinRate: 0.50, ecoWinRate: 0.30, firstBloodRate: 0.45, avgRoundTime: 88 },
  { team: 'Paper Rex', map: 'Ascent', matches: 4, sitePreference: { A: 0.40, B: 0.35, C: 0.25 }, topOperators: ['Jett', 'Breach', 'Omen'], utilityPatterns: ['Aggressive B rush in 70% of rounds', 'Flash B-long before entry in 60% of rounds', 'Breach stun A-main in 50% of rounds'], recommendations: ['Expect fast B pushes — hold angles deep', 'Counter Breach stun with positioning', 'Paper Rex plays fast — slow down rounds'], pistolWinRate: 0.65, ecoWinRate: 0.40, firstBloodRate: 0.60, avgRoundTime: 78 },
]