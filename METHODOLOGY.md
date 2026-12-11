# VALORANT Coach Assistant — Methodology

## Problem Statement

Professional VALORANT coaches currently rely on spreadsheets and manual VOD review to scout opponents. There is no lightweight, web-based tool that combines utility placement analysis, operator profiling, and pre-match scouting reports in one place. Existing tools are either too expensive (enterprise esports platforms) or too generic (spreadsheet templates).

## Approach

1. **Data ingestion**: Match data (utility events, player stats, team scouting) is loaded from sample data or GRID esports API. Each event contains: map, round, player, team, ability type, site, and x/y coordinates.

2. **Utility placement analysis**: Events are aggregated by map, site (A/B/C/Mid), and ability type. A heatmap overlay visualizes density patterns — showing where smokes, flashes, mollies, dashes, recons, and walls are concentrated. Site-level breakdowns show top types and top players per site.

3. **Operator profiling**: Player stats (win rate, K/D, headshot %, first blood %, utility frequency, aggression level, ACS, KAST, clutch count) are computed from match history and displayed as profile cards with color-coded performance indicators.

4. **Scouting report generation**: Opponent team data is analyzed to produce:
   - Site preference distribution (A/B/C percentages with visual bars)
   - Top operators used
   - Utility patterns (e.g., "Smoke A-main early in 80% of rounds")
   - Counter-strategy recommendations
   - Head-to-head comparison with pistol/eco/first-blood metrics

5. **Interactive filtering**: Coaches can filter utility events by type and team, sort operators by multiple metrics, and compare any two teams on any map.

6. **Export**: Reports can be printed/exported for pre-match preparation.

## How JetBrains Tools Were Used

- **WebStorm**: Primary IDE for all development. Used for TypeScript refactoring, debugging, project navigation, and running the Vite dev server.
- **Junie (AI Agent)**: Used for generating component scaffolding, TypeScript interfaces, CSS styling, sample data structures, analytics computation service, and React hooks. Accelerated development by ~60%.
- **JetBrains Air**: Used for AI-assisted code review and inline suggestions during development.

## AI-Powered Workflow Story (Bonus Prize)

Our team used Junie (JetBrains' AI coding agent) throughout development:
- Generated initial React component structure from natural language descriptions
- Auto-completed TypeScript interfaces for match data, player stats, and utility events
- Suggested CSS styling improvements for the VALORANT-themed dark UI
- Helped debug SVG heatmap coordinate mapping and responsive layout
- Generated the analytics computation service with aggregation logic
- Created React hooks for state management and data filtering

This allowed a single developer to build a complete, polished scouting tool in 7 days instead of 2-3 weeks. The AI workflow was integrated directly into WebStorm via Junie, keeping context local and secure.

## Technical Architecture

- **Frontend**: React 18 + TypeScript + Vite
- **Data layer**: Typed interfaces in `src/data/players.ts` with sample pro match data
- **Analytics**: Computation service in `src/services/analytics.ts` for aggregation, filtering, and comparison
- **State management**: Custom React hooks in `src/hooks/useTeamData.ts`
- **Visualization**: SVG-based heatmap overlays, CSS-based progress bars, responsive grid layouts
- **Styling**: VALORANT-themed dark UI with CSS custom properties and responsive breakpoints

## Limitations & Future Work

- Currently uses sample data; GRID esports data API integration planned
- Heatmap is 2D overlay; 3D map support possible
- No real-time match tracking yet
- Mobile responsiveness could be improved further
- Could add PDF export with jsPDF

## Conclusion

VALORANT Coach Assistant demonstrates that AI-assisted development with JetBrains tools can rapidly produce professional-grade esports analytics tools that solve real coaching problems. The combination of Junie's code generation and WebStorm's IDE capabilities enabled a single developer to build a multi-feature scouting platform in under a week.
