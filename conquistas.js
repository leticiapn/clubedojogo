// =========================================================
// IDENTIFICA O JOGADOR
// =========================================================

const params = new URLSearchParams(window.location.search);

const playerId = params.get("id");


// =========================================================
// NOME DO JOGADOR
// =========================================================

// Por enquanto usamos os mesmos jogadores do player.js.

const playerNames = {

    1: "Jogador 1",
    2: "Jogador 2",
    3: "Jogador 3",
    4: "Jogador 4"

};


const playerName =
    playerNames[playerId] || "Jogador";

const unlockedAchievements =
    playerAchievements[playerId]?.unlocked || [];

// =========================================================
// TÍTULO
// =========================================================

document.getElementById("playerAchievementsTitle").textContent =
    `Conquistas de ${playerName}`;


// =========================================================
// CONTADORES
// =========================================================

document.getElementById("totalAchievements").textContent =
    achievements.length;


document.getElementById("bronzeCount").textContent =
    achievements.filter(
        achievement => achievement.rarity === "bronze"
    ).length;


document.getElementById("silverCount").textContent =
    achievements.filter(
        achievement => achievement.rarity === "prata"
    ).length;


document.getElementById("goldCount").textContent =
    achievements.filter(
        achievement => achievement.rarity === "ouro"
    ).length;


document.getElementById("platinumCount").textContent =
    achievements.filter(
        achievement => achievement.rarity === "platina"
    ).length;


// =========================================================
// CRIA CARD
// =========================================================

function createAchievementCard(achievement) {

    const card =
        document.createElement("article");


    const isUnlocked =
        unlockedAchievements.includes(achievement.id);


    card.className =
        `achievement-card rarity-${achievement.rarity}`;


    if (isUnlocked) {
        card.classList.add("unlocked");
    } else {
        card.classList.add("locked");
    }


    const rarityNames = {

        bronze: "Bronze",
        prata: "Prata",
        ouro: "Ouro",
        platina: "Platina"

    };


    const rarityIcons = {

        bronze: "🥉",
        prata: "🥈",
        ouro: "🥇",
        platina: "💎"

    };


    const xp =
        getAchievementXP(achievement);


    card.innerHTML = `

        <div class="achievement-rarity">

            <span>
                ${rarityIcons[achievement.rarity]}
            </span>

            <span>
                ${rarityNames[achievement.rarity]}
            </span>

        </div>


        <h3>
            ${achievement.name}
        </h3>


        <p>
            ${achievement.description}
        </p>


        <div class="achievement-xp">
            +${xp} XP
        </div>

        <div class="achievement-status">

            ${isUnlocked
                ? "🏆 Conquistada"
                : "🔒 Bloqueada"}

        </div>

    `;


    return card;

}


// =========================================================
// RENDERIZA CONQUISTAS
// =========================================================

function renderAchievements() {

    const meritContainer =
        document.getElementById("meritAchievements");


    const commonContainer =
        document.getElementById("commonAchievements");


    const thematicContainer =
        document.getElementById("thematicAchievements");


    achievements.forEach(achievement => {

        const card =
            createAchievementCard(achievement);


        if (achievement.category === "mérito") {

            meritContainer.appendChild(card);

        }

        else if (achievement.category === "comum") {

            commonContainer.appendChild(card);

        }

        else if (achievement.category === "temática") {

            thematicContainer.appendChild(card);

        }

    });

}


// =========================================================
// INICIA
// =========================================================

renderAchievements();