// =========================================================
// BADGES DE GÊNERO
// =========================================================

function calculatePlayerGenreBadges(playerId) {

    const playerGameData =
        playerGames[playerId];


    if (!playerGameData) {
        return [];
    }


    // =====================================================
    // CONTA OS JOGOS POR GÊNERO
    // =====================================================

    const genreCounts = {};


    const completedGameIds =
        new Set();


    playerGameData.completed.forEach(
        completedGame => {

            // Evita contar o mesmo jogo duas vezes
            if (
                completedGameIds.has(
                    completedGame.gameId
                )
            ) {

                return;

            }


            const game =
                clubGames.find(
                    game =>
                        game.id ===
                        completedGame.gameId
                );


            if (!game) {
                return;
            }


            completedGameIds.add(
                completedGame.gameId
            );


            if (!genreCounts[game.genre]) {

                genreCounts[game.genre] = 0;

            }


            genreCounts[game.genre]++;

        }
    );


    // =====================================================
    // IDENTIFICA AS BADGES CONQUISTADAS
    // =====================================================

    const unlockedBadges = [];


    badges
        .filter(
            badge =>
                badge.category === "gênero"
        )
        .forEach(badge => {

            const genre =
                badge.group;


            const count =
                genreCounts[genre] || 0;


            // =================================================
            // BRONZE - 4 JOGOS
            // =================================================

            if (
                badge.rarity === "bronze" &&
                count >= 4
            ) {

                unlockedBadges.push(
                    badge.id
                );

            }


            // =================================================
            // PRATA - 8 JOGOS
            // =================================================

            else if (
                badge.rarity === "prata" &&
                count >= 8
            ) {

                unlockedBadges.push(
                    badge.id
                );

            }


            // =================================================
            // OURO - 12 JOGOS
            // =================================================

            else if (
                badge.rarity === "ouro" &&
                count >= 12
            ) {

                unlockedBadges.push(
                    badge.id
                );

            }


            // =================================================
            // PLATINA - 16 JOGOS
            // =================================================

            else if (
                badge.rarity === "platina" &&
                count >= 16
            ) {

                unlockedBadges.push(
                    badge.id
                );

            }

        });


    return unlockedBadges;

}


// =========================================================
// BADGES DE MÉRITO - JOGADORES
// =========================================================

function calculatePlayerLevelBadges(playerId) {

    const player =
        players[playerId];


    if (!player) {
        return [];
    }


    const progress =
        calculateProgress(player.totalXP);


    const unlockedBadges = [];


    // =====================================================
    // CABO - NÍVEL 3
    // =====================================================

    if (
        progress.currentLevel >= 3
    ) {

        unlockedBadges.push(51);

    }


    // =====================================================
    // SARGENTO - NÍVEL 5
    // =====================================================

    if (
        progress.currentLevel >= 5
    ) {

        unlockedBadges.push(52);

    }


    // =====================================================
    // CAPITÃO - NÍVEL 7
    // =====================================================

    if (
        progress.currentLevel >= 7
    ) {

        unlockedBadges.push(53);

    }


    // =====================================================
    // GENERAL - NÍVEL 10
    // =====================================================

    if (
        progress.currentLevel >= 10
    ) {

        unlockedBadges.push(54);

    }


    return unlockedBadges;

}


// =========================================================
// BADGES DE MÉRITO - PRESTÍGIO
// =========================================================

function calculatePlayerPrestigeBadges(playerId) {

    const player =
        players[playerId];


    if (!player) {
        return [];
    }


    const progress =
        calculateProgress(player.totalXP);


    const unlockedBadges = [];


    // =====================================================
    // CABO II - PRESTÍGIO + NÍVEL 3
    // =====================================================

    if (
        progress.prestige >= 1 &&
        progress.currentLevel >= 3
    ) {

        unlockedBadges.push(55);

    }


    // =====================================================
    // SARGENTO II - PRESTÍGIO + NÍVEL 5
    // =====================================================

    if (
        progress.prestige >= 1 &&
        progress.currentLevel >= 5
    ) {

        unlockedBadges.push(56);

    }


    // =====================================================
    // CAPITÃO II - PRESTÍGIO + NÍVEL 7
    // =====================================================

    if (
        progress.prestige >= 1 &&
        progress.currentLevel >= 7
    ) {

        unlockedBadges.push(57);

    }


    // =====================================================
    // GENERAL II - PRESTÍGIO + NÍVEL 10
    // =====================================================

    if (
        progress.prestige >= 1 &&
        progress.currentLevel >= 10
    ) {

        unlockedBadges.push(58);

    }


    return unlockedBadges;

}