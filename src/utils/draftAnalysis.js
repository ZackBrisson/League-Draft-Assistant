export function analyzeDraft(allyAnalysis, enemyAnalysis) {
    const threats = []

    if (enemyAnalysis.hasBurstDamage &&
        !allyAnalysis.hasFrontline) {
        threats.push("Enemy burst damage may threaten your vulnerable champions.")
    }

    if (enemyAnalysis.hasEngage &&
        !allyAnalysis.hasDisengage) {
        threats.push("Your team may struggle to escape enemy engages.")
    }

    if (enemyAnalysis.hasHighMobility &&
        !allyAnalysis.hasCrowdControl) {
        threats.push("Your team may struggle to control mobile enemies.")
    }

    if (enemyAnalysis.hasFrontline &&
        !allyAnalysis.hasSustainedDamage) {
        threats.push("Your team may struggle to defeat the enemy frontline.")
    }

    if (enemyAnalysis.hasRangedChampions &&
        !allyAnalysis.hasEngage &&
        !allyAnalysis.hasRangedChampions) {
        threats.push("Your team may struggle to reach ranged enemies.")
    }

    return threats
}