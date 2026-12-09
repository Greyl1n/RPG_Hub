// Culture starting skill ranks from RMU Core Law Table 2-3
window.RMU_CULTURE_RANKS = {
    "Cosmopolitan": {
        "Perception": 2,
        "Body Development": 1,
        "Languages*": 19,
        "Region (Own)": 5,
        "Region (Neighboring)": 2,
        "Religion/Philosophy": 2,
        "Other Lores*": 7,
        "Composition & Perf. Art": 4,
        "Crafting & Vocation": 6,
        "Influence*": 2,
        "Social Awareness": 3,
        "Trading": 1,
        "Running": 1
    },
    "Harsh": {
        "Perception": 2,
        "Tracking": 1,
        "Maneuvering in Armor": 1,
        "Body Development": 3,
        "Unarmed*": 1,
        "Melee Weapons*": 1,
        "Composition & Perf. Art": 1,
        "Crafting & Vocation": 4,
        "Navigation": 1,
        "Survival (Own region)": 3,
        "Languages*": 8,
        "Region (Own)": 5,
        "Other Lores*": 2,
        "Medicine": 2,
        "Running": 2,
        "Concealment": 1,
        "Stalking": 2
    },
    "Highland": {
        "Perception": 1,
        "Tracking": 1,
        "Maneuvering in Armor": 1,
        "Body Development": 2,
        "Unarmed*": 1,
        "Melee Weapons*": 1,
        "Composition & Perf. Art": 1,
        "Crafting & Vocation": 4,
        "Survival (Own region)": 2,
        "Jumping": 1,
        "Languages*": 13,
        "Region (Own)": 5,
        "Other Lores*": 4,
        "Medicine": 1,
        "Climbing": 1,
        "Running": 2,
        "Swimming": 1,
        "Social Awareness": 1,
        "Stalking": 1
    },
    "Mariner": {
        "Perception": 2,
        "Body Development": 1,
        "Unarmed*": 1,
        "Composition & Perf. Art": 1,
        "Crafting & Vocation": 4,
        "Navigation": 1,
        "Piloting": 1,
        "Survival (Own region)": 1,
        "Acrobatics": 1,
        "Jumping": 1,
        "Languages*": 15,
        "Region (Own)": 5,
        "Region (Neighboring)": 2,
        "Other Lores*": 5,
        "Medicine": 1,
        "Climbing": 1,
        "Running": 1,
        "Swimming": 2,
        "Influence*": 1,
        "Social Awareness": 1,
        "Trading": 1
    },
    "Nomad": {
        "Animal Handling*": 4,
        "Riding*": 3,
        "Perception": 1,
        "Tracking": 1,
        "Body Development": 1,
        "Unarmed*": 1,
        "Composition & Perf. Art": 1,
        "Crafting & Vocation": 4,
        "Navigation": 1,
        "Survival (Own region)": 1,
        "Jumping": 1,
        "Languages*": 14,
        "Region (Own)": 5,
        "Region (Neighboring)": 2,
        "Other Lores*": 4,
        "Herbalism": 1,
        "Medicine": 1,
        "Running": 2,
        "Social Awareness": 1,
        "Trading": 1
    },
    "Reaver": {
        "Animal Handling*": 1,
        "Riding*": 1,
        "Perception": 1,
        "Tracking": 1,
        "Maneuvering in Armor": 2,
        "Body Development": 2,
        "Unarmed*": 2,
        "Melee Weapons*": 1,
        "Ranged Weapons*": 1,
        "Crafting & Vocation": 3,
        "Survival (Own region)": 1,
        "Jumping": 1,
        "Languages*": 11,
        "Region (Own)": 5,
        "Region (Neighboring)": 1,
        "Other Lores*": 3,
        "Medicine": 1,
        "Climbing": 1,
        "Running": 2,
        "Stalking": 1
    },
    "Rural": {
        "Animal Handling*": 3,
        "Riding*": 2,
        "Perception": 1,
        "Body Development": 1,
        "Unarmed*": 1,
        "Composition & Perf. Art": 1,
        "Crafting & Vocation": 4,
        "Piloting": 1,
        "Survival (Own region)": 1,
        "Languages*": 13,
        "Region (Own)": 5,
        "Other Lores*": 5,
        "Herbalism": 1,
        "Medicine": 1,
        "Climbing": 1,
        "Running": 1,
        "Swimming": 1,
        "Influence*": 1,
        "Social Awareness": 1,
        "Trading": 1
    },
    "Sylvan": {
        "Animal Handling*": 2,
        "Perception": 1,
        "Tracking": 1,
        "Body Development": 1,
        "Unarmed*": 1,
        "Ranged Weapons*": 1,
        "Crafting & Vocation": 4,
        "Survival (Own region)": 2,
        "Climbing": 2,
        "Running": 2,
        "Languages*": 13,
        "Region (Own)": 5,
        "Other Lores*": 4,
        "Herbalism": 1,
        "Medicine": 1,
        "Social Awareness": 1,
        "Concealment": 1,
        "Stalking": 2
    },
    "Underground": {
        "Perception": 2,
        "Body Development": 2,
        "Weight-training": 1,
        "Unarmed*": 1,
        "Melee Weapons*": 1,
        "Crafting & Vocation": 5,
        "Survival (Own region)": 2,
        "Languages*": 13,
        "Region (Own)": 5,
        "Other Lores*": 4,
        "Medicine": 2,
        "Climbing": 1,
        "Running": 1,
        "Social Awareness": 1,
        "Concealment": 1,
        "Stalking": 2
    },
    "Urban": {
        "Perception": 2,
        "Body Development": 1,
        "Unarmed*": 1,
        "Ranged Weapons*": 1,
        "Composition & Perf. Art": 3,
        "Crafting & Vocation": 7,
        "Languages*": 17,
        "Region (Own)": 5,
        "Region (Neighboring)": 3,
        "Religion/Philosophy": 1,
        "Other Lores*": 7,
        "Medicine": 2,
        "Running": 1,
        "Influence*": 2,
        "Social Awareness": 2,
        "Trading": 2,
        "Stalking": 2
    }
};

window.applyCultureRanks = function(cultureName, force = false) {
    if (window._isLoadingCharacter) return;
    const select = document.getElementById("culture_select");
    const ranks = window.RMU_CULTURE_RANKS[cultureName];
    if (!ranks) return;

    // Check if user already has non-zero skill ranks entered
    if (!force) {
        let hasRanks = false;
        document.querySelectorAll("[id^=skill_ranks_]").forEach(el => {
            if (Number(el.value) > 0) hasRanks = true;
        });
        if (hasRanks && select && select.dataset.previousCulture && select.dataset.previousCulture !== cultureName) {
            const confirmReset = confirm(`Changing culture to "${cultureName}" will reset your current skill ranks to starting culture defaults. Are you sure you want to continue?`);
            if (!confirmReset) {
                select.value = select.dataset.previousCulture;
                return;
            }
        }
    }

    if (select) select.dataset.previousCulture = cultureName;

    // Clear all skill rank inputs
    document.querySelectorAll("[id^=skill_ranks_]").forEach(el => {
        el.value = "0";
    });

    const data = window.RMU_DATA;
    if (!data || !data.skills) return;

    // Build a lookup from skill category -> [skill objects]
    const catLookup = {};
    const skillToCategory = {};
    data.skills.forEach(cat => {
        catLookup[cat.name] = cat;
        cat.skills.forEach(sk => { skillToCategory[sk.name] = cat.name; });
    });

    // Match skills from culture ranks to data.js skill IDs
    function findAndSetRank(skillName, rankVal) {
        for (const cat of data.skills) {
            for (let skIdx = 0; skIdx < cat.skills.length; skIdx++) {
                const sk = cat.skills[skIdx];
                // Normalize both names for comparison
                const skName = sk.name.replace(/[:*<>]/g, "").trim().toLowerCase();
                const matchName = skillName.replace(/[*]/g, "").trim().toLowerCase();
                if (skName.includes(matchName) || matchName.includes(skName)) {
                    // For placeholder skills (containing <...>), skip
                    if (sk.name.includes("<")) continue;
                    const sk_id = window.skillId(cat.name, sk.name, skIdx);
                    const el = document.getElementById(`skill_ranks_${sk_id}`);
                    if (el) {
                        el.value = rankVal;
                        return true;
                    }
                }
            }
        }
        return false;
    }

    function findCatSkills(catName) {
        const cat = catLookup[catName];
        if (!cat) return [];
        return cat.skills.filter(sk => !sk.name.includes("<"));
    }

    // Map culture skill names to apply logic
    for (const [entryName, rankVal] of Object.entries(ranks)) {
        switch (entryName) {
            case "Languages*":
                // Apply to Lore: Languages category - distribute across all language skills
                const langCat = catLookup["Lore: Languages"];
                if (langCat) {
                    const langSkills = langCat.skills.filter(sk => !sk.name.includes("<"));
                    if (langSkills.length > 0) {
                        const perSkill = Math.floor(rankVal / langSkills.length);
                        const remainder = rankVal % langSkills.length;
                        langSkills.forEach(sk => {
                            const skIdx = langCat.skills.indexOf(sk);
                            const sk_id = window.skillId("Lore: Languages", sk.name, skIdx);
                            const el = document.getElementById(`skill_ranks_${sk_id}`);
                            if (el) el.value = perSkill + (skIdx < remainder ? 1 : 0);
                        });
                    }
                }
                break;

            case "Composition & Perf. Art":
                // Distribute across Composition and Performance Art categories
                const compSkills = findCatSkills("Composition");
                const perfSkills = findCatSkills("Performance Art");
                const allSkills = [...compSkills, ...perfSkills];
                if (allSkills.length > 0) {
                    const perSkill = Math.max(1, Math.floor(rankVal / allSkills.length));
                    allSkills.forEach(sk => {
                        const catName = skillToCategory[sk.name];
                        const skIdx = catLookup[catName].skills.indexOf(sk);
                        const sk_id = window.skillId(catName, sk.name, skIdx);
                        const el = document.getElementById(`skill_ranks_${sk_id}`);
                        if (el) el.value = Math.min(perSkill, 2);
                    });
                }
                break;

            case "Crafting & Vocation":
                // Distribute across Crafting and Vocation categories
                const craftSkills = findCatSkills("Crafting");
                const vocSkills = findCatSkills("Vocation");
                const allCV = [...craftSkills, ...vocSkills];
                if (allCV.length > 0) {
                    const perSkill = Math.max(1, Math.floor(rankVal / allCV.length));
                    allCV.forEach(sk => {
                        const catName = skillToCategory[sk.name];
                        const skIdx = catLookup[catName].skills.indexOf(sk);
                        const sk_id = window.skillId(catName, sk.name, skIdx);
                        const el = document.getElementById(`skill_ranks_${sk_id}`);
                        if (el) el.value = Math.min(perSkill, 2);
                    });
                }
                break;

            case "Unarmed*":
                // Apply to Combat Training 1 (usually unarmed)
                findAndSetRank("unarmed", rankVal);
                break;

            case "Melee Weapons*":
                // Apply to Combat Training 2-3 (melee weapon slots)
                ["Combat Training 2", "Combat Training 3"].forEach(ctName => {
                    const ctCat = catLookup[ctName];
                    if (ctCat) {
                        ctCat.skills.forEach((sk, skIdx) => {
                            const sk_id = window.skillId(ctName, sk.name, skIdx);
                            const el = document.getElementById(`skill_ranks_${sk_id}`);
                            if (el) el.value = rankVal;
                        });
                    }
                });
                break;

            case "Ranged Weapons*":
                const rangedCat = catLookup["Combat Training 4"];
                if (rangedCat) {
                    rangedCat.skills.forEach((sk, skIdx) => {
                        const sk_id = window.skillId("Combat Training 4", sk.name, skIdx);
                        const el = document.getElementById(`skill_ranks_${sk_id}`);
                        if (el) el.value = rankVal;
                    });
                }
                break;

            case "Animal Handling*":
                findAndSetRank("Animal Handling", rankVal);
                break;

            case "Riding*":
                findAndSetRank("Riding", rankVal);
                break;

            case "Region (Own)":
                findAndSetRank("Region Lore", rankVal);
                break;

            case "Region (Neighboring)":
                // Find region lore skills that don't match "Own" pattern
                const loreCat = catLookup["Lore"];
                if (loreCat) {
                    const regionSkills = loreCat.skills.filter(s => !s.name.includes("<") && s.name.toLowerCase().includes("region lore"));
                    regionSkills.forEach((sk, i) => {
                        if (i === 0) return; // skip first = own region
                        const skIdx = loreCat.skills.indexOf(sk);
                        const sk_id = window.skillId("Lore", sk.name, skIdx);
                        const el = document.getElementById(`skill_ranks_${sk_id}`);
                        if (el) el.value = rankVal;
                    });
                }
                break;

            case "Other Lores*":
                // Apply to remaining Lore skills (not Creature, Historic, Materials, Region, Religion, Spell Lore)
                const allLore = catLookup["Lore"];
                if (allLore) {
                    const exclusions = ["Creature Lore", "Historic Lore", "Materials Lore", "Region Lore", "Religion/Philosophy", "Spell Lore"];
                    let count = 0;
                    allLore.skills.forEach(sk => {
                        const skip = exclusions.some(ex => sk.name.startsWith(ex));
                        if (!skip && !sk.name.includes("<")) {
                            count++;
                        }
                    });
                    if (count > 0) {
                        const perSkill = Math.floor(rankVal / count);
                        allLore.skills.forEach((sk, skIdx) => {
                            const skip = exclusions.some(ex => sk.name.startsWith(ex));
                            if (!skip && !sk.name.includes("<")) {
                                const sk_id = window.skillId("Lore", sk.name, skIdx);
                                const el = document.getElementById(`skill_ranks_${sk_id}`);
                                if (el) el.value = perSkill;
                            }
                        });
                    }
                }
                break;

            case "Influence*":
                // Apply to all Influence skills in Social category
                const socialCat = catLookup["Social"];
                if (socialCat) {
                    socialCat.skills.forEach((sk, skIdx) => {
                        if (sk.name.includes("Influence") && !sk.name.includes("<")) {
                            const sk_id = window.skillId("Social", sk.name, skIdx);
                            const el = document.getElementById(`skill_ranks_${sk_id}`);
                            if (el) el.value = rankVal;
                        }
                    });
                }
                break;

            case "Survival (Own region)":
                findAndSetRank("Survival", rankVal);
                break;

            case "Weight-training":
                findAndSetRank("Weight Training", rankVal);
                break;

            case "Maneuvering in Armor":
                findAndSetRank("Maneuver in Armor", rankVal);
                break;

            default:
                // Direct name match
                findAndSetRank(entryName, rankVal);
                break;
        }
    }

    if (window.triggerAllCalculations) window.triggerAllCalculations();
};