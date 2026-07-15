window.FIELD_DATA = {
  dispositions: [
    {
      id:"take-and-hold", name:"Take & Hold", icon:"⬡", color:"gold",
      doctrine:"Claim ground, build reliable objective income, and preserve enough OC for the late game.", scores:["Control objectives at command or end of turn","Hold more than the opponent","Keep home while expanding into no-man’s-land"],
      build:["Durable high-OC holders","A cheap home unit or sticky objectives","Fast contesting and late-game pieces"],
      matchups:{"take-and-hold":"Battlefield Dominance","purge":"Immovable Object","disruption":"Determined Acquisition","recon":"Purge and Secure","assets":"Inescapable Dominion"}
    },
    {
      id:"purge", name:"Purge the Foe", icon:"✣", color:"red",
      doctrine:"Destroy efficiently, control the tempo of trades, and turn kills into board dominance.", scores:["Destroy enemy units or specific targets","Convert kills into objective control","Complete aggression-based end-of-round conditions"],
      build:["Reliable damage into several target profiles","Units that kill without exposing your key pieces","Enough OC to convert cleared ground into points"],
      matchups:{"take-and-hold":"Unstoppable Force","purge":"Meatgrinder","disruption":"Punishment","recon":"Consecrate","assets":"Destroyer’s Wrath"}
    },
    {
      id:"recon", name:"Reconnaissance", icon:"⌖", color:"violet",
      doctrine:"Spread intelligently, gather information, and keep mobile units alive long enough to complete the route.", scores:["Occupy quarters and reach intelligence positions","Perform surveillance or reconnaissance actions","Spread while keeping key units alive"],
      build:["Several independent mobile units","Reserve, scout, infiltrate, or redeploy access","Cheap action pieces plus ranged cover"],
      matchups:{"take-and-hold":"Reconnaissance Sweep","purge":"Triangulation","disruption":"Surveil the Foe","recon":"Gather Intel","assets":"Search and Scour"}
    },
    {
      id:"assets", name:"Priority Assets", icon:"◆", color:"green",
      doctrine:"Identify the valuable points, complete the operation, and recover assets without bleeding resources.", scores:["Perform actions on designated assets","Control or recover high-value locations","Maintain links between mission positions"],
      build:["Redundant action-capable units","Durable units that can stand in exposed terrain","Transports or movement tools for extraction routes"],
      matchups:{"take-and-hold":"Secure Asset","purge":"Vital Link","disruption":"Extract Relic","recon":"Vanguard Operation","assets":"Sabotage"}
    },
    {
      id:"disruption", name:"Disruption", icon:"⚡", color:"cyan",
      doctrine:"Break the enemy plan with actions, traps, denial, and pressure in the places they must use.", scores:["Perform sabotage, trap, or interference actions","Deny or contaminate enemy scoring locations","Create points when the enemy enters your operation area"],
      build:["Disposable action units","Forward deployment and movement tricks","Reactive damage, denial, or screening tools"],
      matchups:{"take-and-hold":"Death Trap","purge":"Delaying Action","disruption":"Outmanoeuvre","recon":"Smoke and Mirrors","assets":"Locate and Deny"}
    }
  ],
  mission: {
    id: "take-and-hold",
    name: "Take & Hold",
    edition: "11th edition",
    doctrine: "Score the mission you have, not the fight your opponent wants.",
    fundamentals: [
      { id: "home", title: "Secure home without overspending", detail: "Bring sticky-objective tech or a cheap sitter, plus 12-inch deep-strike denial." },
      { id: "natural", title: "Hold your natural", detail: "High OC infantry, dense terrain and a hidden staging position make this your reliable income." },
      { id: "center", title: "Contest the mid-board", detail: "Choose a cheap contester or an anchor that creates a counterattack window." },
      { id: "reach", title: "Threaten their home", detail: "A fast or deep-striking unit creates the swing play when the backfield opens." },
      { id: "trade", title: "Build a trading package", detail: "Include units that can remove a target, take its place, and accept the return hit." },
      { id: "reserve", title: "Keep an endgame reserve", detail: "Preserve enough movement and OC to stage in round 4 and flood scoring positions in round 5." }
    ],
    roles: [
      { icon: "⬡", name: "Home warden", traits: "Sticky, cheap, 12-inch denial", examples: "Battleline, lone operative, screening unit" },
      { icon: "◈", name: "Mid-board anchor", traits: "Durable, high OC, counterpunch", examples: "Elite infantry, transport package, monster" },
      { icon: "➤", name: "Pressure piece", traits: "Fast, reserve-capable, disposable", examples: "Jump unit, scouts, deep strike" },
      { icon: "⌁", name: "Ranged enabler", traits: "Fast shooting, overwatch, firing lanes", examples: "Mobile gun platform, indirect support" }
    ]
  },
  matchups: [
    {
      id: "mirror", name: "The Mirror", enemy: "Battlefield Dominance", threat: "Even board pressure", target: "36+", accent: "gold",
      summary: "Win the extra objective without losing the load-bearing home point.",
      scoring: ["R1–R2: hold more objectives — 2 VP", "R2+: each objective you control — 3 VP", "R2+: each non-home while home holds — +2 VP"],
      enemyScoring:["Same scoring conditions as you","The third objective creates the decisive margin","Attacking either home point can collapse a turn"],
      priorities: ["Move early: the round 1–2 center race cannot be deferred.", "Use either a cheap contester or an anchor that invites a favorable counterattack.", "Keep sticky tech plus a real backfield plan.", "Crack their home only when behind or when the lane is genuinely open."],
      trap: "Going mono-durable. The mirror is decided by whoever can also attack.",
      rounds: {
        1: ["Lock home and natural", "Stage a center contender", "Identify their home-screen gap"],
        2: ["Hold more for the early 2", "Keep home load-bearing", "Price a third-objective steal"],
        3: ["Trade for the third objective", "Preserve one fast threat"],
        4: ["Stage the home swing", "Protect round 5 OC"],
        5: ["Take every affordable objective", "Commit the reserve"]
      }
    },
    {
      id: "disruption", name: "Vs Disruption", enemy: "Death Trap", threat: "Traps and kill-on-trap scoring", target: "40+", accent: "cyan",
      summary: "Run onto multiple fresh objectives together; never gift-wrap a single trapped point.",
      scoring: ["End of turn: newly controlled non-home — +2 VP each", "R2+: command, each objective — 3 VP", "R2+: command, objectives in their half — 6 VP"],
      enemyScoring:["Trap terrain action — 2 VP, or 5 VP near an objective","Your unit destroyed after starting in trapped terrain — 3 VP","R2+: control any non-home objective — 4 VP"],
      priorities: ["Scout or infiltrate onto their natural for an early 6 if the lane exists.", "Ask whether an objective is trapped before committing.", "If a trap must be occupied, use something extremely durable.", "Attack two fresh NML objectives in the same turn for the 5-point swing."],
      trap: "Feeding one unit onto one trap: they gain 3 and still retain their flat 4.",
      rounds: {
        1: ["Mark every known trap", "Protect your natural", "Do not panic at their spike"],
        2: ["Retake two points together", "Make their flat 4 disappear"],
        3: ["Repeat the multi-point wave", "Protect the trap-clearer"],
        4: ["Stage the second 5-point swing", "Screen your natural"],
        5: ["Take fresh objectives at end of turn", "Spend remaining durable units"]
      }
    },
    {
      id: "purge", name: "Vs Purge the Foe", enemy: "Unstoppable Force", threat: "Aggression-powered scoring", target: "35+", accent: "red",
      summary: "Make them take the risks. Their center is bait; price the contest before moving.",
      scoring: ["Any round, end of turn: control center — 3 VP", "R2–R4 command: each non-home — 5 VP", "R5 end of turn: each non-home — 5 VP"],
      enemyScoring:["End of round: destroyed at least one unit — 3 VP","R2+: each non-home objective — 4 VP","End of turn: newly controlled objective — 3 VP","End of battle: control center — 5 VP"],
      priorities: ["Engage minimally and drag the game out.", "Conceding center costs 4 per turn; attacking may cost a unit for little net gain.", "Starve their kill and retake triggers.", "Stage in round 4 to flood three NML objectives in round 5."],
      trap: "A naive center grab: you gain 3, they kill and retake for 6.",
      rounds: {
        1: ["Keep center at arm's length", "Measure their threat projection"],
        2: ["Take safe expansion points", "Concede or contest: price it first"],
        3: ["Deny clean kills", "Preserve late OC"],
        4: ["Stage the round 5 flood", "Keep three routes available"],
        5: ["Flood three NML objectives", "Score after their pressure window"]
      }
    },
    {
      id: "assets", name: "Vs Priority Assets", enemy: "Secure Asset", threat: "Center kill-twos", target: "40", accent: "green",
      summary: "Take your 40 efficiently, then land one haymaker across both centers and their natural.",
      scoring: ["End of turn from R1: control 3+ — 4 VP", "R2+: command, control 2+ — 5 VP", "Command: hold more — 4 VP", "End of battle: their home — 5 VP"],
      enemyScoring:["End of turn: Secure Asset action — 4 VP","Your unit that started on a center is destroyed — 2 VP","R2+: hold a non-home objective — 4 VP","R2+: hold 3+ objectives — 4 VP"],
      priorities: ["Do not bleed units chasing the last five points.", "Your hold-3 income out-trades their kill-on-center by default.", "Feed their kill-twos only when forming the upset play.", "Haymaker: clear both centers and take their natural in one turn."],
      trap: "A slow center grind. Their card rewards the exact behavior your mission can force.",
      rounds: {
        1: ["Establish home, natural and one center", "Avoid an exposed center unit"],
        2: ["Bank the easy 9", "Map the haymaker targets"],
        3: ["Hold 3+ without overcommitting", "Stage offense out of sight"],
        4: ["Clear both centers", "Take their natural in the same turn"],
        5: ["Protect your 40", "Take their home only if affordable"]
      }
    },
    {
      id: "recon", name: "Vs Reconnaissance", enemy: "Reconnaissance Sweep", threat: "Spread and quarter scoring", target: "40–43", accent: "violet",
      summary: "Concentrate force into their mandatory spread and manufacture repeatable kill windows.",
      scoring: ["End of turn: kill from/on an objective — 3 VP", "R2+: command, each non-home — 4 VP", "R2+: end of turn, newly controlled objective — 3 VP"],
      enemyScoring:["Occupy 3 quarters — 3 VP; all 4 — 6 VP","Each enemy unit destroyed — 1 VP","R2+: control a non-home objective — 3 VP"],
      priorities: ["Churn a fresh objective every turn.", "Pressure their expansion: everything there cannot also occupy a quarter.", "Build a 12-inch denial and overwatch killbox in your best-defended quarter.", "Deny the four-quarter bonus twice to pull their ceiling toward 24."],
      trap: "Spreading to mirror them. Their plan isolates units; yours should concentrate force.",
      rounds: {
        1: ["Choose the quarter killbox", "Set 12-inch drop denial", "Mark their expansion"],
        2: ["Deny the fourth quarter", "Kill from or on an objective"],
        3: ["Rotate to a fresh point", "Stress their expansion"],
        4: ["Deny four quarters again", "Keep firing lanes open"],
        5: ["Take one extra non-home", "Close the killbox"]
      }
    }
  ]
};
