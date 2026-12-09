// Rolemaster Unified Calculations Engine (Global Scope Namespace)

// RMU Stat Bonus per Table 2-5a (Core Law p.71)
window.calcStatBonus = function(temp) {
    temp = Number(temp) || 0;
    if (temp > 100) return temp - 85;       // extends +1 per point past 100
    if (temp <= 0) return -25;
    const BONUS_TABLE = [
        [1, -15], [2, -14], [3, -13], [4, -12], [5, -11],
        [6, -10], [8, -9],  [11, -8], [14, -7], [17, -6],
        [23, -5], [29, -4], [35, -3], [41, -2], [47, -1],
        [53, 0],  [59, 1],  [65, 2],  [71, 3],  [77, 4],
        [83, 5],  [86, 6],  [89, 7],  [92, 8],  [94, 9],
        [95, 10], [96, 11], [97, 12], [98, 13], [99, 14],
        [100, 15]
    ];
    for (const [max, bonus] of BONUS_TABLE) {
        if (temp <= max) return bonus;
    }
    return 15;
};

// Standard RMU Skill Rank Bonus Progression
window.calcRankBonus = function(ranks) {
    ranks = Number(ranks) || 0;
    if (ranks <= 0) return -25; // Unranked penalty
    
    let bonus = 0;
    if (ranks <= 10) {
        bonus = ranks * 5;
    } else if (ranks <= 20) {
        bonus = 50 + (ranks - 10) * 3;
    } else if (ranks <= 30) {
        bonus = 80 + (ranks - 20) * 2;
    } else {
        bonus = 100 + (ranks - 30) * 1;
    }
    return bonus;
};

// Weight Allowance (lbs) based on body weight and Strength Bonus
window.calcWeightAllowance = function(bodyWeight, strengthBonus) {
    bodyWeight = Number(bodyWeight) || 175;
    strengthBonus = Number(strengthBonus) || 0;
    const factor = 0.15 + (strengthBonus / 100);
    return Math.max(10, Math.round(bodyWeight * factor));
};

// Encumbrance Penalty based on load ratio
window.calcEncumbrancePenalty = function(loadLbs, allowanceLbs) {
    loadLbs = Number(loadLbs) || 0;
    allowanceLbs = Number(allowanceLbs) || 1;
    
    const ratio = loadLbs / allowanceLbs;
    if (ratio <= 1.0) return 0;
    
    const excessPct = (ratio - 1.0) * 100;
    const penaltySteps = Math.ceil(excessPct / 10);
    return penaltySteps * -8;
};

// Total Defensive Bonus
window.calcFinalDB = function(baseDB, netArmorPenalty, totalShieldDB, coverBonus, specialDB, encPenalty) {
    baseDB = Number(baseDB) || 0;
    netArmorPenalty = Number(netArmorPenalty) || 0;
    totalShieldDB = Number(totalShieldDB) || 0;
    coverBonus = Number(coverBonus) || 0;
    specialDB = Number(specialDB) || 0;
    encPenalty = Number(encPenalty) || 0;
    
    return baseDB + netArmorPenalty + totalShieldDB + coverBonus + specialDB + encPenalty;
};

// Net Armor Maneuver Penalty
window.calcNetArmorPenalty = function(armorManeuverPenalty, armorSkillBonus) {
    armorManeuverPenalty = Number(armorManeuverPenalty) || 0;
    armorSkillBonus = Number(armorSkillBonus) || 0;
    return Math.min(0, armorManeuverPenalty + armorSkillBonus);
};

// Total Offensive Bonus (OB) for Attacks
window.calcFinalOB = function(skillBonus, specialMagic, facingMod, situationalMod, targetConditionMod, slayingBonus, parryAmount, injuryPenalty) {
    skillBonus = Number(skillBonus) || 0;
    specialMagic = Number(specialMagic) || 0;
    facingMod = Number(facingMod) || 0;
    situationalMod = Number(situationalMod) || 0;
    targetConditionMod = Number(targetConditionMod) || 0;
    slayingBonus = Number(slayingBonus) || 0;
    parryAmount = Number(parryAmount) || 0;
    injuryPenalty = Number(injuryPenalty) || 0;
    
    return skillBonus + specialMagic + facingMod + situationalMod + targetConditionMod + slayingBonus - parryAmount - injuryPenalty;
};

// Spellcasting Final Modifier (Table 4-2)
window.calcFinalCastMod = function(listRanks, realmStat, listType, prepRounds, handsMod, voiceMod, subtletyMod, helmetPenalty, armorMult, armorEncPct, fastCastMod, overcastPenalty, specialMod) {
    listRanks = Number(listRanks) || 0;
    realmStat = Number(realmStat) || 0;
    listType = Number(listType) || 0;
    
    const prepBonus = Math.min((Number(prepRounds) || 0) * 10, 20);
    
    handsMod = Number(handsMod) || 0;
    voiceMod = Number(voiceMod) || 0;
    subtletyMod = Number(subtletyMod) || 0;
    
    // Armor penalty = multiplier × encumbrance percentage
    helmetPenalty = Number(helmetPenalty) || 0;
    const armorMultNum = Number(armorMult) || 0;
    const armorEnc = Number(armorEncPct) || 0;
    const armorPenalty = armorMultNum * armorEnc;
    
    fastCastMod = Number(fastCastMod) || 0;
    overcastPenalty = Number(overcastPenalty) || 0;
    specialMod = Number(specialMod) || 0;
    
    return listRanks + realmStat + listType + prepBonus + handsMod + voiceMod + subtletyMod + helmetPenalty + armorPenalty + fastCastMod + overcastPenalty + specialMod;
};

// Spell Mastery Required Roll
window.calcMasteryRequired = function(skillBonus, difficultyMod) {
    skillBonus = Number(skillBonus) || 0;
    difficultyMod = Number(difficultyMod) || 0;
    return Math.max(1, 100 - skillBonus - difficultyMod);
};

// Magical Ritual Calculator Total Bonus (Table 5-1a)
window.calcTotalRitualBonus = function(
    ritualSkill, 
    timeMod, 
    bloodMod, 
    consumedItemsMod, 
    notConsumedItemsMod, 
    circumstanceMod,
    relativeLevel,
    listKnowledge,
    ranksOver,
    listType,
    wrongRealm,
    extraSpells,
    extraPP,
    auspiciousTime,
    auspiciousLocation,
    auspiciousProphesy,
    ppPenalty, 
    paramsPenalty,
    removeC,
    noDur,
    concToC
) {
    ritualSkill = Number(ritualSkill) || 0;
    timeMod = Number(timeMod) || 0;
    bloodMod = Number(bloodMod) || 0;
    consumedItemsMod = Number(consumedItemsMod) || 0;
    notConsumedItemsMod = Number(notConsumedItemsMod) || 0;
    circumstanceMod = Number(circumstanceMod) || 0;
    relativeLevel = Number(relativeLevel) || 0;
    listKnowledge = Number(listKnowledge) || 0;
    ranksOver = Number(ranksOver) || 0;
    listType = Number(listType) || 0;
    wrongRealm = Number(wrongRealm) || 0;
    extraSpells = Number(extraSpells) || 0;
    auspiciousTime = Number(auspiciousTime) || 0;
    auspiciousLocation = Number(auspiciousLocation) || 0;
    auspiciousProphesy = Number(auspiciousProphesy) || 0;
    ppPenalty = Number(ppPenalty) || 0;
    paramsPenalty = Number(paramsPenalty) || 0;
    removeC = Number(removeC) || 0;
    noDur = Number(noDur) || 0;
    concToC = Number(concToC) || 0;
    
    // Additional PP: each step of n (as n²) gives +3 per n
    const extraPPMod = (Number(extraPP) || 0) * 3;
    
    // Table 5-1a: Additional spells beyond first at -25 each
    const extraSpellMod = (Number(extraSpells) || 0) * -25;
    
    // Ranks over spell level: +1 per rank over
    const ranksOverMod = (Number(ranksOver) || 0) * 1;
    
    return ritualSkill 
        + timeMod 
        + bloodMod 
        + consumedItemsMod 
        + notConsumedItemsMod 
        + circumstanceMod
        + relativeLevel
        + listKnowledge
        + ranksOverMod
        + listType
        + wrongRealm
        + extraSpellMod
        + extraPPMod
        + auspiciousTime
        + auspiciousLocation
        + auspiciousProphesy
        + ppPenalty 
        - paramsPenalty
        + removeC
        + noDur
        + concToC;
};

// Calculate the total penalty for a given list of desired spell parameter increases in rituals
window.calcRitualParamsPenalty = function(weightInc, critInc, hitsInc, aoeInc, rangeInc, durStepsInc, otherInc) {
    weightInc = Number(weightInc) || 0;
    critInc = Number(critInc) || 0;
    hitsInc = Number(hitsInc) || 0;
    aoeInc = Number(aoeInc) || 0;
    rangeInc = Number(rangeInc) || 0;
    durStepsInc = Number(durStepsInc) || 0;
    otherInc = Number(otherInc) || 0;
    
    const weightCost = weightInc * 10;
    const critCost = critInc * 15;
    const hitsCost = hitsInc * 15;
    const aoeCost = aoeInc * 15;
    const rangeCost = rangeInc * 10;
    const durCost = durStepsInc * 10;
    const otherCost = otherInc * 15;
    
    return weightCost + critCost + hitsCost + aoeCost + rangeCost + durCost + otherCost;
};

// Generate a unique skill element ID — uses index only for placeholder (<>) skills (which have duplicate names)
window.skillId = function(catName, skName, skIdx) {
    const base = (catName + "_" + skName).toLowerCase().replace(/[^a-z0-9]/g, "_");
    if (skName.includes("<")) return base + "_" + skIdx;
    return base;
};

// Determine Power Manipulation category stats (double realm stat) based on character realm
window.getPowerManipulationStats = function(realm) {
    if (!realm) return "In/In";
    realm = String(realm).trim();
    if (realm === "Channeling") return "In/In";
    if (realm === "Essence") return "Em/Em";
    if (realm === "Mentalism") return "Pr/Pr";
    if (realm === "Channeling/Essence" || realm === "Essence/Channeling") return "In/Em";
    if (realm === "Channeling/Mentalism" || realm === "Mentalism/Channeling") return "In/Pr";
    if (realm === "Essence/Mentalism" || realm === "Mentalism/Essence") return "Em/Pr";
    if (realm === "Arcane") return "In/Em/Pr";

    const hasChan = realm.includes("Channeling");
    const hasEss = realm.includes("Essence");
    const hasMent = realm.includes("Mentalism");

    const parts = [];
    if (hasChan) parts.push("In");
    if (hasEss) parts.push("Em");
    if (hasMent) parts.push("Pr");

    if (parts.length === 1) return parts[0] + "/" + parts[0];
    if (parts.length > 1) return parts.join("/");
    return "In/In";
};

// Determine Spellcasting category stats (single realm stat) based on character realm
window.getSpellcastingCategoryStats = function(realm) {
    if (!realm) return "In";
    realm = String(realm).trim();
    if (realm === "Channeling") return "In";
    if (realm === "Essence") return "Em";
    if (realm === "Mentalism") return "Pr";
    if (realm === "Channeling/Essence" || realm === "Essence/Channeling") return "In/Em";
    if (realm === "Channeling/Mentalism" || realm === "Mentalism/Channeling") return "In/Pr";
    if (realm === "Essence/Mentalism" || realm === "Mentalism/Essence") return "Em/Pr";
    if (realm === "Arcane") return "In/Em/Pr";

    const hasChan = realm.includes("Channeling");
    const hasEss = realm.includes("Essence");
    const hasMent = realm.includes("Mentalism");

    const parts = [];
    if (hasChan) parts.push("In");
    if (hasEss) parts.push("Em");
    if (hasMent) parts.push("Pr");

    if (parts.length > 0) return parts.join("/");
    return "In";
};

window.getRealmCategoryStats = window.getPowerManipulationStats;
