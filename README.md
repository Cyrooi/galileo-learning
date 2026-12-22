# Galileo GDS Complete Reference Guide

A comprehensive, interactive learning platform for Galileo GDS (Global Distribution System) commands. Features a web-based terminal simulator, pre-generated reference documents (PDF & PPTX), and generators to create your own customized materials.

## 🌟 Features

### Web Application (`/web`)
- **Interactive Terminal Simulator** - Practice 25+ Galileo commands with realistic responses
- **Guided Demo Scenarios** - 5 step-by-step booking walkthroughs
- **PWA Support** - Installable, works offline
- **Responsive Design** - Works on desktop, tablet, and mobile
- **Keyboard Shortcuts** - `Ctrl+K` to focus terminal, `Escape` to close sidebar

### Reference Documents (`/assets`)
- **PDF Guide** (`Galileo_GDS_Complete_Reference_Guide.pdf`) - 14-section comprehensive reference
- **PowerPoint** (`Galileo_GDS_Complete_Reference.pptx`) - 32-slide presentation for training

### Document Generators (`/docs`)
- **PDF Generator** (`galileo_learning_pdf.py`) - Python script using reportlab
- **PPTX Generator** (`galileo_learning_pptx.js`) - Node.js script using pptxgenjs

## 🚀 Quick Start

### Web Application

```bash
# Option 1: Python (built-in)
cd web
python -m http.server 8000

# Option 2: Node.js
npx serve web

# Option 3: PHP
php -S localhost:8000 -t web
```

Then open `http://localhost:8000`

### Run Tests

```bash
# Install test dependencies
npm run test:install

# Start the web server in one terminal
npm start

# Run tests in another terminal
npm test
```

### Generate Documents

```bash
# Generate PPTX (requires Node.js)
npm run build:pptx

# Generate PDF (requires Python + reportlab)
pip install reportlab
npm run build:pdf
```

## 📋 Supported Galileo Commands

### Availability
| Command | Description |
|---------|-------------|
| `AV/LON-NYC/15DEC` | Basic availability search |
| `AV/LHR-JFK/15DEC/A-BA/C-C` | With airline/class filter |

### Fares
| Command | Description |
|---------|-------------|
| `FQ/LON-NYC` | Fare quote for city pair |
| `FD` | Fare display for last search |
| `FR/YRTEE` | Fare rules for fare basis |
| `FP` | Fare pricing for PNR |

### PNR (Passenger Name Record)
| Command | Description |
|---------|-------------|
| `NM/SMITH/JOHN MR` | Add name to PNR |
| `AP/LON1234567` | Add phone to PNR |
| `TK/TL-10DEC/1700` | Add ticketing time limit |
| `RF/JOHN SMITH` | Add received from |
| `SS/1/Y` | Sell segment |
| `ET` | End transaction |
| `*R` | Redisplay PNR |

### Ticketing
| Command | Description |
|---------|-------------|
| `TKT/ET` | Issue e-ticket |
| `TVT/TKT` | Void ticket |
| `TRF/TKT` | Refund ticket |

### Queue Management
| Command | Description |
|---------|-------------|
| `QT` | Queue count |
| `QN/0` | Move to queue 0 |
| `QE/1` | Place PNR on queue |
| `QR` | Remove from queue |

### Hotel
| Command | Description |
|---------|-------------|
| `HA/LON/15DEC/3` | Hotel availability |
| `HS/1/DBL/STD` | Hotel sell |

### Car Rental
| Command | Description |
|---------|-------------|
| `CA/LON/15DEC-1000/18DEC-1000` | Car availability |
| `CS/1/FCAR/STD` | Car sell |

### Codes
| Command | Description |
|---------|-------------|
| `DN/BA` | Decode airline code |
| `EM/AMERICAN` | Encode airline name |
| `DN/LON` | Decode city code |

### Security & System
| Command | Description |
|---------|-------------|
| `SI/JOHN/AGENT123` | Sign in agent |
| `SO` | Sign out agent |
| `HELP` | Help command |
| `*V` | Version info |
| `*T` | Time/date |
| `*C` / `CL` | Clear screen |

## 🎮 Guided Demo Scenarios

1. **Round Trip** - Basic NYC-LAX round-trip booking
2. **Multi-City** - NYC-LAX-LHR open-jaw itinerary
3. **Family Booking** - 2 adults + 2 children with seats
4. **Package** - Flight + hotel + car bundle
5. **Schedule Change** - Handling flight disruptions

Click "Run Demo" on any scenario card for a guided walkthrough.

## 📁 Project Structure

```
galileo-learning/
├── web/                    # Web application (PWA)
│   ├── index.html         # Main app (self-contained)
│   ├── manifest.json      # PWA manifest
│   ├── sw.js             # Service worker
│   └── README.md         # Web-specific docs
├── assets/                # Pre-generated documents
│   ├── Galileo_GDS_Complete_Reference.pptx
│   └── Galileo_GDS_Complete_Reference_Guide.pdf
├── docs/                  # Document generators
│   ├── galileo_learning_pptx.js
│   └── galileo_learning_pdf.py
├── tests/                 # Automated test suite
│   └── test-galileo-commands.js
├── package.json           # Node.js config
└── README.md             # This file
```

## 🌐 Deployment

### GitHub Pages
```bash
# Using gh-pages package
npm run deploy

# Or manually: push web/ folder to GitHub, enable Pages in Settings
```

### Netlify
Drag the `web` folder to [Netlify Drop](https://app.netlify.com/drop)

### Vercel
```bash
npx vercel deploy web
```

### Cloudflare Pages
Connect Git repo, output directory: `web`

### Firebase Hosting
```bash
firebase init hosting
# Select web as public directory
firebase deploy
```

## 🛠️ Customization

### Adding New Commands
Edit the `responses` object in `web/index.html`:
```javascript
const responses = {
  'YOUR_COMMAND': 'YOUR SIMULATED RESPONSE',
  // ...
};
```

### Adding Demo Scenarios
Add to the `scenarios` object in `web/index.html`:
```javascript
const scenarios = {
  'your-scenario': [
    { cmd: 'COMMAND', delay: 500 },
    // ...
  ],
};
```

### Styling
CSS variables in `web/index.html`:
- `--navy`: Primary dark color
- `--orange`: Accent color
- `--blue`, `--green`, `--red`: Semantic colors

## 📦 Dependencies

### Web App
- Zero dependencies - single self-contained HTML file

### PPTX Generator
```bash
npm install pptxgenjs
```

### PDF Generator
```bash
pip install reportlab
```

### Testing
```bash
npm install playwright
npx playwright install chromium
```

## 🧪 Testing

The test suite verifies:
- All 25+ Galileo commands produce valid responses
- 5 guided demo scenarios execute correctly
- Keyboard shortcuts work (`Ctrl+K`, `Escape`)
- PWA features (manifest, service worker, theme color)

Run with: `npm test` (requires web server running on port 8000)

## 📚 Educational Use

This project is designed for:
- Travel agency training programs
- GDS certification preparation
- Self-paced Galileo learning
- Classroom demonstrations

## ⚠️ Disclaimer

Educational reference material. Not affiliated with Travelport/Galileo. Simulated responses are for learning purposes only and may not reflect actual GDS behavior.

## 🤝 Contributing

1. Fork the repository
2. Add commands/scenarios to `web/index.html`
3. Submit a pull request

## 📄 License

MIT License - Educational use encouraged.

---

**Built for Travel Agency Training** ✈️