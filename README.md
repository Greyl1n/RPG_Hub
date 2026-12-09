# RPG Hub

A lightweight, **offline-first**, **zero-tracking** web portal for launching and switching between independent tabletop RPG character managers and Gamemaster tools from one unified interface.

> [!NOTE]
> **100% Independent Architecture:** Every RPG application remains completely self-contained in its own subfolder with zero code coupling to the Hub. You can develop, version, build, or run any app on its own without touching the Hub.

---

## Included Applications

| Application | Tabletop System | Role | Entry Point |
| :--- | :--- | :--- | :--- |
| **Cyberpunk RED** (`v5.5.0`) | Cyberpunk RED | Player & GM | `Cyberpunk_Character_v5/index.html` |
| **Dragonbane** | Dragonbane (*Drakar och Demoner*) | Player | `Dragonbane/dragonbane_app.html` |
| **Dune: Imperium** | Dune: Adventures in the Imperium (2d20) | Player & GM | `Dune_RPG/index.html` |
| **Rolemaster Unified** (`v1.5`) | Rolemaster Unified (RMU) | Player | `RMU_NEW_v1/index.html` |
| **RuneQuest: Glorantha** | RuneQuest: Roleplaying in Glorantha | Player & GM | `RQG/runequest_app.html` |
| **RuneQuest: NPC Studio** | RuneQuest: Roleplaying in Glorantha | GM / NPC | `RQG/runequest_npc_app.html` |

---

## Features

- **Unified App Launcher** — Browse all tabletop apps in a responsive card grid with instant search (`/` shortcut), category filters (`All Apps`, `Fantasy`, `Sci-Fi`, `GM Tools`, `Favorites`), and a `Recently Opened` quick-jump bar.
- **Integrated Workspace** — Launch any app directly inside the Hub with a compact top navigation bar:
  - **Quick Switcher** dropdown to jump between RPG systems without returning to the home screen
  - **Hide Bar (`▲`)** mode for distraction-free fullscreen play (with a floating corner button to restore)
  - **Open in New Tab (`↗`)** to launch the app's raw standalone HTML directly
- **Shareable Deep Links** — URL hash routing (`#app=cyberpunk-red`, `#app=dragonbane`, `#app=dune-rpg`, `#app=rmu`, `#app=rqg-adventurer`, `#app=rqg-npc`) supports bookmarking, page reloads, and browser Back/Forward navigation.
- **Light & Dark Themes** — Saved locally in `localStorage`.
- **Zero Dependencies & Offline-Ready** — Pure HTML, CSS, and vanilla JavaScript. No external fonts, no CDNs, no frameworks, and no backend server required.

---

## Project Structure

```text
RPG_Hub/
├── index.html                 # Hub landing page & integrated app workspace
├── hub.css                    # Hub styling (dark & light themes)
├── hub.js                     # Launcher logic, filters, hash routing, local preferences
├── apps.js                    # Declarative registry of independent apps
├── build_site.py              # Exports a clean static web bundle into ./site_dist/
├── .nojekyll                  # Disables Jekyll processing on GitHub Pages
├── Cyberpunk_Character_v5/    # Independent app folder
├── Dragonbane/                # Independent app folder
├── Dune_RPG/                  # Independent app folder
├── RMU_NEW_v1/                # Independent app folder
└── RQG/                       # Independent app folder (PC + NPC apps)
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

Use the included zero-dependency export script to assemble a clean, lightweight static site (~6.75 MB total):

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
