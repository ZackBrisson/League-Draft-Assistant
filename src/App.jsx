import './App.css'
import ChampionSlot from './components/ChampionSlot'
import { useState, useEffect } from 'react'
import championTraits from './data/championTraits'
import { analyzeTeam } from './utils/teamAnalysis'
import { analyzeDraft } from './utils/draftAnalysis'
import { getRecommendations } from './utils/championRecommendations'
import { generateTeamStrategy } from './utils/teamStrategy'
import { analyzeChampion } from './utils/championAnalysis'


function App() {
  const [champions, setChampions] = useState([])
  const [inspectedChampion, setInspectedChampion] = useState("")
  const [recommendationRole, setRecommendationRole] = useState("SUP")

  const [allyTeam, setAllyTeam] = useState({
    TOP: "",
    JGL: "",
    MID: "",
    BOT: "",
    SUP: ""
  })

  const [enemyTeam, setEnemyTeam] = useState({
    TOP: "",
    JGL: "",
    MID: "",
    BOT: "",
    SUP: ""
  })

  const inspectedChampionData = champions.find(
  (champion) => champion.name === inspectedChampion
)

  useEffect(() => {
    fetch("https://ddragon.leagueoflegends.com/cdn/15.24.1/data/en_US/champion.json")
      .then((response) => response.json())
      .then((data) => setChampions(Object.values(data.data)))
      .catch((error) => console.error("Fetch failed:", error))
}, [])

useEffect(() => {
  console.log("Champion count:", champions.length)
}, [champions])  

function updateAllyTeam(role, championName) {
  setAllyTeam((previousTeam) => ({
    ...previousTeam,
    [role]: championName
  }))
}

function updateEnemyTeam(role, championName) {
  setEnemyTeam((previousTeam) => ({
    ...previousTeam,
    [role]: championName
  }))
}

const allyPicks = Object.values(allyTeam)
const selectedAllyPicks = allyPicks.filter(
  (name) => name !== ""
)
const enemyPicks = Object.values(enemyTeam)
const selectedEnemyPicks = enemyPicks.filter(
  (name) => name !== ""
)

const selectedAllyData = selectedAllyPicks.map(
  (name) => champions.find(
    (champion) => champion.name === name
  )
)

const selectedEnemyData = selectedEnemyPicks.map(
  (name) => champions.find(
    (champion) => champion.name === name
  )
)

const inspectedChampionTraits = championTraits[inspectedChampion]
const championAnalysis = analyzeChampion(inspectedChampionTraits)

const selectedAllyTraits = selectedAllyPicks.map(
  (championName) => championTraits[championName]
)

const allyAnalysis = analyzeTeam(selectedAllyTraits)

const selectedEnemyTraits = selectedEnemyPicks.map(
    (champion) => championTraits[champion]
)

const enemyAnalysis = analyzeTeam(selectedEnemyTraits)

const draftThreats =
    selectedAllyPicks.length > 0 &&
    selectedEnemyPicks.length > 0 &&
    allyAnalysis.hasCompleteData
        ? analyzeDraft(allyAnalysis, enemyAnalysis)
        : []

const recommendations = allyTeam[recommendationRole] === ""
    ? getRecommendations(
        recommendationRole,
        selectedAllyPicks,
        selectedEnemyPicks,
        allyAnalysis
    )
    : []

const teamStrategies =
    selectedAllyPicks.length > 0 &&
    allyAnalysis.hasCompleteData
        ? generateTeamStrategy(allyAnalysis)
        : []

// console log area //


  return (
    <main className="draft-layout">
      <h1>League Draft Assistant</h1>
      <section className="left-panel">
        <h2>{inspectedChampion || "Champion Name"}</h2>
        <div className="champion-bio">
          <h3>{inspectedChampionData?.title || "Champion Title"}</h3>
          <p>{inspectedChampionData?.blurb || "Champion Bio"}</p>
          {inspectedChampionData?.tags.map((tag) => (
            <span key={tag}>{tag}</span>
          ))}

          {inspectedChampionTraits && (
    <div className="champion-details">
        <p>
            <strong>Damage Type: </strong>
            {inspectedChampionTraits.damageType}
        </p>

        <p>
            <strong>Damage Style: </strong>
            {inspectedChampionTraits.damageStyle}
        </p>

        <p>
            <strong>Viable Roles: </strong>
            {inspectedChampionTraits.championRoles.join(", ")}
        </p>

        <p>
            <strong>Range: </strong>
            {inspectedChampionTraits.range}
        </p>
    </div>
)}
        </div>
       <div className="champion-strengths">
    <h3>Champion Strengths</h3>
    {!inspectedChampion && (
    <p className="empty-state">
        Select a champion to view their strengths.
    </p>
)}

    {championAnalysis.strengths.map((strength) => (
        <p key={strength}>{strength}</p>
    ))}
</div>

<div className="champion-weaknesses">
    <h3>Champion Weaknesses</h3>

    {!inspectedChampion && (
    <p className="empty-state">
        Select a champion to view their weaknesses.
    </p>
)}

{inspectedChampionTraits &&
    championAnalysis.weaknesses.length === 0 && (
        <p className="empty-state">
            No major trait weaknesses detected.
        </p>
)}

    {championAnalysis.weaknesses.map((weakness) => (
        <p key={weakness}>{weakness}</p>
    ))}
</div>
        <div className="champion-recommendations">
    <h3>Champion Recommendations</h3>

    <select
        value={recommendationRole}
        onChange={(event) =>
            setRecommendationRole(event.target.value)
        }
    >
        <option value="TOP">Top</option>
        <option value="JGL">Jungle</option>
        <option value="MID">Mid</option>
        <option value="BOT">Bot</option>
        <option value="SUP">Support</option>
    </select>

    {selectedAllyPicks.length === 0 ? (
        <p>Select allied champions to begin.</p>
    ) : allyTeam[recommendationRole] !== "" ? (
        <p>This role already has a champion selected.</p>
    ) : !allyAnalysis.hasCompleteData ? (
        <p>Some champion data is unavailable.</p>
    ) : recommendations.length === 0 ? (
        <p>No additional team needs matched.</p>
    ) : (
        recommendations.map((champion) => (
            <div
                className="recommendation-card"
                key={champion.name}
            >
                <div className="recommendation-header">
    <img
        src={`https://ddragon.leagueoflegends.com/cdn/15.24.1/img/champion/${champions.find(
            (item) => item.name === champion.name
        )?.id}.png`}
        alt={champion.name}
    />

    <h4>{champion.name}</h4>
</div>
                <p>Fit Score: {champion.score}</p>

                <ul>
                    {champion.reasons.map((reason) => (
                        <li key={reason}>{reason}</li>
                    ))}
                </ul>
            </div>
        ))
    )}
</div>
      </section>
      <section className="right-panel">
        <h2>Draft Analysis</h2>
        <div className="draft-board">
          <h3>Draft Board</h3>
          <div className="ally-champions">
            <h4>Ally team</h4>
            <div className="champion-row">
             <ChampionSlot role="TOP" champions={champions} onSelect={setInspectedChampion} onTeamUpdate={updateAllyTeam}/>
              <ChampionSlot role="JGL" champions={champions} onSelect={setInspectedChampion} onTeamUpdate={updateAllyTeam}/>
              <ChampionSlot role="MID" champions={champions} onSelect={setInspectedChampion} onTeamUpdate={updateAllyTeam}/>
              <ChampionSlot role="BOT" champions={champions} onSelect={setInspectedChampion} onTeamUpdate={updateAllyTeam}/>
              <ChampionSlot role="SUP" champions={champions} onSelect={setInspectedChampion} onTeamUpdate={updateAllyTeam}/>
            </div>
          </div>
          <div className="enemy-champions">
            <h4>Enemy Team</h4>
            <div className="champion-row">
              <ChampionSlot role="TOP" champions={champions} onSelect={setInspectedChampion} onTeamUpdate={updateEnemyTeam}/>
              <ChampionSlot role="JGL" champions={champions} onSelect={setInspectedChampion} onTeamUpdate={updateEnemyTeam}/>
              <ChampionSlot role="MID" champions={champions} onSelect={setInspectedChampion} onTeamUpdate={updateEnemyTeam}/>
              <ChampionSlot role="BOT" champions={champions} onSelect={setInspectedChampion} onTeamUpdate={updateEnemyTeam}/>
              <ChampionSlot role="SUP" champions={champions} onSelect={setInspectedChampion} onTeamUpdate={updateEnemyTeam}/>
            </div>
          </div>
        </div>
      </section>
<section className="bottom-panel">

    <div className="team-strengths">
        <h3>Team Strengths</h3>
        {selectedAllyPicks.length === 0 && (
    <p className="empty-state">
        Select allied champions to identify strengths.
    </p>
)}

        {allyAnalysis.hasFrontline && (
            <p>Frontline presence</p>
        )}

        {allyAnalysis.hasPhysicalDamage &&
         allyAnalysis.hasMagicDamage && (
            <p>Physical and magic damage</p>
        )}

        {allyAnalysis.hasEngage && (
            <p>Strong engage options</p>
        )}

        {allyAnalysis.hasDisengage && (
            <p>Strong disengage options</p>
        )}

        {allyAnalysis.hasCrowdControl && (
            <p>Strong crowd control options</p>
        )}

        {allyAnalysis.hasBurstDamage && (
            <p>Burst damage</p>
        )}

        {allyAnalysis.hasSustainedDamage && (
            <p>Sustained damage</p>
        )}

        {allyAnalysis.hasHighMobility && (
            <p>High mobility options</p>
        )}

        {allyAnalysis.hasRangedChampions &&
         allyAnalysis.hasMeleeChampions && (
            <p>Mix of melee and ranged champions</p>
        )}
    </div>

    <div className="team-weaknesses">
        <h3>Team Weaknesses</h3>

        {selectedAllyPicks.length > 0 &&
         allyAnalysis.hasCompleteData && (
            <>
                {!allyAnalysis.hasFrontline && (
                    <p>Weak frontline</p>
                )}

                {!allyAnalysis.hasPhysicalDamage && (
                    <p>Lack of physical damage</p>
                )}

                {!allyAnalysis.hasMagicDamage && (
                    <p>Lack of magic damage</p>
                )}

                {!allyAnalysis.hasEngage && (
                    <p>Limited engage</p>
                )}

                {!allyAnalysis.hasDisengage && (
                    <p>Limited disengage</p>
                )}

                {!allyAnalysis.hasCrowdControl && (
                    <p>Limited high crowd control</p>
                )}

                {!allyAnalysis.hasBurstDamage && (
                    <p>Limited burst damage</p>
                )}

                {!allyAnalysis.hasSustainedDamage && (
                    <p>Limited sustained damage</p>
                )}

                {!allyAnalysis.hasHighMobility && (
                    <p>Limited mobility</p>
                )}

                {!allyAnalysis.hasRangedChampions && (
                    <p>Lack of ranged champions</p>
                )}
            </>
        )}
        {selectedAllyPicks.length === 0 && (
    <p className="empty-state">
        Select allied champions to identify weaknesses.
    </p>
)}

{selectedAllyPicks.length > 0 &&
    allyAnalysis.hasCompleteData &&
    allyAnalysis.hasFrontline &&
    allyAnalysis.hasPhysicalDamage &&
    allyAnalysis.hasMagicDamage &&
    allyAnalysis.hasEngage &&
    allyAnalysis.hasDisengage &&
    allyAnalysis.hasCrowdControl &&
    allyAnalysis.hasBurstDamage &&
    allyAnalysis.hasSustainedDamage &&
    allyAnalysis.hasHighMobility &&
    allyAnalysis.hasRangedChampions && (
        <p className="empty-state">
            No major composition weaknesses detected.
        </p>
)}
    </div>

    <div className="team-strategy">
        <h3>Team Strategy</h3>

        {selectedAllyPicks.length === 0 && (
            <p>Select allied champions to begin analysis.</p>
        )}

        {!allyAnalysis.hasCompleteData && (
            <p>Some selected champions have not been analyzed yet.</p>
        )}
        {teamStrategies.length > 0 && (
    <div className="recommended-strategies">
        <h4>Recommended Playstyle</h4>

        {teamStrategies.map((strategy) => (
            <p key={strategy}>{strategy}</p>
        ))}
    </div>
)}
        {draftThreats.length > 0 && (
    <div className="enemy-threats">
        <h4>Enemy Threats</h4>

        {draftThreats.map((threat) => (
            <p key={threat}>{threat}</p>
        ))}
    </div>
)}
    </div>

</section>
    </main>
  )
}

export default App