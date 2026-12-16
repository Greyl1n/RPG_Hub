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
    section: "player",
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
      include: ["index.html", "favicon.ico", "bg_cyberpunk.jpg"]
    }
  },
  {
    id: "dragonbane",
    section: "player",
    name: "Dragonbane",
    subtitle: "Character Manager & Generator",
    system: "Drakar och Demoner",
    version: "v1.0.1",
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
      include: ["dragonbane_app.html", "bg_dragonbane.jpg"]
    }
  },
  {
    id: "dune-rpg",
    section: "player",
    name: "Dune: Imperium",
    subtitle: "Adventures in the Imperium (2d20)",
    system: "Dune 2d20",
    version: "v1.0.1",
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
    section: "player",
    name: "Rolemaster Unified",
    subtitle: "RMU Character Manager",
    system: "Rolemaster Unified",
    version: "v1.5.0",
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
      include: ["index.html", "css", "js", "db", "bg_rmu.jpg"]
    }
  },
  {
    id: "rqg-adventurer",
    section: "player",
    name: "RuneQuest: Glorantha",
    subtitle: "Adventurer Companion & Campaign Manager",
    system: "RuneQuest Glorantha",
    version: "v1.0.1",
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
      include: ["runequest_app.html", "bg_rqg.jpg"]
    }
  },
  {
    id: "rqg-npc",
    section: "gm",
    name: "RuneQuest: NPC Studio",
    subtitle: "Standalone NPC Generator & Sheet",
    system: "RuneQuest Glorantha",
    version: "v1.0.1",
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
  },
  {
    id: "dragonbane-npc",
    section: "gm",
    name: "Dragonbane: NPC Studio",
    subtitle: "Standalone NPC Generator & Combat Tracker",
    system: "Drakar och Demoner",
    version: "v1.0.1",
    path: "Dragonbane/dragonbane_npc_app.html",
    genre: "Fantasy",
    roles: ["GM"],
    accent: "#059669",
    accentSecondary: "#f59e0b",
    icon: "dragonbane",
    description:
      "Fast Gamemaster NPC creator for Dragonbane with 8 Kin (including Goblin & Orc), 10 Professions, 4 Power Tiers, d20 Boon/Bane roller, HP/WP & Conditions tracker, and local roster.",
    highlights: ["8 Quick Archetypes", "d20 Dragon/Demon Roller", "HP/WP & Conditions", "Printable Stat Block"],
    deploy: {
      folder: "Dragonbane",
      include: ["dragonbane_npc_app.html"]
    }
  },
  {
    id: "dnd5e-npc",
    section: "gm",
    name: "D&D 5e: NPC Studio",
    subtitle: "5e Stat Block Generator & Encounter Tracker",
    system: "D&D 5th Edition",
    version: "v1.0.1",
    path: "DnD_5ed/dnd5e_npc_app.html",
    genre: "Fantasy",
    roles: ["GM"],
    accent: "#b91c1c",
    accentSecondary: "#d4a853",
    icon: "dnd5e",
    description:
      "Fast 5e DM NPC & Stat Block Creator with CR 0–12 scaling, 10 Quick Archetypes, Advantage/Disadvantage d20 roller, HP/Temp HP & Conditions tracker, Spell Slots, and local roster.",
    highlights: ["CR 0–12 Auto-Scaling", "Adv/Disadv d20 Roller", "Spell Slots & Conditions", "Printable Stat Block"],
    deploy: {
      folder: "DnD_5ed",
      include: ["dnd5e_npc_app.html"]
    }
  },
  {
    id: "pathfinder2e-npc",
    section: "gm",
    name: "Pathfinder 2e: NPC Studio",
    subtitle: "PF2e Creature Builder • Weak/Elite • 3-Action MAP",
    system: "Pathfinder 2e",
    version: "v1.0.1",
    path: "Pathfinder_2/pathfinder2e_npc_app.html",
    genre: "Fantasy",
    roles: ["GM"],
    accent: "#9f1239",
    accentSecondary: "#d4a24c",
    icon: "pathfinder",
    description:
      "Fast Pathfinder 2e GM NPC Studio with Level -1 to 15 GMG scaling, live Weak/Normal/Elite adjustment toggle, 3-Action MAP Strike buttons, 4 Degrees of Success roller, and local roster.",
    highlights: ["Weak / Elite Toggle", "3-Action MAP Strikes", "4 Degrees Roller", "Level -1 to 15 GMG"],
    deploy: {
      folder: "Pathfinder_2",
      include: ["pathfinder2e_npc_app.html"]
    }
  },
  {
    id: "cyberpunk-npc",
    section: "gm",
    name: "Cyberpunk RED: NPC Studio",
    subtitle: "Mook, Lieutenant & Boss Generator • SP Ablation",
    system: "Cyberpunk RED",
    version: "v1.0.1",
    path: "Cyberpunk_Character_v5/cyberpunk_npc_app.html",
    genre: "Sci-Fi",
    roles: ["GM"],
    accent: "#ff2a6d",
    accentSecondary: "#05d9e8",
    icon: "cyberpunk",
    description:
      "Fast Night City GM NPC Studio with Mook/Lieutenant/Mini-Boss/Boss tiers, 10 Quick Archetypes, exploding 1d10 roller, Critical Injury damage detection, Head/Body SP ablation, and local roster.",
    highlights: ["4 Threat Tiers", "Exploding 1d10 & Crit Injury", "Head/Body SP Ablation", "Death Save Tracker"],
    deploy: {
      folder: "Cyberpunk_Character_v5",
      include: ["cyberpunk_npc_app.html", "bg_cyberpunk.jpg"]
    }
  },
  {
    id: "dune-npc",
    section: "gm",
    name: "Dune: NPC Studio",
    subtitle: "2d20 Supporting & Major NPC Generator",
    system: "Dune 2d20",
    version: "v1.0.1",
    path: "Dune_RPG/dune_npc_app.html",
    genre: "Sci-Fi",
    roles: ["GM"],
    accent: "#d97706",
    accentSecondary: "#38bdf8",
    icon: "dune",
    description:
      "Fast Gamemaster NPC Studio for Dune: Adventures in the Imperium with Minor/Notable/Major tiers, 10 Imperium Archetypes, 2d20 Skill+Drive pool roller with Focus crits & Complications, Assets, and local roster.",
    highlights: ["2d20 Pool Roller", "10 Imperium Archetypes", "Drives, Focuses & Assets", "Conflict Traits Tracker"],
    deploy: {
      folder: "Dune_RPG",
      include: ["dune_npc_app.html", "assets/background.jpg"]
    }
  },
  {
    id: "rmu-npc",
    section: "gm",
    name: "RMU: NPC Studio",
    subtitle: "Rolemaster Unified NPC Generator • Open-Ended d100",
    system: "Rolemaster Unified",
    version: "v1.0.1",
    path: "RMU_NEW_v1/rmu_npc_app.html",
    genre: "Fantasy",
    roles: ["GM"],
    accent: "#4f46e5",
    accentSecondary: "#eab308",
    icon: "rmu",
    description:
      "Fast Gamemaster NPC Studio for Rolemaster Unified with Levels 1–20, 10 Quick Archetypes, Open-Ended d100 roller, OB/DB/AT & Resistance Rolls, Bleeding/Stun round tracker, and local roster.",
    highlights: ["Open-Ended d100 Roller", "Bleed & Stun Round Tick", "10 RMU Stats & RRs", "Levels 1–20 Scaling"],
    deploy: {
      folder: "RMU_NEW_v1",
      include: ["rmu_npc_app.html"]
    }
  },
  {
    id: "pathfinder-2e",
    section: "player",
    name: "Pathfinder 2nd Edition",
    subtitle: "Character Manager & Builder (CRB + APG)",
    system: "Pathfinder 2e",
    version: "v1.0.2",
    path: "Pathfinder_2/pathfinder2e_app.html",
    genre: "Fantasy",
    roles: ["Player"],
    accent: "#b5242b",
    accentSecondary: "#d4a24c",
    icon: "pathfinder",
    description:
      "Full Pathfinder 2e Character Builder & Interactive Sheet covering 11 Ancestries, 7 Versatile Heritages, 46 Backgrounds, and 16 Classes from the Core Rulebook & Advanced Player's Guide.",
    highlights: ["7-Step PF2e Builder", "16 Classes (CRB+APG)", "4 Degrees Dice Roller", "Offline Ready"],
    deploy: {
      folder: "Pathfinder_2",
      include: ["pathfinder2e_app.html", "bg_pathfinder2e.jpg"]
    }
  },
  {
    id: "dnd-5e",
    section: "player",
    name: "Dungeons & Dragons 5e",
    subtitle: "Character Manager & Builder (PHB + DMG)",
    system: "D&D 5th Edition",
    version: "v1.0.1",
    path: "DnD_5ed/dnd5e_app.html",
    genre: "Fantasy",
    roles: ["Player"],
    accent: "#c53030",
    accentSecondary: "#d4a853",
    icon: "dnd5e",
    description:
      "Full D&D 5th Edition Character Builder & Interactive Sheet covering 10 Races, 12 Classes (Lvl 1-20), all PHB Subclasses (+ DMG Death Domain & Oathbreaker), 13 Backgrounds, 42 Feats, and Spellbook.",
    highlights: ["7-Step 5e Wizard", "12 Classes (PHB+DMG)", "Spellbook & Rest Auto", "Offline Ready"],
    deploy: {
      folder: "DnD_5ed",
      include: ["dnd5e_app.html", "bg_dnd5e.jpg"]
    }
  }
];
