const matches = [
  {
    team1: "RCB",
    team2: "CSK",
    date: "10 May 2026",
  },

  {
    team1: "MI",
    team2: "KKR",
    date: "12 May 2026",
  },

  {
    team1: "SRH",
    team2: "RR",
    date: "14 May 2026",
  },
];

const matchesDiv = document.getElementById("matches");

matches.forEach((match) => {
  const card = document.createElement("div");

  card.classList.add("match-card");

  card.innerHTML = `

        <div class="teams">

            <div class="team">

                <img src="${match.team1.toLowerCase()}.png">

                <p>${match.team1}</p>

            </div>

            <h3>VS</h3>

            <div class="team">

                <img src="${match.team2.toLowerCase()}.png">

                <p>${match.team2}</p>

            </div>

        </div>

        <p class="date">
            ${match.date}
        </p>
    `;

  matchesDiv.appendChild(card);
});
