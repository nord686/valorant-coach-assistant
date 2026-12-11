# VALORANT Coach Assistant

Tactical scouting tool for professional VALORANT coaches — utility placement analysis, operator profiling, and pre-match scouting reports.

## Features

- **Utility Placement Heatmap**: Visualize smoke, flash, molly, dash, recon, and wall placements on VALORANT maps with density overlays and site-level breakdowns
- **Operator Profiles**: Pro player scouting cards with win rate, K/D, headshot %, first blood %, utility frequency, aggression metrics, ACS, KAST, and clutch count
- **Scouting Reports**: Pre-match reports with site preference distribution, utility patterns, counter-strategy recommendations, and head-to-head opponent comparison
- **Data Filtering**: Filter utility events by type and team; sort operators by K/D, win rate, ACS, or clutches
- **Responsive Design**: Mobile-friendly layout with dark VALORANT-themed UI
- **Export**: Print/export reports for pre-match preparation

## Tech Stack

- React 18 + TypeScript + Vite
- Recharts for data visualization
- JetBrains Air + Junie (AI Coding Agent) for development

## Getting Started

```bash
pnpm install
pnpm dev
```

Open http://localhost:5173

## Architecture

```
src/
├── data/players.ts       # Sample data + TypeScript interfaces
├── services/analytics.ts  # Computation & aggregation logic
├── hooks/useTeamData.ts   # React hook for team/map state
├── components/
│   ├── Heatmap.tsx       # Utility placement visualization
│   ├── OperatorProfile.tsx # Player scouting cards
│   └── ScoutingReport.tsx # Pre-match reports + H2H
├── App.tsx               # Main layout + navigation
├── main.tsx              # Entry point
└── index.css             # VALORANT-themed styles
```

## Data

Currently uses sample pro match data (Sentinels, NRG, Paper Rex). In production, integrate with GRID esports data API.

## JetBrains Tools Used

- **Junie (AI Coding Agent)**: Generated component scaffolding, TypeScript interfaces, CSS styling, sample data structures, analytics service, and React hooks. Accelerated development by ~60%.
- **JetBrains Air**: Used for AI-assisted code review and inline suggestions during development.

## License

MIT
