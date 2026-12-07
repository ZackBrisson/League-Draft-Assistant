import championTraits from '../data/championTraits'

export function getEligibleChampions(role, allyPicks, enemyPicks) {
    const draftedChampions = [...allyPicks, ...enemyPicks]

    

    return Object.entries(championTraits)
        .filter(([name, traits]) =>
            traits.championRoles.includes(role) &&
            !draftedChampions.includes(name)
        )
        .map(([name, traits]) => ({
            name,
            ...traits
        }))
}

export function scoreChampion(champion, allyAnalysis) {
    let score = 0
    const reasons = []

    if (!allyAnalysis.hasFrontline &&
        champion.frontline) {
        score += 2
        reasons.push("Provides frontline")
    }

    if (!allyAnalysis.hasPhysicalDamage &&
        champion.damageType === "Physical") {
        score += 1
        reasons.push("Adds physical damage")
    }

    if (!allyAnalysis.hasMagicDamage &&
        champion.damageType === "Magic") {
        score += 1
        reasons.push("Adds magic damage")
    }

    if (!allyAnalysis.hasCrowdControl) {
    if (champion.crowdControl === "High") {
        score += 3
        reasons.push("Provides strong crowd control")
    } else if (champion.crowdControl === "Medium") {
        score += 1.5
        reasons.push("Provides moderate crowd control")
    }
}

    if (!allyAnalysis.hasEngage) {
    if (champion.engage === "High") {
        score += 3
        reasons.push("Provides strong engage")
    } else if (champion.engage === "Medium") {
        score += 1.5
        reasons.push("Provides moderate engage")
    }
}

   if (!allyAnalysis.hasDisengage) {
    if (champion.disengage === "High") {
        score += 2
        reasons.push("Provides strong disengage")
    } else if (champion.disengage === "Medium") {
        score += 1
        reasons.push("Provides moderate disengage")
    }
}
    if (!allyAnalysis.hasSustainedDamage &&
        ["Sustained", "Mixed"].includes(champion.damageStyle)) {
        score += 1
        reasons.push("Adds sustained damage")
    }

    if (!allyAnalysis.hasBurstDamage &&
        ["Burst", "Mixed"].includes(champion.damageStyle)) {
        score += 1
        reasons.push("Adds burst damage")
    }

   if (!allyAnalysis.hasHighMobility) {
    if (champion.mobility === "High") {
        score += 1
        reasons.push("Adds high mobility")
    } else if (champion.mobility === "Medium") {
        score += 0.5
        reasons.push("Adds moderate mobility")
    }
}

    if (!allyAnalysis.hasRangedChampions &&
        champion.range === "Ranged") {
        score += 1
        reasons.push("Adds ranged presence")
    }

    return {
        ...champion,
        score,
        reasons
    }
}

export function getRecommendations(
    role,
    allyPicks,
    enemyPicks,
    allyAnalysis
) {
    if (allyPicks.length === 0 ||
        !allyAnalysis.hasCompleteData) {
        return []
    }

    return getEligibleChampions(role, allyPicks, enemyPicks)
        .map((champion) => scoreChampion(champion, allyAnalysis))
        .filter((champion) => champion.score > 0)
        .sort((a, b) => b.score - a.score)
        .slice(0, 5)
}