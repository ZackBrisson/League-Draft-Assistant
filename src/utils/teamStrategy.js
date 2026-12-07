export function generateTeamStrategy(allyAnalysis) {
    const strategies = []

    if (allyAnalysis.hasFrontline &&
        allyAnalysis.hasEngage &&
        allyAnalysis.hasCrowdControl) {
        strategies.push(
            "Look for coordinated teamfights using your frontline and crowd control to initiate."
        )
    }

    if (allyAnalysis.hasBurstDamage &&
        allyAnalysis.hasHighMobility) {
        strategies.push(
            "Look for opportunities to catch isolated enemies and eliminate them quickly."
        )
    }

    if (allyAnalysis.hasSustainedDamage &&
        allyAnalysis.hasFrontline) {
        strategies.push(
            "Favor extended fights where your frontline can protect your damage dealers."
        )
    }

    if (allyAnalysis.hasDisengage &&
        allyAnalysis.hasRangedChampions) {
        strategies.push(
            "Maintain distance from enemies and use disengage to protect your ranged champions."
        )
    }

    if (!allyAnalysis.hasFrontline) {
        strategies.push(
            "Avoid prolonged front-to-back teamfights and prioritize positioning."
        )
    }

    if (!allyAnalysis.hasEngage) {
        strategies.push(
            "Play patiently and capitalize on enemy positioning mistakes rather than forcing fights."
        )
    }

    return strategies
}