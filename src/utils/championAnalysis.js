export function analyzeChampion(champion) {
    const strengths = []
    const weaknesses = []

    if (!champion) {
        return { strengths, weaknesses }
    }

    if (champion.frontline) {
        strengths.push("Provides frontline")
    }

    if (champion.engage === "High") {
        strengths.push("Strong engage")
    } else if (champion.engage === "Low") {
        weaknesses.push("Limited engage")
    }

    if (champion.disengage === "High") {
        strengths.push("Strong disengage")
    } else if (champion.disengage === "Low") {
        weaknesses.push("Limited disengage")
    }

    if (champion.crowdControl === "High") {
        strengths.push("Strong crowd control")
    } else if (champion.crowdControl === "Low") {
        weaknesses.push("Limited crowd control")
    }

    if (champion.mobility === "High") {
        strengths.push("High mobility")
    } else if (champion.mobility === "Low") {
        weaknesses.push("Limited mobility")
    }

    if (["Burst", "Mixed"].includes(champion.damageStyle)) {
        strengths.push("Burst damage")
    }

    if (["Sustained", "Mixed"].includes(champion.damageStyle)) {
        strengths.push("Sustained damage")
    }

    if (champion.range === "Ranged") {
        strengths.push("Ranged attacks")
    }

    return { strengths, weaknesses }
}