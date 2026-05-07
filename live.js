const logoMap = {
  RCB: "rcb.png",
  CSK: "csk.png",
  MI: "mi.png",
  KKR: "kkr.png",
  SRH: "srh.png",
  RR: "rr.png",
  GT: "gt.png",
  PBKS: "pbks.png",
  DC: "dc.png",
  LSG: "lsg.png",
};

async function getLiveMatches() {
  const url =
    "https://api.cricapi.com/v1/currentMatches?apikey=abb834ee-4e52-4955-bda6-b11a5c7ec406";

  try {
    const response = await fetch(url);

    const data = await response.json();

    console.log(data);

    const matchesDiv = document.getElementById("matches");

    matchesDiv.innerHTML = "";

    let matchFound = false;

    data.data.forEach((match) => {
      if (match.teams) {
        const team1 = match.teams[0];

        const team2 = match.teams[1];

        const short1 = getShortName(team1);

        const short2 = getShortName(team2);

        // Only show IPL teams

        if (short1 !== "" && short2 !== "") {
          matchFound = true;

          const card = document.createElement("div");

          card.classList.add("match-card");

          card.innerHTML = `

                        <h2>
                            ${team1} vs ${team2}
                        </h2>

                        <div class="teams">

                            <div class="team">

                                <img src="${logoMap[short1]}"
                                     alt="${short1}">

                                <p>${short1}</p>

                            </div>

                            <h3>VS</h3>

                            <div class="team">

                                <img src="${logoMap[short2]}"
                                     alt="${short2}">

                                <p>${short2}</p>

                            </div>

                        </div>

                        <p class="status">

                            ${match.status}

                        </p>
                    `;

          matchesDiv.appendChild(card);
        }
      }
    });

    // If no live IPL matches

    if (!matchFound) {
      matchesDiv.innerHTML = `

                <div class="no-match">

                    <h2>
                        🏏 No Live IPL Matches Available
                    </h2>

                </div>
            `;
    }
  } catch (error) {
    console.log(error);

    document.getElementById("matches").innerHTML = `

        <div class="no-match">

            <h2>
                🏏 No Live IPL Matches Available
            </h2>

        </div>
    `;
  }
}

function getShortName(team) {
  if (team.includes("Bangalore")) return "RCB";

  if (team.includes("Chennai")) return "CSK";

  if (team.includes("Mumbai")) return "MI";

  if (team.includes("Kolkata")) return "KKR";

  if (team.includes("Hyderabad")) return "SRH";

  if (team.includes("Rajasthan")) return "RR";

  if (team.includes("Titans")) return "GT";

  if (team.includes("Punjab")) return "PBKS";

  if (team.includes("Delhi")) return "DC";

  if (team.includes("Lucknow")) return "LSG";

  return "";
}

// Load matches initially

getLiveMatches();

// Auto refresh every 30 seconds

setInterval(getLiveMatches, 30000);
