# RPG Hub

A lightweight, **offline-first**, **zero-tracking** web portal for launching and switching between independent tabletop RPG character managers and Gamemaster tools from one unified interface.

> [!NOTE]
> **100% Independent Architecture:** Every RPG application remains completely self-contained in its own subfolder with zero code coupling to the Hub. You can develop, version, build, or run any app on its own without touching the Hub.

---

## Included Applications

### Character Managers (7 Apps)

| Application | Tabletop System | Role | Entry Point |
| :--- | :--- | :--- | :--- |
| **Cyberpunk RED** (`v5.5.0`) | Cyberpunk RED | Player & GM | `Cyberpunk_Character_v5/index.html` |
| **Dragonbane** (`v1.0.1`) | Dragonbane (*Drakar och Demoner*) | Player | `Dragonbane/dragonbane_app.html` |
| **Dune: Imperium** (`v1.0.1`) | Dune: Adventures in the Imperium (2d20) | Player & GM | `Dune_RPG/index.html` |
| **Rolemaster Unified** (`v1.5.0`) | Rolemaster Unified (RMU) | Player | `RMU_NEW_v1/index.html` |
| **RuneQuest: Glorantha** (`v1.0.1`) | RuneQuest: Roleplaying in Glorantha | Player & GM | `RQG/runequest_app.html` |
| **Pathfinder 2nd Edition** (`v1.0.2`) | Pathfinder 2e | Player | `Pathfinder_2/pathfinder2e_app.html` |
| **Dungeons & Dragons 5e** (`v1.0.1`) | D&D 5th Edition | Player | `DnD_5ed/dnd5e_app.html` |

### Game Master Section — NPC Studios (7 Apps)

| Application | Tabletop System | Entry Point |
| :--- | :--- | :--- |
| **RuneQuest: NPC Studio** (`v1.0.1`) | RuneQuest: Glorantha | `RQG/runequest_npc_app.html` |
| **Dragonbane: NPC Studio** (`v1.0.1`) | Dragonbane (*Drakar och Demoner*) | `Dragonbane/dragonbane_npc_app.html` |
| **D&D 5e: NPC Studio** (`v1.0.1`) | D&D 5th Edition | `DnD_5ed/dnd5e_npc_app.html` |
| **Pathfinder 2e: NPC Studio** (`v1.0.1`) | Pathfinder 2e | `Pathfinder_2/pathfinder2e_npc_app.html` |
| **Cyberpunk RED: NPC Studio** (`v1.0.1`) | Cyberpunk RED | `Cyberpunk_Character_v5/cyberpunk_npc_app.html` |
| **Dune: NPC Studio** (`v1.0.1`) | Dune: Adventures in the Imperium (2d20) | `Dune_RPG/dune_npc_app.html` |
| **RMU: NPC Studio** (`v1.0.1`) | Rolemaster Unified (RMU) | `RMU_NEW_v1/rmu_npc_app.html` |

---

## Features

- **Organized Two-Section Launcher** — Dedicated **Character Managers** (7 apps) and **Game Master Section** (7 standalone NPC Studios) with instant search (`/` shortcut), category filters (`All Apps`, `Character Managers`, `GM Section`, `Fantasy`, `Sci-Fi`, `★ Favorites`), and a `Recently Opened` quick-jump bar.
- **Integrated Workspace** — Launch any app directly inside the Hub with a compact top navigation bar:
  - **Grouped Quick Switcher** dropdown (`Character Managers` & `Game Master Section`) to jump between systems without returning to the home screen
  - **Hide Bar (`▲`)** mode for distraction-free fullscreen play (with a floating corner button to restore)
  - **Open in New Tab (`↗`)** to launch the app's raw standalone HTML directly
- **Consistent Startup Welcome Popups** — Every Character Manager and NPC Studio opens with a themed welcome overview modal summarizing its key features and version.
- **Custom Visual Branding, Backgrounds & Themes** — Includes a custom obsidian-and-gold Hub background (`assets/hub-bg.jpg`), gilded d20 crest icon (`assets/hub-icon.png` + `favicon.ico`), custom atmospheric backgrounds and self-contained SVG favicons for **all 14 individual apps**, and full **Light & Dark Mode toggles** across the Hub and every app (keeping vivid backgrounds visible in both themes, saved locally in `localStorage`).
- **Shareable Deep Links** — URL hash routing (e.g. `#app=cyberpunk-red`, `#app=dragonbane-npc`, `#app=dnd5e-npc`, `#app=pathfinder-2e`, `#app=rmu-npc`) supports bookmarking, page reloads, and browser Back/Forward navigation.
- **Zero Dependencies & Offline-Ready** — Pure HTML, CSS, and vanilla JavaScript. No external fonts, no CDNs, no frameworks, and no backend server required.

---

## Project Structure

```text
RPG_Hub/
├── index.html                 # Hub landing page & integrated app workspace
├── hub.css                    # Hub styling (dark & light themes + background)
├── hub.js                     # Launcher logic, filters, hash routing, local preferences
├── apps.js                    # Declarative registry of all 14 independent apps
├── favicon.ico                # Multi-size browser favicon
├── assets/
│   ├── hub-bg.jpg             # Custom atmospheric Hub background
│   └── hub-icon.png           # Custom gilded d20 crest Hub icon
├── build_site.py              # Exports a clean static web bundle into ./site_dist/
├── .nojekyll                  # Disables Jekyll processing on GitHub Pages
├── Cyberpunk_Character_v5/    # Independent app folder (PC + NPC Studio)
├── DnD_5ed/                   # Independent app folder (PC + NPC Studio)
├── Dragonbane/                # Independent app folder (PC + NPC Studio)
├── Dune_RPG/                  # Independent app folder (PC + NPC Studio)
├── Pathfinder_2/              # Independent app folder (PC + NPC Studio)
├── RMU_NEW_v1/                # Independent app folder (PC + NPC Studio)
└── RQG/                       # Independent app folder (PC + NPC Studio)
```

---

## Quick Start

### Option 1: Open Directly Offline
Double-click `index.html` in your file explorer to run the Hub and all apps directly in any modern browser — no server or installation required.

### Option 2: Run with a Local Web Server
Running over localhost is recommended during development and mirrors how the Hub behaves when hosted as a website:

```bash
python -m http.server 8080
```

Then open `http://localhost:8080` in your browser.

---

## Adding or Updating an App

Because each app is isolated, adding a new tool takes two steps:

1. Develop or place your independent app in its own subfolder inside `RPG_Hub/` (for example, `My_RPG_App/index.html`).
2. Add an entry to `window.RPG_HUB_APPS` in `apps.js`:

```js
{
  id: "my-rpg",
  section: "player", // "player" | "gm"
  name: "My RPG App",
  subtitle: "Character Sheet & Dice Roller",
  system: "My RPG System",
  version: "v1.0",
  path: "My_RPG_App/index.html",
  genre: "Fantasy", // "Fantasy" | "Sci-Fi"
  roles: ["Player", "GM"],
  accent: "#3b82f6",
  accentSecondary: "#06b6d4",
  icon: "default",
  description: "Short description shown on the Hub launcher card.",
  highlights: ["Character Sheet", "Offline Ready"],
  deploy: {
    folder: "My_RPG_App",
    include: ["index.html"] // Files/folders to copy when building site_dist/
  }
}
```

---

## Deploying as a Website (GitHub Pages / Static Hosting)

Individual app folders often contain development artifacts (`node_modules/`, build sources, PDFs, or `.apk` packages) that should not be published to a public website.

Use the included zero-dependency export script to assemble a clean, lightweight static site (~10.17 MB total across all 14 apps, backgrounds, icons, and Hub assets):

```bash
python build_site.py
```

This creates `site_dist/` containing only the Hub files and each app's runtime web assets defined in `apps.js`.

### Preview the Exported Site Locally
```bash
python -m http.server 8080 --directory site_dist
```

### Deploy to GitHub Pages
- **Manual / Branch Deploy:** Push the contents of `site_dist/` to your `gh-pages` branch, then enable **Settings → Pages → Deploy from a branch (`gh-pages`)**.
- **Static Hosts (Netlify / Cloudflare Pages / Vercel):** Drag-and-drop or point the publish directory to `site_dist/`.

> [!TIP]
> If you keep your source repository on GitHub, consider adding `site_dist/`, `**/node_modules/`, `**/*.pdf`, and `**/*.apk` to your `.gitignore` so the repository stays lean and avoids committing copyrighted rulebook PDFs or build caches.

---

## Privacy & Security

- **Zero Telemetry:** No analytics, tracking pixels, external requests, or third-party CDNs.
- **Local-First Storage:** Favorites, recently opened apps, theme selection, and all character data remain strictly in your browser's local storage.
- **Strict Path Validation:** `hub.js` only loads apps registered in `apps.js` whose paths pass relative local `.html` validation (blocking external URLs, protocol injection, and path traversal).
