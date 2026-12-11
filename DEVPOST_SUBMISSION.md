# Devpost Submission — VALORANT Coach Assistant

## Project Title
VALORANT Coach Assistant

## Tagline
Tactical scouting tool for professional VALORANT coaches — utility placement analysis, operator profiling, and pre-match scouting reports.

## Category
Category 1 (VAL/GC)

## GitHub Repository
https://github.com/nord686/valorant-coach-assistant

## Description

Professional VALORANT coaches currently rely on spreadsheets and manual VOD review to scout opponents. VALORANT Coach Assistant is a lightweight, web-based scouting platform that combines three critical coaching workflows into one tool:

1. **Utility Placement Heatmap** — Visualizes smoke, flash, molly, dash, recon, and wall placements on VALORANT maps with density overlays and site-level breakdowns. Coaches can filter by utility type and team to identify opponent patterns (e.g., "Sentinels smoke A-main in 80% of rounds").

2. **Operator Profiles** — Pro player scouting cards with win rate, K/D, headshot %, first blood %, utility frequency, aggression metrics, ACS, KAST, and clutch count. Color-coded performance indicators highlight strengths and weaknesses. Sortable by K/D, win rate, ACS, or clutches.

3. **Scouting Reports** — Pre-match reports with site preference distribution (A/B/C percentages with visual bars), top operators, utility patterns, counter-strategy recommendations, and head-to-head opponent comparison with pistol/eco/first-blood metrics.

### Key Features
- Interactive filtering by map, team, utility type
- Head-to-head team comparison with automated insights
- Responsive dark-themed UI matching VALORANT's aesthetic
- Print/export reports for pre-match preparation
- Sample data from pro teams (Sentinels, NRG, Paper Rex) — GRID esports API integration planned

### Technical Architecture
- **Frontend**: React 18 + TypeScript + Vite
- **Data layer**: Typed interfaces with sample pro match data
- **Analytics**: Computation service for aggregation, filtering, and comparison
- **State management**: Custom React hooks for team/map state
- **Visualization**: SVG-based heatmap overlays, CSS-based progress bars, responsive grid layouts

## JetBrains Tools Used

### Junie (AI Coding Agent)
- Generated component scaffolding from natural language descriptions
- Auto-completed TypeScript interfaces for match data, player stats, and utility events
- Suggested CSS styling improvements for the VALORANT-themed dark UI
- Helped debug SVG heatmap coordinate mapping and responsive layout
- Generated the analytics computation service with aggregation logic
- Created React hooks for state management and data filtering
- Accelerated development by ~60%

### JetBrains Air
- Used for AI-assisted code review and inline suggestions during development

### WebStorm
- Primary IDE for all development
- TypeScript refactoring, debugging, project navigation
- Running Vite dev server

## AI-Powered Workflow Story (Bonus Prize)

Our team used Junie (JetBrains' AI coding agent) throughout development to dramatically accelerate the build process:

1. **Component scaffolding**: Described the Heatmap, OperatorProfile, and ScoutingReport components in natural language; Junie generated the initial React structure with TypeScript props and state management.

2. **TypeScript interfaces**: Junie auto-completed the `PlayerStats`, `UtilityEvent`, and `TeamScout` interfaces based on the sample data structure, ensuring type safety across all components.

3. **Analytics service**: Junie generated the `computeUtilitySummary` function with proper aggregation logic, site-level breakdowns, and player statistics — code that would have taken 2-3 hours to write manually.

4. **CSS styling**: Junie suggested VALORANT-themed color schemes, responsive breakpoints, and scrollbar styling that matched the game's aesthetic.

5. **Debugging**: When SVG heatmap coordinates weren't mapping correctly to the map overlay, Junie helped identify the aspect ratio issue and suggested the fix.

This allowed a single developer to build a complete, polished scouting tool in 7 days instead of 2-3 weeks. The AI workflow was integrated directly into WebStorm via Junie, keeping context local and secure.

## Is this project new?
Yes — created specifically for this hackathon.

## Demo Video
(To be recorded: 3-minute walkthrough showing heatmap filtering, operator profiles, scouting reports, and head-to-head comparison)

## Additional Notes
- Built by a single developer with AI assistance via JetBrains tools
- All code is original and open-source (MIT License)
- Sample data represents real pro team patterns (Sentinels, NRG, Paper Rex)
- GRID esports data API integration is the planned next step for production use
