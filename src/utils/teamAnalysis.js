export function analyzeTeam(teamTraits) {
    const knownTraits = teamTraits.filter(
        (champion) => champion !== undefined
    )

    const hasCompleteData =
        knownTraits.length === teamTraits.length

    const hasFrontline = knownTraits.some(
        (champion) => champion.frontline === true
    )

    const hasPhysicalDamage = knownTraits.some(
        (champion) =>
            champion.damageType === "Physical" ||
            champion.damageType === "Mixed"
    )

    const hasMagicDamage = knownTraits.some(
        (champion) =>
            champion.damageType === "Magic" ||
            champion.damageType === "Mixed"
    )

    const hasEngage = knownTraits.some(
        (champion) => champion.engage === "High"
    )

    const hasDisengage = knownTraits.some(
        (champion) => champion.disengage === "High"
    )

    const hasCrowdControl = knownTraits.some(
        (champion) => champion.crowdControl === "High"
    )

    const hasBurstDamage = knownTraits.some(
        (champion) =>
            champion.damageStyle === "Burst" ||
            champion.damageStyle === "Mixed"
    )

    const hasSustainedDamage = knownTraits.some(
        (champion) =>
            champion.damageStyle === "Sustained" ||
            champion.damageStyle === "Mixed"
    )

    const hasHighMobility = knownTraits.some(
        (champion) => champion.mobility === "High"
    )

    const hasRangedChampions = knownTraits.some(
        (champion) => champion.range === "Ranged"
    )

    const hasMeleeChampions = knownTraits.some(
        (champion) => champion.range === "Melee"
    )

    return {
        hasCompleteData,
        hasFrontline,
        hasPhysicalDamage,
        hasMagicDamage,
        hasEngage,
        hasDisengage,
        hasCrowdControl,
        hasBurstDamage,
        hasSustainedDamage,
        hasHighMobility,
        hasRangedChampions,
        hasMeleeChampions
    }
}