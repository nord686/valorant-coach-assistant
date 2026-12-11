import { useState, useMemo } from 'react'
import { SAMPLE_SCOUTS, SAMPLE_UTILITY } from '../data/players'
import { getTeamScout, getPlayersByTeam, computeUtilitySummary } from '../services/analytics'

export function useTeamData() {
  const [selectedTeam, setSelectedTeam] = useState('Sentinels')
  const [selectedMap, setSelectedMap] = useState('Ascent')
  const [selectedOpponent, setSelectedOpponent] = useState('NRG')

  const scout = useMemo(() => getTeamScout(selectedTeam, selectedMap), [selectedTeam, selectedMap])
  const opponentScout = useMemo(() => getTeamScout(selectedOpponent, selectedMap), [selectedOpponent, selectedMap])
  const teamPlayers = useMemo(() => getPlayersByTeam(selectedTeam), [selectedTeam])
  const opponentPlayers = useMemo(() => getPlayersByTeam(selectedOpponent), [selectedOpponent])
  const utilitySummary = useMemo(() => computeUtilitySummary(selectedMap, selectedTeam), [selectedMap, selectedTeam])
  const opponentUtility = useMemo(() => computeUtilitySummary(selectedMap, selectedOpponent), [selectedMap, selectedOpponent])

  const availableTeams = [...new Set(SAMPLE_SCOUTS.map(s => s.team))]
  const availableMaps = [...new Set(SAMPLE_UTILITY.map(e => e.map))]

  return {
    selectedTeam, setSelectedTeam,
    selectedMap, setSelectedMap,
    selectedOpponent, setSelectedOpponent,
    scout, opponentScout,
    teamPlayers, opponentPlayers,
    utilitySummary, opponentUtility,
    availableTeams, availableMaps,
  }
}
