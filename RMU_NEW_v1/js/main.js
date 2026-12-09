// Main Page Orchestrator (Global Scope Namespace)

document.addEventListener("DOMContentLoaded", () => {
    initTabs();
    initTheme();
    initWelcome();
    initAbout();
    
    // Initialize dynamic UI elements
    if (window.initDynamicUI) {
        window.initDynamicUI();
    }
    
    // Setup import/export handlers
    initImportExport();
    
    // Initialize character database manager
    if (window.initCharacterManager) {
        window.initCharacterManager();
    }

    // Auto-save changes dynamically (crash recovery, no auto-restore)
    if (window.autoSaveInit) {
        window.autoSaveInit();
    }

    // Initial calculation trigger
    setTimeout(() => {
        if (window.triggerAllCalculations) {
            window.triggerAllCalculations();
        }
    }, 200);
});

/* -------------------------------
   WELCOME OVERLAY
------------------------------- */
function initWelcome() {
    const overlay = document.getElementById("welcomeOverlay");
    const btn = document.getElementById("welcomeStartBtn");
    if (!overlay || !btn) return;
    btn.addEventListener("click", () => {
        overlay.classList.add("hidden");
    });
}

/* -------------------------------
   ABOUT MODAL
------------------------------- */
function initAbout() {
    const aboutBtn = document.getElementById("aboutBtn");
    const aboutModal = document.getElementById("aboutModal");
    const aboutClose = document.getElementById("aboutCloseBtn");
    if (!aboutBtn || !aboutModal || !aboutClose) return;
    aboutBtn.addEventListener("click", () => {
        aboutModal.style.display = "flex";
        aboutModal.classList.add("active");
    });
    aboutClose.addEventListener("click", () => {
        aboutModal.style.display = "none";
        aboutModal.classList.remove("active");
    });
    aboutModal.addEventListener("click", (e) => {
        if (e.target === aboutModal) {
            aboutModal.style.display = "none";
            aboutModal.classList.remove("active");
        }
    });
}

/* -------------------------------
   TAB SWITCHING
------------------------------- */
function initTabs() {
    const tabs = document.querySelectorAll("nav#tabs button");
    
    tabs.forEach(btn => {
        btn.addEventListener("click", () => {
            tabs.forEach(b => b.classList.remove("active"));
            
            document.querySelectorAll(".tab-panel").forEach(s => {
                s.style.display = "none";
                s.classList.remove("active");
            });

            btn.classList.add("active");
            
            const targetId = btn.dataset.tab;
            const targetPanel = document.getElementById(targetId);
            if (targetPanel) {
                targetPanel.style.display = "block";
                targetPanel.classList.add("active");
            }

            localStorage.setItem("activeTab", targetId);
        });
    });

    const saved = localStorage.getItem("activeTab") || "tab-character";
    const savedBtn = document.querySelector(`button[data-tab="${saved}"]`);
    if (savedBtn) {
        savedBtn.click();
    } else {
        const firstBtn = document.querySelector("nav#tabs button");
        if (firstBtn) firstBtn.click();
    }
}

/* -------------------------------
   THEME TOGGLE
-------------------------------- */
function initTheme() {
    const themeBtn = document.getElementById("themeToggle");
    const themeLink = document.getElementById("theme");

    if (themeBtn && themeLink) {
        themeBtn.addEventListener("click", () => {
            const current = themeLink.getAttribute("href");
            const next = current.includes("light") ? "css/theme-dark.css" : "css/theme-light.css";
            themeLink.setAttribute("href", next);
            localStorage.setItem("theme", next);
        });

        const saved = localStorage.getItem("theme");
        if (saved) themeLink.setAttribute("href", saved);
    }
}

/* -------------------------------
   IMPORT / EXPORT
-------------------------------- */
function initImportExport() {
    const exportBtn = document.getElementById("exportBtn");
    if (exportBtn) {
        exportBtn.addEventListener("click", () => {
            const charData = {};
            document.querySelectorAll("input, select").forEach(el => {
                if (el.id) {
                    charData[el.id] = el.value;
                }
            });

            const components = [];
            document.querySelectorAll("#components_body tr").forEach(row => {
                components.push({
                    desc: row.querySelector(".comp-desc")?.value || "",
                    initVal: row.querySelector(".comp-init-val")?.value || 0,
                    remVal: row.querySelector(".comp-rem-val")?.value || 0,
                    initWt: row.querySelector(".comp-init-wt")?.value || 0,
                    remWt: row.querySelector(".comp-rem-wt")?.value || 0
                });
            });
            charData["components_list"] = components;

            const gear = [];
            document.querySelectorAll("#equipment_table_body tr").forEach(row => {
                gear.push({
                    name: row.querySelector(".gear-name")?.value || "",
                    weight: row.querySelector(".gear-weight")?.value || 0,
                    location: row.querySelector(".gear-location")?.value || "Worn equipment"
                });
            });
            charData["gear_list"] = gear;

            const injuries = [];
            document.querySelectorAll("#injury_body tr").forEach(row => {
                injuries.push({
                    desc: row.querySelector(".injury-desc")?.value || "",
                    penalty: row.querySelector(".injury-penalty")?.value || 0,
                    bleed: row.querySelector(".injury-bleed")?.value || 0,
                    severity: row.querySelector(".injury-severity")?.value || "Light"
                });
            });
            charData["injuries_list"] = injuries;

            const spellLists = [];
            document.querySelectorAll("#learned_lists_body tr").forEach(row => {
                spellLists.push({
                    name: row.querySelector(".spell-list-name")?.textContent || "",
                    ranks: row.querySelector(".spell-list-ranks")?.value || 0,
                    type: row.querySelector(".spell-list-type")?.value || "Base List +5"
                });
            });
            charData["spell_lists"] = spellLists;

            const talentsList = [];
            document.querySelectorAll("#talents_body tr").forEach(row => {
                const tds = row.querySelectorAll("td");
                if (tds.length >= 4) {
                    const tierInput = tds[2].querySelector("input");
                    talentsList.push({
                        name: tds[0].textContent.replace(/ \(Flaw\)$/, ''),
                        costStr: tds[1].textContent,
                        tiers: tierInput ? parseInt(tierInput.value) || 1 : 1,
                        totalCost: tds[3].textContent
                    });
                }
            });
            charData["talents_list"] = talentsList;

            // Save House Rules state
            const hrToggle = document.getElementById("houseRulesToggle");
            charData["house_rules_enabled"] = hrToggle ? hrToggle.checked : false;
            charData["house_rules_overrides"] = Object.assign({}, window._houseRuleOverrides || {});

            const envCat = window.RMU_DATA?.skills.find(c => c.name === "Environmental");
            charData["extra_environmental_biomes_count"] = envCat ? Math.max(0, envCat.skills.length - 4) : 0;

            const loreCat = window.RMU_DATA?.skills.find(c => c.name === "Lore");
            charData["extra_lore_skills"] = loreCat ? loreCat.skills.filter(s => s.isDynamic) : [];

            const blob = new Blob([JSON.stringify(charData, null, 2)], { type: "application/json" });
            const a = document.createElement("a");
            a.href = URL.createObjectURL(blob);
            a.download = `${charData["char_name"] || 'rmu'}_character_sheet.json`;
            a.click();
        });
    }

    const newCharBtn = document.getElementById("newCharBtn");
    if (newCharBtn) {
        newCharBtn.addEventListener("click", () => {
            if (confirm("Are you sure you want to clear all fields and start a new character? Any unsaved progress will be lost.")) {
                window.resetCharacterSheet();
            }
        });
    }

    const printBtn = document.getElementById("printBtn");
    if (printBtn) {
        printBtn.addEventListener("click", () => {
            if (window.printCharacterSheet) {
                window.printCharacterSheet();
            }
        });
    }

    const importBtn = document.getElementById("importBtn");
    const importFile = document.getElementById("importFile");

    if (importBtn && importFile) {
        importBtn.addEventListener("click", () => {
            importFile.click();
        });

        importFile.addEventListener("change", e => {
            const file = e.target.files[0];
            if (!file) return;

            const reader = new FileReader();
            reader.onload = () => {
                try {
                    const charData = JSON.parse(reader.result);
                    window._isLoadingCharacter = true;

                    if (window.restoreDynamicBiomes) {
                        window.restoreDynamicBiomes(charData["extra_environmental_biomes_count"] || 0);
                    }
                    if (window.restoreDynamicLoreSkills) {
                        window.restoreDynamicLoreSkills(charData["extra_lore_skills"] || charData["extra_lore_counts"] || []);
                    }
                    if (window.renderSkillsList) window.renderSkillsList();
                    
                    // Set drop-down values FIRST and trigger change events so defaults run before restoring saved values
                    ["race_select", "profession_select", "culture_select", "realm_select"].forEach(selectId => {
                        if (charData[selectId] !== undefined) {
                            const el = document.getElementById(selectId);
                            if (el) {
                                el.value = charData[selectId];
                                el.dispatchEvent(new Event("change"));
                            }
                        }
                    });

                    document.getElementById("components_body").innerHTML = "";
                    document.getElementById("equipment_table_body").innerHTML = "";
                    document.getElementById("injury_body").innerHTML = "";
                    document.getElementById("learned_lists_body").innerHTML = "";
                    document.getElementById("talents_body").innerHTML = "";

                    for (const key in charData) {
                        if (["house_rules_enabled", "house_rules_overrides", "talents_list", "components_list", "gear_list", "injuries_list", "spell_lists", "extra_environmental_biomes_count", "extra_lore_counts", "extra_lore_skills"].includes(key)) continue;
                        const el = document.getElementById(key);
                        if (el) {
                            el.value = charData[key];
                        }
                    }

                    if (charData["components_list"]) {
                        charData["components_list"].forEach(c => {
                            if (window.addComponentRow) addComponentRow(c.desc, c.initVal, c.remVal, c.initWt, c.remWt);
                        });
                    }

                    if (charData["gear_list"]) {
                        charData["gear_list"].forEach(g => {
                            if (window.addGearRow) addGearRow(g.name, g.weight, g.location);
                        });
                    }

                    if (charData["injuries_list"]) {
                        charData["injuries_list"].forEach(i => {
                            if (window.addInjuryRow) addInjuryRow(i.desc, i.penalty, i.bleed, i.severity);
                        });
                    }

                    if (charData["spell_lists"]) {
                        charData["spell_lists"].forEach(s => {
                            if (window.addSpellListRow) addSpellListRow(s.name, s.ranks, s.type);
                        });
                    }

                    if (charData["talents_list"]) {
                        const talentData = window.RMU_DATA || window.data;
                        charData["talents_list"].forEach(t => {
                            const talent = talentData && talentData.talents && talentData.talents.find(tl => tl.name === t.name);
                            if (talent && window.addTalent) {
                                window.addTalent(t.name, t.tiers);
                            }
                        });
                    }

                    if (window.triggerAllCalculations) {
                        window.triggerAllCalculations();
                    }

                    // Restore House Rules state
                    setTimeout(() => {
                        const hrEnabled = charData["house_rules_enabled"] || false;
                        const hrOverrides = charData["house_rules_overrides"] || {};
                        const hrToggle = document.getElementById("houseRulesToggle");
                        if (hrToggle && hrEnabled) {
                            window._houseRuleOverrides = Object.assign({}, hrOverrides);
                            hrToggle.checked = true;
                            const label = hrToggle.closest(".house-rules-toggle");
                            if (label) label.classList.add("active");
                            const costInputs = document.querySelectorAll('[id^="skill_cost_"]');
                            costInputs.forEach(input => {
                                input.readOnly = false;
                                input.classList.remove("readonly-input");
                                input.classList.add("skill-cost-editable");
                                input.dataset.originalCost = input.value;
                                if (hrOverrides[input.id]) {
                                    input.value = hrOverrides[input.id];
                                }
                                if (!input._houseRuleListener) {
                                    input._houseRuleListener = () => {
                                        window._houseRuleOverrides[input.id] = input.value;
                                    };
                                    input.addEventListener("input", input._houseRuleListener);
                                }
                            });
                        }
                        const catFilter = document.getElementById("talent_cat_filter");
                        if (window.populateTalentSelect) window.populateTalentSelect(catFilter ? catFilter.value : "");
                        if (window.triggerAllCalculations) window.triggerAllCalculations();
                    }, 50);

                    window._isLoadingCharacter = false;
                    alert("Character imported successfully.");
                } catch (err) {
                    alert("Failed to parse character file: " + err.message);
                }
            };
            reader.readAsText(file);
        });
    }
}


