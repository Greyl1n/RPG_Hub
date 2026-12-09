window.printCharacterSheet = function() {
    const w = window.open("", "_blank", "width=900,height=700");
    if (!w) return;

    const val = id => {
        const el = document.getElementById(id);
        return el ? el.value : "";
    };
    const num = id => {
        const el = document.getElementById(id);
        return el ? Number(el.value) || 0 : 0;
    };
    const isChecked = id => {
        const el = document.getElementById(id);
        return el ? el.checked : false;
    };

    const charName = val("char_name") || "Character Name";
    const playerName = val("player_name") || "";
    const level = num("char_level") || 1;
    const race = val("race_select") || "";
    const profession = val("profession_select") || "";
    const realm = val("realm_select") || "";
    const culture = val("culture_select") || "";
    const gender = val("gender") || "";
    const age = val("age") || "";
    const height_ft = val("height_ft") || "";
    const height_in = val("height_in") || "";
    const weight = val("weight_lbs") || "";
    const vision = val("vision") || "";
    const sizeCat = val("size_cat") || "";
    const fatePts = val("fate_points") || "";
    const racialDps = val("racial_dps") || "0";
    const bmr = val("char_bmr") || "";
    const healingMult = val("healing_mult") || "";
    const houseRulesEnabled = isChecked("houseRulesToggle");

    const statNames = ["Agility", "Constitution", "Empathy", "Intuition", "Memory", "Presence", "Quickness", "Reasoning", "Self Discipline", "Strength"];
    const rrNames = ["Channeling", "Essence", "Mentalism", "Physical", "Fear"];

    const shieldType = val("shield_select") || "None";
    const totalShieldDb = val("total_shield_db") || "0";
    const coverType = val("cover_select") || "None";
    const finalDB = val("final_db") || "0";
    const activeWeapon = val("weapon_select") || "None";
    const weapCategory = val("weapon_category") || "";
    const weapRanks = val("weap_skill_ranks") || "0";
    const finalOB = val("final_ob") || "0";

    let gearHtml = "";
    const gearRows = document.querySelectorAll("#equipment_table_body tr");
    if (gearRows.length > 0) {
        gearHtml += `<table class="sheet-table"><tr><th>Item</th><th>Weight</th><th>Location</th></tr>`;
        gearRows.forEach(row => {
            const name = row.querySelector(".gear-name")?.value || "";
            const weight = row.querySelector(".gear-weight")?.value || "0";
            const loc = row.querySelector(".gear-location")?.value || "";
            if (name) gearHtml += `<tr><td>${name}</td><td class="num">${weight}</td><td>${loc}</td></tr>`;
        });
        gearHtml += `</table>`;
    } else {
        gearHtml += `<p class="empty">No equipment listed.</p>`;
    }

    let injuryHtml = "";
    const injRows = document.querySelectorAll("#injury_body tr");
    if (injRows.length > 0) {
        injuryHtml += `<table class="sheet-table"><tr><th>Injury</th><th>Penalty</th><th>Bleed</th><th>Severity</th></tr>`;
        injRows.forEach(row => {
            const desc = row.querySelector(".injury-desc")?.value || "";
            const penalty = row.querySelector(".injury-penalty")?.value || "0";
            const bleed = row.querySelector(".injury-bleed")?.value || "0";
            const sev = row.querySelector(".injury-severity")?.value || "";
            if (desc) injuryHtml += `<tr><td>${desc}</td><td class="num">${penalty}</td><td class="num">${bleed}</td><td>${sev}</td></tr>`;
        });
        injuryHtml += `</table>`;
    } else {
        injuryHtml += `<p class="empty">No injuries.</p>`;
    }

    let spellHtml = "";
    const spellRows = document.querySelectorAll("#learned_lists_body tr");
    if (spellRows.length > 0) {
        spellHtml += `<table class="sheet-table"><tr><th>Spell List</th><th>Ranks</th><th>Type</th></tr>`;
        spellRows.forEach(row => {
            const name = row.querySelector(".spell-list-name")?.textContent || "";
            const ranks = row.querySelector(".spell-list-ranks")?.value || "0";
            const type = row.querySelector(".spell-list-type")?.value || "";
            if (name) spellHtml += `<tr><td>${name}</td><td class="num">${ranks}</td><td>${type}</td></tr>`;
        });
        spellHtml += `</table>`;
    }

    let talentHtml = "";
    const talentRows = document.querySelectorAll("#talents_body tr");
    if (talentRows.length > 0) {
        talentHtml += `<table class="sheet-table"><tr><th>Talent/Flaw</th><th>Cost</th><th>Tiers</th><th>Total DP</th></tr>`;
        talentRows.forEach(row => {
            const tds = row.querySelectorAll("td");
            if (tds.length >= 4) {
                const name = tds[0].textContent;
                const cost = tds[1].textContent;
                const tierInput = tds[2].querySelector("input");
                const tiers = tierInput ? tierInput.value : tds[2].textContent;
                const totalCost = tds[3].textContent;
                talentHtml += `<tr><td>${name}</td><td class="num">${cost}</td><td class="num">${tiers}</td><td class="num">${totalCost}</td></tr>`;
            }
        });
        talentHtml += `</table>`;
    }

    let skillHtml = "";
    const data = window.RMU_DATA;
    if (data && data.skills) {
        data.skills.forEach(cat => {
            let catHtml = "";
            let catStats = cat.stats;
            if ((cat.name === "Power Manipulation" || cat.name === "Spellcasting") && window.getRealmCategoryStats) {
                const currentRealm = val("realm_select") || "Channeling";
                catStats = window.getRealmCategoryStats(currentRealm);
            }
            cat.skills.forEach((sk, skIdx) => {
                const sk_id = window.skillId(cat.name, sk.name, skIdx);
                const ranks = num(`skill_ranks_${sk_id}`);
                const isProfChecked = isChecked(`skill_prof_${sk_id}`);
                if (ranks > 0 || isProfChecked) {
                    const skStatBonus = num(`skill_stat_bonus_${sk_id}`);
                    const skProfBonus = num(`skill_prof_bonus_${sk_id}`);
                    const skItem = num(`skill_item_${sk_id}`);
                    const skSpecial = num(`skill_special_${sk_id}`);
                    const skTotal = num(`skill_total_${sk_id}`);
                    const nameEl = document.getElementById(`skill_name_${sk_id}`);
                    const displayName = nameEl ? nameEl.value : sk.name;
                    const profTag = isProfChecked ? ' <span style="color:#b8860b;font-weight:bold;">[Prof]</span>' : '';
                    catHtml += `<tr><td class="skill-name">${displayName}${profTag}</td><td class="num">${skStatBonus}</td><td class="num">${ranks}</td><td class="num">${skProfBonus}</td><td class="num">${skItem + skSpecial > 0 ? (skItem + skSpecial) : '-'}</td><td class="num"><strong>${skTotal}</strong></td></tr>`;
                }
            });
            if (catHtml) {
                const catStatsDisplay = (catStats && catStats !== '-') ? ` (${catStats})` : '';
                skillHtml += `<tr class="cat-row"><td colspan="6"><strong>📂 ${cat.name}${catStatsDisplay}</strong></td></tr>`;
                skillHtml += catHtml;
            }
        });
    }

    const moneyCp = num("money_cp");
    const moneyBp = num("money_bp");
    const moneySp = num("money_sp");
    const moneyGp = num("money_gp");
    const moneyGems = num("money_gems");

    const ppMax = num("max_pp");
    const ppCurrent = num("current_pp");

    const html = `<!DOCTYPE html><html><head><meta charset="UTF-8"><title>${charName} - RMU Character Sheet</title>
<style>
* { box-sizing: border-box; margin: 0; padding: 0; }
body { font-family: 'Segoe UI', 'Inter', Arial, sans-serif; color: #222; background: #fff; font-size: 9.5pt; line-height: 1.3; padding: 0.4in; }
h1 { font-size: 18pt; text-align: center; border-bottom: 3px double #333; padding-bottom: 6px; margin-bottom: 8px; }
h1 small { font-size: 10pt; font-weight: normal; color: #555; display: block; margin-top: 2px; }
h2 { font-size: 12pt; border-bottom: 2px solid #555; padding-bottom: 3px; margin: 12px 0 6px 0; page-break-after: avoid; }
h3 { font-size: 10pt; margin: 8px 0 4px 0; color: #444; }
.sheet-table { width: 100%; border-collapse: collapse; margin-bottom: 8px; font-size: 8.5pt; }
.sheet-table th { background: #e8e8e8; border: 1px solid #aaa; padding: 3px 5px; text-align: left; font-weight: 600; }
.sheet-table td { border: 1px solid #ccc; padding: 3px 5px; }
.sheet-table .num { text-align: center; }
.info-grid { display: grid; grid-template-columns: 1fr 1fr 1fr 1fr; gap: 4px 12px; margin-bottom: 8px; font-size: 8.5pt; }
.info-grid .label { font-weight: 600; color: #444; }
.cols-2 { display: grid; grid-template-columns: 1fr 1fr; gap: 14px; }
.skill-name { max-width: 220px; }
.cat-row td { background: #f4f4f4; font-weight: 600; border: 1px solid #aaa; padding: 3px 5px; }
.empty { color: #888; font-style: italic; font-size: 8.5pt; }
.hr-badge { font-size: 8pt; color: #856404; background: #fff3cd; padding: 3px 8px; border: 1px solid #ffeeba; border-radius: 4px; margin-bottom: 8px; text-align: center; }
@media print {
    body { padding: 0.2in; }
    .no-print { display: none; }
}
</style></head><body>
<div class="no-print" style="text-align:center;margin-bottom:12px;"><button onclick="window.print()" style="padding:8px 24px;font-size:12pt;cursor:pointer;">Print / Save PDF</button> <button onclick="window.close()" style="padding:8px 24px;font-size:12pt;cursor:pointer;">Close</button></div>

<h1>${charName} <small>${race} ${profession} &mdash; Level ${level}${realm ? ' &mdash; ' + realm : ''}</small></h1>

${houseRulesEnabled ? '<div class="hr-badge"><strong>House Rules Active</strong> &mdash; Custom skill cost overrides applied</div>' : ''}

<div class="info-grid">
    <div><span class="label">Player:</span> ${playerName || '&mdash;'}</div>
    <div><span class="label">Race:</span> ${race || '&mdash;'}</div>
    <div><span class="label">Profession:</span> ${profession || '&mdash;'}</div>
    <div><span class="label">Realm:</span> ${realm || '&mdash;'}</div>
    <div><span class="label">Culture:</span> ${culture || '&mdash;'}</div>
    <div><span class="label">Gender:</span> ${gender || '&mdash;'}</div>
    <div><span class="label">Age:</span> ${age || '&mdash;'}</div>
    <div><span class="label">Height:</span> ${height_ft || '?'}' ${height_in || '0'}"</div>
    <div><span class="label">Weight:</span> ${weight || '&mdash;'} lbs</div>
    <div><span class="label">Vision:</span> ${vision || '&mdash;'}</div>
    <div><span class="label">Size:</span> ${sizeCat || '&mdash;'}</div>
    <div><span class="label">Fate Points:</span> ${fatePts || '0'}</div>
    <div><span class="label">Racial DPs:</span> ${racialDps}</div>
    <div><span class="label">BMR:</span> ${bmr || '&mdash;'}</div>
    <div><span class="label">Healing Multiplier:</span> ${healingMult || '&mdash;'}</div>
    <div><span class="label">Max PP:</span> ${ppMax || '0'}</div>
    <div><span class="label">Current PP:</span> ${ppCurrent || '0'}</div>
</div>

<div class="cols-2">
<div>
<h2>Primary Stats</h2>
<table class="sheet-table">
<tr><th>Stat</th><th>Temp</th><th>Pot</th><th>Bonus</th><th>Racial</th><th>Special</th><th>Total</th></tr>
${statNames.map(s => {
    const p = s.toLowerCase().replace(" ", "_");
    return `<tr><td><strong>${s}</strong></td><td class="num">${num('stat_' + p + '_temp')}</td><td class="num">${num('stat_' + p + '_pot')}</td><td class="num">${num('stat_' + p + '_bonus')}</td><td class="num">${num('stat_' + p + '_racial')}</td><td class="num">${num('stat_' + p + '_special')}</td><td class="num">${num('stat_' + p + '_total')}</td></tr>`;
}).join('')}
</table>

<h2>Resistance Rolls</h2>
<table class="sheet-table">
<tr><th>Realm</th><th>Racial</th><th>Stat</th><th>Own Realm</th><th>Level</th><th>Special</th><th>Total</th></tr>
${rrNames.map(rr => {
    const p = rr.toLowerCase().replace(" ", "_");
    return `<tr><td><strong>${rr}</strong></td><td class="num">${num('rr_' + p + '_racial')}</td><td class="num">${num('rr_' + p + '_stat')}</td><td class="num">${num('rr_' + p + '_realm')}</td><td class="num">${num('rr_' + p + '_level')}</td><td class="num">${num('rr_' + p + '_special')}</td><td class="num">${num('rr_' + p + '_total')}</td></tr>`;
}).join('')}
</table>

<h2>Defense &amp; Combat</h2>
<table class="sheet-table">
<tr><td><strong>Base DB (Qu bonus)</strong></td><td class="num">${num('base_db')}</td></tr>
<tr><td><strong>Shield</strong></td><td class="num">${shieldType} (+${totalShieldDb} DB)</td></tr>
<tr><td><strong>Cover</strong></td><td class="num">${coverType || 'None'}</td></tr>
<tr><td><strong>Final DB</strong></td><td class="num"><strong>${finalDB}</strong></td></tr>
<tr><td><strong>Active Weapon</strong></td><td class="num">${activeWeapon} (${weapCategory})</td></tr>
<tr><td><strong>Weapon Skill Ranks / Final OB</strong></td><td class="num">${weapRanks} ranks / <strong>+${finalOB} OB</strong></td></tr>
<tr><td><strong>Weight Allowance</strong></td><td class="num">${num('weight_allow')} lbs</td></tr>
<tr><td><strong>Encumbrance Penalty</strong></td><td class="num">${num('enc_penalty')}</td></tr>
</table>
</div>

<div>
<h2>Skills</h2>
<table class="sheet-table">
<tr><th>Skill</th><th>Stat</th><th>Ranks</th><th>Prof Bonus</th><th>Item/Spec</th><th>Total</th></tr>
${skillHtml || '<tr><td colspan="6" class="empty">No skills with ranks.</td></tr>'}
</table>
</div>
</div>

<div class="cols-2">
<div>
<h2>Equipment &amp; Inventory</h2>
${gearHtml}

<h3>Currency</h3>
<table class="sheet-table">
<tr><td>Copper</td><td class="num">${moneyCp}</td><td>Bronze</td><td class="num">${moneyBp}</td><td>Silver</td><td class="num">${moneySp}</td></tr>
<tr><td>Gold</td><td class="num">${moneyGp}</td><td>Gems/Jewelry</td><td class="num">${moneyGems}</td><td colspan="2"></td></tr>
</table>

<h2>Spell Lists</h2>
${spellHtml || '<p class="empty">No spell lists.</p>'}
</div>

<div>
<h2>Injuries</h2>
${injuryHtml}

<h2>Talents &amp; Flaws</h2>
${talentHtml || '<p class="empty">None selected.</p>'}

<h2>Armor</h2>
<table class="sheet-table">
<tr><th>Location</th><th>Type</th><th>Enc</th><th>Man</th><th>Ran</th><th>Per</th></tr>
${["full_suit", "torso", "helmet", "vambraces", "greaves"].map(loc => {
    const label = loc.split("_").map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(" ");
    return `<tr><td>${label}</td><td>${val('armor_type_' + loc) || 'None'}</td><td class="num">${num('armor_enc_' + loc)}</td><td class="num">${num('armor_man_' + loc)}</td><td class="num">${num('armor_ran_' + loc)}</td><td class="num">${num('armor_per_' + loc)}</td></tr>`;
}).join('')}
</table>
</div>
</div>

</body></html>`;

    w.document.write(html);
    w.document.close();
};