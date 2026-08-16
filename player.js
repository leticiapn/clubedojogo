const players = {

    1: {
        name: "Jogador 1",
        image: "assets/images/leticia-icon.png",
    },

    2: {
        name: "Jogador 2",
        image: "assets/images/kelvin-icon.png",
    },

    3: {
        name: "Jogador 3",
        image: "assets/images/vini-icon.png",
    },

    4: {
        name: "Jogador 4",
        image: "assets/images/sasaki-icon.png",
    }

};


// =========================
// NÍVEIS
// =========================

const levels = [
    { level: 1, maxXP: 200 },
    { level: 2, maxXP: 500 },
    { level: 3, maxXP: 900 },
    { level: 4, maxXP: 1500 },
    { level: 5, maxXP: 2300 },
    { level: 6, maxXP: 3400 },
    { level: 7, maxXP: 4800 },
    { level: 8, maxXP: 5800 },
    { level: 9, maxXP: 7000 },
    { level: 10, maxXP: 8500 }
];


// =========================
// IDENTIFICA O JOGADOR
// =========================

const params = new URLSearchParams(window.location.search);

const playerId = params.get("id");


document.getElementById("gamesLink").href =
    `jogos.html?id=${playerId}`;


document.getElementById("achievementsLink").href =
    `conquistas.html?id=${playerId}`;


document.getElementById("badgesLink").href =
    `badges.html?id=${playerId}`;


const player = players[playerId];


// =========================
// CALCULA XP TOTAL DO JOGADOR
// =========================

function calculatePlayerTotalXP(playerId) {

    const gamesXP =
        calculatePlayerGamesXP(playerId);


    const achievementsXP =
        calculatePlayerAchievementsXP(playerId);


    const badgesXP =
        calculatePlayerBadgesXP(playerId);


    return (
        gamesXP +
        achievementsXP +
        badgesXP
    );

}


// =========================
// CALCULA NÍVEL E PRESTÍGIO
// =========================

function calculateProgress(totalXP) {

    const prestigeXP = 8501;


    const prestige =
        Math.floor(totalXP / prestigeXP);


    const currentCycleXP =
        totalXP % prestigeXP;


    let currentLevel = 1;


    for (let i = 0; i < levels.length; i++) {

        if (currentCycleXP <= levels[i].maxXP) {

            currentLevel =
                levels[i].level;

            break;

        }

    }


    return {

        prestige,

        currentLevel,

        currentCycleXP

    };

}


// =========================
// PREENCHE A PÁGINA
// =========================

if (player) {

    // =========================
    // ATUALIZA BADGES DE JOGOS
    // =========================

    updatePlayerGameBadges(playerId);

    // =========================
    // ATUALIZA BADGES DE MÉRITO - JOGADORES
    // =========================

    updatePlayerMeritBadges(playerId);


    // =========================
    // XP TOTAL REAL
    // =========================

    const totalXP =
        calculatePlayerTotalXP(playerId);


    const progress =
        calculateProgress(totalXP);


    // =========================
    // QUANTIDADE DE CONQUISTAS
    // =========================

    const playerAchievementData =
        playerAchievements[playerId];


    const achievementsCount =
        playerAchievementData
            ? playerAchievementData.unlocked.length
            : 0;


    document.getElementById("achievementsCount").textContent =
        achievementsCount;


    // =========================
    // INFORMAÇÕES DO JOGADOR
    // =========================

    document.getElementById("playerName").textContent =
        player.name;


    document.getElementById("playerImage").src =
        player.image;


    document.getElementById("playerImage").alt =
        `Foto de ${player.name}`;


    // =========================
    // NÍVEL
    // =========================

    document.getElementById("playerLevel").textContent =
        `Nível ${progress.currentLevel}`;


    // =========================
    // PRESTÍGIO
    // =========================

    const prestigeStars =
        "⭐".repeat(progress.prestige);


    document.getElementById("playerPrestige").textContent =
        progress.prestige > 0
            ? `${prestigeStars} Prestígio ${progress.prestige}`
            : "Prestígio 0";


    // =========================
    // XP TOTAL
    // =========================

    document.getElementById("playerXP").textContent =
        `${totalXP.toLocaleString("pt-BR")} XP`;


    // =========================
    // DADOS DO NÍVEL
    // =========================

    const currentLevelData =
        levels.find(level =>
            level.level === progress.currentLevel
        );


    const nextLevelData =
        levels.find(level =>
            level.level === progress.currentLevel + 1
        );


    // =========================
    // BARRA DE XP
    // =========================

    if (nextLevelData) {

        const currentLevelMinXP =
            currentLevelData.level === 1
                ? 0
                : levels[currentLevelData.level - 2].maxXP + 1;


        const nextLevelMaxXP =
            nextLevelData.maxXP;


        const xpIntoLevel =
            progress.currentCycleXP -
            currentLevelMinXP;


        const xpRange =
            nextLevelMaxXP -
            currentLevelMinXP +
            1;


        const percentage =
            (xpIntoLevel / xpRange) * 100;


        document.getElementById("currentLevelXP").textContent =
            `${progress.currentCycleXP.toLocaleString("pt-BR")} XP`;


        document.getElementById("nextLevelXP").textContent =
            `${nextLevelMaxXP.toLocaleString("pt-BR")} XP`;


        document.getElementById("xpProgress").style.width =
            `${Math.max(0, Math.min(100, percentage))}%`;


        const remainingXP =
            nextLevelMaxXP -
            progress.currentCycleXP;


        document.getElementById("xpRemaining").textContent =
            `${remainingXP.toLocaleString("pt-BR")} XP para o próximo nível`;

    }


    // =========================
    // NÍVEL 10
    // =========================

    if (progress.currentLevel === 10) {

        const maxCycleXP =
            8500;


        const percentage =
            (progress.currentCycleXP / maxCycleXP) * 100;


        document.getElementById("currentLevelXP").textContent =
            `${progress.currentCycleXP.toLocaleString("pt-BR")} XP`;


        document.getElementById("nextLevelXP").textContent =
            `${maxCycleXP.toLocaleString("pt-BR")} XP`;


        document.getElementById("xpProgress").style.width =
            `${Math.max(0, Math.min(100, percentage))}%`;


        const remainingXP =
            maxCycleXP -
            progress.currentCycleXP;


        document.getElementById("xpRemaining").textContent =
            `${remainingXP.toLocaleString("pt-BR")} XP para completar o nível`;

    }


    // =========================
    // DISTRIBUIÇÃO DE XP
    // =========================

    const gamesXP =
        calculatePlayerGamesXP(playerId);


    const achievementsXP =
        calculatePlayerAchievementsXP(playerId);


    const badgesXP =
        calculatePlayerBadgesXP(playerId);


    const totalDistributionXP =
        gamesXP +
        achievementsXP +
        badgesXP;


    // =========================
    // VALORES
    // =========================

    document.getElementById("gamesXP").textContent =
        `${gamesXP.toLocaleString("pt-BR")} XP`;


    document.getElementById("achievementsXP").textContent =
        `${achievementsXP.toLocaleString("pt-BR")} XP`;


    document.getElementById("badgesXP").textContent =
        `${badgesXP.toLocaleString("pt-BR")} XP`;


    // =========================
    // BARRAS
    // =========================

    if (totalDistributionXP > 0) {

        const gamesPercentage =
            (gamesXP / totalDistributionXP) * 100;


        const achievementsPercentage =
            (achievementsXP / totalDistributionXP) * 100;


        const badgesPercentage =
            (badgesXP / totalDistributionXP) * 100;


        document.getElementById("gamesXPProgress").style.width =
            `${gamesPercentage}%`;


        document.getElementById("achievementsXPProgress").style.width =
            `${achievementsPercentage}%`;


        document.getElementById("badgesXPProgress").style.width =
            `${badgesPercentage}%`;

    }


    // =========================
    // ESTATÍSTICAS
    // =========================

    document.getElementById("gamesPlayed").textContent =
        playerGames[playerId]?.completed.length || 0;


    document.getElementById("badgesCount").textContent =
        playerAchievements[playerId]?.unlocked.length || 0;

}