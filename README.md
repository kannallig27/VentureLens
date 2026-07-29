# VentureLens — AI Startup Evaluation & Investor Scorecard Platform

VentureLens is an investor-grade startup evaluation dashboard that analyzes business concepts, computes multi-dimensional scorecards across 8 key venture vectors, and delivers actionable strategic insights (Strengths, Risks, ICP Customer Segments, Revenue Models, and Smallest Viable MVP Scope).

---

## Key Features

- **8-Dimension Investor Scorecard Grid**:
  - Market Opportunity, Customer Pain, Competition, Technical Complexity, Monetization, Go-to-Market, Founder Advantage, and Overall Viability.
  - Color-coded badges (Emerald, Cyan, Amber, Coral) with expandable VC recommendations.
- **Interactive Venture Radar Matrix**:
  - Custom 8-axis SVG radar chart with Seed benchmark overlay toggle.
- **Pitch Deck Document Parser (PDF & PPTX)**:
  - Upload founder pitch decks (`.pdf` or `.pptx`); automatically extracts Startup Name, Pitch, Problem, Solution, Team, and TAM.
- **Spreadsheet / CSV / Excel Batch Importer**:
  - Supports single-tab CSV files, multi-tab Excel (`.xlsx`) workbooks, and pasted cell rows with batch evaluation capability.
- **Strategic Execution Roadmap**:
  - Top Strengths, Risk Matrix & Founder Mitigations, Ideal Customer Profiles (ICP), Revenue Models & Unit Economics, 30-Day MVP Scope Blueprint, and 10-Slide Pitch Deck Builder.
- **Export & Library**:
  - Save evaluations to browser storage, compare startup concepts side-by-side, print executive PDF reports, copy Markdown summaries, or export raw JSON.
- **Dual AI Engine**:
  - Direct integration with Google Gemini API (`gemini-2.5-flash`) with high-fidelity built-in offline evaluation fallback engine.

---

## Tech Stack

- **Frontend**: React (Vite SPAs)
- **Styling**: Modern Vanilla CSS Design System with dark glassmorphism and CSS variables
- **Parsing**: `pdfjs-dist` (PDF parsing), `jszip` (PPTX parsing), `xlsx` (Excel workbook parsing)
- **Icons & Visuals**: `lucide-react`, `canvas-confetti`

---

## Getting Started

### Prerequisites
- Node.js (v18+) & npm

### Installation & Local Run

```bash
# Clone the repository
git clone https://github.com/YOUR_USERNAME/VentureLens.git

# Navigate to project directory
cd VentureLens

# Install dependencies
npm install

# Start local dev server
npm run dev
```

Open **`http://localhost:5173/`** in your browser.

---

## Project Structure

```
VentureLens/
├── src/
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── StartupForm.jsx
│   │   ├── ScoreDashboard.jsx
│   │   ├── RadarChart.jsx
│   │   ├── DeepInsightsSection.jsx
│   │   ├── PitchDeckUploadModal.jsx
│   │   ├── SpreadsheetImportModal.jsx
│   │   ├── ComparisonDrawer.jsx
│   │   ├── ApiKeyModal.jsx
│   │   └── ExportModal.jsx
│   ├── services/
│   │   └── aiEvaluator.js
│   ├── utils/
│   │   ├── csvParser.js
│   │   ├── excelParser.js
│   │   └── pitchDeckParser.js
│   ├── data/
│   │   └── presetStartups.js
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── index.html
├── package.json
└── vite.config.js
```

---

## License

MIT License. Built for hackathon / evaluation submission.
