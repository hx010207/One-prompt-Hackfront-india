# Developer Intelligence Analytics Dashboard

A senior talent-intelligence developer analytics product built to analyze GitHub engineering activity and Where U Elevate hackathon performance data for candidate shortlisting and scoring.

## Overview
This platform provides an objective, empirical 5-dimensional evaluation of software engineers across:
1. **Technical Depth (0–100):** Stack breadth & production readiness (% repos with tests, CI, README).
2. **Consistency (0–100):** Streak recency, monthly commit steadiness (low CV), PR merge cadence.
3. **Collaboration (0–100):** Relative PR review ranking, external contributions, issue response speed.
4. **Competition Performance (0–100):** Hackathon volume, win rate & podium finishes, judge scores, submission speed.
5. **Growth Trajectory (0–100):** Age-contextualized velocity trend, stack expansion proxy, annual output.

## Features & Dashboards
- **Cohort Score Matrix:** Comprehensive table of all 15 developers scored 0–100 across 5 dimensions.
- **Skill Map Cards (30s Scan Standard):** Standardized format covering *What They Build*, *How They Work*, and *Pressure Performance*.
- **Role Shortlist Engine:** Algorithmic ranking for 3 role briefs:
  - **Senior Backend Engineer**
  - **AI Research Engineer**
  - **Hackathon-Ready Founding Engineer**
- **Talent Intelligence Insights:** Surfacing non-obvious engineering behavioral patterns from empirical data.

## Getting Started
To view the interactive dashboard locally, open `index.html` in any web browser.

```bash
# Clone the repository
git clone https://github.com/hx010207/One-prompt-Hackfront-india.git
cd One-prompt-Hackfront-india

# Open index.html in your browser
```

## Architecture
- `index.html` — Main dashboard layout and user interface.
- `styles.css` — Modern glassmorphism theme stylesheet.
- `app.js` — Client-side analytics, scoring calculations, and dynamic tables.
- `score_cohort.py` — Python reference implementation of scoring formulas.
- `role_rankings.py` — Python script for role shortlist rankings.
