// =========================================================
// IDENTIFICA O JOGADOR
// =========================================================

const params = new URLSearchParams(window.location.search);

const playerId = params.get("id");


// =========================================================
// JOGADORES
// =========================================================

const playerNames = {

    1: "Jogador 1",
    2: "Jogador 2",
    3: "Jogador 3",
    4: "Jogador 4"

};

const playerName =
    playerNames[playerId] || "Jogador";


// =========================================================
// DADOS DOS JOGOS DO JOGADOR
// =========================================================

const playerGameData =
    playerGames[playerId] || {
        completed: []
    };


// =========================================================
// TÍTULO
// =========================================================

document.getElementById("gamesPageTitle").textContent =
    `Jogos de ${playerName}`;


document.getElementById("gamesPageSubtitle").textContent =
    `${playerGameData.completed.length} jogos concluídos`;


// =========================================================
// BOTÃO VOLTAR
// =========================================================

document.getElementById("backToPlayer").href =
    `jogador.html?id=${playerId}`;


// =========================================================
// CONTAINER
// =========================================================

const completedGamesContainer =
    document.getElementById("completedGames");


// =========================================================
// BUSCA OS JOGOS CONCLUÍDOS
// =========================================================

const completedGames =
    playerGameData.completed
        .map(completedGame => {

            const game =
                clubGames.find(
                    game => game.id === completedGame.gameId
                );

            if (!game) {
                return null;
            }

            return {

                game: game,

                month: completedGame.month

            };

        })
        .filter(item => item !== null);


// =========================================================
// NENHUM JOGO
// =========================================================

if (completedGames.length === 0) {

    completedGamesContainer.innerHTML = `

        <div class="completed-games-empty">

            <span>🎮</span>

            <strong>0 jogos</strong>

            <small>
                Nenhum jogo concluído ainda
            </small>

        </div>

    `;

}


// =========================================================
// MOSTRA OS JOGOS
// =========================================================

completedGames.forEach(completedGame => {

    const game =
        completedGame.game;

    const month =
        completedGame.month;


    // =====================================================
    // REGRAS DO MÊS
    // =====================================================

    const monthlyRule =
        monthlyRules[month];


    // =====================================================
    // CATEGORIA E XP
    // =====================================================

    let completionType =
        "Pessoal";


    let xp =
        0;


    // =====================================================
    // 1. JOGO DO CLUBE
    // =====================================================

    if (
        monthlyRule &&
        game.id === monthlyRule.clubGameId
    ) {

        completionType =
            "Jogo do Clube";

        xp =
            50;

    }


    // =====================================================
    // 2. GÊNERO DO MÊS
    // =====================================================

    else if (
        monthlyRule &&
        game.genre === monthlyRule.genre
    ) {

        completionType =
            "Gênero do Mês";

        xp =
            30;

    }


    // =====================================================
    // 3. JOGO PESSOAL
    // =====================================================

    else {

        completionType =
            "Jogo Pessoal";


        const duration =
            Number(game.duration);


        // Até 6 horas
        if (duration <= 6) {

            xp = 10;

        }


        // 7 até 8 horas
        else if (duration >= 7 && duration <= 8) {

            xp = 20;

        }


        // 9 até 12 horas
        else if (duration >= 9 && duration <= 12) {

            xp = 30;

        }


        // 13 horas ou mais
        else if (duration >= 13) {

            xp = 40;

        }

    }


    // =====================================================
    // CARD
    // =====================================================

    const card =
        document.createElement("article");

    card.className =
        "completed-game-card";


    card.innerHTML = `

        <img
            class="completed-game-cover"
            src="${game.cover}"
            alt="Capa de ${game.title}"
        >


        <div class="completed-game-info">

            <h3>
                ${game.title}
            </h3>


            <p class="completed-game-genre">
                ${game.genre}
            </p>


            <span class="completed-game-type">
                ${completionType}
            </span>


            <div class="completed-game-xp">
                +${xp} XP
            </div>

        </div>

    `;


    completedGamesContainer.appendChild(card);

});