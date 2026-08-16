// =========================================================
// IDENTIFICA O JOGADOR
// =========================================================

const params =
    new URLSearchParams(
        window.location.search
    );


const playerId =
    params.get("id");


// =========================================================
// DADOS DO JOGADOR
// =========================================================

const playerAchievementData =
    playerAchievements[playerId];


const unlockedBadges =
    playerAchievementData
        ? playerAchievementData.unlocked
        : [];


// =========================================================
// ELEMENTOS DA PÁGINA
// =========================================================

const genreBadges =
    document.getElementById(
        "genreBadges"
    );


const gameMeritBadges =
    document.getElementById(
        "gameMeritBadges"
    );


const playerMeritBadges =
    document.getElementById(
        "playerMeritBadges"
    );


const badgesSummary =
    document.getElementById(
        "badgesSummary"
    );


// =========================================================
// VOLTAR PARA O JOGADOR
// =========================================================

document.getElementById(
    "backToPlayer"
).href =
    `jogador.html?id=${playerId}`;


// =========================================================
// NOME DO JOGADOR
// =========================================================

if (
    typeof players !== "undefined" &&
    players[playerId]
) {

    document.getElementById(
        "playerName"
    ).textContent =
        `Badges de ${players[playerId].name}`;

}


// =========================================================
// CRIA UM CARD DE BADGE
// =========================================================

function createBadgeCard(
    badge
) {

    const unlocked =
        unlockedBadges.includes(
            badge.id
        );


    const card =
        document.createElement("div");


    card.className =
        unlocked
            ? `badge-card unlocked rarity-${badge.rarity.toLowerCase()}`
            : `badge-card locked rarity-${badge.rarity.toLowerCase()}`;


    let badgeImage = null;

    if (badge.category === "gênero") {

        const genre =
            badge.name
                .split(" - ")[0]
                .normalize("NFD")
                .replace(/[\u0300-\u036f]/g, "")
                .toLowerCase()
                .replace(/\//g, "-")
                .replace(/\s+/g, "-");

        const rarity =
            badge.rarity
                .normalize("NFD")
                .replace(/[\u0300-\u036f]/g, "")
                .toLowerCase();

        badgeImage =
            `assets/images/badges/${genre}-${rarity}.png`;

    }

    card.innerHTML = `

        <div class="badge-icon">

            ${
            badgeImage
                ? `
                    <img
                        src="${badgeImage}"
                        alt="${badge.name}"
                        style="
                            width: 80px;
                            height: 75px;
                            object-fit: contain;
                        "
                        onerror="this.style.display='none'; this.parentElement.textContent='🏅';"
                    >
                `
                : "🏅"
            }

        </div>


        <div class="badge-info">

            <h3>
                ${badge.name}
            </h3>


            <p>
                ${badge.description}
            </p>


            <div class="badge-details">

                <span>
                    ${badge.rarity}
                </span>

                <span>
                    ${badge.xp} XP
                </span>

            </div>

        </div>

    `;


    return card;

}


// =========================================================
// RENDERIZA AS BADGES
// =========================================================

function renderBadges() {

    genreBadges.innerHTML = "";
    gameMeritBadges.innerHTML = "";
    playerMeritBadges.innerHTML = "";


    let unlockedCount = 0;


    badges.forEach(
        badge => {

            const card =
                createBadgeCard(
                    badge
                );


            if (
                unlockedBadges.includes(
                    badge.id
                )
            ) {

                unlockedCount++;

            }


            // =================================================
            // BADGES DE GÊNERO
            // =================================================

            if (
                badge.category === "gênero"
            ) {

                genreBadges.appendChild(
                    card
                );

            }


            // =================================================
            // BADGES DE MÉRITO
            // =================================================

            if (
                badge.category === "mérito"
            ) {

                if (
                    badge.group === "jogos"
                ) {

                    gameMeritBadges.appendChild(
                        card
                    );

                }


                if (
                    badge.group === "jogadores"
                ) {

                    playerMeritBadges.appendChild(
                        card
                    );

                }

            }

        }
    );


    badgesSummary.textContent =
        `${unlockedCount} de ${badges.length} badges desbloqueadas`;

}


// =========================================================
// INICIA A PÁGINA
// =========================================================

renderBadges();