# Galileo GDS Complete Reference Guide - Web Version

A comprehensive, interactive web-based reference for Galileo GDS commands with a built-in terminal simulator.

## Features

- 📚 **Complete Reference** - All Galileo commands organized in 14 sections
- 🖥️ **Interactive Terminal** - Practice commands with realistic simulated responses
- 🎮 **Guided Demos** - 5 step-by-step booking scenarios (round-trip, multi-city, family, package, schedule change)
- 📱 **PWA Support** - Installable, works offline
- 🎨 **Responsive Design** - Works on desktop, tablet, and mobile
- ♿ **Accessible** - Semantic HTML, keyboard navigation, ARIA labels

## Quick Start

### Local Development

```bash
# Using Python (built-in)
cd galileo-web
python -m http.server 8000

# Using Node.js
npx serve .

# Using PHP
php -S localhost:8000
```

Then open `http://localhost:8000`

### Deploy to Static Hosting

#### GitHub Pages
1. Push the `galileo-web` folder to a GitHub repository
2. Go to Settings → Pages
3. Select "Deploy from a branch" → `main` → `/ (root)`
4. Your site will be at `https://username.github.io/repo-name/`

#### Netlify
1. Drag the `galileo-web` folder to [Netlify Drop](https://app.netlify.com/drop)
2. Or connect your Git repo for auto-deploy

#### Vercel
```bash
npx vercel deploy galileo-web
```

#### Cloudflare Pages
1. Connect your Git repository
2. Build command: (none needed)
3. Output directory: `galileo-web`

#### Firebase Hosting
```bash
firebase init hosting
# Select galileo-web as public directory
firebase deploy
```

#### Surge.sh
```bash
npx surge galileo-web your-project.surge.sh
```

## Project Structure

```
galileo-web/
├── index.html      # Main application (self-contained)
├── manifest.json   # PWA manifest
├── sw.js          # Service worker for offline support
└── README.md      # This file
```

## Usage

### Terminal Simulator
- Type commands directly in the terminal input
- Press **Enter** to execute
- Use **quick command buttons** for common operations
- Click **"Run Demo"** on scenario cards for guided walkthroughs

### Supported Commands (25+)
- **Availability**: `AV/LON-NYC/15DEC`, `AV/LHR-JFK/15DEC/A-BA/C-C`
- **Fares**: `FQ/LON-NYC`, `FD`, `FR/YRTEE`, `FP`
- **PNR**: `NM/SMITH/JOHN MR`, `AP/LON1234567`, `TK/TL-10DEC/1700`, `RF/JOHN SMITH`, `SS/1/Y`, `ET`, `*R`
- **Ticketing**: `TKT/ET`, `TVT/TKT`, `TRF/TKT`
- **Queue**: `QT`, `QN/0`, `QE/1`, `QR`
- **Hotel**: `HA/LON/15DEC/3`, `HS/1/DBL/STD`
- **Car**: `CA/LON/15DEC-1000/18DEC-1000`, `CS/1/FCAR/STD`
- **Codes**: `DN/BA`, `EM/AMERICAN`, `DN/LON`
- **System**: `HELP`, `*V`, `*T`, `*C`, `CL`, `SO`

### Keyboard Shortcuts
- `Ctrl/Cmd + K` - Focus terminal input
- `Escape` - Close mobile sidebar
- `Enter` - Execute command in terminal

## Customization

### Adding New Commands
Edit the `responses` object in the `<script>` section of `index.html`:

```javascript
const responses = {
  'YOUR_COMMAND': 'YOUR SIMULATED RESPONSE',
  // ...
};
```

### Adding Demo Scenarios
Add to the `scenarios` object:

```javascript
const scenarios = {
  'your-scenario': [
    { cmd: 'COMMAND', delay: 500 },
    // ...
  ],
};
```

### Styling
CSS variables at the top of `index.html` control the theme:
- `--navy`: Primary dark color
- `--orange`: Accent color
- `--blue`, `--green`, `--red`: Semantic colors

## Browser Support

- Chrome 80+
- Firefox 75+
- Safari 13.1+
- Edge 80+

## Offline Usage

The service worker caches the app on first visit. Subsequent visits work fully offline.

## License

Educational reference material. Not affiliated with Travelport/Galileo.

## Contributing

1. Fork the repository
2. Add commands/scenarios to `index.html`
3. Submit a pull request

---

**Built for Travel Agency Training** ✈️