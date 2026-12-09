// Local Storage Serialization Handler (Global Scope Namespace)

window.autoSaveInit = function() {
    document.addEventListener("input", e => {
        if (e.target.id) {
            localStorage.setItem(`rmu_field_${e.target.id}`, e.target.value);
        }
        saveDynamicLists();
    });

    document.addEventListener("change", e => {
        if (e.target.id) {
            localStorage.setItem(`rmu_field_${e.target.id}`, e.target.value);
        }
        saveDynamicLists();
    });
};

function saveDynamicLists() {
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
    localStorage.setItem("rmu_list_components", JSON.stringify(components));

    const gear = [];
    document.querySelectorAll("#equipment_table_body tr").forEach(row => {
        gear.push({
            name: row.querySelector(".gear-name")?.value || "",
            weight: row.querySelector(".gear-weight")?.value || 0,
            location: row.querySelector(".gear-location")?.value || "Worn equipment"
        });
    });
    localStorage.setItem("rmu_list_gear", JSON.stringify(gear));

    const injuries = [];
    document.querySelectorAll("#injury_body tr").forEach(row => {
        injuries.push({
            desc: row.querySelector(".injury-desc")?.value || "",
            penalty: row.querySelector(".injury-penalty")?.value || 0,
            bleed: row.querySelector(".injury-bleed")?.value || 0,
            severity: row.querySelector(".injury-severity")?.value || "Light"
        });
    });
    localStorage.setItem("rmu_list_injuries", JSON.stringify(injuries));

    const spellLists = [];
    document.querySelectorAll("#learned_lists_body tr").forEach(row => {
        spellLists.push({
            name: row.querySelector(".spell-list-name")?.textContent || "",
            ranks: row.querySelector(".spell-list-ranks")?.value || 0,
            type: row.querySelector(".spell-list-type")?.value || "Base List +5"
        });
    });
    localStorage.setItem("rmu_list_spells", JSON.stringify(spellLists));

    const talents = [];
    document.querySelectorAll("#talents_body tr").forEach(row => {
        const tds = row.querySelectorAll("td");
        if (tds.length >= 4) {
            const tierInput = tds[2].querySelector("input");
            talents.push({
                name: tds[0].textContent.replace(/ \(Flaw\)$/, ''),
                tiers: tierInput ? parseInt(tierInput.value) || 1 : 1
            });
        }
    });
    localStorage.setItem("rmu_list_talents", JSON.stringify(talents));
}

window.autoLoad = function() {
    document.querySelectorAll("input, select").forEach(el => {
        if (!el.id) return;
        if (el.classList.contains("readonly-input")) return;
        const saved = localStorage.getItem(`rmu_field_${el.id}`);
        if (saved !== null) {
            el.value = saved;
            if (el.id === "race_select" || el.id === "profession_select" || el.id === "culture_select" || el.id === "weapon_select" || el.id === "mount_select") {
                el.dispatchEvent(new Event("change"));
            }
        }
    });

    const compSaved = localStorage.getItem("rmu_list_components");
    if (compSaved) {
        try {
            const components = JSON.parse(compSaved);
            const tbody = document.getElementById("components_body");
            if (tbody && components.length > 0) {
                tbody.innerHTML = "";
                components.forEach(c => { if (window.addComponentRow) window.addComponentRow(c.desc, c.initVal, c.remVal, c.initWt, c.remWt); });
            }
        } catch (e) { console.error("Error loading saved components", e); }
    }

    const gearSaved = localStorage.getItem("rmu_list_gear");
    if (gearSaved) {
        try {
            const gear = JSON.parse(gearSaved);
            const tbody = document.getElementById("equipment_table_body");
            if (tbody && gear.length > 0) {
                tbody.innerHTML = "";
                gear.forEach(g => { if (window.addGearRow) window.addGearRow(g.name, g.weight, g.location); });
            }
        } catch (e) { console.error("Error loading saved gear", e); }
    }

    const injuriesSaved = localStorage.getItem("rmu_list_injuries");
    if (injuriesSaved) {
        try {
            const injuries = JSON.parse(injuriesSaved);
            const tbody = document.getElementById("injury_body");
            if (tbody && injuries.length > 0) {
                tbody.innerHTML = "";
                injuries.forEach(i => { if (window.addInjuryRow) window.addInjuryRow(i.desc, i.penalty, i.bleed, i.severity); });
            }
        } catch (e) { console.error("Error loading saved injuries", e); }
    }

    const spellsSaved = localStorage.getItem("rmu_list_spells");
    if (spellsSaved) {
        try {
            const spells = JSON.parse(spellsSaved);
            const tbody = document.getElementById("learned_lists_body");
            if (tbody && spells.length > 0) {
                tbody.innerHTML = "";
                spells.forEach(s => { if (window.addSpellListRow) window.addSpellListRow(s.name, s.ranks, s.type); });
            }
        } catch (e) { console.error("Error loading saved spells", e); }
    }

    const talentsSaved = localStorage.getItem("rmu_list_talents");
    if (talentsSaved) {
        try {
            const talents = JSON.parse(talentsSaved);
            const tbody = document.getElementById("talents_body");
            if (tbody && talents.length > 0) {
                tbody.innerHTML = "";
                talents.forEach(t => { if (window.addTalent) window.addTalent(t.name, t.tiers); });
            }
        } catch (e) { console.error("Error loading saved talents", e); }
    }
};


