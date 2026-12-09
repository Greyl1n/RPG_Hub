// UI Logic Controller (Global Scope Namespace)

window.initDynamicUI = function() {
    populateDropdowns();
    renderStatsTable();
    renderResistancesTable();
    renderArmorPiecesTable();
    if (window.restoreDynamicBiomes) window.restoreDynamicBiomes();
    if (window.restoreDynamicLoreSkills) window.restoreDynamicLoreSkills();
    renderSkillsList();
    initPaceTable();
    initCombatRef();
    initDynamicTables();
    wireChangeEvents();
    if (window.updateSpellListDropdowns) window.updateSpellListDropdowns();
    if (window.initTalentBrowser) window.initTalentBrowser();
    if (window.triggerAllCalculations) window.triggerAllCalculations();
};

// -------------------------------------------------------------
// 1. DROPDOWN POPULATION
// -------------------------------------------------------------
function populateDropdowns() {
    const data = window.RMU_DATA;
    if (!data) return;

    // 1.1 Race Dropdown
    const raceSelect = document.getElementById("race_select");
    if (raceSelect) {
        raceSelect.innerHTML = `<option value="">-- Choose Race --</option>`;
        data.races.forEach(r => {
            const opt = document.createElement("option");
            opt.value = r.Race;
            opt.textContent = r.Race;
            raceSelect.appendChild(opt);
        });
    }

    // 1.2 Profession Dropdown
    const profSelect = document.getElementById("profession_select");
    if (profSelect) {
        profSelect.innerHTML = `<option value="">-- Choose Profession --</option>`;
        data.professions.forEach(p => {
            const opt = document.createElement("option");
            opt.value = p;
            opt.textContent = p;
            profSelect.appendChild(opt);
        });
    }

    // 1.3 Culture Dropdown
    const cultureSelect = document.getElementById("culture_select");
    if (cultureSelect) {
        cultureSelect.innerHTML = `<option value="Cosmopolitan">Cosmopolitan</option>
                                    <option value="Harsh">Harsh</option>
                                    <option value="Highland">Highland</option>
                                    <option value="Mariner">Mariner</option>
                                    <option value="Nomad">Nomad</option>
                                    <option value="Reaver">Reaver</option>
                                    <option value="Rural">Rural</option>
                                    <option value="Sylvan">Sylvan</option>
                                    <option value="Underground">Underground</option>
                                    <option value="Urban">Urban</option>`;
    }

    // 1.4 Weapon Dropdown
    const weaponSelect = document.getElementById("weapon_select");
    if (weaponSelect) {
        weaponSelect.innerHTML = `<option value="">-- Choose Weapon --</option>`;
        data.weapons.forEach(w => {
            const opt = document.createElement("option");
            opt.value = w.name;
            opt.textContent = `${w.name} (${w.sizeDescription})`;
            weaponSelect.appendChild(opt);
        });
    }

    // 1.5 Mount Dropdown
    const mountSelect = document.getElementById("mount_select");
    if (mountSelect) {
        mountSelect.innerHTML = `<option value="">-- No Mount --</option>`;
        data.mounts.forEach(m => {
            const opt = document.createElement("option");
            opt.value = m.name;
            opt.textContent = m.name;
            mountSelect.appendChild(opt);
        });
    }

    // 1.6 Ritual Time Mods Dropdown
    const timeSelect = document.getElementById("ritual_time_bonus");
    if (timeSelect) {
        timeSelect.innerHTML = "";
        data.ritualTimeModifiers.forEach(t => {
            const opt = document.createElement("option");
            opt.value = t.modifier;
            opt.textContent = `${t.time} (${t.modifier >= 0 ? '+' : ''}${t.modifier})`;
            timeSelect.appendChild(opt);
        });
    }

    // 1.7 Ritual Blood Mods Dropdown
    const bloodSelect = document.getElementById("ritual_blood_bonus");
    if (bloodSelect) {
        bloodSelect.innerHTML = "";
        data.ritualBloodModifiers.forEach(b => {
            const opt = document.createElement("option");
            opt.value = b.modifier;
            opt.textContent = `${b.blood} (${b.modifier >= 0 ? '+' : ''}${b.modifier})`;
            bloodSelect.appendChild(opt);
        });
    }

    // 1.8 Ritual Items Consumed
    const ritConsumed = document.getElementById("ritual_items_consumed");
    if (ritConsumed) {
        ritConsumed.innerHTML = "";
        data.ritualItemsConsumed.forEach(item => {
            const opt = document.createElement("option");
            opt.value = item.modifier;
            opt.textContent = `${item.value} (${item.modifier >= 0 ? '+' : ''}${item.modifier})`;
            ritConsumed.appendChild(opt);
        });
    }

    // 1.9 Ritual Items Not Consumed
    const ritNotConsumed = document.getElementById("ritual_items_not_consumed");
    if (ritNotConsumed) {
        ritNotConsumed.innerHTML = "";
        data.ritualItemsNotConsumed.forEach(item => {
            const opt = document.createElement("option");
            opt.value = item.modifier;
            opt.textContent = `${item.value} (${item.modifier >= 0 ? '+' : ''}${item.modifier})`;
            ritNotConsumed.appendChild(opt);
        });
    }

    // 1.10 Ritual Duration Steps
    const ritDuration = document.getElementById("rit_param_duration");
    if (ritDuration) {
        ritDuration.innerHTML = `<option value="0">No change</option>`;
        data.ritualStepChangeDurations.forEach(d => {
            const opt = document.createElement("option");
            opt.value = d.step;
            opt.textContent = `Increase to ${d.duration} (-${d.step * 10})`;
            ritDuration.appendChild(opt);
        });
    }
}

// -------------------------------------------------------------
// 2. STATS & RESISTANCES TABLE
// -------------------------------------------------------------
const STAT_NAMES = [
    "Agility", "Constitution", "Empathy", "Intuition", "Memory",
    "Presence", "Quickness", "Reasoning", "Self Discipline", "Strength"
];

function renderStatsTable() {
    const tbody = document.getElementById("stats_table_body");
    if (!tbody) return;
    tbody.innerHTML = "";
    
    STAT_NAMES.forEach(stat => {
        const row = document.createElement("tr");
        const id_prefix = stat.toLowerCase().replace(" ", "_");
        
        row.innerHTML = `
            <td><strong>${stat}</strong></td>
            <td><input type="number" id="stat_${id_prefix}_temp" class="stat-input" value="50" min="1" max="110"></td>
            <td><input type="number" id="stat_${id_prefix}_pot" class="stat-input" value="50" min="1" max="110"></td>
            <td><input type="number" id="stat_${id_prefix}_bonus" class="stat-input readonly-input" value="0" readonly></td>
            <td><input type="number" id="stat_${id_prefix}_racial" class="stat-input readonly-input" value="0" readonly></td>
            <td><input type="number" id="stat_${id_prefix}_special" class="stat-input" value="0"></td>
            <td><input type="number" id="stat_${id_prefix}_total" class="stat-input readonly-input highlight-total" value="0" readonly></td>
        `;
        tbody.appendChild(row);
    });
}

const RR_NAMES = ["Channeling", "Essence", "Mentalism", "Physical", "Fear"];

function renderResistancesTable() {
    const tbody = document.getElementById("rr_table_body");
    if (!tbody) return;
    tbody.innerHTML = "";
    
    RR_NAMES.forEach(rr => {
        const row = document.createElement("tr");
        const id_prefix = rr.toLowerCase().replace(" ", "_");
        
        row.innerHTML = `
            <td><strong>${rr}</strong></td>
            <td><input type="number" id="rr_${id_prefix}_racial" class="stat-input readonly-input" value="0" readonly></td>
            <td><input type="number" id="rr_${id_prefix}_stat" class="stat-input readonly-input" value="0" readonly></td>
            <td><input type="number" id="rr_${id_prefix}_realm" class="stat-input" value="0"></td>
            <td><input type="number" id="rr_${id_prefix}_level" class="stat-input readonly-input" value="0" readonly></td>
            <td><input type="number" id="rr_${id_prefix}_special" class="stat-input" value="0"></td>
            <td><input type="number" id="rr_${id_prefix}_total" class="stat-input readonly-input highlight-total" value="0" readonly></td>
        `;
        tbody.appendChild(row);
    });
}

// -------------------------------------------------------------
// 3. ARMOR PIECES TABLE
// -------------------------------------------------------------
const ARMOR_LOCATIONS = ["Full Suit", "Torso", "Helmet", "Vambraces", "Greaves"];

function renderArmorPiecesTable() {
    const tbody = document.getElementById("armor_pieces_body");
    if (!tbody) return;
    tbody.innerHTML = "";

    const data = window.RMU_DATA;
    if (!data) return;

    ARMOR_LOCATIONS.forEach(loc => {
        const row = document.createElement("tr");
        const id_prefix = loc.toLowerCase().replace(" ", "_");

        let select_options = `<option value="None" data-enc="0" data-man="0" data-ran="0" data-per="0">None (AT 1)</option>`;
        const loc_armor = data.armor[loc] || [];
        loc_armor.forEach(a => {
            select_options += `<option value="${a.name}" data-enc="${a.encumbrance}" data-man="${a.maneuverPenalty}" data-ran="${a.rangedPenalty}" data-per="${a.perceptionPenalty}">${a.name} (AT ${a.armorType})</option>`;
        });

        row.innerHTML = `
            <td><strong>${loc}</strong></td>
            <td>
                <select id="armor_type_${id_prefix}" class="armor-type-select">
                    ${select_options}
                </select>
            </td>
            <td><input type="number" id="armor_enc_${id_prefix}" class="stat-input readonly-input" value="0" readonly></td>
            <td><input type="number" id="armor_man_${id_prefix}" class="stat-input readonly-input" value="0" readonly></td>
            <td><input type="number" id="armor_ran_${id_prefix}" class="stat-input readonly-input" value="0" readonly></td>
            <td><input type="number" id="armor_per_${id_prefix}" class="stat-input readonly-input" value="0" readonly></td>
        `;
        tbody.appendChild(row);
    });
}

// -------------------------------------------------------------
// 4. SKILLS & DEVELOPMENT TABLE
// -------------------------------------------------------------
window.addSurvivalBiome = function() {
    const data = window.RMU_DATA;
    if (!data) return;
    const envCat = data.skills.find(c => c.name === "Environmental");
    if (!envCat) return;

    const survivalCount = envCat.skills.filter(s => s.name.startsWith("Survival:")).length;
    const nextIndex = survivalCount + 1;
    envCat.skills.push({
        name: `Survival: <biome ${nextIndex}>`,
        isCategory: false,
        category: "Environmental",
        cost: "2/4",
        stats: "Re",
        type: "Normal",
        knack: "-",
        knackBonus: 0,
        isDynamic: true
    });

    saveDynamicBiomesCount();
    renderSkillsList();
    if (window.triggerAllCalculations) window.triggerAllCalculations();
};

window.removeSurvivalBiome = function(skIdx) {
    const data = window.RMU_DATA;
    if (!data) return;
    const envCat = data.skills.find(c => c.name === "Environmental");
    if (!envCat || skIdx < 0 || skIdx >= envCat.skills.length) return;
    const sk = envCat.skills[skIdx];
    if (sk.isDynamic || skIdx >= 4) {
        envCat.skills.splice(skIdx, 1);
        saveDynamicBiomesCount();
        renderSkillsList();
        if (window.triggerAllCalculations) window.triggerAllCalculations();
    }
};

function saveDynamicBiomesCount() {
    const data = window.RMU_DATA;
    if (!data) return;
    const envCat = data.skills.find(c => c.name === "Environmental");
    if (!envCat) return;
    const extraCount = Math.max(0, envCat.skills.length - 4);
    localStorage.setItem("rmu_extra_environmental_biomes_count", extraCount);
}

window.restoreDynamicBiomes = function(count) {
    const data = window.RMU_DATA;
    if (!data) return;
    const envCat = data.skills.find(c => c.name === "Environmental");
    if (!envCat) return;

    const targetCount = (typeof count === 'number') ? count : Number(localStorage.getItem("rmu_extra_environmental_biomes_count")) || 0;
    
    if (envCat.skills.length > 4) {
        envCat.skills = envCat.skills.slice(0, 4);
    }
    
    for (let i = 0; i < targetCount; i++) {
        const nextIndex = i + 3;
        envCat.skills.push({
            name: `Survival: <biome ${nextIndex}>`,
            isCategory: false,
            category: "Environmental",
            cost: "2/4",
            stats: "Re",
            type: "Normal",
            knack: "-",
            knackBonus: 0,
            isDynamic: true
        });
    }
};

// DYNAMIC LORE SKILLS HANDLERS
window.addLoreSkill = function(type = "Custom") {
    const data = window.RMU_DATA;
    if (!data) return;
    const loreCat = data.skills.find(c => c.name === "Lore");
    if (!loreCat) return;

    const prefixMap = {
        "Creature": "Creature Lore:",
        "Historic": "Historic Lore:",
        "Materials": "Materials Lore:",
        "Racial": "Racial Lore:",
        "Region": "Region Lore:",
        "Religion": "Religion/Philosophy:",
        "Spell": "Spell Lore:",
        "Custom": "Lore:"
    };
    const placeholderMap = {
        "Creature": "<creature>",
        "Historic": "<topic>",
        "Materials": "<material>",
        "Racial": "<race>",
        "Region": "<region>",
        "Religion": "<topic>",
        "Spell": "<topic>",
        "Custom": "<custom topic>"
    };
    const prefix = prefixMap[type] || "Lore:";
    const placeholder = placeholderMap[type] || "<topic>";
    const stats = type === "Spell" ? "In" : "Re";

    const count = loreCat.skills.filter(s => s.name.startsWith(prefix)).length;
    const nextIdx = count + 1;
    const lastIdx = loreCat.skills.reduce((last, s, idx) => s.name.startsWith(prefix) ? idx : last, -1);
    const insertPos = lastIdx !== -1 ? lastIdx + 1 : loreCat.skills.length;

    loreCat.skills.splice(insertPos, 0, {
        name: `${prefix} ${placeholder} ${nextIdx}`,
        isCategory: false,
        category: "Lore",
        cost: "2/4",
        stats: stats,
        type: "Normal",
        knack: "-",
        knackBonus: 0,
        isDynamic: true,
        loreType: type
    });

    saveDynamicLoreSkills();
    renderSkillsList();
    if (window.triggerAllCalculations) window.triggerAllCalculations();
};

window.addCreatureLore = () => window.addLoreSkill("Creature");
window.addHistoricLore = () => window.addLoreSkill("Historic");
window.addMaterialsLore = () => window.addLoreSkill("Materials");
window.addRacialLore = () => window.addLoreSkill("Racial");
window.addRegionLore = () => window.addLoreSkill("Region");
window.addReligionLore = () => window.addLoreSkill("Religion");
window.addSpellLore = () => window.addLoreSkill("Spell");
window.addCustomLore = () => window.addLoreSkill("Custom");

window.removeLoreSkill = function(skIdx) {
    const data = window.RMU_DATA;
    if (!data) return;
    const loreCat = data.skills.find(c => c.name === "Lore");
    if (!loreCat || skIdx < 0 || skIdx >= loreCat.skills.length) return;
    const sk = loreCat.skills[skIdx];
    if (sk.isDynamic) {
        loreCat.skills.splice(skIdx, 1);
        saveDynamicLoreSkills();
        renderSkillsList();
        if (window.triggerAllCalculations) window.triggerAllCalculations();
    }
};

function saveDynamicLoreSkills() {
    const data = window.RMU_DATA;
    if (!data) return;
    const loreCat = data.skills.find(c => c.name === "Lore");
    if (!loreCat) return;

    const dynamicSkills = loreCat.skills.filter(s => s.isDynamic);
    localStorage.setItem("rmu_dynamic_lore_skills", JSON.stringify(dynamicSkills));
}

window.restoreDynamicLoreSkills = function(extraSkillsOrCounts) {
    const data = window.RMU_DATA;
    if (!data) return;
    const loreCat = data.skills.find(c => c.name === "Lore");
    if (!loreCat) return;

    let skillsToRestore = extraSkillsOrCounts;
    if (!skillsToRestore && typeof localStorage !== 'undefined') {
        const saved = localStorage.getItem("rmu_dynamic_lore_skills");
        if (saved) {
            try { skillsToRestore = JSON.parse(saved); } catch(e) {}
        }
    }

    loreCat.skills = loreCat.skills.filter(s => !s.isDynamic);

    if (Array.isArray(skillsToRestore)) {
        skillsToRestore.forEach(sk => {
            loreCat.skills.push(Object.assign({}, sk, { isDynamic: true }));
        });
    } else if (skillsToRestore && typeof skillsToRestore === 'object') {
        // Backward compatibility with legacy counts
        const c = skillsToRestore;
        for (let i = 0; i < (c.creature || 0); i++) {
            loreCat.skills.push({ name: `Creature Lore: <creature ${i+1}>`, isCategory: false, category: "Lore", cost: "2/4", stats: "Re", isDynamic: true });
        }
        for (let i = 0; i < (c.racial || 0); i++) {
            loreCat.skills.push({ name: `Racial Lore: <race ${i+3}>`, isCategory: false, category: "Lore", cost: "2/4", stats: "Re", isDynamic: true });
        }
        for (let i = 0; i < (c.region || 0); i++) {
            loreCat.skills.push({ name: `Region Lore: <region ${i+3}>`, isCategory: false, category: "Lore", cost: "2/4", stats: "Re", isDynamic: true });
        }
        for (let i = 0; i < (c.spell || 0); i++) {
            loreCat.skills.push({ name: `Spell Lore: <topic ${i+3}>`, isCategory: false, category: "Lore", cost: "2/4", stats: "In", isDynamic: true });
        }
    }
};

function renderSkillsList() {
    const tbody = document.getElementById("skills_list_body");
    if (!tbody) return;
    tbody.innerHTML = "";

    const data = window.RMU_DATA;
    if (!data) return;

    data.skills.forEach(cat => {
        const catRow = document.createElement("tr");
        catRow.className = "skill-cat-header";
        let addBtnHtml = '';
        if (cat.name === "Environmental") {
            addBtnHtml = ` <button type="button" class="btn-theme" style="margin-left:12px;padding:2px 8px;font-size:0.75rem;" onclick="window.addSurvivalBiome()">+ Add Survival Biome</button>`;
        } else if (cat.name === "Lore") {
            addBtnHtml = ` <button type="button" class="btn-theme" style="margin-left:12px;padding:2px 6px;font-size:0.75rem;" onclick="window.addLoreSkill('Creature')">+ Creature</button>` +
                         ` <button type="button" class="btn-theme" style="margin-left:4px;padding:2px 6px;font-size:0.75rem;" onclick="window.addLoreSkill('Historic')">+ Historic</button>` +
                         ` <button type="button" class="btn-theme" style="margin-left:4px;padding:2px 6px;font-size:0.75rem;" onclick="window.addLoreSkill('Materials')">+ Materials</button>` +
                         ` <button type="button" class="btn-theme" style="margin-left:4px;padding:2px 6px;font-size:0.75rem;" onclick="window.addLoreSkill('Racial')">+ Racial</button>` +
                         ` <button type="button" class="btn-theme" style="margin-left:4px;padding:2px 6px;font-size:0.75rem;" onclick="window.addLoreSkill('Region')">+ Region</button>` +
                         ` <button type="button" class="btn-theme" style="margin-left:4px;padding:2px 6px;font-size:0.75rem;" onclick="window.addLoreSkill('Religion')">+ Religion</button>` +
                         ` <button type="button" class="btn-theme" style="margin-left:4px;padding:2px 6px;font-size:0.75rem;" onclick="window.addLoreSkill('Spell')">+ Spell</button>` +
                         ` <button type="button" class="btn-theme" style="margin-left:4px;padding:2px 6px;font-size:0.75rem;" onclick="window.addLoreSkill('Custom')">+ Custom Lore</button>`;
        }
        let catStats = cat.stats;
        if (cat.name === "Power Manipulation" && window.getPowerManipulationStats) {
            const currentRealm = document.getElementById("realm_select")?.value || "Channeling";
            catStats = window.getPowerManipulationStats(currentRealm);
        } else if (cat.name === "Spellcasting" && window.getSpellcastingCategoryStats) {
            const currentRealm = document.getElementById("realm_select")?.value || "Channeling";
            catStats = window.getSpellcastingCategoryStats(currentRealm);
        }

        const catStatsDisplay = (catStats && catStats !== '-') ? catStats : '';

        catRow.innerHTML = `
            <td colspan="10"><strong>📂 ${cat.name} Category</strong> <span class="cat-stats">(Stats: <span id="cat_stats_header_${window.skillId(cat.name, '', 0)}">${catStatsDisplay || 'None'}</span>)</span>${addBtnHtml}</td>
        `;
        tbody.appendChild(catRow);

        cat.skills.forEach((sk, skIdx) => {
            const row = document.createElement("tr");
            row.className = "skill-row";
            const sk_id = window.skillId(cat.name, sk.name, skIdx);
            const isPlaceholder = sk.name.includes("<") || cat.name === "Lore";
            const isDynamicBiome = cat.name === "Environmental" && (sk.isDynamic || skIdx >= 4);
            const isDynamicLore = cat.name === "Lore" && sk.isDynamic;
            const deleteBtnHtml = (isDynamicBiome || isDynamicLore)
                ? ` <button type="button" class="btn-delete" style="margin-left:6px;padding:1px 5px;font-size:0.75rem;" onclick="${isDynamicLore ? 'window.removeLoreSkill(' + skIdx + ')' : 'window.removeSurvivalBiome(' + skIdx + ')'}" title="Remove Line">✖</button>`
                : '';

            let nameHtml;
            if (isPlaceholder) {
                const savedName = localStorage.getItem(`rmu_field_skill_name_${sk_id}`) || sk.name;
                nameHtml = `<td class="skill-name-col"><input type="text" id="skill_name_${sk_id}" class="skill-name-input" value="${savedName}" data-default="${sk.name}">${deleteBtnHtml}</td>`;
            } else {
                nameHtml = `<td class="skill-name-col">🔹 ${sk.name}${deleteBtnHtml}</td>`;
            }

            const defaultCost = (window.RMU_DATA.skillCategoryCosts[cat.name] && window.RMU_DATA.skillCategoryCosts[cat.name]["No Profession"]) || sk.cost || "2/4";

            let statsHtml;
            const skStatsDisplay = (sk.stats && sk.stats !== '-') ? sk.stats : null;
            if (cat.name === "Spellcasting") {
                statsHtml = `<td><input type="text" id="skill_stats_${sk_id}" class="skill-input readonly-input" value="${catStatsDisplay}" readonly></td>`;
            } else if (isPlaceholder) {
                const defaultStat = sk.stats || "St";
                const savedSkStat = localStorage.getItem(`rmu_field_skill_stats_${sk_id}`) || defaultStat;
                let statOptions;
                if (sk.stats === "St or Ag" || sk.stats === "Ag or St" || (cat.name.startsWith("Combat Training") && (!sk.stats || sk.stats === "St" || sk.stats === "Ag"))) {
                    statOptions = ["St", "Ag"];
                } else if (defaultStat && defaultStat !== '-') {
                    statOptions = [defaultStat];
                } else {
                    statOptions = ["St", "Ag"];
                }
                statsHtml = `<td><select id="skill_stats_${sk_id}" class="skill-stats-select">
                    ${statOptions.map(opt => `<option value="${opt}" ${savedSkStat === opt ? 'selected' : ''}>${catStatsDisplay ? catStatsDisplay + ' + ' : ''}${opt}</option>`).join('')}
                </select></td>`;
            } else {
                statsHtml = `<td><input type="text" id="skill_stats_${sk_id}" class="skill-input readonly-input" value="${catStatsDisplay ? catStatsDisplay + ' + ' : ''}${skStatsDisplay || 'None'}" readonly></td>`;
            }

            row.innerHTML = `
                ${nameHtml}
                <td><input type="text" id="skill_cost_${sk_id}" class="skill-input readonly-input" value="${defaultCost}" readonly></td>
                <td style="text-align:center"><input type="checkbox" id="skill_prof_${sk_id}" class="skill-prof-checkbox" title="Profession Skill (+1 bonus per rank)" style="cursor:pointer;transform:scale(1.1)"></td>
                ${statsHtml}
                <td><input type="number" id="skill_stat_bonus_${sk_id}" class="skill-input readonly-input" value="0" readonly></td>
                <td><input type="number" id="skill_ranks_${sk_id}" class="skill-input skill-rank-input" value="0" min="0"></td>
                <td><input type="number" id="skill_prof_bonus_${sk_id}" class="skill-input readonly-input" value="0" readonly></td>
                <td><input type="number" id="skill_item_${sk_id}" class="skill-input" value="0"></td>
                <td><input type="number" id="skill_special_${sk_id}" class="skill-input" value="0"></td>
                <td><input type="number" id="skill_total_${sk_id}" class="skill-input readonly-input highlight-total" value="-25" readonly></td>
            `;
            tbody.appendChild(row);

            if (isPlaceholder) {
                const nameInput = document.getElementById(`skill_name_${sk_id}`);
                if (nameInput) {
                    nameInput.addEventListener("input", () => {
                        localStorage.setItem(`rmu_field_skill_name_${sk_id}`, nameInput.value);
                    });
                }
                const statsSelect = document.getElementById(`skill_stats_${sk_id}`);
                if (statsSelect) {
                    statsSelect.addEventListener("change", () => {
                        localStorage.setItem(`rmu_field_skill_stats_${sk_id}`, statsSelect.value);
                        if (window.triggerAllCalculations) window.triggerAllCalculations();
                    });
                }
            }
        });
    });
}
window.renderSkillsList = renderSkillsList;

// -------------------------------------------------------------
// 5. PACE TABLE INITIALIZATION
// -------------------------------------------------------------
function initPaceTable() {
    const tbody = document.getElementById("pace_table_body");
    if (!tbody) return;
    tbody.innerHTML = `
        <tr><td>Creep</td><td id="pace_creep_rnd">10</td><td id="pace_creep_phase">3</td><td id="pace_creep_pen">-</td><td>None</td><td>-</td></tr>
        <tr><td>Walk</td><td id="pace_walk_rnd">20</td><td id="pace_walk_phase">5</td><td id="pace_walk_pen">-25 or 1AP</td><td id="pace_walk_limit">180</td><td>2 hours</td></tr>
        <tr><td>Jog</td><td id="pace_jog_rnd">40</td><td id="pace_jog_phase">10</td><td id="pace_jog_pen">-50 or 2AP</td><td id="pace_jog_limit">120</td><td>5 min</td></tr>
        <tr><td>Run</td><td id="pace_run_rnd">60</td><td id="pace_run_phase">15</td><td id="pace_run_pen">-75 or 3AP</td><td id="pace_run_limit">90</td><td>1 min</td></tr>
        <tr><td>Sprint</td><td id="pace_sprint_rnd">80</td><td id="pace_sprint_phase">20</td><td id="pace_sprint_pen">4AP</td><td id="pace_sprint_limit">60</td><td>2 rounds</td></tr>
        <tr><td>Dash</td><td id="pace_dash_rnd">100</td><td id="pace_dash_phase">25</td><td id="pace_dash_pen">4+ AP</td><td id="pace_dash_limit">30</td><td>1 round</td></tr>
    `;
}

// -------------------------------------------------------------
// 6. COMBAT ACTION REFERENCE
// -------------------------------------------------------------
function initCombatRef() {
    const panel = document.getElementById("combat_ref_panel");
    if (!panel) return;
    panel.innerHTML = "";

    const data = window.RMU_DATA;
    if (!data) return;

    for (const [catName, actions] of Object.entries(data.combatActionReference)) {
        const card = document.createElement("div");
        card.className = "combat-ref-card";
        card.innerHTML = `<h4>⚔️ ${catName}</h4>`;
        
        const list = document.createElement("ul");
        actions.forEach(act => {
            const li = document.createElement("li");
            li.textContent = act;
            list.appendChild(li);
        });
        card.appendChild(list);
        panel.appendChild(card);
    }
}

// -------------------------------------------------------------
// 7. DYNAMIC ROWS (Spell Components, Equipment, Injuries)
// -------------------------------------------------------------
function initDynamicTables() {
    const addCompBtn = document.getElementById("add_component");
    if (addCompBtn) {
        addCompBtn.onclick = () => addComponentRow();
    }

    const addGearBtn = document.getElementById("add_gear_item");
    if (addGearBtn) {
        addGearBtn.onclick = () => addGearRow();
    }

    const addInjuryBtn = document.getElementById("add_injury");
    if (addInjuryBtn) {
        addInjuryBtn.onclick = () => addInjuryRow();
    }

    const addSpellListBtn = document.getElementById("addSpellListBtn");
    if (addSpellListBtn) {
        addSpellListBtn.onclick = () => addSpellListModal();
    }

    // Default rows
    addGearRow("Spell Component Bag", 0, "Worn equipment");
    addGearRow("Traveling clothes & boots", 5, "Worn equipment");
    addGearRow("Steel Dagger", 1.5, "Worn equipment");
}

function addComponentRow(desc="", initVal=10, remVal=10, initWt=0.5, remWt=0.5) {
    const tbody = document.getElementById("components_body");
    if (!tbody) return;
    const row = document.createElement("tr");

    row.innerHTML = `
        <td><input type="text" class="comp-desc" value="${desc}" placeholder="Component name..."></td>
        <td><input type="number" class="comp-init-val" value="${initVal}"></td>
        <td><input type="number" class="comp-rem-val" value="${remVal}"></td>
        <td><input type="number" class="comp-init-wt" value="${initWt}"></td>
        <td><input type="number" class="comp-rem-wt" value="${remWt}"></td>
        <td><button class="btn-delete" type="button">🗑️</button></td>
    `;

    const delBtn = row.querySelector(".btn-delete");
    if (delBtn) {
        delBtn.onclick = () => {
            row.remove();
            if (window.triggerAllCalculations) window.triggerAllCalculations();
        };
    }

    tbody.appendChild(row);
    if (window.triggerAllCalculations) window.triggerAllCalculations();
}
window.addComponentRow = addComponentRow;

function addGearRow(name="", weight=0, location="Worn equipment") {
    const tbody = document.getElementById("equipment_table_body");
    if (!tbody) return;
    const row = document.createElement("tr");

    row.innerHTML = `
        <td><input type="text" class="gear-name" value="${name}" placeholder="Item name..."></td>
        <td><input type="number" class="gear-weight" value="${weight}" step="0.1"></td>
        <td>
            <select class="gear-location">
                <option value="Worn equipment" ${location === "Worn equipment" ? "selected" : ""}>Worn</option>
                <option value="In backpack" ${location === "In backpack" ? "selected" : ""}>Backpack</option>
                <option value="In saddlebags" ${location === "In saddlebags" ? "selected" : ""}>Saddlebags</option>
                <option value="Stored elsewhere" ${location === "Stored elsewhere" ? "selected" : ""}>Stored elsewhere</option>
            </select>
        </td>
        <td><button class="btn-delete" type="button">🗑️</button></td>
    `;

    const delBtn = row.querySelector(".btn-delete");
    if (delBtn) {
        delBtn.onclick = () => {
            row.remove();
            if (window.triggerAllCalculations) window.triggerAllCalculations();
        };
    }

    tbody.appendChild(row);
    if (window.triggerAllCalculations) window.triggerAllCalculations();
}
window.addGearRow = addGearRow;

function addInjuryRow(desc="", penalty=0, bleed=0, severity="Light") {
    const tbody = document.getElementById("injury_body");
    if (!tbody) return;
    const row = document.createElement("tr");

    row.innerHTML = `
        <td><input type="text" class="injury-desc" value="${desc}" placeholder="e.g. Cut to forearm"></td>
        <td><input type="number" class="injury-penalty" value="${penalty}"></td>
        <td><input type="number" class="injury-bleed" value="${bleed}"></td>
        <td>
            <select class="injury-severity">
                <option value="Light" ${severity === "Light" ? "selected" : ""}>Light</option>
                <option value="Medium" ${severity === "Medium" ? "selected" : ""}>Medium</option>
                <option value="Severe" ${severity === "Severe" ? "selected" : ""}>Severe</option>
            </select>
        </td>
        <td><button class="btn-delete" type="button">🗑️</button></td>
    `;

    const delBtn = row.querySelector(".btn-delete");
    if (delBtn) {
        delBtn.onclick = () => {
            row.remove();
            if (window.triggerAllCalculations) window.triggerAllCalculations();
        };
    }

    tbody.appendChild(row);
    if (window.triggerAllCalculations) window.triggerAllCalculations();
}
window.addInjuryRow = addInjuryRow;

window.getSpellListsForProfession = function(professionName) {
    const data = window.RMU_DATA;
    const meta = data.spellListMeta || {};
    const lists = data.spellLists || {};

    // Use profession realm, or fall back to realm_select dropdown for non-casters
    let realm = data.professionRealm ? data.professionRealm[professionName] : null;
    if (!realm) {
        realm = document.getElementById("realm_select")?.value || null;
    }
    if (!realm) return [];

    const result = [];
    const added = new Set();

    // Add profession-specific Base lists
    if (data.professionBaseLists && data.professionBaseLists[professionName]) {
        for (const baseList of data.professionBaseLists[professionName]) {
            if (lists[baseList] && !added.has(baseList)) {
                result.push(baseList);
                added.add(baseList);
            }
        }
    }

    // Add realm-matched lists (Open, Closed, Arcane, Restricted)
    for (const listName of Object.keys(lists)) {
        if (added.has(listName)) continue;
        const listMeta = meta[listName];
        if (!listMeta) continue;

        // Base type lists are handled by professionBaseLists only
        if (listMeta.type === "Base") continue;

        if (listMeta.realm === null) {
            result.push(listName);
        } else {
            const realmSet = new Set(realm.split('/'));
            if (listMeta.realm === "Arcane") {
                if (realmSet.has("Arcane")) result.push(listName);
            } else {
                if (realmSet.has(listMeta.realm)) result.push(listName);
            }
        }
    }

    result.sort((a, b) => {
        const typeOrder = { Base: 0, Open: 1, Closed: 2, Arcane: 3, Restricted: 4 };
        const ta = typeOrder[meta[a]?.type] ?? 99;
        const tb = typeOrder[meta[b]?.type] ?? 99;
        if (ta !== tb) return ta - tb;
        return a.localeCompare(b);
    });

    return result;
};

function addSpellListModal() {
    const existing = document.getElementById("spellListModalOverlay");
    if (existing) existing.remove();

    const overlay = document.createElement("div");
    overlay.id = "spellListModalOverlay";
    overlay.className = "modal-overlay";
    overlay.style.cssText = "display:flex;position:fixed;top:0;left:0;width:100%;height:100%;background:rgba(0,0,0,0.6);z-index:1000;align-items:center;justify-content:center";

    const box = document.createElement("div");
    box.className = "modal-content";
    box.style.cssText = "max-width:500px;padding:1.5rem";

    const title = document.createElement("h3");
    title.textContent = "Add Spell List";
    box.appendChild(title);

    const label = document.createElement("label");
    label.style.cssText = "display:block;margin:1rem 0;font-weight:500";
    label.textContent = "Select a spell list:";

    const select = document.createElement("select");
    select.id = "spellListModalSelect";
    select.style.cssText = "width:100%;padding:0.5rem;font-size:1rem;margin-top:0.3rem";

    const profName = document.getElementById("profession_select")?.value || "";
    const lists = window.getSpellListsForProfession(profName);

    if (lists.length === 0) {
        const opt = document.createElement("option");
        opt.value = "";
        opt.textContent = "-- No spell lists available for this realm --";
        select.appendChild(opt);
    } else {
        let currentGroup = null;
        lists.forEach(name => {
            const meta = window.RMU_DATA.spellListMeta?.[name];
            const typeLabel = meta ? (meta.type + (meta.realm ? ` (${meta.realm})` : "")) : "";
            if (meta && (!currentGroup || currentGroup.label !== typeLabel)) {
                currentGroup = document.createElement("optgroup");
                currentGroup.label = typeLabel;
                select.appendChild(currentGroup);
            }
            const opt = document.createElement("option");
            opt.value = name;
            opt.textContent = name;
            (currentGroup || select).appendChild(opt);
        });
    }

    label.appendChild(select);
    box.appendChild(label);

    const btnRow = document.createElement("div");
    btnRow.style.cssText = "display:flex;gap:0.5rem;justify-content:flex-end;margin-top:1rem";

    const addBtn = document.createElement("button");
    addBtn.className = "btn-save";
    addBtn.textContent = "Add";
    addBtn.onclick = () => {
        const selected = select.value;
        if (!selected) return;
        addSpellListRow(selected);
        overlay.remove();
    };

    const cancelBtn = document.createElement("button");
    cancelBtn.className = "btn-action";
    cancelBtn.textContent = "Cancel";
    cancelBtn.onclick = () => overlay.remove();

    btnRow.appendChild(addBtn);
    btnRow.appendChild(cancelBtn);
    box.appendChild(btnRow);

    overlay.appendChild(box);
    document.body.appendChild(overlay);

    overlay.onclick = (e) => { if (e.target === overlay) overlay.remove(); };
}

window.addSpellListRow = function(listName, ranks, type) {
    ranks = ranks != null ? ranks : 1;
    const meta = window.RMU_DATA.spellListMeta?.[listName];
    const typeOptions = [
        { value: "Base List +5", label: "Base List (+5)" },
        { value: "Open List +0", label: "Open List (+0)" },
        { value: "Closed List -10", label: "Closed List (-10)" },
        { value: "Arcane List -15", label: "Arcane List (-15)" },
        { value: "Restricted -20", label: "Restricted (-20)" }
    ];
    if (type == null && meta) {
        const t = meta.type;
        if (t === "Base") type = "Base List +5";
        else if (t === "Open") type = "Open List +0";
        else if (t === "Closed") type = "Closed List -10";
        else if (t === "Arcane") type = "Arcane List -15";
        else if (t === "Restricted") type = "Restricted -20";
        else type = "Open List +0";
    } else if (type == null) {
        type = "Open List +0";
    }

    const tbody = document.getElementById("learned_lists_body");
    if (!tbody) return;

    const row = document.createElement("tr");
    row.innerHTML = `
        <td><strong class="spell-list-name">${listName}</strong></td>
        <td><input type="number" class="spell-list-ranks" value="${ranks}" min="0"></td>
        <td>
            <select class="spell-list-type">
                ${typeOptions.map(o => `<option value="${o.value}" ${o.value === type ? "selected" : ""}>${o.label}</option>`).join('')}
            </select>
        </td>
        <td><input type="number" class="spell-list-bonus readonly-input" value="0" readonly></td>
        <td><button class="btn-delete" type="button">🗑️</button></td>
    `;

    const delBtn = row.querySelector(".btn-delete");
    if (delBtn) {
        delBtn.onclick = () => {
            row.remove();
            updateSpellListDropdowns();
            triggerAllCalculations();
        };
    }

    tbody.appendChild(row);
    updateSpellListDropdowns();
    triggerAllCalculations();
}

window.updateSpellListDropdowns = function() {
    const learnedLists = document.querySelectorAll("#learned_lists_body tr");
    const activeSpellSelect = document.getElementById("active_spell_list_select");
    
    let options = `<option value="">-- Choose List --</option>`;
    learnedLists.forEach(row => {
        const name = row.querySelector(".spell-list-name").textContent;
        options += `<option value="${name}">${name}</option>`;
    });

    if (activeSpellSelect) activeSpellSelect.innerHTML = options;
};

// -------------------------------------------------------------
// 8. DYNAMIC CALCULATIONS & PROPAGATION
// -------------------------------------------------------------
function wireChangeEvents() {
    document.addEventListener("input", e => {
        if (e.target.classList.contains("stat-input") || 
            e.target.id === "char_level" || 
            e.target.id === "weight_lbs" || 
            e.target.id === "strength_bonus" ||
            e.target.classList.contains("gear-weight") ||
            e.target.classList.contains("gear-location") ||
            e.target.classList.contains("comp-rem-val") ||
            e.target.classList.contains("comp-rem-wt") ||
            e.target.classList.contains("injury-penalty") ||
            e.target.classList.contains("spell-list-ranks") ||
            e.target.classList.contains("spell-list-type") ||
            e.target.classList.contains("skill-rank-input") ||
            e.target.classList.contains("skill-input") ||
            e.target.id.startsWith("ritual_") ||
            e.target.id.startsWith("rit_param_") ||
            e.target.id.startsWith("cast_") ||
            e.target.id.startsWith("mastery_")
        ) {
            triggerAllCalculations();
        }
    });

    document.addEventListener("change", e => {
        if (e.target.id === "race_select" || 
            e.target.id === "profession_select" || 
            e.target.id === "culture_select" ||
            e.target.id === "weapon_select" ||
            e.target.id === "shield_select" ||
            e.target.id === "cover_select" ||
            e.target.id === "mount_select" ||
            e.target.classList.contains("skill-prof-checkbox") ||
            e.target.classList.contains("armor-type-select") ||
            e.target.id === "active_spell_list_select" ||
            e.target.id.startsWith("ritual_") ||
            e.target.id.startsWith("rit_param_") ||
            e.target.id.startsWith("cast_")
        ) {
            if (e.target.id === "race_select") onRaceChanged();
            if (e.target.id === "profession_select") onProfessionChanged();
            if (e.target.id === "culture_select") onCultureChanged();
            if (e.target.id === "weapon_select") onWeaponChanged();
            if (e.target.id === "mount_select") onMountChanged();
            if (e.target.classList.contains("armor-type-select")) onArmorPieceChanged(e.target);
            if (e.target.id === "active_spell_list_select") onSpellListSelected();
            
            triggerAllCalculations();
        }
    });

    const skillSearch = document.getElementById("skillSearch");
    if (skillSearch) {
        skillSearch.addEventListener("input", () => {
            const q = skillSearch.value.toLowerCase();
            document.querySelectorAll(".skill-row").forEach(row => {
                const name = row.querySelector(".skill-name-col").textContent.toLowerCase();
                if (name.includes(q)) {
                    row.style.display = "";
                } else {
                    row.style.display = "none";
                }
            });
        });
    }

    const toggleRanksView = document.getElementById("toggleRanksView");
    if (toggleRanksView) {
        toggleRanksView.addEventListener("click", () => {
            document.body.classList.toggle("level-up-active");
            toggleRanksView.textContent = document.body.classList.contains("level-up-active") ? "Normal Mode" : "Level Up Mode";
        });
    }

    // House Rules toggle — unlock/lock skill cost fields
    const houseRulesToggle = document.getElementById("houseRulesToggle");
    if (houseRulesToggle) {
        houseRulesToggle.addEventListener("change", () => {
            const enabled = houseRulesToggle.checked;
            const label = houseRulesToggle.closest(".house-rules-toggle");
            if (label) label.classList.toggle("active", enabled);
            toggleHouseRulesCostEdit(enabled);
        });
    }
}

// Track which cost fields have been manually overridden by House Rules
window._houseRuleOverrides = {};

function toggleHouseRulesCostEdit(enabled) {
    const costInputs = document.querySelectorAll('[id^="skill_cost_"]');
    costInputs.forEach(input => {
        if (enabled) {
            // Unlock: remove readonly, add editable styling
            input.readOnly = false;
            input.classList.remove("readonly-input");
            input.classList.add("skill-cost-editable");
            // Store the original profession-derived cost so we can revert later
            if (!input.dataset.originalCost) {
                input.dataset.originalCost = input.value;
            }
            // Listen for manual edits to track overrides
            if (!input._houseRuleListener) {
                input._houseRuleListener = () => {
                    window._houseRuleOverrides[input.id] = input.value;
                };
                input.addEventListener("input", input._houseRuleListener);
            }
        } else {
            // Lock: restore readonly and revert un-overridden costs
            input.readOnly = true;
            input.classList.add("readonly-input");
            input.classList.remove("skill-cost-editable");
            // Revert to the profession cost (clear overrides)
            if (input.dataset.originalCost) {
                input.value = input.dataset.originalCost;
                delete input.dataset.originalCost;
            }
            // Remove override tracking
            delete window._houseRuleOverrides[input.id];
            if (input._houseRuleListener) {
                input.removeEventListener("input", input._houseRuleListener);
                delete input._houseRuleListener;
            }
        }
    });
}

function onRaceChanged() {
    const raceName = document.getElementById("race_select").value;
    const raceData = window.RMU_DATA.races.find(r => r.Race === raceName);
    if (!raceData) return;

    document.getElementById("size_cat").value = raceData.Size || "M";
    document.getElementById("healing_mult").value = raceData["Recovery Mult"] || "1x";
    document.getElementById("char_bmr").value = raceData.Stride === 0 ? "20" : 20 + Number(raceData.Stride);
    document.getElementById("racial_dps").value = raceData["Bonus DPs"] || 0;
    document.getElementById("vision").value = raceData["Racial Talents and Flaws"].includes("Darkvision") ? "Darkvision" : "Normal";

    STAT_NAMES.forEach(stat => {
        const id_prefix = stat.toLowerCase().replace(" ", "_");
        const racial_input = document.getElementById(`stat_${id_prefix}_racial`);
        if (racial_input) {
            racial_input.value = Number(raceData[stat]) || 0;
        }
    });

    document.getElementById("rr_channeling_racial").value = Number(raceData["Channeling"]) || 0;
    document.getElementById("rr_essence_racial").value = Number(raceData["Essence"]) || 0;
    document.getElementById("rr_mentalism_racial").value = Number(raceData["Mentalism"]) || 0;
    document.getElementById("rr_physical_racial").value = Number(raceData["Physical"]) || 0;

    const raceDesc = document.getElementById("race_talent_desc");
    if (raceDesc) {
        const text = raceData["Racial Talents and Flaws"] || "";
        raceDesc.textContent = text.split("\n").filter(l => l.trim()).map(l => l.trim().replace("?", "★")).join("\n");
    }
}

function onProfessionChanged() {
    const profName = document.getElementById("profession_select").value;
    
    // Auto-set realm based on profession
    const realmSelect = document.getElementById("realm_select");
    if (realmSelect && profName) {
        const pr = window.RMU_DATA.professionRealm;
        if (pr && pr[profName]) {
            realmSelect.value = pr[profName];
        }
    }
    
    const spellcastingMap = {
        "Magic Ritual": "Magical Ritual",
        "Base": "Base/Open",
        "Open": "Base/Open",
        "Closed": "Closed",
        "Arcane": "Arcane",
        "Restricted": "Restricted"
    };

    window.RMU_DATA.skills.forEach(cat => {
        if (cat.name === "Spellcasting") {
            cat.skills.forEach((sk, skIdx) => {
                const sk_id = window.skillId(cat.name, sk.name, skIdx);
                const cost_el = document.getElementById(`skill_cost_${sk_id}`);
                if (!cost_el) return;
                // Skip fields manually overridden by House Rules
                if (window._houseRuleOverrides && window._houseRuleOverrides[cost_el.id]) return;
                const prefix = sk.name.split(":")[0];
                const srcCategory = spellcastingMap[prefix];
                const mappedCost = srcCategory ? window.RMU_DATA.skillCategoryCosts[srcCategory]?.[profName] : null;
                if (mappedCost) {
                    cost_el.value = mappedCost;
                    if (cost_el.dataset) cost_el.dataset.originalCost = mappedCost;
                }
            });
            return;
        }
        const cost = window.RMU_DATA.skillCategoryCosts[cat.name] ? window.RMU_DATA.skillCategoryCosts[cat.name][profName] : null;
        if (cost) {
            cat.skills.forEach((sk, skIdx) => {
                const sk_id = window.skillId(cat.name, sk.name, skIdx);
                const cost_el = document.getElementById(`skill_cost_${sk_id}`);
                if (cost_el) {
                    // Skip fields manually overridden by House Rules
                    if (window._houseRuleOverrides && window._houseRuleOverrides[cost_el.id]) return;
                    cost_el.value = cost;
                    if (cost_el.dataset) cost_el.dataset.originalCost = cost;
                }
            });
        }
    });
}

function onCultureChanged() {
    const cultureName = document.getElementById("culture_select").value;
    if (cultureName && window.applyCultureRanks) {
        window.applyCultureRanks(cultureName);
    }
}

function onWeaponChanged() {
    const wname = document.getElementById("weapon_select").value;
    const wdata = window.RMU_DATA.weapons.find(w => w.name === wname);
    if (!wdata) return;

    document.getElementById("weapon_category").value = wdata.table || "1H Cleaving";
    document.getElementById("weap_length").value = wdata.length || 0;
    document.getElementById("weap_strength").value = wdata.strength || 0;
    document.getElementById("weap_weight").value = wdata.weight || 0;
    document.getElementById("weap_fumble").value = wdata.fumble || 0;
}

function onMountChanged() {
    const mname = document.getElementById("mount_select").value;
    const mdata = window.RMU_DATA.mounts.find(m => m.name === mname);
    if (!mdata) {
        document.getElementById("mount_weight").value = 0;
        document.getElementById("mount_bmr").value = 0;
        document.getElementById("mount_at").value = 0;
        document.getElementById("mount_hits").value = 0;
        document.getElementById("mount_endurance").value = 0;
        document.getElementById("mount_ob_db_size").value = "-";
        return;
    }

    document.getElementById("mount_weight").value = mdata.weight;
    document.getElementById("mount_bmr").value = mdata.bmr;
    document.getElementById("mount_at").value = mdata.at;
    document.getElementById("mount_hits").value = mdata.hits;
    document.getElementById("mount_endurance").value = mdata.endurance;
    document.getElementById("mount_ob_db_size").value = `OB: ${mdata.ob} / DB: ${mdata.db} / Size: ${mdata.size}`;
}

function onArmorPieceChanged(selectEl) {
    const selectedOpt = selectEl.options[selectEl.selectedIndex];
    const id_prefix = selectEl.id.replace("armor_type_", "");

    document.getElementById(`armor_enc_${id_prefix}`).value = selectedOpt.dataset.enc || 0;
    document.getElementById(`armor_man_${id_prefix}`).value = selectedOpt.dataset.man || 0;
    document.getElementById(`armor_ran_${id_prefix}`).value = selectedOpt.dataset.ran || 0;
    document.getElementById(`armor_per_${id_prefix}`).value = selectedOpt.dataset.per || 0;
}

function onSpellListSelected() {
    const listName = document.getElementById("active_spell_list_select").value;
    const spells = window.RMU_DATA.spellLists[listName] || window.RMU_DATA.spellLists["Barrier Law"] || [];
    const tbody = document.getElementById("list_spells_body");
    if (!tbody) return;
    
    tbody.innerHTML = "";
    if (spells.length === 0) {
        tbody.innerHTML = `<tr><td colspan="7" class="text-center italic">No spells found or custom list selected.</td></tr>`;
        return;
    }

    spells.forEach(s => {
        const row = document.createElement("tr");
        row.innerHTML = `
            <td><strong>${s.level}</strong></td>
            <td>${s.name}</td>
            <td>${s.aoe || '-'}</td>
            <td>${s.duration || '-'}</td>
            <td>${s.range || '-'}</td>
            <td>${s.type || '-'}</td>
            <td>${s.notes || '-'}</td>
        `;
        tbody.appendChild(row);
    });
}

// 8.7 Main triggering calculations loop
window.triggerAllCalculations = function() {
    const level = Number(document.getElementById("char_level").value) || 1;
    
    // Calculate primary stats
    let strengthBonus = 0;
    let agilityBonus = 0;
    let constitutionBonus = 0;
    let empathyBonus = 0;
    let quicknessBonus = 0;
    let memoryBonus = 0;
    let intuitionBonus = 0;
    let reasoningBonus = 0;
    let selfDisciplineBonus = 0;
    let presenceBonus = 0;
    let presenceStat = 50;

    STAT_NAMES.forEach(stat => {
        const id_prefix = stat.toLowerCase().replace(" ", "_");
        const temp = Number(document.getElementById(`stat_${id_prefix}_temp`)?.value) || 50;
        const racial = Number(document.getElementById(`stat_${id_prefix}_racial`)?.value) || 0;
        const special = Number(document.getElementById(`stat_${id_prefix}_special`)?.value) || 0;

        const bonus = window.calcStatBonus(temp);
        const total = bonus + racial + special;
        
        const bonus_el = document.getElementById(`stat_${id_prefix}_bonus`);
        const total_el = document.getElementById(`stat_${id_prefix}_total`);
        if (bonus_el) bonus_el.value = bonus;
        if (total_el) total_el.value = total;

        if (stat === "Strength") strengthBonus = total;
        if (stat === "Agility") agilityBonus = total;
        if (stat === "Constitution") constitutionBonus = total;
        if (stat === "Empathy") empathyBonus = total;
        if (stat === "Quickness") quicknessBonus = total;
        if (stat === "Memory") memoryBonus = total;
        if (stat === "Intuition") intuitionBonus = total;
        if (stat === "Reasoning") reasoningBonus = total;
        if (stat === "Self Discipline") selfDisciplineBonus = total;
        if (stat === "Presence") {
            presenceBonus = total;
            presenceStat = total;
        }
    });

    // Calculate resistances
    RR_NAMES.forEach(rr => {
        const id_prefix = rr.toLowerCase().replace(" ", "_");
        const racial = Number(document.getElementById(`rr_${id_prefix}_racial`)?.value) || 0;
        const realm = Number(document.getElementById(`rr_${id_prefix}_realm`)?.value) || 0;
        const special = Number(document.getElementById(`rr_${id_prefix}_special`)?.value) || 0;

        const levelBonus = level * 2;
        
        let statBonus = 0;
        if (rr === "Channeling") statBonus = intuitionBonus;
        if (rr === "Essence") statBonus = empathyBonus;
        if (rr === "Mentalism") statBonus = presenceBonus;
        if (rr === "Physical") statBonus = constitutionBonus;
        if (rr === "Fear") statBonus = selfDisciplineBonus;

        const total = racial + statBonus + realm + levelBonus + special;
        
        const stat_el = document.getElementById(`rr_${id_prefix}_stat`);
        const level_el = document.getElementById(`rr_${id_prefix}_level`);
        const total_el = document.getElementById(`rr_${id_prefix}_total`);

        if (stat_el) stat_el.value = statBonus;
        if (level_el) level_el.value = levelBonus;
        if (total_el) total_el.value = total;
    });

    // Active Gear & Money Weight Calculations
    let carriedWeight = 0;
    let backpackWeight = 0;
    let saddlebagsWeight = 0;
    let elsewhereWeight = 0;

    document.querySelectorAll("#equipment_table_body tr").forEach(row => {
        const wt = Number(row.querySelector(".gear-weight")?.value) || 0;
        const loc = row.querySelector(".gear-location")?.value;
        if (loc === "In backpack") backpackWeight += wt;
        else if (loc === "In saddlebags") saddlebagsWeight += wt;
        else if (loc === "Stored elsewhere") elsewhereWeight += wt;
        else carriedWeight += wt;
    });

    const totalCarried = carriedWeight + backpackWeight;
    const bodyWeight = Number(document.getElementById("weight_lbs").value) || 175;
    const allowance = window.calcWeightAllowance(bodyWeight, strengthBonus);
    const encPenalty = window.calcEncumbrancePenalty(totalCarried, allowance);

    document.getElementById("weight_allow").value = allowance;
    document.getElementById("load_pct").value = ((totalCarried / allowance) * 100).toFixed(1) + "%";
    document.getElementById("enc_penalty").value = encPenalty;

    document.getElementById("wt_backpack").textContent = backpackWeight.toFixed(1) + " lbs";
    document.getElementById("wt_saddlebags").textContent = saddlebagsWeight.toFixed(1) + " lbs";
    document.getElementById("wt_elsewhere").textContent = elsewhereWeight.toFixed(1) + " lbs";
    document.getElementById("wt_carried").textContent = totalCarried.toFixed(1) + " lbs";

    // Money worth
    const cp = Number(document.getElementById("money_cp").value) || 0;
    const bp = Number(document.getElementById("money_bp")?.value) || 0;
    const sp = Number(document.getElementById("money_sp").value) || 0;
    const gp = Number(document.getElementById("money_gp").value) || 0;
    const gems = Number(document.getElementById("money_gems").value) || 0;
    const totalWorth = (cp * 0.01) + (bp * 0.1) + sp + (gp * 10) + gems;
    document.getElementById("total_money_sp").textContent = totalWorth.toFixed(1) + " sp";

    // Components weight
    let compVal = 0;
    let compWt = 0;
    document.querySelectorAll("#components_body tr").forEach(row => {
        compVal += Number(row.querySelector(".comp-rem-val")?.value) || 0;
        compWt += Number(row.querySelector(".comp-rem-wt")?.value) || 0;
    });
    document.getElementById("total_comp_val").value = compVal.toFixed(1);
    document.getElementById("total_comp_wt").value = compWt.toFixed(1);

    // Armor Pieces
    let totEnc = 0;
    let totMan = 0;
    let totRan = 0;
    let totPer = 0;

    ARMOR_LOCATIONS.forEach(loc => {
        const id_prefix = loc.toLowerCase().replace(" ", "_");
        totEnc += Number(document.getElementById(`armor_enc_${id_prefix}`)?.value) || 0;
        totMan += Number(document.getElementById(`armor_man_${id_prefix}`)?.value) || 0;
        totRan += Number(document.getElementById(`armor_ran_${id_prefix}`)?.value) || 0;
        totPer += Number(document.getElementById(`armor_per_${id_prefix}`)?.value) || 0;
    });

    document.getElementById("tot_armor_enc").textContent = totEnc.toFixed(2);
    document.getElementById("tot_armor_man").textContent = totMan;
    document.getElementById("tot_armor_ran").textContent = totRan;
    document.getElementById("tot_armor_per").textContent = totPer;

    // Defense net armor penalty
    const armorSkill = Number(document.getElementById("armor_skill_bonus").value) || 0;
    const netArmorPenalty = window.calcNetArmorPenalty(totMan, armorSkill);
    document.getElementById("armor_db_penalty").value = netArmorPenalty;

    const shieldVal = document.getElementById("shield_select").value;
    let shieldBase = 0;
    if (shieldVal === "Target") shieldBase = 10;
    else if (shieldVal === "Normal") shieldBase = 15;
    else if (shieldVal === "Full") shieldBase = 20;
    else if (shieldVal === "Wall") shieldBase = 25;

    const shieldSpecial = Number(document.getElementById("shield_special").value) || 0;
    const totalShieldDB = shieldBase > 0 ? shieldBase + shieldSpecial : 0;
    document.getElementById("total_shield_db").value = totalShieldDB;

    const coverVal = document.getElementById("cover_select").value;
    let coverBonus = 0;
    if (coverVal === "Light") coverBonus = 15;
    else if (coverVal === "Medium") coverBonus = 25;
    else if (coverVal === "Heavy") coverBonus = 40;
    else if (coverVal === "Full") coverBonus = 60;

    const specialDB = Number(document.getElementById("defensive_special").value) || 0;
    document.getElementById("base_db").value = quicknessBonus;
    
    const finalDB = window.calcFinalDB(quicknessBonus, netArmorPenalty, totalShieldDB, coverBonus, specialDB, encPenalty);
    document.getElementById("final_db").value = finalDB;

    // Mount pace
    const mountPace = document.getElementById("mount_pace")?.value || "Walk";
    let mountPacePenalty = 0;
    if (mountPace === "Jog") mountPacePenalty = -50;
    else if (mountPace === "Run") mountPacePenalty = -75;
    else if (mountPace === "Sprint") mountPacePenalty = -100;
    document.getElementById("mount_pace_penalty").value = mountPacePenalty;

    // Injuries penalty
    let injuryPenaltyTotal = 0;
    document.querySelectorAll("#injury_body tr").forEach(row => {
        injuryPenaltyTotal += Number(row.querySelector(".injury-penalty")?.value) || 0;
    });


    document.getElementById("atk_injury_penalty").value = injuryPenaltyTotal;

    // Spellcasting modifiers (Table 4-2)
    const castRealm = document.getElementById("realm_select")?.value || "Channeling";
    
    // Core SCR components
    const listRanks = Number(document.getElementById("cast_list_ranks")?.value) || 0;
    const listType = Number(document.getElementById("cast_list_type")?.value) || 0;
    
    // Realm stat bonus: use the realm stat from stat bonuses
    const realmStatMap = { "Channeling": "intuition", "Essence": "empathy", "Mentalism": "presence" };
    const primaryRealm = castRealm.split('/')[0];
    const statKey = realmStatMap[primaryRealm] || "intuition";
    const realmStatBonus = Number(document.getElementById(`stat_${statKey}_total`)?.value) || 0;
    const castRealmStatEl = document.getElementById("cast_realm_stat");
    if (castRealmStatEl) castRealmStatEl.value = realmStatBonus;
    
    // Caster modifiers
    const handsStatus = document.getElementById("cast_hands")?.value || "None";
    const handsMod = window.RMU_DATA.handsModifiers[handsStatus] ? Number(window.RMU_DATA.handsModifiers[handsStatus][castRealm]) || 0 : 0;
    
    const voiceStatus = document.getElementById("cast_voice")?.value || "None";
    const voiceMod = window.RMU_DATA.voiceModifiers[voiceStatus] ? Number(window.RMU_DATA.voiceModifiers[voiceStatus][castRealm]) || 0 : 0;
    
    const subtletyStatus = document.getElementById("cast_subtlety")?.value || "None";
    const subtletyMod = window.RMU_DATA.subtletyModifiers ? Number(window.RMU_DATA.subtletyModifiers[subtletyStatus]?.[castRealm]) || 0 : 0;
    
    const helmetStatus = document.getElementById("cast_helmet")?.value || "1";
    const helmetPenalty = window.RMU_DATA.helmetModifiers[helmetStatus] ? Number(window.RMU_DATA.helmetModifiers[helmetStatus][castRealm]) || 0 : 0;
    
    const bodyStatus = document.getElementById("cast_body_armor")?.value || "None";
    const armorMult = window.RMU_DATA.casterArmorModifiers[bodyStatus] ? Number(window.RMU_DATA.casterArmorModifiers[bodyStatus][castRealm]) || 0 : 0;
    
    // Total armor encumbrance from armor pieces table
    let armorEncTotal = 0;
    ARMOR_LOCATIONS.forEach(loc => {
        const id_prefix = loc.toLowerCase().replace(" ", "_");
        armorEncTotal += Number(document.getElementById(`armor_enc_${id_prefix}`)?.value) || 0;
    });
    const armorEncPct = armorEncTotal; // stored as decimal (e.g., 0.25 = 25%)
    const castArmorEncEl = document.getElementById("cast_armor_enc_pct");
    if (castArmorEncEl) castArmorEncEl.value = (armorEncPct * 100).toFixed(0) + '%';
    
    const fastCastMod = Number(document.getElementById("cast_fast")?.value) || 0;
    const prepRounds = document.getElementById("cast_prep_rounds")?.value || "0";
    const castSpecial = Number(document.getElementById("cast_special")?.value) || 0;
    
    // Overcasting: -20 per spell level above caster's level
    const spellLevel = Number(document.getElementById("cast_spell_level")?.value) || 1;
    const overcastLevels = Math.max(0, spellLevel - level);
    const overcastPenalty = overcastLevels * -20;
    const overcastEl = document.getElementById("cast_overcast_penalty");
    if (overcastEl) overcastEl.value = overcastLevels > 0 ? `${overcastPenalty} (${overcastLevels} level(s) above)` : '0';

    const finalCastMod = window.calcFinalCastMod(
        listRanks, realmStatBonus, listType, prepRounds, handsMod, voiceMod,
        subtletyMod, helmetPenalty, armorMult, armorEncPct,
        fastCastMod, overcastPenalty, castSpecial
    );

    const finalCastModEl = document.getElementById("final_cast_mod");
    if (finalCastModEl) finalCastModEl.value = finalCastMod;
    const castRoll = Number(document.getElementById("cast_roll")?.value) || 50;
    const castResultTotalEl = document.getElementById("cast_result_total");
    if (castResultTotalEl) castResultTotalEl.value = finalCastMod + castRoll;

    // Spell mastery (Section 4.6)
    const masterySkillBonus = Number(document.getElementById("mastery_skill_bonus")?.value) || 0;
    const masteryDiff = Number(document.getElementById("mastery_difficulty")?.value) || 0;
    const masteryRequired = window.calcMasteryRequired(masterySkillBonus, masteryDiff);
    const masteryReqEl = document.getElementById("mastery_required");
    if (masteryReqEl) masteryReqEl.value = masteryRequired;

    const masteryRoll = Number(document.getElementById("mastery_roll")?.value) || 50;
    const masteryResEl = document.getElementById("mastery_result");
    if (masteryResEl) masteryResEl.value = masteryRoll >= masteryRequired ? "Success" : "Failure";

    // Attack calculation
    const activeWeapon = document.getElementById("weapon_select")?.value || "";
    const wdata = window.RMU_DATA.weapons.find(w => w.name === activeWeapon);
    
    const w_ranks = Number(document.getElementById("weap_skill_ranks")?.value) || 0;
    const rankBonus = window.calcRankBonus(w_ranks);
    const weapSkillTotal = rankBonus + agilityBonus;

    const weapSpecial = Number(document.getElementById("weap_special")?.value) || 0;
    const apSpentStr = document.getElementById("weap_ap_spent")?.value || "4+";
    let apPenalty = 0;
    if (apSpentStr === "3") apPenalty = -25;
    else if (apSpentStr === "2") apPenalty = -50;

    const parryAmount = Number(document.getElementById("weap_parry")?.value) || 0;
    const facingMod = Number(document.getElementById("atk_facing")?.value) || 0;
    const situationalMod = Number(document.getElementById("weap_situational")?.value) || 0;
    const targetCondition = Number(document.getElementById("target_condition")?.value) || 0;
    const slayingBonus = Number(document.getElementById("slaying_bonus")?.value) || 0;

    const finalOB = window.calcFinalOB(
        weapSkillTotal, weapSpecial + apPenalty, facingMod, 
        situationalMod, targetCondition, slayingBonus, 
        parryAmount, injuryPenaltyTotal
    );

    const finalObEl = document.getElementById("final_ob");
    if (finalObEl) finalObEl.value = finalOB;
    const attackRoll = Number(document.getElementById("attack_roll_input")?.value) || 50;
    const totalAttackRollEl = document.getElementById("total_attack_roll");
    if (totalAttackRollEl) totalAttackRollEl.value = finalOB + attackRoll;

    // Recalculate spell list bonuses
    document.querySelectorAll("#learned_lists_body tr").forEach(row => {
        const ranks = Number(row.querySelector(".spell-list-ranks").value) || 0;
        const typeSelect = row.querySelector(".spell-list-type");
        const typeText = typeSelect.value;
        
        let typeBase = 0;
        if (typeText.includes("+5")) typeBase = 5;
        else if (typeText.includes("-10")) typeBase = -10;
        else if (typeText.includes("-20")) typeBase = -20;
        
        const listRanksBonus = window.calcRankBonus(ranks);
        row.querySelector(".spell-list-bonus").value = listRanksBonus + typeBase;
    });

    // Power Points calculation
    const ppCharRealm = document.getElementById("realm_select").value || "Channeling";
    const ppPrimaryRealm = ppCharRealm.split("/")[0] || "Channeling";
    const ppRealmStatMap = { "Channeling": intuitionBonus, "Essence": empathyBonus, "Mentalism": presenceBonus, "Arcane": empathyBonus };
    let realmBonus = ppRealmStatMap[ppPrimaryRealm] || intuitionBonus;
    document.getElementById("pp_realm_bonus").value = realmBonus;

    const ppMult = Number(document.getElementById("pp_mult_select").value) || 1;
    const ppAdder = Number(document.getElementById("pp_adder").value) || 0;
    
    const maxPP = (30 + realmBonus) * ppMult + ppAdder;
    document.getElementById("max_pp").value = maxPP;

    const ppRecoveryHours = Number(document.getElementById("pp_recovery_rest").value) || 8;
    const ppRecoveryRate = Math.round(maxPP / (ppRecoveryHours / 2));
    document.getElementById("pp_recovery_rate").value = ppRecoveryRate;

    // Magical Ritual Calculator (Table 5-1a)
    const ritRanks = Number(document.getElementById("ritual_ranks").value) || 0;
    const ritSkillBonus = window.calcRankBonus(ritRanks);
    
    const ritTimeMod = Number(document.getElementById("ritual_time_bonus").value) || 0;
    const ritBloodMod = Number(document.getElementById("ritual_blood_bonus").value) || 0;
    const ritConsumed = Number(document.getElementById("ritual_items_consumed").value) || 0;
    const ritNotConsumed = Number(document.getElementById("ritual_items_not_consumed").value) || 0;
    const ritCirc = Number(document.getElementById("ritual_circumstance").value) || 0;

    // Table 5-1a modifiers
    const casterLevel = Number(document.getElementById("ritual_caster_level").value) || 0;
    const ritSpellLevel = Number(document.getElementById("ritual_spell_level").value) || 0;
    const relativeLevel = casterLevel - ritSpellLevel;
    document.getElementById("ritual_relative_level").value = relativeLevel;

    const listKnowledge = Number(document.getElementById("ritual_list_knowledge").value) || 0;
    const ranksOver = Number(document.getElementById("ritual_ranks_over").value) || 0;
    const ritListType = Number(document.getElementById("ritual_list_type").value) || 0;
    const wrongRealm = Number(document.getElementById("ritual_wrong_realm").value) || 0;
    const extraSpells = Number(document.getElementById("ritual_extra_spells").value) || 0;
    const extraPP = Number(document.getElementById("ritual_extra_pp").value) || 0;

    const auspiciousTime = Number(document.getElementById("ritual_auspicious_time").value) || 0;
    const auspiciousLocation = Number(document.getElementById("ritual_auspicious_location").value) || 0;
    const auspiciousProphesy = Number(document.getElementById("ritual_auspicious_prophesy").value) || 0;

    const ritPP = document.getElementById("ritual_pp_sources").value;

    const weightInc = Number(document.getElementById("rit_param_weight").value) || 0;
    const critInc = Number(document.getElementById("rit_param_crit").value) || 0;
    const hitsInc = Number(document.getElementById("rit_param_hits").value) || 0;
    const aoeInc = Number(document.getElementById("rit_param_aoe").value) || 0;
    const rangeInc = Number(document.getElementById("rit_param_range").value) || 0;
    const durStepsInc = Number(document.getElementById("rit_param_duration").value) || 0;
    const otherInc = Number(document.getElementById("rit_param_other").value) || 0;

    const removeC = Number(document.getElementById("rit_param_remove_c").value) || 0;
    const noDur = Number(document.getElementById("rit_param_no_dur").value) || 0;
    const concToC = Number(document.getElementById("rit_param_conc_to_c").value) || 0;

    const ritParamsPenalty = window.calcRitualParamsPenalty(
        weightInc, critInc, hitsInc, aoeInc, rangeInc, durStepsInc, otherInc
    );

    const totalRitualBonus = window.calcTotalRitualBonus(
        ritSkillBonus, ritTimeMod, ritBloodMod, ritConsumed, 
        ritNotConsumed, ritCirc,
        relativeLevel, listKnowledge, ranksOver, ritListType, wrongRealm,
        extraSpells, extraPP,
        auspiciousTime, auspiciousLocation, auspiciousProphesy,
        ritPP, ritParamsPenalty,
        removeC, noDur, concToC
    );

    document.getElementById("total_ritual_bonus").value = totalRitualBonus;
    const ritRoll = Number(document.getElementById("ritual_roll").value) || 50;
    
    const finalRitVal = totalRitualBonus + ritRoll;
    let ritResultDesc = "Failure";
    if (finalRitVal >= 175) ritResultDesc = "Absolute Success (175+)";
    else if (finalRitVal >= 100) ritResultDesc = "Success (100+)";
    else if (finalRitVal >= 75) ritResultDesc = "Partial Success (75+)";
    else ritResultDesc = "Absolute Failure";

    document.getElementById("ritual_result_text").value = ritResultDesc;

    // Recalculate skill totals
    const BONUS_MAP = {
        "Ag": agilityBonus, "Co": constitutionBonus, "Em": empathyBonus,
        "In": intuitionBonus, "Me": memoryBonus, "Pr": presenceBonus,
        "Qu": quicknessBonus, "Re": reasoningBonus, "SD": selfDisciplineBonus,
        "St": strengthBonus
    };
    function calcStatsBonus(statsStr) {
        if (!statsStr || statsStr === "-" || statsStr === "None") return 0;
        let b = 0;
        const parts = statsStr.split("/");
        for (const p of parts) {
            const trimmed = p.trim();
            if (BONUS_MAP[trimmed] !== undefined) b += BONUS_MAP[trimmed];
        }
        return b;
    }

    window.RMU_DATA.skills.forEach(cat => {
        let catStats = cat.stats;
        if (cat.name === "Power Manipulation" && window.getPowerManipulationStats) {
            const currentRealm = document.getElementById("realm_select")?.value || "Channeling";
            catStats = window.getPowerManipulationStats(currentRealm);

            const headerEl = document.getElementById(`cat_stats_header_${window.skillId(cat.name, '', 0)}`);
            if (headerEl) headerEl.textContent = catStats;

            cat.skills.forEach((sk, skIdx) => {
                const sk_id = window.skillId(cat.name, sk.name, skIdx);
                const statsInput = document.getElementById(`skill_stats_${sk_id}`);
                if (statsInput && statsInput.tagName === 'INPUT') {
                    const skStatsDisplay = (sk.stats && sk.stats !== '-') ? sk.stats : null;
                    statsInput.value = `${catStats ? catStats + ' + ' : ''}${skStatsDisplay || 'None'}`;
                }
            });
        } else if (cat.name === "Spellcasting" && window.getSpellcastingCategoryStats) {
            const currentRealm = document.getElementById("realm_select")?.value || "Channeling";
            catStats = window.getSpellcastingCategoryStats(currentRealm);

            const headerEl = document.getElementById(`cat_stats_header_${window.skillId(cat.name, '', 0)}`);
            if (headerEl) headerEl.textContent = catStats;

            cat.skills.forEach((sk, skIdx) => {
                const sk_id = window.skillId(cat.name, sk.name, skIdx);
                const statsInput = document.getElementById(`skill_stats_${sk_id}`);
                if (statsInput && statsInput.tagName === 'INPUT') {
                    statsInput.value = catStats;
                }
            });
        }

        cat.skills.forEach((sk, skIdx) => {
            const sk_id = window.skillId(cat.name, sk.name, skIdx);
            const rank_input = document.getElementById(`skill_ranks_${sk_id}`);
            const ranks = Number(rank_input?.value) || 0;

            const isProf = document.getElementById(`skill_prof_${sk_id}`)?.checked || false;
            const profBonus = isProf ? ranks : 0;
            const profBonusEl = document.getElementById(`skill_prof_bonus_${sk_id}`);
            if (profBonusEl) profBonusEl.value = profBonus;

            const item = Number(document.getElementById(`skill_item_${sk_id}`)?.value) || 0;
            const special = Number(document.getElementById(`skill_special_${sk_id}`)?.value) || 0;

            const catStatBonus = calcStatsBonus(catStats);
            let skStatBonus = 0;
            if (cat.name !== "Spellcasting") {
                const statsEl = document.getElementById(`skill_stats_${sk_id}`);
                const effectiveSkStats = (statsEl && statsEl.tagName === 'SELECT') ? statsEl.value : sk.stats;
                skStatBonus = calcStatsBonus(effectiveSkStats);
            }
            const totalStatBonus = catStatBonus + skStatBonus;

            const rankBonus = window.calcRankBonus(ranks);
            const total = rankBonus + totalStatBonus + profBonus + item + special;

            const bonus_el = document.getElementById(`skill_stat_bonus_${sk_id}`);
            const total_el = document.getElementById(`skill_total_${sk_id}`);
            if (bonus_el) bonus_el.value = totalStatBonus;
            if (total_el) total_el.value = total;
        });
    });
};

// -------------------------------------------------------------
// TALENT BROWSER
// -------------------------------------------------------------
function initTalentBrowser() {
    const data = window.RMU_DATA;
    if (!data || !data.talents) { console.warn("initTalentBrowser: NO TALENTS DATA"); return; }
    const filter = document.getElementById("talent_cat_filter");
    const select = document.getElementById("talent_select");
    if (!filter || !select) { console.warn("initTalentBrowser: missing DOM elements"); return; }
    const cats = [...new Set(data.talents.map(t => t.cat))].sort();
    filter.innerHTML = '<option value="">All Categories</option>' + cats.map(c => `<option value="${c}" style="color:#000;background:#fff">${c}</option>`).join('');
    populateTalentSelect("");
    filter.addEventListener("change", () => populateTalentSelect(filter.value));
    document.getElementById("add_talent_btn").addEventListener("click", addTalent);
}

function populateTalentSelect(category) {
    const data = window.RMU_DATA;
    const select = document.getElementById("talent_select");
    if (!data || !data.talents || !select) { console.warn("populateTalentSelect: missing data/select", {hasData:!!data, hasTalents: data && !!data.talents, hasSelect:!!select}); return; }
    let talents = data.talents;
    if (category) talents = talents.filter(t => t.cat === category);
    const existing = new Set();
    document.querySelectorAll("#talents_body tr").forEach(tr => {
        const fd = tr.querySelector("td");
        if (fd) existing.add(fd.textContent.replace(/ \(Flaw\)$/, ''));
    });
    talents = talents.filter(t => !existing.has(t.name));
    select.innerHTML = '<option value="">-- Select Talent --</option>' + talents.map(t =>
        `<option value="${t.name}" style="color:#000;background:#fff">${t.name}${t.flaw ? ' (Flaw)' : ''} (${talentCostStr(t)})</option>`
    ).join('');
    console.log("populateTalentSelect: category=", category, "optionCount=", select.options.length, "talentsFiltered=", talents.length);
}

function talentCostStr(t) {
    if (t.tierCosts) return t.tierCosts.map((c,i) => `T${i+1}:${c}`).join('/') + ' DP';
    if (t.per) return t.cost + ' DP/tier';
    return t.cost + ' DP';
}

window.addTalent = function(talentName, tiers) {
    const data = window.RMU_DATA;
    const select = document.getElementById("talent_select");
    let talent;
    if (typeof talentName === 'string') {
        talent = data.talents.find(t => t.name === talentName);
    } else {
        if (!select || !select.value) return;
        talent = data.talents.find(t => t.name === select.value);
    }
    if (!talent) return;
    const tbody = document.getElementById("talents_body");
    const tr = document.createElement("tr");
    const initialTiers = tiers || 1;
    const maxTiers = talent.tierCosts ? talent.tierCosts.length : (talent.per ? 10 : 1);
    const tierHtml = maxTiers > 1
        ? `<input type="number" class="talent-tier" value="${initialTiers}" min="0" max="${maxTiers}" style="width:50px">`
        : '1';
    tr.innerHTML = `<td>${talent.name}${talent.flaw ? ' (Flaw)' : ''}</td>
<td>${talentCostStr(talent)}</td>
<td>${tierHtml}</td>
<td class="talent-total-cost">${talentCost(talent, initialTiers)}</td>
<td><button class="btn-remove" style="cursor:pointer;background:none;border:none;color:#c00;font-size:16px">&#x2715;</button></td>`;
    if (maxTiers > 1) {
        const inp = tr.querySelector(".talent-tier");
        if (inp) inp.addEventListener("change", () => {
            const tc = tr.querySelector(".talent-total-cost");
            if (tc) tc.textContent = talentCost(talent, parseInt(inp.value) || 0);
            calcTalentDP();
            populateTalentSelect(document.getElementById("talent_cat_filter").value);
        });
    }
    tbody.appendChild(tr);
    const removeBtn = tr.querySelector(".btn-remove");
    if (removeBtn) {
        removeBtn.addEventListener("click", () => {
            tr.remove();
            calcTalentDP();
            const catFilter = document.getElementById("talent_cat_filter");
            populateTalentSelect(catFilter ? catFilter.value : "");
        });
    }
    calcTalentDP();
    if (select) select.value = "";
    const catFilter = document.getElementById("talent_cat_filter");
    populateTalentSelect(catFilter ? catFilter.value : "");
}

function talentCost(talent, tiers) {
    if (!talent || tiers <= 0) return 0;
    if (talent.tierCosts) {
        let sum = 0;
        for (let i = 0; i < Math.min(tiers, talent.tierCosts.length); i++) sum += talent.tierCosts[i];
        return sum;
    }
    if (talent.per) return talent.cost * tiers;
    return talent.cost;
}

function calcTalentDP() {
    let total = 0;
    document.querySelectorAll("#talents_body tr").forEach(tr => {
        const tc = tr.querySelector(".talent-total-cost");
        if (tc) total += parseInt(tc.textContent) || 0;
    });
    const el = document.getElementById("talent_dp_total");
    if (el) el.textContent = total;
    return total;
}
