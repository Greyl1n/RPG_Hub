// Character Database — localStorage wrapper (client-side, no server needed)
window.charDB = (function() {
    const DB_KEY = "rmu_character_db";
    const LAST_KEY = "rmu_last_character";

    function all() {
        try { return JSON.parse(localStorage.getItem(DB_KEY)) || {}; } catch { return {}; }
    }

    function commit(db) {
        localStorage.setItem(DB_KEY, JSON.stringify(db));
    }

    return {
        list() {
            return Object.keys(all()).sort();
        },

        save(name) {
            if (!name || !name.trim()) return false;
            name = name.trim();
            const data = {};

            document.querySelectorAll("input, select, textarea").forEach(el => {
                if (el.id) {
                    if (el.type === "checkbox") {
                        data[el.id] = el.checked;
                    } else {
                        data[el.id] = el.value;
                    }
                }
            });

            data["components_list"] = [];
            document.querySelectorAll("#components_body tr").forEach(row => {
                data["components_list"].push({
                    desc: row.querySelector(".comp-desc")?.value || "",
                    initVal: row.querySelector(".comp-init-val")?.value || 0,
                    remVal: row.querySelector(".comp-rem-val")?.value || 0,
                    initWt: row.querySelector(".comp-init-wt")?.value || 0,
                    remWt: row.querySelector(".comp-rem-wt")?.value || 0
                });
            });

            data["gear_list"] = [];
            document.querySelectorAll("#equipment_table_body tr").forEach(row => {
                data["gear_list"].push({
                    name: row.querySelector(".gear-name")?.value || "",
                    weight: row.querySelector(".gear-weight")?.value || 0,
                    location: row.querySelector(".gear-location")?.value || "Worn equipment"
                });
            });

            data["injuries_list"] = [];
            document.querySelectorAll("#injury_body tr").forEach(row => {
                data["injuries_list"].push({
                    desc: row.querySelector(".injury-desc")?.value || "",
                    penalty: row.querySelector(".injury-penalty")?.value || 0,
                    bleed: row.querySelector(".injury-bleed")?.value || 0,
                    severity: row.querySelector(".injury-severity")?.value || "Light"
                });
            });

            data["spell_lists"] = [];
            document.querySelectorAll("#learned_lists_body tr").forEach(row => {
                data["spell_lists"].push({
                    name: row.querySelector(".spell-list-name")?.textContent || "",
                    ranks: row.querySelector(".spell-list-ranks")?.value || 0,
                    type: row.querySelector(".spell-list-type")?.value || "Base List +5"
                });
            });

            data["talents_list"] = [];
            document.querySelectorAll("#talents_body tr").forEach(row => {
                const tds = row.querySelectorAll("td");
                if (tds.length >= 4) {
                    const tierInput = tds[2].querySelector("input");
                    data["talents_list"].push({
                        name: tds[0].textContent.replace(/ \(Flaw\)$/, ''),
                        costStr: tds[1].textContent,
                        tiers: tierInput ? parseInt(tierInput.value) || 1 : 1,
                        totalCost: tds[3].textContent
                    });
                }
            });

            // Save House Rules state
            const hrToggle = document.getElementById("houseRulesToggle");
            data["house_rules_enabled"] = hrToggle ? hrToggle.checked : false;
            data["house_rules_overrides"] = Object.assign({}, window._houseRuleOverrides || {});

            const envCat = window.RMU_DATA?.skills.find(c => c.name === "Environmental");
            data["extra_environmental_biomes_count"] = envCat ? Math.max(0, envCat.skills.length - 4) : 0;

            const loreCat = window.RMU_DATA?.skills.find(c => c.name === "Lore");
            data["extra_lore_skills"] = loreCat ? loreCat.skills.filter(s => s.isDynamic) : [];

            const db = all();
            db[name] = data;
            commit(db);
            localStorage.setItem(LAST_KEY, name);
            return true;
        },

        load(name) {
            const db = all();
            const data = db[name];
            if (!data) return false;

            window._isLoadingCharacter = true;
            try {
                if (window.restoreDynamicBiomes) {
                    window.restoreDynamicBiomes(data["extra_environmental_biomes_count"] || 0);
                }
                if (window.restoreDynamicLoreSkills) {
                    window.restoreDynamicLoreSkills(data["extra_lore_skills"] || data["extra_lore_counts"] || []);
                }
                if (window.renderSkillsList) window.renderSkillsList();

            // Set drop-down values FIRST and trigger change events so defaults run before restoring saved values
            ["race_select", "profession_select", "culture_select", "realm_select"].forEach(selectId => {
                if (data[selectId] !== undefined) {
                    const el = document.getElementById(selectId);
                    if (el) {
                        el.value = data[selectId];
                        el.dispatchEvent(new Event("change"));
                    }
                }
            });

            document.getElementById("components_body").innerHTML = "";
            document.getElementById("equipment_table_body").innerHTML = "";
            document.getElementById("injury_body").innerHTML = "";
            document.getElementById("learned_lists_body").innerHTML = "";
            document.getElementById("talents_body").innerHTML = "";

            // Restore all input/select/textarea values from saved data (overwriting defaults)
            for (const key in data) {
                if (["components_list", "gear_list", "injuries_list", "spell_lists", "talents_list", "house_rules_enabled", "house_rules_overrides", "extra_environmental_biomes_count", "extra_lore_counts", "extra_lore_skills"].includes(key)) continue;
                const el = document.getElementById(key);
                if (el) {
                    if (el.type === "checkbox") {
                        el.checked = !!data[key];
                    } else {
                        el.value = data[key];
                    }
                }
            }

            (data["components_list"] || []).forEach(c => {
                if (window.addComponentRow) window.addComponentRow(c.desc, c.initVal, c.remVal, c.initWt, c.remWt);
            });
            (data["gear_list"] || []).forEach(g => {
                if (window.addGearRow) window.addGearRow(g.name, g.weight, g.location);
            });
            (data["injuries_list"] || []).forEach(i => {
                if (window.addInjuryRow) window.addInjuryRow(i.desc, i.penalty, i.bleed, i.severity);
            });
            (data["spell_lists"] || []).forEach(s => {
                if (window.addSpellListRow) window.addSpellListRow(s.name, s.ranks, s.type);
            });

            // Restore talents
            const talentData = window.RMU_DATA || window.data;
            (data["talents_list"] || []).forEach(t => {
                const talent = talentData && talentData.talents && talentData.talents.find(tl => tl.name === t.name);
                if (talent && window.addTalent) {
                    window.addTalent(t.name, t.tiers);
                }
            });

            setTimeout(() => {
                // Restore House Rules state after profession costs are applied
                const hrEnabled = data["house_rules_enabled"] || false;
                const hrOverrides = data["house_rules_overrides"] || {};
                const hrToggle = document.getElementById("houseRulesToggle");
                if (hrToggle && hrEnabled) {
                    // First apply overrides map, then enable the toggle
                    window._houseRuleOverrides = Object.assign({}, hrOverrides);
                    hrToggle.checked = true;
                    const label = hrToggle.closest(".house-rules-toggle");
                    if (label) label.classList.add("active");
                    // Unlock cost fields
                    const costInputs = document.querySelectorAll('[id^="skill_cost_"]');
                    costInputs.forEach(input => {
                        input.readOnly = false;
                        input.classList.remove("readonly-input");
                        input.classList.add("skill-cost-editable");
                        input.dataset.originalCost = input.value;
                        // Apply the saved override value
                        if (hrOverrides[input.id]) {
                            input.value = hrOverrides[input.id];
                            input.dataset.originalCost = input.dataset.originalCost; // keep profession cost
                        }
                        if (!input._houseRuleListener) {
                            input._houseRuleListener = () => {
                                window._houseRuleOverrides[input.id] = input.value;
                            };
                            input.addEventListener("input", input._houseRuleListener);
                        }
                    });
                } else if (hrToggle) {
                    hrToggle.checked = false;
                    const label = hrToggle.closest(".house-rules-toggle");
                    if (label) label.classList.remove("active");
                    window._houseRuleOverrides = {};
                }
                const catFilter = document.getElementById("talent_cat_filter");
                if (window.populateTalentSelect) window.populateTalentSelect(catFilter ? catFilter.value : "");
                if (window.triggerAllCalculations) window.triggerAllCalculations();
            }, 50);

            localStorage.setItem(LAST_KEY, name);
            } finally {
                window._isLoadingCharacter = false;
            }
            return true;
        },

        delete(name) {
            const db = all();
            if (!db[name]) return false;
            delete db[name];
            commit(db);
            if (localStorage.getItem(LAST_KEY) === name) localStorage.removeItem(LAST_KEY);
            return true;
        },

        getLast() {
            return localStorage.getItem(LAST_KEY) || "";
        }
    };
})();
