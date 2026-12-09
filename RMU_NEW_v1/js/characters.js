// Character Manager — UI layer over db/db.js

window.initCharacterManager = function() {
    const modal = document.getElementById("characterModal");
    const listEl = document.getElementById("charList");
    const nameInput = document.getElementById("charSaveName");
    if (!modal || !listEl) return;

    let selected = null;

    function renderList() {
        const names = window.charDB.list();
        listEl.innerHTML = "";
        if (names.length === 0) {
            listEl.innerHTML = '<div class="char-list-empty">No saved characters yet.</div>';
            return;
        }
        names.forEach(n => {
            const div = document.createElement("div");
            div.className = "char-list-item" + (n === selected ? " selected" : "");
            div.textContent = n;
            div.onclick = () => {
                selected = n;
                nameInput.value = n;
                renderList();
            };
            listEl.appendChild(div);
        });
    }

    document.getElementById("charactersBtn").onclick = () => {
        selected = null;
        nameInput.value = "";
        renderList();
        modal.classList.add("active");
        modal.style.display = "flex";
    };

    function closeModal() {
        modal.classList.remove("active");
        modal.style.display = "";
    }

    document.getElementById("charCloseBtn").onclick = closeModal;
    modal.onclick = e => { if (e.target === modal) closeModal(); };

    document.getElementById("charNewBtn").onclick = () => {
        if (!confirm("Are you sure you want to clear all fields and start a new character? Any unsaved progress will be lost.")) return;
        if (window.resetCharacterSheet) window.resetCharacterSheet();
        closeModal();
    };

    document.getElementById("charSaveBtn").onclick = () => {
        const name = nameInput.value.trim();
        if (!name) { alert("Enter a character name first."); return; }
        const exists = window.charDB.list().includes(name);
        const msg = exists 
            ? `Character "${name}" already exists. Are you sure you want to overwrite it?`
            : `Are you sure you want to save character "${name}"?`;
        if (!confirm(msg)) return;

        if (window.charDB.save(name)) {
            alert(`Character "${name}" saved successfully.`);
            renderList();
            selected = name;
        }
    };

    document.getElementById("charLoadBtn").onclick = () => {
        if (!selected) { alert("Select a character from the list first."); return; }
        if (!confirm(`Are you sure you want to load character "${selected}"? Any unsaved changes on your active sheet will be lost.`)) return;
        if (window.charDB.load(selected)) {
            closeModal();
        }
    };

    document.getElementById("charDeleteBtn").onclick = () => {
        if (!selected) { alert("Select a character from the list first."); return; }
        if (!confirm(`Are you sure you want to delete character "${selected}" permanently?`)) return;
        window.charDB.delete(selected);
        selected = null;
        nameInput.value = "";
        renderList();
    };

    listEl.ondblclick = () => {
        if (!selected) return;
        if (!confirm(`Are you sure you want to load character "${selected}"? Any unsaved changes on your active sheet will be lost.`)) return;
        if (window.charDB.load(selected)) {
            closeModal();
        }
    };
};

window.resetCharacterSheet = function() {
    document.querySelectorAll("input, select").forEach(el => {
        if (!el.id) return;
        if (el.readOnly || el.classList.contains("readonly-input")) return;
        if (el.tagName === "SELECT") {
            el.selectedIndex = 0;
        } else if (el.type === "number") {
            if (el.id === "char_level") el.value = "1";
            else if (el.id === "height_ft") el.value = "5";
            else if (el.id === "height_in") el.value = "10";
            else if (el.id === "weight_lbs") el.value = "175";
            else if (el.id === "age") el.value = "25";
            else if (el.id === "fate_points") el.value = "2";
            else if (["attack_roll_input","cast_roll","mastery_roll","ritual_roll"].includes(el.id)) el.value = "50";
            else el.value = "0";
        } else {
            if (el.id === "backstory_link") el.value = "";
            else el.value = "";
        }
    });
    document.getElementById("stats_table_body").querySelectorAll("input[type=number]").forEach(el => {
        if (el.id && (el.id.endsWith("_temp") || el.id.endsWith("_pot"))) el.value = "50";
        if (el.id && el.id.endsWith("_special")) el.value = "0";
    });
    document.querySelectorAll(".skill-name-input").forEach(el => {
        el.value = el.dataset.default || "";
        localStorage.removeItem(`rmu_field_${el.id}`);
    });
    document.getElementById("components_body").innerHTML = "";
    document.getElementById("equipment_table_body").innerHTML = "";
    document.getElementById("injury_body").innerHTML = "";
    document.getElementById("learned_lists_body").innerHTML = "";
    document.getElementById("talents_body").innerHTML = "";
    const raceDesc = document.getElementById("race_talent_desc");
    if (raceDesc) raceDesc.textContent = "";
    const talentDpTotal = document.getElementById("talent_dp_total");
    if (talentDpTotal) talentDpTotal.textContent = "0";

    // Reset House Rules
    const hrToggle = document.getElementById("houseRulesToggle");
    if (hrToggle) {
        hrToggle.checked = false;
        const label = hrToggle.closest(".house-rules-toggle");
        if (label) label.classList.remove("active");
    }
    window._houseRuleOverrides = {};
    document.querySelectorAll('[id^="skill_cost_"]').forEach(input => {
        input.readOnly = true;
        input.classList.add("readonly-input");
        input.classList.remove("skill-cost-editable");
        delete input.dataset.originalCost;
        if (input._houseRuleListener) {
            input.removeEventListener("input", input._houseRuleListener);
            delete input._houseRuleListener;
        }
    });
    localStorage.removeItem("rmu_last_character");
    localStorage.removeItem("rmu_extra_environmental_biomes_count");
    localStorage.removeItem("rmu_extra_creature_lore_count");
    localStorage.removeItem("rmu_extra_racial_lore_count");
    localStorage.removeItem("rmu_extra_region_lore_count");
    localStorage.removeItem("rmu_extra_spell_lore_count");
    localStorage.removeItem("rmu_dynamic_lore_skills");
    if (window.restoreDynamicBiomes) window.restoreDynamicBiomes(0);
    if (window.restoreDynamicLoreSkills) window.restoreDynamicLoreSkills([]);
    if (window.renderSkillsList) window.renderSkillsList();
    document.querySelectorAll(".skill-prof-checkbox").forEach(cb => cb.checked = false);
    if (window.updateSpellListDropdowns) window.updateSpellListDropdowns();
    const catFilter = document.getElementById("talent_cat_filter");
    if (catFilter) catFilter.value = "";
    if (window.populateTalentSelect) window.populateTalentSelect("");
    if (window.triggerAllCalculations) window.triggerAllCalculations();
};
