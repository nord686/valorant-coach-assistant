# VALORANT Coach Assistant — Methodology

## Problem Statement

Professional VALORANT coaches currently rely on spreadsheets and manual VOD review to scout opponents. There is no lightweight, web-based tool that combines utility placement analysis, operator profiling, and pre-match scouting reports in one place.

## Approach

1. **Data ingestion**: Match data (utility events, player stats) is loaded from sample data or GRID esports API. Each event contains: map, round, player, ability type, and x/y coordinates.

2. **Utility placement analysis**: Events are aggregated by map, site (A/B/C), and ability type. A heatmap overlay visualizes density patterns — showing where smokes, flashes, mollies, and dashes are concentrated.

3. **Operator profiling**: Player stats (win rate, K/D, headshot %, first blood %, utility frequency, aggression level) are computed from match history and displayed as profile cards.

4. **Scouting report generation**: Opponent team data is analyzed to produce:
   - Site preference distribution (A/B/C percentages)
   - Top operators used
   - Utility patterns (e.g., "Smoke A-main early in 80% of rounds")
   - Counter-strategy recommendations

5. **Export**: Reports can be printed/exported for pre-match preparation.

## How JetBrains Tools Were Used

- **WebStorm**: Primary IDE for all development. Used for TypeScript refactoring, debugging, and project navigation.
- **Junie (AI Agent)**: Used for generating component scaffolding, sample data structures, and CSS styling. Accelerated development by ~40%.
- **JetBrains Air**: Used for AI-assisted code review and inline suggestions during development.

## AI-Powered Workflow Story (Bonus Prize)

Our team used Junie (JetBrains' AI coding agent) throughout development:
- Generated initial React component structure from natural language descriptions
- Auto-completed TypeScript interfaces for match data and player stats
- Suggested CSS styling improvements for the VALORANT-themed dark UI
- Helped debug SVG heatmap coordinate mapping

This allowed a single developer to build a complete, polished scouting tool in 7 days instead of 2-3 weeks. The AI workflow was integrated directly into WebStorm via Junie, keeping context local and secure.

## Limitations & Future Work

- Currently uses sample data; GRID API integration planned
- Heatmap is 2D overlay; 3D map support possible
- No real-time match tracking yet
- Mobile responsiveness could be improved

## Conclusion

VALORANT Coach Assistant demonstrates that AI-assisted development with JetBrains tools can rapidly produce professional-grade esports analytics tools that solve real coaching problems.