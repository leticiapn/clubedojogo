// =========================================================
// CALCULA O XP DE UM JOGO
// =========================================================

function calculateGameXP(
    gameId,
    completedAt
) {

    const game =
        clubGames.find(
            game => game.id === gameId
        );


    if (!game) {
        return 0;
    }


    // =====================================================
    // DESCOBRE O MÊS PELA DATA DE CONCLUSÃO
    // =====================================================

    const month =
        getGameMonth(
            completedAt
        );


    if (!month) {
        return 0;
    }


    const monthlyRule =
        monthlyRules[month];


    // =====================================================
    // JOGO DO CLUBE
    // =====================================================

    if (
        monthlyRule &&
        game.id === monthlyRule.clubGameId
    ) {

        return 50;

    }


    // =====================================================
    // GÊNERO DO MÊS
    // =====================================================

    if (
        monthlyRule &&
        game.genre === monthlyRule.genre
    ) {

        return 30;

    }


    // =====================================================
    // JOGO PESSOAL
    // =====================================================

    const duration =
        Number(game.duration);


    if (duration <= 6) {

        return 10;

    }


    if (
        duration >= 7 &&
        duration <= 8
    ) {

        return 20;

    }


    if (
        duration >= 9 &&
        duration <= 12
    ) {

        return 30;

    }


    if (duration >= 13) {

        return 40;

    }


    return 0;

}


// =========================================================
// CALCULA O XP TOTAL DE JOGOS DO JOGADOR
// =========================================================

function calculatePlayerGamesXP(playerId) {

    const playerGameData =
        playerGames[playerId];


    if (!playerGameData) {
        return 0;
    }


    return playerGameData.completed.reduce(

        (totalXP, completedGame) => {

            return totalXP +
                calculateGameXP(
                    completedGame.gameId,
                    completedGame.completedAt
                );

        },

        0

    );

}