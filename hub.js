/**
 * RPG Hub — Controller
 * Local-first, zero-tracking launcher for independent tabletop RPG apps.
 */
(function () {
  "use strict";

  const STORAGE_KEYS = {
    theme: "rpg_hub_theme_v1",
    favorites: "rpg_hub_favorites_v1",
    recent: "rpg_hub_recent_v1"
  };

  const MAX_RECENT = 5;

  // Inline SVG icons (zero external dependencies)
  const ICONS = {
    cyberpunk:
      '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="4" width="16" height="16" rx="2"/><rect x="9" y="9" width="6" height="6"/><line x1="9" y1="1" x2="9" y2="4"/><line x1="15" y1="1" x2="15" y2="4"/><line x1="9" y1="20" x2="9" y2="23"/><line x1="15" y1="20" x2="15" y2="23"/><line x1="20" y1="9" x2="23" y2="9"/><line x1="20" y1="14" x2="23" y2="14"/><line x1="1" y1="9" x2="4" y2="9"/><line x1="1" y1="14" x2="4" y2="14"/></svg>',
    dragonbane:
      '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2L4 5v6c0 5.5 3.4 9.7 8 11 4.6-1.3 8-5.5 8-11V5l-8-3z"/><path d="M9 12l2 2 4-5"/></svg>',
    dune:
      '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="3.5"/><path d="M2 19c3-4 6-5 10-3s7 1 10-2"/><path d="M2 15c3-2.5 6-3 9-1.5"/></svg>',
    rmu:
      '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/><path d="M12 7v6"/><path d="M9 10h6"/></svg>',
    rqg:
      '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 3v18"/><path d="M7 8l5 4 5-4"/><path d="M7 16l5-4 5 4"/></svg>',
    "rqg-npc":
      '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>',
    pathfinder:
      '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/></svg>',
    dnd5e:
      '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2c2.5 3.5 6 6.5 6 11a6 6 0 1 1-12 0c0-2.4 1.1-4.5 2.5-6.2.2 1.8 1.2 2.8 2.2 3.2-.5-2.6.2-5.5 1.3-8z"/></svg>',
    default:
      '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 22 8.5 22 15.5 12 22 2 15.5 2 8.5 12 2"/></svg>'
  };

  /**
   * Validates that a configured app path is a safe local relative HTML path.
   * Prevents protocol injection (javascript:, data:, http:) and path traversal (..).
   */
  function isSafeRelativeHtmlPath(path) {
    if (typeof path !== "string") return false;
    const trimmed = path.trim();
    if (!trimmed || trimmed.startsWith("/") || trimmed.startsWith("\\")) return false;
    if (trimmed.includes("..") || trimmed.includes(":")) return false;
    return /^[A-Za-z0-9_\-./]+\.html$/i.test(trimmed);
  }

  const APPS = (Array.isArray(window.RPG_HUB_APPS) ? window.RPG_HUB_APPS : []).filter(
    (app) => app && typeof app.id === "string" && isSafeRelativeHtmlPath(app.path)
  );

  const APP_BY_ID = new Map(APPS.map((app) => [app.id, app]));

  // Safe localStorage helpers
  function readJsonStorage(key, fallback) {
    try {
      const raw = window.localStorage.getItem(key);
      if (!raw) return fallback;
      const parsed = JSON.parse(raw);
      return parsed ?? fallback;
    } catch {
      return fallback;
    }
  }

  function writeJsonStorage(key, value) {
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // Ignore quota / privacy mode storage errors gracefully
    }
  }

  // Application State
  const state = {
    filter: "all",
    search: "",
    activeAppId: null,
    favorites: new Set(
      (readJsonStorage(STORAGE_KEYS.favorites, []) || []).filter((id) => APP_BY_ID.has(id))
    ),
    recent: (readJsonStorage(STORAGE_KEYS.recent, []) || []).filter((id) => APP_BY_ID.has(id))
  };

  // DOM References
  const els = {
    hubView: document.getElementById("hubView"),
    workspaceView: document.getElementById("workspaceView"),
    workspaceBar: document.getElementById("workspaceBar"),
    expandBarBtn: document.getElementById("expandBarBtn"),
    collapseBarBtn: document.getElementById("collapseBarBtn"),
    backToHubBtn: document.getElementById("backToHubBtn"),
    reloadAppBtn: document.getElementById("reloadAppBtn"),
    openStandaloneLink: document.getElementById("openStandaloneLink"),
    appSwitcher: document.getElementById("appSwitcher"),
    wsAccentDot: document.getElementById("wsAccentDot"),
    appFrame: document.getElementById("appFrame"),
    frameLoader: document.getElementById("frameLoader"),
    frameLoaderText: document.getElementById("frameLoaderText"),
    playerSection: document.getElementById("playerSection"),
    playerGrid: document.getElementById("playerGrid"),
    playerCount: document.getElementById("playerCount"),
    gmSection: document.getElementById("gmSection"),
    gmGrid: document.getElementById("gmGrid"),
    gmCount: document.getElementById("gmCount"),
    appCount: document.getElementById("appCount"),
    emptyState: document.getElementById("emptyState"),
    resetFiltersBtn: document.getElementById("resetFiltersBtn"),
    searchInput: document.getElementById("searchInput"),
    filterPills: document.getElementById("filterPills"),
    recentSection: document.getElementById("recentSection"),
    recentList: document.getElementById("recentList"),
    clearRecentBtn: document.getElementById("clearRecentBtn"),
    themeToggleBtn: document.getElementById("themeToggleBtn"),
    themeIcon: document.getElementById("themeIcon")
  };

  // ==================== THEME ====================

  function applyTheme(theme) {
    const safeTheme = theme === "light" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", safeTheme);
    els.themeIcon.textContent = safeTheme === "light" ? "☾" : "☀";
    try {
      window.localStorage.setItem(STORAGE_KEYS.theme, safeTheme);
    } catch {
      // ignore
    }
  }

  function initTheme() {
    let saved = "dark";
    try {
      saved = window.localStorage.getItem(STORAGE_KEYS.theme) || "dark";
    } catch {
      saved = "dark";
    }
    applyTheme(saved);
  }

  // ==================== FAVORITES & RECENT ====================

  function toggleFavorite(appId) {
    if (!APP_BY_ID.has(appId)) return;
    if (state.favorites.has(appId)) {
      state.favorites.delete(appId);
    } else {
      state.favorites.add(appId);
    }
    writeJsonStorage(STORAGE_KEYS.favorites, Array.from(state.favorites));
    renderGrid();
  }

  function recordRecent(appId) {
    if (!APP_BY_ID.has(appId)) return;
    state.recent = [appId, ...state.recent.filter((id) => id !== appId)].slice(0, MAX_RECENT);
    writeJsonStorage(STORAGE_KEYS.recent, state.recent);
    renderRecent();
  }

  function clearRecent() {
    state.recent = [];
    writeJsonStorage(STORAGE_KEYS.recent, []);
    renderRecent();
  }

  function renderRecent() {
    els.recentList.replaceChildren();
    if (state.recent.length === 0) {
      els.recentSection.classList.add("hidden");
      return;
    }

    els.recentSection.classList.remove("hidden");
    state.recent.forEach((id) => {
      const app = APP_BY_ID.get(id);
      if (!app) return;
      const chip = document.createElement("button");
      chip.type = "button";
      chip.className = "recent-chip";
      chip.addEventListener("click", () => openApp(app.id));

      const dot = document.createElement("span");
      dot.className = "recent-dot";
      dot.style.background = app.accent || "#eab308";

      const label = document.createElement("span");
      label.textContent = app.name;

      chip.append(dot, label);
      els.recentList.appendChild(chip);
    });
  }

  // ==================== FILTERING & GRID ====================

  function getAppSection(app) {
    return app && app.section === "gm" ? "gm" : "player";
  }

  function getFilteredApps() {
    const q = state.search.trim().toLowerCase();
    return APPS.filter((app) => {
      const sec = getAppSection(app);
      if (state.filter === "favorites" && !state.favorites.has(app.id)) return false;
      if (state.filter === "section:player" && sec !== "player") return false;
      if (state.filter === "section:gm" && sec !== "gm") return false;
      if (
        state.filter !== "all" &&
        state.filter !== "favorites" &&
        !state.filter.startsWith("section:") &&
        app.genre !== state.filter
      ) {
        return false;
      }

      if (!q) return true;
      const haystack = [
        app.name,
        app.subtitle,
        app.system,
        app.genre,
        sec,
        app.description,
        ...(app.highlights || []),
        ...(app.roles || [])
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(q);
    });
  }

  function createAppCard(app) {
    const card = document.createElement("article");
    card.className = "app-card";
    card.style.setProperty("--card-accent", app.accent || "#eab308");
    card.style.setProperty("--card-accent-2", app.accentSecondary || app.accent || "#f59e0b");

    // Top row
    const top = document.createElement("div");
    top.className = "card-top";

    const identity = document.createElement("div");
    identity.className = "card-identity";

    const iconWrap = document.createElement("div");
    iconWrap.className = "card-icon";
    iconWrap.setAttribute("aria-hidden", "true");
    iconWrap.innerHTML = ICONS[app.icon] || ICONS.default;

    const titleGroup = document.createElement("div");
    titleGroup.className = "card-title-group";

    const title = document.createElement("h2");
    title.className = "card-title";
    title.textContent = app.name;

    const subtitle = document.createElement("p");
    subtitle.className = "card-subtitle";
    subtitle.textContent = app.subtitle || app.system || "";

    titleGroup.append(title, subtitle);
    identity.append(iconWrap, titleGroup);

    const topRight = document.createElement("div");
    topRight.className = "card-top-right";

    if (app.version) {
      const badge = document.createElement("span");
      badge.className = "version-badge";
      badge.textContent = app.version;
      topRight.appendChild(badge);
    }

    const isFav = state.favorites.has(app.id);
    const favBtn = document.createElement("button");
    favBtn.type = "button";
    favBtn.className = "fav-btn" + (isFav ? " is-fav" : "");
    favBtn.textContent = isFav ? "★" : "☆";
    favBtn.title = isFav ? "Remove from favorites" : "Add to favorites";
    favBtn.setAttribute("aria-label", favBtn.title);
    favBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      toggleFavorite(app.id);
    });
    topRight.appendChild(favBtn);

    top.append(identity, topRight);

    // Description
    const desc = document.createElement("p");
    desc.className = "card-desc";
    desc.textContent = app.description || "";

    // Tags
    const tags = document.createElement("div");
    tags.className = "card-tags";

    if (app.genre) {
      const genreTag = document.createElement("span");
      genreTag.className = "tag tag-genre";
      genreTag.textContent = app.genre;
      tags.appendChild(genreTag);
    }

    (app.highlights || []).forEach((item) => {
      const tag = document.createElement("span");
      tag.className = "tag";
      tag.textContent = item;
      tags.appendChild(tag);
    });

    // Actions
    const actions = document.createElement("div");
    actions.className = "card-actions";

    const launchBtn = document.createElement("button");
    launchBtn.type = "button";
    launchBtn.className = "btn btn-launch";
    launchBtn.textContent = "Launch App";
    launchBtn.addEventListener("click", () => openApp(app.id));

    const standaloneLink = document.createElement("a");
    standaloneLink.className = "btn btn-secondary";
    standaloneLink.href = app.path;
    standaloneLink.target = "_blank";
    standaloneLink.rel = "noopener noreferrer";
    standaloneLink.title = "Open standalone HTML in a new tab";
    standaloneLink.textContent = "↗";
    standaloneLink.addEventListener("click", () => recordRecent(app.id));

    actions.append(launchBtn, standaloneLink);

    card.append(top, desc, tags, actions);
    return card;
  }

  function renderGrid() {
    const filtered = getFilteredApps();
    const playerApps = filtered.filter((app) => getAppSection(app) === "player");
    const gmApps = filtered.filter((app) => getAppSection(app) === "gm");

    els.playerGrid.replaceChildren();
    els.gmGrid.replaceChildren();

    els.appCount.textContent =
      filtered.length === APPS.length
        ? `${APPS.length} independent apps`
        : `Showing ${filtered.length} of ${APPS.length} apps`;

    if (filtered.length === 0) {
      els.playerSection.classList.add("hidden");
      els.gmSection.classList.add("hidden");
      els.emptyState.classList.remove("hidden");
      return;
    }

    els.emptyState.classList.add("hidden");

    if (playerApps.length > 0) {
      els.playerSection.classList.remove("hidden");
      els.playerCount.textContent = `${playerApps.length} ${playerApps.length === 1 ? "app" : "apps"}`;
      const frag = document.createDocumentFragment();
      playerApps.forEach((app) => frag.appendChild(createAppCard(app)));
      els.playerGrid.appendChild(frag);
    } else {
      els.playerSection.classList.add("hidden");
    }

    if (gmApps.length > 0) {
      els.gmSection.classList.remove("hidden");
      els.gmCount.textContent = `${gmApps.length} ${gmApps.length === 1 ? "app" : "apps"}`;
      // Remove top divider when GM section is the only visible section
      els.gmSection.style.borderTop = playerApps.length > 0 ? "" : "none";
      els.gmSection.style.paddingTop = playerApps.length > 0 ? "" : "0";
      const frag = document.createDocumentFragment();
      gmApps.forEach((app) => frag.appendChild(createAppCard(app)));
      els.gmGrid.appendChild(frag);
    } else {
      els.gmSection.classList.add("hidden");
    }
  }

  // ==================== WORKSPACE / LAUNCHER ====================

  function populateSwitcher() {
    els.appSwitcher.replaceChildren();
    const groups = [
      { label: "Character Managers", items: APPS.filter((a) => getAppSection(a) === "player") },
      { label: "Game Master Section", items: APPS.filter((a) => getAppSection(a) === "gm") }
    ];
    groups.forEach((group) => {
      if (group.items.length === 0) return;
      const optgroup = document.createElement("optgroup");
      optgroup.label = group.label;
      group.items.forEach((app) => {
        const opt = document.createElement("option");
        opt.value = app.id;
        opt.textContent = app.name;
        optgroup.appendChild(opt);
      });
      els.appSwitcher.appendChild(optgroup);
    });
  }

  function openApp(appId, options) {
    const opts = options || {};
    const app = APP_BY_ID.get(appId);
    if (!app) {
      closeApp({ updateHash: true });
      return;
    }

    state.activeAppId = app.id;
    recordRecent(app.id);

    els.wsAccentDot.style.background = app.accent || "#eab308";
    els.appSwitcher.value = app.id;
    els.openStandaloneLink.href = app.path;
    els.frameLoaderText.textContent = `Loading ${app.name}...`;
    els.frameLoader.classList.remove("hidden");

    // Show workspace, hide hub
    els.hubView.classList.add("hidden");
    els.workspaceView.classList.remove("hidden");
    els.workspaceView.setAttribute("aria-hidden", "false");
    document.title = `${app.name} — RPG Hub`;

    // Load independent app inside iframe
    els.appFrame.src = app.path;

    if (opts.updateHash !== false) {
      const targetHash = `#app=${encodeURIComponent(app.id)}`;
      if (window.location.hash !== targetHash) {
        window.location.hash = targetHash;
      }
    }
  }

  function closeApp(options) {
    const opts = options || {};
    state.activeAppId = null;

    els.workspaceView.classList.add("hidden");
    els.workspaceView.setAttribute("aria-hidden", "true");
    els.hubView.classList.remove("hidden");
    els.workspaceBar.classList.remove("hidden");
    els.expandBarBtn.classList.add("hidden");
    els.frameLoader.classList.add("hidden");
    els.appFrame.src = "about:blank";
    document.title = "RPG Hub — Tabletop Companion Suite";

    if (opts.updateHash !== false && window.location.hash) {
      if (window.history && typeof window.history.pushState === "function") {
        window.history.pushState(null, "", window.location.pathname + window.location.search);
      } else {
        window.location.hash = "";
      }
    }
  }

  function syncFromHash() {
    const hash = window.location.hash || "";
    const match = hash.match(/^#app=([A-Za-z0-9_\-%]+)$/);
    if (match) {
      const id = decodeURIComponent(match[1]);
      if (APP_BY_ID.has(id)) {
        if (state.activeAppId !== id) {
          openApp(id, { updateHash: false });
        }
        return;
      }
    }
    if (state.activeAppId !== null) {
      closeApp({ updateHash: false });
    }
  }

  // ==================== EVENTS ====================

  function bindEvents() {
    els.themeToggleBtn.addEventListener("click", () => {
      const current = document.documentElement.getAttribute("data-theme");
      applyTheme(current === "light" ? "dark" : "light");
    });

    els.searchInput.addEventListener("input", (e) => {
      state.search = e.target.value || "";
      renderGrid();
    });

    els.filterPills.addEventListener("click", (e) => {
      const btn = e.target.closest(".filter-pill");
      if (!btn) return;
      state.filter = btn.dataset.filter || "all";
      els.filterPills.querySelectorAll(".filter-pill").forEach((pill) => {
        const active = pill === btn;
        pill.classList.toggle("active", active);
        pill.setAttribute("aria-selected", String(active));
      });
      renderGrid();
    });

    els.resetFiltersBtn.addEventListener("click", () => {
      state.search = "";
      state.filter = "all";
      els.searchInput.value = "";
      els.filterPills.querySelectorAll(".filter-pill").forEach((pill) => {
        const active = pill.dataset.filter === "all";
        pill.classList.toggle("active", active);
        pill.setAttribute("aria-selected", String(active));
      });
      renderGrid();
    });

    els.clearRecentBtn.addEventListener("click", clearRecent);

    els.backToHubBtn.addEventListener("click", () => closeApp({ updateHash: true }));

    els.appSwitcher.addEventListener("change", (e) => {
      openApp(e.target.value);
    });

    els.reloadAppBtn.addEventListener("click", () => {
      if (!state.activeAppId) return;
      const app = APP_BY_ID.get(state.activeAppId);
      if (!app) return;
      els.frameLoaderText.textContent = `Reloading ${app.name}...`;
      els.frameLoader.classList.remove("hidden");
      els.appFrame.src = app.path;
    });

    els.collapseBarBtn.addEventListener("click", () => {
      els.workspaceBar.classList.add("hidden");
      els.expandBarBtn.classList.remove("hidden");
    });

    els.expandBarBtn.addEventListener("click", () => {
      els.workspaceBar.classList.remove("hidden");
      els.expandBarBtn.classList.add("hidden");
    });

    els.appFrame.addEventListener("load", () => {
      els.frameLoader.classList.add("hidden");
    });

    window.addEventListener("hashchange", syncFromHash);

    // Quick keyboard shortcuts on Hub view
    window.addEventListener("keydown", (e) => {
      if (state.activeAppId !== null) return;
      if (e.key === "/" && document.activeElement !== els.searchInput) {
        e.preventDefault();
        els.searchInput.focus();
      } else if (e.key === "Escape" && document.activeElement === els.searchInput) {
        els.searchInput.value = "";
        state.search = "";
        renderGrid();
        els.searchInput.blur();
      }
    });
  }

  // ==================== INIT ====================

  initTheme();
  populateSwitcher();
  renderRecent();
  renderGrid();
  bindEvents();
  syncFromHash();
})();
