/**
 * RPG Hub — Independent App Registry
 *
 * Each app remains completely independent in its own subfolder.
 * To add a new app, drop its folder into RPG_Hub/ and add an entry here.
 * All paths MUST be relative paths within this directory.
 */
window.RPG_HUB_APPS = [
  {
    id: "cyberpunk-red",
    name: "Cyberpunk RED",
    subtitle: "Character Manager & GM Command Center",
    system: "Cyberpunk RED",
    version: "v5.5.0",
    path: "Cyberpunk_Character_v5/index.html",
    genre: "Sci-Fi",
    roles: ["Player", "GM"],
    accent: "#ff2a6d",
    accentSecondary: "#05d9e8",
    icon: "cyberpunk",
    description:
      "Full Character Creator & Manager paired with an interactive multi-sheet Game Master Command Center for Night City sessions.",
    highlights: ["Character Creator", "GM Command Center", "Cyberware & Gear", "Offline Ready"],
    deploy: {
      folder: "Cyberpunk_Character_v5",
      include: ["index.html", "favicon.ico"]
    }
  },
  {
    id: "dragonbane",
    name: "Dragonbane",
    subtitle: "Character Manager & Generator",
    system: "Drakar och Demoner",
    version: "Standalone",
    path: "Dragonbane/dragonbane_app.html",
    genre: "Fantasy",
    roles: ["Player"],
    accent: "#10b981",
    accentSecondary: "#f59e0b",
    icon: "dragonbane",
    description:
      "Interactive dark-fantasy character companion and generator for Dragonbane (Drakar och Demoner) with kin, professions, skills, and gear.",
    highlights: ["Character Generator", "Skills & Heroic Abilities", "Spells & Gear", "Offline Ready"],
    deploy: {
      folder: "Dragonbane",
      include: ["dragonbane_app.html"]
    }
  },
  {
    id: "dune-rpg",
    name: "Dune: Imperium",
    subtitle: "Adventures in the Imperium (2d20)",
    system: "Dune 2d20",
    version: "2d20",
    path: "Dune_RPG/index.html",
    genre: "Sci-Fi",
    roles: ["Player", "GM"],
    accent: "#d97706",
    accentSecondary: "#f59e0b",
    icon: "dune",
    description:
      "Rule-accurate 8-step Character Generator and Supporting NPC Creator for Modiphius' Dune: Adventures in the Imperium.",
    highlights: ["8-Step 2d20 Wizard", "Factions & Archetypes", "NPC Generator", "Rule Validation"],
    deploy: {
      folder: "Dune_RPG",
      include: ["index.html"]
    }
  },
  {
    id: "rmu",
    name: "Rolemaster Unified",
    subtitle: "RMU Character Manager",
    system: "Rolemaster Unified",
    version: "v1.5",
    path: "RMU_NEW_v1/index.html",
    genre: "Fantasy",
    roles: ["Player"],
    accent: "#6366f1",
    accentSecondary: "#eab308",
    icon: "rmu",
    description:
      "Complete RMU character sheet featuring 37 races, 22 professions, 171 spell lists, Table 4-2 spellcasting, and Table 5-1a ritual calculators.",
    highlights: ["37 Races & 22 Professions", "171 Spell Lists", "Spell & Ritual Calc", "JSON Export"],
    deploy: {
      folder: "RMU_NEW_v1",
      include: ["index.html", "css", "js", "db"]
    }
  },
  {
    id: "rqg-adventurer",
    name: "RuneQuest: Glorantha",
    subtitle: "Adventurer Companion & Campaign Manager",
    system: "RuneQuest Glorantha",
    version: "PC Suite",
    path: "RQG/runequest_app.html",
    genre: "Fantasy",
    roles: ["Player", "GM"],
    accent: "#dc2626",
    accentSecondary: "#d97706",
    icon: "rqg",
    description:
      "Full Player Character sheet, 6-step Adventurer Creation Wizard, Roster Manager, printable PC sheet, and integrated NPC tools.",
    highlights: ["6-Step Creation Wizard", "Runes & Passions", "Roster Manager", "Printable Sheet"],
    deploy: {
      folder: "RQG",
      include: ["runequest_app.html"]
    }
  },
  {
    id: "rqg-npc",
    name: "RuneQuest: NPC Studio",
    subtitle: "Standalone NPC Generator & Sheet",
    system: "RuneQuest Glorantha",
    version: "GM Tool",
    path: "RQG/runequest_npc_app.html",
    genre: "Fantasy",
    roles: ["GM"],
    accent: "#b45309",
    accentSecondary: "#ef4444",
    icon: "rqg-npc",
    description:
      "Dedicated lightweight Gamemaster tool focused on fast interactive NPC generation, stat blocks, and combat tracking in Glorantha.",
    highlights: ["Fast NPC Generator", "Interactive Stat Sheet", "GM Focused", "Lightweight"],
    deploy: {
      folder: "RQG",
      include: ["runequest_npc_app.html"]
    }
  }
];
